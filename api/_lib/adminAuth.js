/*
 * The /admin panel's sign-in: one shared PIN, checked on the server.
 *
 * THE PIN. ADMIN_PIN, a Vercel environment variable, never in the browser
 * bundle. It must be at least 8 characters: the throttle below allows at
 * most 30 wrong guesses per 15 minutes in total, so 8 digits would take
 * centuries to guess, while 4 digits would fall in under a day. Letters are
 * allowed and make it stronger still. Changing it in Vercel takes effect on
 * the next deploy; use "Sign out everywhere" in the panel to end the
 * sessions that were started with the old one.
 *
 * THE COOKIE. `__Host-bp_admin`, holding 32 random bytes:
 *   HttpOnly      no script on the page can read it, so an XSS bug cannot steal it
 *   Secure        HTTPS only (browsers treat http://localhost as secure too)
 *   SameSite=Lax  not sent on another site's POST, which with the Origin
 *                 check below is the defence against cross-site request forgery
 *   __Host-       no Domain, Path=/ — a subdomain cannot set or overwrite it
 * Only the token's SHA-256 is stored (website.admin_sessions), so a copy of
 * the table signs nobody in.
 *
 * SESSION LENGTH: 12 hours from sign-in, then enter the PIN again. Long
 * enough for a day of edits; short enough that a forgotten laptop is not
 * signed in for a week.
 */
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto'
import { isIP } from 'node:net'
import { transaction } from './db.js'
import { HttpError } from './http.js'

const COOKIE = '__Host-bp_admin'
const SESSION_MS = 12 * 60 * 60 * 1000
export const MIN_PIN_LENGTH = 8

// Throttle window and limits. See website.admin_sign_in_attempts.
const THROTTLE_WINDOW = '15 minutes'
const MAX_FAILURES_PER_IP = 5
const MAX_FAILURES_TOTAL = 30

const sha256 = (text) => createHash('sha256').update(text, 'utf8').digest()
const hashToken = (token) => sha256(token).toString('hex')

/* ------------------------------------------------------------------ *
 * Request details
 * ------------------------------------------------------------------ */

/**
 * The client's IP, or null. Vercel sets x-forwarded-for; its first entry is
 * the client. Used for the per-IP throttle only — a forged header can at
 * worst move an attacker into the global limit, which still applies.
 */
function clientIp(req) {
  const forwarded = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim()
  const ip = forwarded || req.headers['x-real-ip'] || ''
  return isIP(ip) ? ip : null
}

const userAgent = (req) => String(req.headers['user-agent'] || '').slice(0, 500) || null

function readCookie(req, name) {
  for (const part of String(req.headers.cookie || '').split(';')) {
    const i = part.indexOf('=')
    if (i > 0 && part.slice(0, i).trim() === name) return decodeURIComponent(part.slice(i + 1).trim())
  }
  return null
}

const setSessionCookie = (res, token, expiresAt) =>
  res.setHeader('Set-Cookie', `${COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Expires=${expiresAt.toUTCString()}`)

const clearSessionCookie = (res) =>
  res.setHeader('Set-Cookie', `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Expires=Thu, 01 Jan 1970 00:00:00 GMT`)

/**
 * Refuses a state-changing request from another website. Browsers send
 * Origin on every non-GET fetch, same-origin included, and a page cannot
 * forge it; so a write whose Origin is missing or is not this site's own
 * host did not come from the admin panel.
 */
export function requireSameOrigin(req) {
  if (req.method === 'GET' || req.method === 'HEAD') return
  const origin = req.headers.origin
  const host = req.headers['x-forwarded-host'] || req.headers.host
  let originHost = null
  try {
    originHost = origin ? new URL(origin).host : null
  } catch {
    // unparseable Origin: refused below
  }
  if (!originHost || !host || originHost !== host) {
    throw new HttpError(403, 'This request did not come from the admin panel')
  }
}

/* ------------------------------------------------------------------ *
 * The PIN
 * ------------------------------------------------------------------ */

function configuredPin() {
  const pin = process.env.ADMIN_PIN || ''
  if (pin.length < MIN_PIN_LENGTH) {
    // Refuse to run with a guessable PIN rather than quietly accept one.
    console.error(`ADMIN_PIN is ${pin ? 'shorter than ' + MIN_PIN_LENGTH + ' characters' : 'not set'}; /admin sign-in is disabled.`)
    throw new HttpError(503, 'The admin panel is not set up yet (ADMIN_PIN is missing or too short).')
  }
  return pin
}

