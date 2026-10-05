-- =====================================================================
-- Storage bucket for location photos: website-location-images
--
-- PUBLIC FOR READING, SERVER-ONLY FOR WRITING.
--
--   Reading. The bucket is public, so a photo is served straight from
--   Supabase's CDN at
--     <project>.supabase.co/storage/v1/object/public/website-location-images/<path>
--   with no key. These are photos of shopfronts that the website shows to
--   everyone anyway; nothing in this bucket is private. (Listing the
--   bucket's contents is NOT public — that goes through the API, and the
--   policy below refuses it.)
--
--   Writing. Only the website's server writes, with the service_role key,
--   which bypasses storage policies. An admin's browser uploads a photo
--   with a single-use signed upload URL the server hands out after
--   checking the admin's session — never with a key.
--
-- WHY THE RESTRICTIVE POLICY. The inventory app uploads invoices from the
-- browser with the anon key, so storage.objects already has policies that
-- let the anon role write. If any of them is not limited to its own bucket,
-- the same public key could upload to, overwrite or delete from this one —
-- and deface the brand website. A RESTRICTIVE policy is ANDed with every
-- permissive one, so this shuts anon and authenticated out of this bucket
-- whatever the other policies say, without changing what they allow
-- anywhere else. service_role bypasses RLS and is unaffected.
--
-- LIMITS. 5 MB per file, images only. The admin panel shrinks photos to
-- at most 2000 px WebP before uploading (usually 200–500 KB), so the limit
-- only matters for a request that did not come from the panel.
--
-- Safe to re-run.
-- =====================================================================

BEGIN;

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'website-location-images',
  'website-location-images',
  true,
  5 * 1024 * 1024,
  ARRAY['image/webp', 'image/jpeg', 'image/png']
)
ON CONFLICT (id) DO UPDATE SET
  public             = EXCLUDED.public,
  file_size_limit    = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "website-location-images: server only" ON storage.objects;
CREATE POLICY "website-location-images: server only"
  ON storage.objects
  AS RESTRICTIVE
  FOR ALL
  TO anon, authenticated
  USING (bucket_id <> 'website-location-images')
  WITH CHECK (bucket_id <> 'website-location-images');

COMMIT;
