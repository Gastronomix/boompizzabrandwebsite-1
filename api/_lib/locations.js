/*
 * Locations and their photos: validation, queries, and the shapes sent to
 * the browser.
 *
 * Every write the admin panel makes lands here, after api/admin.js has
 * checked the session. Input is validated field by field against a fixed
 * list — nothing from the request is ever used as a column name — and the
 * database constraints in db/migrations/001 check the same rules again.
 */
import { transaction } from './db.js'
import { HttpError, isUuid } from './http.js'
import { ACCEPTED_IMAGE_TYPES, createUploadUrl, newImagePath, objectExists, publicUrl, removeObjects } from './storage.js'

// A location page with more photos than this is a gallery, not a shopfront.
const MAX_IMAGES_PER_LOCATION = 20

/* ------------------------------------------------------------------ *
 * Validation
 * ------------------------------------------------------------------ */

function text(value, label, { required, max }) {
  if (value === undefined || value === null) {
    if (required) throw new HttpError(400, `${label} is required`)
    return null
  }
  if (typeof value !== 'string') throw new HttpError(400, `${label} must be text`)
  const trimmed = value.trim()
  if (!trimmed) {
    if (required) throw new HttpError(400, `${label} is required`)
    return null
  }
  if (trimmed.length > max) throw new HttpError(400, `${label} must be at most ${max} characters`)
  return trimmed
}

function coordinate(value, label, limit) {
  const number = typeof value === 'string' && value.trim() !== '' ? Number(value) : value
  if (typeof number !== 'number' || !Number.isFinite(number) || Math.abs(number) > limit) {
    throw new HttpError(400, `${label} must be a number between -${limit} and ${limit}`)
  }
  return number
}

function webUrl(value, label) {
  const url = text(value, label, { required: false, max: 2000 })
  if (url === null) return null
  let parsed
  try {
    parsed = new URL(url)
  } catch {
    throw new HttpError(400, `${label} must be a full link starting with https://`)
  }
  // Rendered as a link on the site: never javascript: or data:.
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new HttpError(400, `${label} must be a full link starting with https://`)
  }
  return url
}

/*
 * Hours and price are picked from lists in the admin panel (src/admin/
 * ranges.ts) and stored as the text the site shows. These are the same
 * formats; change both together.
 *
 *   hours  "11:00 AM - 11:00 PM" — half-hour steps; closing earlier than
 *          opening means after midnight, so the two are not compared
 *   price  "₹200 - ₹400" — from below to
 */
const TIME = '(?:[1-9]|1[0-2]):(?:00|30) (?:AM|PM)'
const HOURS = new RegExp(`^${TIME} - ${TIME}$`)
const PRICE_RANGE = /^₹(\d{1,5}) - ₹(\d{1,5})$/

function hoursRange(value) {
  const hours = text(value, 'Hours', { required: false, max: 100 })
  if (hours === null) return null
  const [opens, closes] = hours.split(' - ')
  if (!HOURS.test(hours) || opens === closes) {
    throw new HttpError(400, 'Pick the opening and closing times from the lists')
  }
  return hours
}

function priceRange(value) {
  const price = text(value, 'Average price', { required: false, max: 60 })
  if (price === null) return null
  const match = PRICE_RANGE.exec(price)
  if (!match || Number(match[1]) >= Number(match[2])) {
    throw new HttpError(400, 'Pick the average price range from the lists')
  }
  return price
}

/*
 * body field → [column, parse]. The only columns a request can write.
 * `required` applies when creating; an update may send any subset.
 */
const FIELDS = {
  name: ['name', (v, required) => text(v, 'Name', { required, max: 120 })],
  address: ['address', (v, required) => text(v, 'Address', { required, max: 500 })],
  city: ['city', (v) => text(v, 'City', { required: false, max: 80 }) ?? 'Bangalore'],
  phone: ['phone', (v, required) => text(v, 'Phone', { required, max: 40 })],
  lat: ['lat', (v) => coordinate(v, 'Latitude', 90)],
  lng: ['lng', (v) => coordinate(v, 'Longitude', 180)],
  hours: ['hours', hoursRange],
  averagePricePerPerson: ['average_price_per_person', priceRange],
  menuUrl: ['menu_url', (v) => webUrl(v, 'Menu link')],
  isPublished: [
    'is_published',
    (v) => {
      if (typeof v !== 'boolean') throw new HttpError(400, 'Published must be true or false')
      return v
    },
  ],
}

const REQUIRED_ON_CREATE = ['name', 'address', 'phone', 'lat', 'lng']

