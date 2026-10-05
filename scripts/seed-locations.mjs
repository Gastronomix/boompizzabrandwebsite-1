#!/usr/bin/env node
/*
 * One-time copy of the site's current locations into the database.
 *
 *   npm run seed:locations -- --dry-run   # show what would happen
 *   npm run seed:locations                # do it
 *
 * Reads db/seed/initial-locations.json — the nine outlets and the photos
 * the site showed before /admin existed — uploads each photo to the
 * website-location-images bucket and inserts the rows. Run it once, after
 * db/migrations/001 and 002, with the same variables as .env.example in
 * .env.local (or .env).
 *
 * SAFE TO RE-RUN. A location whose name is already in the database is
 * skipped, so a run that stopped half-way can simply be started again, and
 * running it after admins have made edits changes nothing they made. Each
 * location's photos are uploaded first and its rows written in one
 * transaction afterwards, so a failure never leaves a location half-made
 * (at worst a few unlisted files in the bucket).
 */
import { randomUUID } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const dryRun = process.argv.includes('--dry-run')

for (const file of ['.env.local', '.env']) {
  if (existsSync(join(root, file))) process.loadEnvFile(join(root, file))
}

// Imported after the env is loaded; they read it lazily, but keep it obvious.
const { transaction, closePool } = await import('../api/_lib/db.js')
const { uploadObject } = await import('../api/_lib/storage.js')

const CONTENT_TYPE = { webp: 'image/webp', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png' }

const locations = JSON.parse(readFileSync(join(root, 'db/seed/initial-locations.json'), 'utf8'))

const existing = await transaction(async (db) => {
  const { rows } = await db.query('SELECT name FROM website.locations')
  return new Set(rows.map((row) => row.name.trim().toLowerCase()))
})

let created = 0
for (const [index, location] of locations.entries()) {
  if (existing.has(location.name.trim().toLowerCase())) {
    console.log(`skip   ${location.name} (already in the database)`)
    continue
  }

  const id = randomUUID()
  const images = location.images.map((file) => {
    const ext = file.split('.').pop().toLowerCase()
    const type = CONTENT_TYPE[ext]
    if (!type) throw new Error(`${location.name}: unsupported photo type ${file}`)
    if (!existsSync(join(root, file))) throw new Error(`${location.name}: photo not found: ${file}`)
    return { file, type, path: `locations/${id}/${randomUUID()}.${ext === 'jpeg' ? 'jpg' : ext}` }
  })

  if (dryRun) {
    console.log(`would  ${location.name}: ${images.length} photo(s)`)
    continue
  }

  for (const image of images) {
    await uploadObject(image.path, readFileSync(join(root, image.file)), image.type)
  }

  await transaction(async (db) => {
    await db.query(
      `INSERT INTO website.locations
         (id, name, address, city, phone, lat, lng, hours, average_price_per_person, menu_url, sort_order)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
      [
        id, location.name, location.address, location.city ?? 'Bangalore', location.phone,
        location.lat, location.lng, location.hours ?? null, location.averagePricePerPerson ?? null,
        location.menuUrl ?? null, index,
      ]
    )
    for (const [position, image] of images.entries()) {
      await db.query(
        'INSERT INTO website.location_images (location_id, storage_path, sort_order) VALUES ($1, $2, $3)',
        [id, image.path, position]
      )
    }
  })
  created++
  console.log(`added  ${location.name}: ${images.length} photo(s)`)
}

await closePool()
console.log(dryRun ? '\nDry run — nothing was changed.' : `\nDone: ${created} location(s) added.`)
