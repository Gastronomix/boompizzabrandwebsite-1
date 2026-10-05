import { useEffect, useState } from 'react'

/**
 * An outlet as the public site shows it. The data lives in the database and
 * is edited at /admin; this shape is what GET /api/locations returns
 * (publicView in api/_lib/locations.js). `images` are full URLs in display
 * order.
 */
export interface Store {
  id: string
  name: string
  address: string
  city: string
  phone: string
  lat: number
  lng: number
  hours?: string
  averagePricePerPerson?: string
  images: string[]
  menuUrl?: string
}

export type StoresState =
  | { status: 'loading'; stores: Store[] }
  | { status: 'ready'; stores: Store[] }
  | { status: 'error'; stores: Store[]; retry: () => void }

// One request per page load, shared by the map on the home page and the
// #locations page, so moving between them does not fetch again.
let request: Promise<Store[]> | null = null

function fetchStores(): Promise<Store[]> {
  if (!request) {
    request = fetch('/api/locations', { headers: { Accept: 'application/json' } })
      .then(async (response) => {
        if (!response.ok) throw new Error(`GET /api/locations: ${response.status}`)
        const body = (await response.json()) as { locations: Store[] }
        return body.locations
      })
      .catch((err: unknown) => {
        request = null // let a retry try again
        throw err
      })
  }
  return request
}

/** The published outlets, fetched once and shared. */
export function useStores(): StoresState {
  const [attempt, setAttempt] = useState(0)
  const [state, setState] = useState<StoresState>({ status: 'loading', stores: [] })

  useEffect(() => {
    let cancelled = false
    setState({ status: 'loading', stores: [] })
    fetchStores().then(
      (stores) => {
        if (!cancelled) setState({ status: 'ready', stores })
      },
      (err: unknown) => {
        console.error('Could not load locations:', err)
        if (!cancelled) setState({ status: 'error', stores: [], retry: () => setAttempt((n) => n + 1) })
      }
    )
    return () => {
      cancelled = true
    }
  }, [attempt])

  return state
}