/** { column: value } for the fields present in `body`. */
function parseFields(body, { creating }) {
  const values = {}
  for (const [field, [column, parse]] of Object.entries(FIELDS)) {
    const present = Object.prototype.hasOwnProperty.call(body, field)
    if (!present && !(creating && REQUIRED_ON_CREATE.includes(field))) continue
    values[column] = parse(body[field], creating || present)
  }
  return values
}

function requireId(value, what) {
  if (!isUuid(value)) throw new HttpError(404, `${what} not found`)
  return value
}

function requireIdList(value, what) {
  if (!Array.isArray(value) || !value.every(isUuid) || new Set(value).size !== value.length) {
    throw new HttpError(400, `Send the ${what} ids as a list, each once`)
  }
  return value
}

/* ------------------------------------------------------------------ *
 * Shapes sent to the browser
 * ------------------------------------------------------------------ */

const LIST_SQL = `
  SELECT l.*,
         coalesce(
           json_agg(json_build_object('id', i.id, 'path', i.storage_path)
                    ORDER BY i.sort_order, i.created_at)
             FILTER (WHERE i.id IS NOT NULL),
           '[]'
         ) AS images
    FROM website.locations l
    LEFT JOIN website.location_images i ON i.location_id = l.id
   WHERE ($1::uuid IS NULL OR l.id = $1)
     AND ($2::boolean IS FALSE OR l.is_published)
   GROUP BY l.id
   ORDER BY l.sort_order, l.name, l.id`

/** What the public site gets. Matches the `Store` type in src/data/stores.ts. */
const publicView = (row) => ({
  id: row.id,
  name: row.name,
  address: row.address,
  city: row.city,
  phone: row.phone,
  lat: row.lat,
  lng: row.lng,
  hours: row.hours ?? undefined,
  averagePricePerPerson: row.average_price_per_person ?? undefined,
  menuUrl: row.menu_url ?? undefined,
  images: row.images.map((image) => publicUrl(image.path)),
})

/** What the admin panel gets: the public shape plus what it needs to edit. */
const adminView = (row) => ({
  ...publicView(row),
  isPublished: row.is_published,
  sortOrder: row.sort_order,
  updatedAt: row.updated_at,
  images: row.images.map((image) => ({ id: image.id, url: publicUrl(image.path) })),
})

/* ------------------------------------------------------------------ *
 * Reads
 * ------------------------------------------------------------------ */

export async function listPublishedLocations() {
  const { rows } = await transaction((db) => db.query(LIST_SQL, [null, true]))
  return rows.map(publicView)
}

export async function listAllLocations() {
  const { rows } = await transaction((db) => db.query(LIST_SQL, [null, false]))
  return rows.map(adminView)
}

async function oneLocation(db, id) {
  const { rows } = await db.query(LIST_SQL, [id, false])
  if (!rows.length) throw new HttpError(404, 'Location not found')
  return adminView(rows[0])
}

/* ------------------------------------------------------------------ *
 * Location writes
 * ------------------------------------------------------------------ */

export async function createLocation(body) {
  const values = parseFields(body, { creating: true })
  const columns = Object.keys(values)
  return transaction(async (db) => {
    // New locations go to the end of the list.
    const { rows } = await db.query(
      `INSERT INTO website.locations (${columns.join(', ')}, sort_order)
       VALUES (${columns.map((_, i) => `$${i + 1}`).join(', ')},
               (SELECT coalesce(max(sort_order) + 1, 0) FROM website.locations))
       RETURNING id`,
      Object.values(values)
    )
    return oneLocation(db, rows[0].id)
  })
}

export async function updateLocation(id, body) {
  requireId(id, 'Location')
  const values = parseFields(body, { creating: false })
  const columns = Object.keys(values)
  if (!columns.length) throw new HttpError(400, 'Nothing to change')
  return transaction(async (db) => {
    const { rowCount } = await db.query(
      `UPDATE website.locations
          SET ${columns.map((column, i) => `${column} = $${i + 2}`).join(', ')}
        WHERE id = $1`,
      [id, ...Object.values(values)]
    )
    if (!rowCount) throw new HttpError(404, 'Location not found')
    return oneLocation(db, id)
  })
}

/** Deletes the location, its photo rows (by cascade), then its photo files. */
export async function deleteLocation(id) {
  requireId(id, 'Location')
  const paths = await transaction(async (db) => {
    const { rows } = await db.query('SELECT storage_path FROM website.location_images WHERE location_id = $1', [id])
    const { rowCount } = await db.query('DELETE FROM website.locations WHERE id = $1', [id])
    if (!rowCount) throw new HttpError(404, 'Location not found')
    return rows.map((row) => row.storage_path)
  })
  await removeObjects(paths)
  return { deleted: true }
}

/**
 * Sets the display order. The list must name every location exactly once,
 * so two admins reordering at the same time cannot leave a location with a
 * stale position — the second one is told to reload instead.
 */
