/*
 * GET /api/locations — the published locations, for the public site.
 *
 * The only database read a visitor can cause, and it goes through Vercel's
 * CDN: `s-maxage=60` means the CDN asks the database at most about once a
 * minute per region however busy the site is, and an admin's edit shows up
 * within a minute. `stale-while-revalidate` keeps serving the last good
 * answer while a fresh one is fetched, so no visitor waits on Postgres.
 */
import { HttpError, sendError } from './_lib/http.js'
import { listPublishedLocations } from './_lib/locations.js'

export default async function handler(req, res) {
  try {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.setHeader('Allow', 'GET, HEAD')
      throw new HttpError(405, 'Method not allowed')
    }
    const locations = await listPublishedLocations()
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=60, stale-while-revalidate=86400')
    return res.status(200).json({ locations })
  } catch (err) {
    res.setHeader('Cache-Control', 'no-store')
    return sendError(res, err)
  }
}
