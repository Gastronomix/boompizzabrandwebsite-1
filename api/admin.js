/*
 * /api/admin/* — the /admin panel's server.
 *
 * One function for the whole group: vercel.json rewrites /api/admin/<path>
 * here as ?path=<path>, so the database pool is shared across routes and
 * the project stays well inside Vercel's function-count limits.
 *
 * Same-origin only: the panel calls its own /api, so there is no CORS, and
 * every write is checked for this site's Origin (adminAuth.requireSameOrigin).
 *
 *   POST   /api/admin/login                           { pin }        sets the session cookie
 *   POST   /api/admin/logout
 *   POST   /api/admin/logout-all                                     ends every admin session
 *   GET    /api/admin/session                                        200 if signed in, else 401
 *
 *   GET    /api/admin/locations                                      all, hidden ones included
 *   POST   /api/admin/locations                       { fields }     create
 *   PUT    /api/admin/locations/order                 { ids }        display order
 *   PATCH  /api/admin/locations/:id                   { fields }     edit
 *   DELETE /api/admin/locations/:id                                  delete, photos too
 *
 *   POST   /api/admin/locations/:id/images/upload-url { contentType } → { path, uploadUrl }
 *   POST   /api/admin/locations/:id/images            { path }       record an uploaded photo
 *   PUT    /api/admin/locations/:id/images/order      { ids }        photo order
 *   DELETE /api/admin/images/:id                                     delete a photo
 *
 * Fields: name, address, city, phone, lat, lng, hours,
 * averagePricePerPerson, menuUrl, isPublished (see _lib/locations.js).
 */
import { HttpError, jsonBody, sendError } from './_lib/http.js'
import { requireAdmin, requireSameOrigin, signIn, signOut, signOutEverywhere } from './_lib/adminAuth.js'
import {
  addImage,
  createImageUpload,
  createLocation,
  deleteImage,
  deleteLocation,
  listAllLocations,
  reorderImages,
  reorderLocations,
  updateLocation,
} from './_lib/locations.js'

/*
 * [pattern, { method → handler(req, res, params) }]. `:id` matches one path
 * segment. Checked in order, so fixed paths come before :id ones.
 * `public: true` handlers run without a session (only login and logout).
 */
const ROUTES = [
  ['login', { POST: { public: true, run: (req, res) => signIn(req, res, jsonBody(req)) } }],
  ['logout', { POST: { public: true, run: (req, res) => signOut(req, res) } }],
  ['logout-all', { POST: { public: true, run: (req, res) => signOutEverywhere(req, res) } }],
  ['session', { GET: { run: (_req, _res, _params, session) => ({ signedIn: true, expiresAt: session.expiresAt }) } }],

  ['locations', {
    GET: { run: () => listAllLocations() },
    POST: { status: 201, run: (req) => createLocation(jsonBody(req)) },
  }],
  ['locations/order', { PUT: { run: (req) => reorderLocations(jsonBody(req)) } }],
  ['locations/:id', {
    PATCH: { run: (req, _res, { id }) => updateLocation(id, jsonBody(req)) },
    DELETE: { run: (_req, _res, { id }) => deleteLocation(id) },
  }],
  ['locations/:id/images/upload-url', { POST: { run: (req, _res, { id }) => createImageUpload(id, jsonBody(req)) } }],
  ['locations/:id/images', { POST: { status: 201, run: (req, _res, { id }) => addImage(id, jsonBody(req)) } }],
  ['locations/:id/images/order', { PUT: { run: (req, _res, { id }) => reorderImages(id, jsonBody(req)) } }],
  ['images/:id', { DELETE: { run: (_req, _res, { id }) => deleteImage(id) } }],
]

function match(path) {
  const parts = path.split('/')
  for (const [pattern, methods] of ROUTES) {
    const want = pattern.split('/')
    if (want.length !== parts.length) continue
    const params = {}
    if (want.every((segment, i) => (segment.startsWith(':') ? ((params[segment.slice(1)] = parts[i]), true) : segment === parts[i]))) {
      return { methods, params }
    }
  }
  return null
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  try {
    const found = match(String(req.query?.path || '').replace(/^\/+|\/+$/g, ''))
    if (!found) throw new HttpError(404, 'Not found')
    const route = found.methods[req.method]
    if (!route) {
      res.setHeader('Allow', Object.keys(found.methods).join(', '))
      throw new HttpError(405, 'Method not allowed')
    }

    let session = null
    if (!route.public) {
      requireSameOrigin(req)
      session = await requireAdmin(req, res)
    }
    return res.status(route.status ?? 200).json(await route.run(req, res, found.params, session))
  } catch (err) {
    return sendError(res, err)
  }
}