export async function reorderLocations(body) {
  const ids = requireIdList(body.ids, 'location')
  return transaction(async (db) => {
    const { rows } = await db.query('SELECT id FROM website.locations FOR UPDATE')
    const existing = new Set(rows.map((row) => row.id))
    if (existing.size !== ids.length || !ids.every((id) => existing.has(id))) {
      throw new HttpError(409, 'The list of locations changed since you loaded it. Reload and try again.')
    }
    await db.query(
      `UPDATE website.locations l
          SET sort_order = o.position
         FROM unnest($1::uuid[]) WITH ORDINALITY AS o(id, position)
        WHERE l.id = o.id`,
      [ids]
    )
    return { reordered: true }
  })
}

/* ------------------------------------------------------------------ *
 * Photos
 *
 * Adding a photo is two requests around a direct upload:
 *   1. upload-url → the server picks a random path in the location's
 *      folder and returns a signed URL for exactly that path;
 *   2. the browser PUTs the file to Supabase with it;
 *   3. images → the server checks the file is really there, then records it.
 * A browser that stops after step 2 leaves an unlisted file behind, which
 * the site never shows.
 * ------------------------------------------------------------------ */

export async function createImageUpload(locationId, body) {
  requireId(locationId, 'Location')
  const contentType = body.contentType
  if (!ACCEPTED_IMAGE_TYPES.includes(contentType)) {
    throw new HttpError(400, 'Photos must be WebP, JPEG or PNG')
  }
  await transaction(async (db) => {
    const { rows } = await db.query(
      `SELECT (SELECT count(*) FROM website.location_images WHERE location_id = l.id) AS image_count
         FROM website.locations l WHERE l.id = $1`,
      [locationId]
    )
    if (!rows.length) throw new HttpError(404, 'Location not found')
    if (Number(rows[0].image_count) >= MAX_IMAGES_PER_LOCATION) {
      throw new HttpError(400, `A location can have at most ${MAX_IMAGES_PER_LOCATION} photos. Delete one first.`)
    }
  })
  const path = newImagePath(locationId, contentType)
  return { path, uploadUrl: await createUploadUrl(path) }
}

export async function addImage(locationId, body) {
  requireId(locationId, 'Location')
  const path = typeof body.path === 'string' ? body.path : ''
  // Only a path the server could have handed out for this location.
  const expected = new RegExp(`^locations/${locationId}/[0-9a-f-]{36}\\.(webp|jpg|png)$`)
  if (!expected.test(path)) throw new HttpError(400, 'That upload does not belong to this location')
  if (!(await objectExists(path))) {
    throw new HttpError(400, 'The photo did not finish uploading. Try again.')
  }
  return transaction(async (db) => {
    const { rows } = await db.query('SELECT id FROM website.locations WHERE id = $1 FOR UPDATE', [locationId])
    if (!rows.length) throw new HttpError(404, 'Location not found')
    await db.query(
      `INSERT INTO website.location_images (location_id, storage_path, sort_order)
       VALUES ($1, $2, (SELECT coalesce(max(sort_order) + 1, 0) FROM website.location_images WHERE location_id = $1))
       ON CONFLICT (storage_path) DO NOTHING`,
      [locationId, path]
    )
    return oneLocation(db, locationId)
  })
}

export async function deleteImage(imageId) {
  requireId(imageId, 'Photo')
  const deleted = await transaction(async (db) => {
    const { rows } = await db.query(
      'DELETE FROM website.location_images WHERE id = $1 RETURNING location_id, storage_path',
      [imageId]
    )
    if (!rows.length) throw new HttpError(404, 'Photo not found')
    return rows[0]
  })
  await removeObjects([deleted.storage_path])
  return transaction((db) => oneLocation(db, deleted.location_id))
}

/** Sets the photo order; the first is the one shown first. Same rule as reorderLocations. */
export async function reorderImages(locationId, body) {
  requireId(locationId, 'Location')
  const ids = requireIdList(body.ids, 'photo')
  return transaction(async (db) => {
    const { rows } = await db.query(
      'SELECT id FROM website.location_images WHERE location_id = $1 FOR UPDATE',
      [locationId]
    )
    const existing = new Set(rows.map((row) => row.id))
    if (existing.size !== ids.length || !ids.every((id) => existing.has(id))) {
      throw new HttpError(409, 'The photos changed since you loaded them. Reload and try again.')
    }
    await db.query(
      `UPDATE website.location_images i
          SET sort_order = o.position
         FROM unnest($1::uuid[]) WITH ORDINALITY AS o(id, position)
        WHERE i.id = o.id`,
      [ids]
    )
    return oneLocation(db, locationId)
  })
}
