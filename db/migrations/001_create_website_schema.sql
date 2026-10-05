-- =====================================================================
-- The `website` schema: Boom Pizza outlet locations, their photos, and
-- the admin panel's sign-in sessions
--
-- This runs in the Gastronomix inventory Supabase project, which the brand
-- website shares. That project already holds purchase costs, stock and
-- franchise money, so the website must not open any new door into it.
--
-- WHY A SEPARATE SCHEMA, NOT public.website_*. Supabase's REST API
-- (PostgREST) only exposes schemas on its "Exposed schemas" list. The
-- inventory app's anon key is public (it ships in that app's JavaScript),
-- and the live policies in `public` are loose — see decision 0015 in the
-- inventory repo. Leaving `website` off the exposed list means no key
-- reaches these tables through the REST API, whatever a policy says. The
-- website's own server (Vercel functions in api/) reaches them over a
-- direct Postgres connection instead, exactly as the partner app does for
-- `fofo`.
--
-- ** AFTER RUNNING THIS: do NOT add `website` to Exposed schemas in the
--    Supabase dashboard. **
--
-- RLS IS ENABLED WITH NO POLICIES, ON PURPOSE. That denies every role
-- except service_role (which bypasses RLS), so anything that ever reaches
-- these tables by mistake reads nothing rather than everything.
--
-- WHAT CHANGES.
--
--   website.locations                one row per outlet shown on the site
--   website.location_images          its photos, in display order
--   website.admin_sessions           one row per signed-in admin browser
--   website.admin_sign_in_attempts   every PIN attempt, for throttling
--
-- Photos themselves live in the storage bucket created by 002. A row in
-- location_images holds the object's path in that bucket, never a URL, so
-- the public URL can be rebuilt if the project URL ever changes.
--
-- Additive and safe to re-run. Touches nothing outside `website`.
-- =====================================================================

BEGIN;

CREATE SCHEMA IF NOT EXISTS website;

COMMENT ON SCHEMA website IS
'Brand website (boompizza) content: outlet locations and photos, and the /admin panel sessions. Deliberately NOT on Supabase''s exposed-schema list — reached only by the website''s server over a direct Postgres connection.';

-- Nothing but service_role gets in. anon and authenticated are revoked by
-- name as well as PUBLIC: in this database privileges are granted to roles
-- by name (inventory decision 0004), so REVOKE ... FROM PUBLIC alone is not
-- enough.
REVOKE ALL ON SCHEMA website FROM PUBLIC;
REVOKE ALL ON SCHEMA website FROM anon, authenticated;
GRANT USAGE ON SCHEMA website TO service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA website GRANT ALL ON TABLES TO service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA website GRANT ALL ON SEQUENCES TO service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA website REVOKE ALL ON TABLES FROM anon, authenticated;

-- ---------------------------------------------------------------------
-- 1. Locations
-- ---------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS website.locations (
  id                       uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name                     text NOT NULL,
  address                  text NOT NULL,
  city                     text NOT NULL DEFAULT 'Bangalore',
  phone                    text NOT NULL,
  lat                      double precision NOT NULL,
  lng                      double precision NOT NULL,
  hours                    text,
  average_price_per_person text,
  menu_url                 text,
  -- Hidden locations stay in the admin panel but are left out of the site,
  -- so an outlet can be prepared before it opens or paused without losing
  -- its photos.
  is_published             boolean NOT NULL DEFAULT true,
  -- Display order on the site and the number on its map marker. Gaps are
  -- fine; ties fall back to name.
  sort_order               integer NOT NULL DEFAULT 0,
  created_at               timestamptz NOT NULL DEFAULT now(),
  updated_at               timestamptz NOT NULL DEFAULT now(),

  CONSTRAINT locations_name_present CHECK (length(btrim(name)) BETWEEN 1 AND 120),
  CONSTRAINT locations_address_present CHECK (length(btrim(address)) BETWEEN 1 AND 500),
  CONSTRAINT locations_phone_present CHECK (length(btrim(phone)) BETWEEN 1 AND 40),
  CONSTRAINT locations_lat_range CHECK (lat BETWEEN -90 AND 90),
  CONSTRAINT locations_lng_range CHECK (lng BETWEEN -180 AND 180),
  -- The site renders menu_url as a link; only web links, never javascript:.
  CONSTRAINT locations_menu_url_is_web CHECK (menu_url IS NULL OR menu_url ~* '^https?://')
);

CREATE INDEX IF NOT EXISTS idx_website_locations_order
  ON website.locations (sort_order, name);

COMMENT ON TABLE website.locations IS
'One Boom Pizza outlet as shown on the brand website (the map and the #locations page). Not linked to public.outlets: the website shows marketing details, the inventory app tracks stock, and neither should break when the other changes.';