/** Constant-time: comparing fixed-length digests leaks nothing about the PIN. */
const pinMatches = (given, expected) => timingSafeEqual(sha256(given), sha256(expected))

/* ------------------------------------------------------------------ *
 * Sign in and out
 * ------------------------------------------------------------------ */

export async function signIn(req, res, body) {
  requireSameOrigin(req)
  const expected = configuredPin()
  const pin = typeof body.pin === 'string' ? body.pin : ''
  if (!pin) throw new HttpError(400, 'Enter the PIN')
  if (pin.length > 200) throw new HttpError(400, 'That PIN is not right')
  const ip = clientIp(req)

  const throttled = await transaction(async (db) => {
    const { rows } = await db.query(
      `SELECT count(*) FILTER (WHERE ip_address = $1::inet) AS from_ip,
              count(*)                                     AS total
         FROM website.admin_sign_in_attempts
        WHERE NOT succeeded AND attempted_at > now() - $2::interval`,
      [ip, THROTTLE_WINDOW]
    )
    return Number(rows[0].from_ip) >= MAX_FAILURES_PER_IP || Number(rows[0].total) >= MAX_FAILURES_TOTAL
  })
  // Checked before the PIN, so a throttled guess learns nothing even if right.
  if (throttled) throw new HttpError(429, 'Too many wrong PINs. Wait 15 minutes and try again.')

  if (!pinMatches(pin, expected)) {
    await transaction((db) =>
      db.query('INSERT INTO website.admin_sign_in_attempts (ip_address, succeeded) VALUES ($1, false)', [ip])
    )
    throw new HttpError(401, 'That PIN is not right')
  }

  const token = randomBytes(32).toString('base64url')
  const expiresAt = new Date(Date.now() + SESSION_MS)
  await transaction(async (db) => {
    await db.query('INSERT INTO website.admin_sign_in_attempts (ip_address, succeeded) VALUES ($1, true)', [ip])
    await db.query(
      `INSERT INTO website.admin_sessions (token_hash, expires_at, ip_address, user_agent)
       VALUES ($1, $2, $3, $4)`,
      [hashToken(token), expiresAt.toISOString(), ip, userAgent(req)]
    )
    // Housekeeping, piggybacked on the rare successful sign-in.
    await db.query('DELETE FROM website.admin_sessions WHERE expires_at < now()')
    await db.query("DELETE FROM website.admin_sign_in_attempts WHERE attempted_at < now() - interval '1 day'")
  })

  setSessionCookie(res, token, expiresAt)
  return { signedIn: true, expiresAt: expiresAt.toISOString() }
}

/** The session's expiry if the cookie is a live session, else null. */
async function currentSession(req) {
  const token = readCookie(req, COOKIE)
  if (!token || !/^[A-Za-z0-9_-]{43}$/.test(token)) return null
  const { rows } = await transaction((db) =>
    db.query('SELECT expires_at FROM website.admin_sessions WHERE token_hash = $1 AND expires_at > now()', [
      hashToken(token),
    ])
  )
  return rows.length ? { expiresAt: rows[0].expires_at } : null
}

/**
 * The signed-in admin's session, or HttpError 401 — clearing a dead cookie
 * on the way. Every /api/admin endpoint except login starts here.
 */
export async function requireAdmin(req, res) {
  const session = await currentSession(req)
  if (session) return session
  if (readCookie(req, COOKIE)) clearSessionCookie(res)
  throw new HttpError(401, 'Enter the PIN to continue')
}

export async function signOut(req, res) {
  requireSameOrigin(req)
  const token = readCookie(req, COOKIE)
  if (token) {
    await transaction((db) => db.query('DELETE FROM website.admin_sessions WHERE token_hash = $1', [hashToken(token)]))
  }
  clearSessionCookie(res)
  return { signedOut: true }
}

/** Ends every admin session, this one included. For a leaked or changed PIN. */
export async function signOutEverywhere(req, res) {
  requireSameOrigin(req)
  await requireAdmin(req, res)
  const { rowCount } = await transaction((db) => db.query('DELETE FROM website.admin_sessions'))
  clearSessionCookie(res)
  return { signedOut: true, sessionsEnded: rowCount }
}
