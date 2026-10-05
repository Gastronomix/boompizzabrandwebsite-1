# Locations database

The outlets on the site (the home-page map and `/#locations`) are stored in the
**Gastronomix inventory Supabase project** and edited at **`/admin`**.

## How it fits together

```
visitor ──GET /api/locations──▶ Vercel function ──▶ Postgres (schema `website`)
                                  (CDN-cached 60 s)
admin ──/api/admin/* + PIN cookie──▶ Vercel function ──▶ Postgres + Storage
admin ──PUT photo (signed URL)──▶ Supabase Storage (bucket website-location-images)
visitor ──GET photo──▶ Supabase Storage CDN (public bucket)
```

- **The browser never holds a Supabase key.** Only `api/` does, on the server.
  `vite.config.ts` fails the build if a key or connection string ends up in
  the bundle.
- **The `website` schema is not exposed to Supabase's REST API**, and RLS denies
  every role there. So the inventory app's public anon key cannot read it.
- **The photo bucket is public to read and server-only to write.** A restrictive
  storage policy blocks the anon key from this bucket, even if the inventory
  app's own storage policies are loose.

## Setting it up (once)

1. In the Supabase SQL editor, run in order:
   `migrations/001_create_website_schema.sql`,
   `migrations/002_create_location_images_bucket.sql`, then
   `migrations/003_verify.sql`. Every row of 003 must say `ok = true`.
2. Under **Project Settings → Data API → Exposed schemas**, check that
   `website` is **not** listed.
3. Put the variables from `.env.example` in `.env.local` locally and in Vercel.
4. Run `npm run seed:locations -- --dry-run`, then `npm run seed:locations`.
   This copies the nine current outlets and their photos in. It is safe to
   re-run: locations that already exist are skipped.

## Files

| | |
|---|---|
| `migrations/` | SQL, run by hand in the Supabase SQL editor |
| `seed/initial-locations.json` | the outlets as they were before `/admin`, used by the seed script |
| `../api/` | the server: `locations.js` (public), `admin.js` (panel), `_lib/` |
| `../src/admin/` | the `/admin` panel |
