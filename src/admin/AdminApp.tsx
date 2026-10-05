/*
 * /admin — where staff edit the outlets shown on the site.
 *
 * Loaded as its own chunk (see main.tsx), so visitors to the site never
 * download it. Access is checked by the server on every request; what this
 * screen decides locally only chooses which view to draw.
 */
import React, { useCallback, useEffect, useState } from 'react'
import { adminApi, ApiError } from './adminApi'
import LoginScreen from './LoginScreen'
import LocationsDashboard from './LocationsDashboard'

type SessionState = 'checking' | 'signed-out' | 'signed-in' | 'unreachable'

const AdminApp: React.FC = () => {
  const [session, setSession] = useState<SessionState>('checking')

  useEffect(() => {
    document.title = 'Admin · Boom Pizza'
    adminApi.session().then(
      () => setSession('signed-in'),
      (err: unknown) => setSession(err instanceof ApiError && err.status === 401 ? 'signed-out' : 'unreachable')
    )
  }, [])

  // Any request that comes back 401 (session expired, or ended from another
  // device) drops the admin back to the PIN screen.
  const handleSignedOut = useCallback(() => setSession('signed-out'), [])

  return (
    <div
      className="min-h-screen bg-[#faf7f5] text-black"
      style={{ fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif' }}
    >
      {session === 'checking' && <p className="p-8 text-center text-black/60">Loading…</p>}
      {session === 'unreachable' && (
        <div className="p-8 text-center text-black/70">
          <p className="mb-4">The admin server could not be reached.</p>
          <button className="underline text-[#E52413] font-semibold" onClick={() => window.location.reload()}>
            Try again
          </button>
        </div>
      )}
      {session === 'signed-out' && <LoginScreen onSignedIn={() => setSession('signed-in')} />}
      {session === 'signed-in' && <LocationsDashboard onSignedOut={handleSignedOut} />}
    </div>
  )
}

export default AdminApp
