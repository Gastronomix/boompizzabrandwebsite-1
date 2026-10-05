-- =====================================================================
-- Read-only checks to run after 001 and 002. Changes nothing.
--
-- Every row of the result should say ok = true. Anything false means the
-- website's data can be reached by a key that ships in a browser — stop and
-- fix it before putting the admin panel live.
--
-- ONE CHECK SQL CANNOT DO: the list of schemas the REST API exposes is
-- Supabase project config, not database state. Look at Dashboard → Project
-- Settings → Data API → Exposed schemas, and make sure "website" is NOT in
-- it. (The checks below make the tables unreadable to anon even if it were,
-- but the list is the first line of defence.)
-- =====================================================================

SELECT 'anon cannot use schema website' AS check_name,
       NOT has_schema_privilege('anon', 'website', 'USAGE') AS ok,
       'Re-run 001' AS if_false

UNION ALL
SELECT 'authenticated cannot use schema website',
       NOT has_schema_privilege('authenticated', 'website', 'USAGE'),
       'Re-run 001'

UNION ALL
SELECT 'RLS is on for every website table',
       bool_and(c.relrowsecurity),
       'Re-run 001'
  FROM pg_class c
  JOIN pg_namespace n ON n.oid = c.relnamespace
 WHERE n.nspname = 'website' AND c.relkind = 'r'

UNION ALL
SELECT 'no RLS policies on website tables (deny-all)',
       NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname = 'website'),
       'Someone added a policy — drop it; the server does not need one'

UNION ALL
SELECT 'bucket exists, is public, 5 MB, images only',
       EXISTS (
         SELECT 1 FROM storage.buckets
          WHERE id = 'website-location-images'
            AND public
            AND file_size_limit = 5 * 1024 * 1024
            AND allowed_mime_types @> ARRAY['image/webp']
       ),
       'Re-run 002'

UNION ALL
SELECT 'restrictive storage policy in place',
       EXISTS (
         SELECT 1 FROM pg_policies
          WHERE schemaname = 'storage' AND tablename = 'objects'
            AND policyname = 'website-location-images: server only'
            AND permissive = 'RESTRICTIVE'
       ),
       'Re-run 002';

-- For your information (not a pass/fail): the other storage policies in the
-- project. Any row whose qual / with_check does not mention a bucket_id is
-- one the restrictive policy above is protecting the website from.
SELECT policyname, cmd, roles, permissive, qual, with_check
  FROM pg_policies
 WHERE schemaname = 'storage' AND tablename = 'objects'
 ORDER BY policyname;
