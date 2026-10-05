/*
 * The location-photo bucket (db/migrations/002).
 *
 * The server holds the service_role key and is the only thing that writes
 * to the bucket. An admin's browser never gets a key: to upload, it asks
 * the server for a signed upload URL, which is good for one path for two
 * hours and nothing else, and sends the file straight to Supabase with it.
 * That keeps photos off Vercel's 4.5 MB request-body limit and out of this
 * function's memory.
 *
 * Reading needs no key at all: the bucket is public, so the site links to
 * the object's public URL and Supabase's CDN serves it.
 */
import { randomUUID } from 'node:crypto'
import { createClient } from '@supabase/supabase-js'

export const BUCKET = 'website-location-images'

const EXTENSION_BY_TYPE = {
  'image/webp': 'webp',
  'image/jpeg': 'jpg',
  'image/png': 'png',
}

export const ACCEPTED_IMAGE_TYPES = Object.keys(EXTENSION_BY_TYPE)

let client = null

function supabaseUrl() {
  const url = process.env.SUPABASE_URL
  if (!url) throw new Error('SUPABASE_URL is not set')
  return url.replace(/\/+$/, '')
}

function bucket() {
  if (!client) {
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY
    if (!key) throw new Error('SUPABASE_SERVICE_ROLE_KEY is not set')
    client = createClient(supabaseUrl(), key, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    })
  }
  return client.storage.from(BUCKET)
}

/**
 * A fresh object path in the location's folder. The file name is random,
 * never the uploader's: it cannot collide, cannot traverse, and — because a
 * path is never reused — the CDN can cache every photo forever.
 */
export function newImagePath(locationId, contentType) {
  const ext = EXTENSION_BY_TYPE[contentType]
  if (!ext) throw new Error(`Unsupported image type: ${contentType}`)
  return `locations/${locationId}/${randomUUID()}.${ext}`
}

/** The URL the site shows. Paths are [A-Za-z0-9/_.-] only, so no encoding. */
export const publicUrl = (path) => `${supabaseUrl()}/storage/v1/object/public/${BUCKET}/${path}`

/** A single-use URL the browser can PUT one file to, at exactly `path`. */
export async function createUploadUrl(path) {
  const { data, error } = await bucket().createSignedUploadUrl(path)
  if (error) throw new Error(`Could not create an upload URL: ${error.message}`)
  return data.signedUrl
}

/** Uploads bytes from the server itself. Only the seed script does this. */
export async function uploadObject(path, bytes, contentType) {
  const { error } = await bucket().upload(path, bytes, { contentType, cacheControl: '31536000', upsert: false })
  if (error) throw new Error(`Could not upload ${path}: ${error.message}`)
}

/** Whether an object is in the bucket — i.e. the browser's upload landed. */
export async function objectExists(path) {
  // A missing object comes back as { data: false, error }; anything worse
  // than "not found" throws.
  const { data } = await bucket().exists(path)
  return data === true
}

/**
 * Deletes objects. Best-effort by design: it runs after the database rows
 * are gone, and a leftover file costs a few hundred KB, while failing the
 * request would leave the admin looking at a photo they already deleted.
 */
export async function removeObjects(paths) {
  if (!paths.length) return
  const { error } = await bucket().remove(paths)
  if (error) console.error(`Could not delete ${paths.length} photo(s) from storage:`, error.message, paths)
}
