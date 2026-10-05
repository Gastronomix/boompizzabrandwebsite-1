/*
 * The list of locations: order, show/hide at a glance, delete, and the way
 * into the editor. Also the panel's header with sign-out.
 */
import React, { useCallback, useEffect, useState } from 'react'
import { adminApi, ApiError, type AdminLocation } from './adminApi'
import LocationEditor from './LocationEditor'
import { Button, ConfirmBar, Notice } from './ui'

type Editing = { mode: 'new' } | { mode: 'edit'; id: string } | null

const LocationsDashboard: React.FC<{ onSignedOut: () => void }> = ({ onSignedOut }) => {
  const [locations, setLocations] = useState<AdminLocation[] | null>(null)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [editing, setEditing] = useState<Editing>(null)
  const [flash, setFlash] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)
  const [confirmSignOutAll, setConfirmSignOutAll] = useState(false)

  /** A message for the admin; a 401 also sends them back to the PIN screen. */
  const onApiError = useCallback(
    (err: unknown) => {
      if (err instanceof ApiError && err.status === 401) onSignedOut()
      return err instanceof Error ? err.message : 'Something went wrong'
    },
    [onSignedOut]
  )

  const load = useCallback(async () => {
    setLoadError(null)
    try {
      setLocations(await adminApi.listLocations())
    } catch (err) {
      setLoadError(onApiError(err))
    }
  }, [onApiError])

  useEffect(() => {
    load()
  }, [load])

  const replace = (updated: AdminLocation) =>
    setLocations((current) => {
      if (!current) return [updated]
      const exists = current.some((l) => l.id === updated.id)
      return exists ? current.map((l) => (l.id === updated.id ? updated : l)) : [...current, updated]
    })

  const run = async (work: () => Promise<void>) => {
    setBusy(true)
    setError(null)
    setFlash(null)
    try {
      await work()
    } catch (err) {
      setError(onApiError(err))
      // A 409 means someone else changed the list; show theirs.
      if (err instanceof ApiError && err.status === 409) await load()
    } finally {
      setBusy(false)
    }
  }

  const move = (index: number, by: -1 | 1) =>
    run(async () => {
      if (!locations) return
      const next = [...locations]
      ;[next[index], next[index + by]] = [next[index + by], next[index]]
      await adminApi.reorderLocations(next.map((l) => l.id))
      setLocations(next)
    })

  const togglePublished = (location: AdminLocation) =>
    run(async () => {
      replace(await adminApi.updateLocation(location.id, { isPublished: !location.isPublished }))
    })

  const remove = (location: AdminLocation) =>
    run(async () => {
      await adminApi.deleteLocation(location.id)
      setLocations((current) => current?.filter((l) => l.id !== location.id) ?? null)
      setConfirmDelete(null)
      setFlash(`${location.name} was deleted.`)
    })

  const signOut = async (everywhere: boolean) => {
    setBusy(true)
    try {
      if (everywhere) await adminApi.logoutEverywhere()
      else await adminApi.logout()
    } catch {
      // Signed out or not, show the PIN screen: the cookie is cleared either way.
    }
    onSignedOut()
  }

  const editingLocation = editing?.mode === 'edit' ? locations?.find((l) => l.id === editing.id) ?? null : null

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
      <header className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="font-heading uppercase tracking-wide text-3xl text-[#E52413] leading-none">Boom Pizza</h1>
          <p className="text-sm text-black/60 mt-1">Locations admin</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href="/#locations"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-[10px] px-4 py-2 text-sm font-semibold text-black/70 hover:bg-black/5"
          >
            View site ↗
          </a>
          <Button variant="secondary" onClick={() => signOut(false)} disabled={busy}>
            Sign out
          </Button>
          <Button variant="ghost" onClick={() => setConfirmSignOutAll(true)} disabled={busy}>
            Sign out everywhere
          </Button>
        </div>
      </header>

      {confirmSignOutAll && (
        <div className="mb-4">
          <ConfirmBar
            message="Sign out every device that is signed in to this panel, including this one? Do this if the PIN has leaked or been changed."
            confirmLabel="Sign out everywhere"
            busy={busy}
            onConfirm={() => signOut(true)}
            onCancel={() => setConfirmSignOutAll(false)}
          />
        </div>
      )}

      {editing ? (
        <LocationEditor
          key={editing.mode === 'edit' ? editing.id : 'new'}
          location={editingLocation}
          onApiError={onApiError}
          onPhotosChanged={replace}
          onSaved={(saved, created) => {
            replace(saved)
            if (created) {
              setEditing({ mode: 'edit', id: saved.id })
              setFlash(`${saved.name} was created. Add its photos below.`)
            }
          }}
          onClose={() => {
            setEditing(null)
            setFlash(null)
          }}
        />
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <p className="text-sm text-black/60">
              {locations ? `${locations.length} location${locations.length === 1 ? '' : 's'}. ` : ''}
              The order here is the order on the website and the numbers on the map.
            </p>
            <Button onClick={() => setEditing({ mode: 'new' })} disabled={busy || !locations}>
              + Add location
            </Button>
          </div>

          {error && (
            <div className="mb-4">
              <Notice kind="error">{error}</Notice>
            </div>
          )}

          {loadError && (
            <Notice kind="error">
              {loadError}{' '}
              <button className="underline font-semibold" onClick={load}>
                Try again
              </button>
            </Notice>
          )}
          {!locations && !loadError && <p className="text-black/60">Loading locations…</p>}
          {locations?.length === 0 && (
            <Notice kind="info">No locations yet. Add the first one with “Add location”.</Notice>
          )}

          <ol className="space-y-3">
            {locations?.map((location, index) => (
              <li key={location.id} className="rounded-[14px] bg-white border border-black/10 p-3 sm:p-4">
                <div className="flex gap-3 sm:gap-4 items-center">
                  <div className="flex flex-col">
                    <Button
                      variant="ghost"
                      className="px-2 py-1"
                      aria-label={`Move ${location.name} up`}
                      disabled={busy || index === 0}
                      onClick={() => move(index, -1)}
                    >
                      ↑
                    </Button>
                    <Button
                      variant="ghost"
                      className="px-2 py-1"
                      aria-label={`Move ${location.name} down`}
                      disabled={busy || index === locations.length - 1}
                      onClick={() => move(index, 1)}
                    >
                      ↓
                    </Button>
                  </div>

                  <div className="hidden sm:block w-24 h-[72px] shrink-0 overflow-hidden rounded-[8px] bg-black/5">
                    {location.images[0] && (
                      <img src={location.images[0].url} alt="" className="w-full h-full object-cover" loading="lazy" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-black/40">{index + 1}</span>
                      <h2 className="text-lg font-bold truncate">{location.name}</h2>
                      {!location.isPublished && (
                        <span className="rounded-full bg-black/10 px-2 py-0.5 text-xs font-semibold text-black/60">Hidden</span>
                      )}
                    </div>
                    <p className="text-sm text-black/60 truncate">{location.address}</p>
                    <p className="text-xs text-black/45">
                      {location.images.length} photo{location.images.length === 1 ? '' : 's'}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 shrink-0">
                    <Button onClick={() => setEditing({ mode: 'edit', id: location.id })} disabled={busy}>
                      Edit
                    </Button>
                    <Button variant="secondary" onClick={() => togglePublished(location)} disabled={busy}>
                      {location.isPublished ? 'Hide' : 'Show'}
                    </Button>
                    <Button variant="danger" onClick={() => setConfirmDelete(location.id)} disabled={busy}>
                      Delete
                    </Button>
                  </div>
                </div>

                {confirmDelete === location.id && (
                  <div className="mt-3">
                    <ConfirmBar
                      message={
                        <>
                          Delete <strong>{location.name}</strong> and its {location.images.length} photo
                          {location.images.length === 1 ? '' : 's'}? This cannot be undone. To take it off the site for a
                          while instead, use Hide.
                        </>
                      }
                      confirmLabel="Delete for good"
                      busy={busy}
                      onConfirm={() => remove(location)}
                      onCancel={() => setConfirmDelete(null)}
                    />
                  </div>
                )}
              </li>
            ))}
          </ol>
        </>
      )}

      {flash && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-md">
          <Notice kind="success">
            <div className="flex items-start justify-between gap-3">
              <span>{flash}</span>
              <button className="font-bold" aria-label="Dismiss" onClick={() => setFlash(null)}>
                ×
              </button>
            </div>
          </Notice>
        </div>
      )}
    </div>
  )
}

export default LocationsDashboard