-- ---------------------------------------------------------------------
-- 2. Photos
-- ---------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS website.location_images (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  -- Deleting a location deletes its rows here; the server removes the
  -- files from storage in the same request.
  location_id  uuid NOT NULL REFERENCES website.locations(id) ON DELETE CASCADE,
  storage_path text NOT NULL,
  sort_order   integer NOT NULL DEFAULT 0,
  created_at   timestamptz NOT NULL DEFAULT now(),

  CONSTRAINT location_images_storage_path_key UNIQUE (storage_path),
  -- Every photo sits under its own location's folder. The server checks
  -- this before inserting; the constraint makes it impossible to forget.
  CONSTRAINT location_images_path_in_location_folder
    CHECK (storage_path = 'locations/' || location_id::text || '/' || split_part(storage_path, '/', 3)
           AND split_part(storage_path, '/', 3) ~ '^[A-Za-z0-9_-]+\.(webp|jpg|jpeg|png)$')
);

CREATE INDEX IF NOT EXISTS idx_website_location_images_by_location
  ON website.location_images (location_id, sort_order);

COMMENT ON TABLE website.location_images IS
'A photo of a location, as a path inside the website-location-images bucket (never a full URL). The first by sort_order is the one shown first.';

-- ---------------------------------------------------------------------
-- 3. Admin sessions
--
-- The admin panel is guarded by one shared PIN (ADMIN_PIN on Vercel). A
-- correct PIN gets the browser a random token in an HttpOnly cookie; only
-- its SHA-256 is stored here, so a copy of this table signs nobody in.
-- ---------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS website.admin_sessions (
  token_hash  text PRIMARY KEY,
  created_at  timestamptz NOT NULL DEFAULT now(),
  expires_at  timestamptz NOT NULL,
  ip_address  inet,
  user_agent  text,

  -- A SHA-256 digest as hex. Anything else means a raw token was stored.
  CONSTRAINT admin_sessions_token_is_a_hash CHECK (token_hash ~ '^[0-9a-f]{64}$'),
  CONSTRAINT admin_sessions_expires_after_created CHECK (expires_at > created_at)
);

CREATE INDEX IF NOT EXISTS idx_website_admin_sessions_expires
  ON website.admin_sessions (expires_at);

COMMENT ON TABLE website.admin_sessions IS
'One signed-in /admin browser. Holds the SHA-256 of the cookie token, never the token. Deleted on sign-out; "sign out everywhere" deletes them all. Expired rows are swept on each sign-in.';

-- ---------------------------------------------------------------------
-- 4. PIN attempts
--
-- Serverless functions share no memory, so "too many wrong PINs" has to be
-- counted here. The server refuses to check a PIN after 5 failures from one
-- IP, or 30 from everyone together, in 15 minutes. The second limit is what
-- stops someone spreading guesses across many IPs; the cost is that such an
-- attack also locks real admins out for up to 15 minutes.
-- ---------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS website.admin_sign_in_attempts (
  id           bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  attempted_at timestamptz NOT NULL DEFAULT now(),
  ip_address   inet,
  succeeded    boolean NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_website_admin_sign_in_attempts_recent
  ON website.admin_sign_in_attempts (attempted_at DESC) WHERE NOT succeeded;

COMMENT ON TABLE website.admin_sign_in_attempts IS
'Every /admin PIN attempt, for throttling. Rows older than a day are deleted on each sign-in.';

-- ---------------------------------------------------------------------
-- 5. updated_at
-- ---------------------------------------------------------------------

CREATE OR REPLACE FUNCTION website.touch_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS locations_touch_updated_at ON website.locations;
CREATE TRIGGER locations_touch_updated_at
  BEFORE UPDATE ON website.locations
  FOR EACH ROW EXECUTE FUNCTION website.touch_updated_at();

-- ---------------------------------------------------------------------
-- 6. Lock it down
-- ---------------------------------------------------------------------

ALTER TABLE website.locations              ENABLE ROW LEVEL SECURITY;
ALTER TABLE website.location_images        ENABLE ROW LEVEL SECURITY;
ALTER TABLE website.admin_sessions         ENABLE ROW LEVEL SECURITY;
ALTER TABLE website.admin_sign_in_attempts ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON ALL TABLES IN SCHEMA website FROM PUBLIC, anon, authenticated;
REVOKE ALL ON ALL SEQUENCES IN SCHEMA website FROM PUBLIC, anon, authenticated;
REVOKE ALL ON ALL FUNCTIONS IN SCHEMA website FROM PUBLIC, anon, authenticated;

GRANT ALL ON ALL TABLES IN SCHEMA website TO service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA website TO service_role;
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA website TO service_role;

COMMIT;
