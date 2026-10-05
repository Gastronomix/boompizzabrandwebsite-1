/*
 * The admin panel's calls to /api/admin (api/admin.js). The session is an
 * HttpOnly cookie the browser sends by itself; nothing here stores a token.
 */

export interface AdminImage {
  id: string
  url: string
}

export interface AdminLocation {
  id: string
  name: string
  address: string
  city: string
  phone: string
  lat: number
  lng: number
  hours?: string
  averagePricePerPerson?: string
  menuUrl?: string
  isPublished: boolean
  sortOrder: number
  updatedAt: string
  images: AdminImage[]
}

/** The editable fields, as the form holds them. */
export interface LocationFields {
  name: string
  address: string
  city: string
  phone: string
  lat: number
  lng: number
  hours: string
  averagePricePerPerson: string
  menuUrl: string
  isPublished: boolean
}

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string
  ) {
    super(message)
  }
}

async function call<T>(method: string, path: string, body?: unknown): Promise<T> {
  let response: Response
  try {
    response = await fetch(`/api/admin/${path}`, {
      method,
      credentials: 'same-origin',
      headers: body === undefined ? { Accept: 'application/json' } : { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    throw new ApiError(0, 'Could not reach the server. Check your internet connection.')
  }
  const data = (await response.json().catch(() => ({}))) as { error?: string }
  if (!response.ok) throw new ApiError(response.status, data.error || `Request failed (${response.status})`)
  return data as T
}

export const adminApi = {
  session: () => call<{ signedIn: true; expiresAt: string }>('GET', 'session'),
  login: (pin: string) => call<{ signedIn: true }>('POST', 'login', { pin }),
  logout: () => call<{ signedOut: true }>('POST', 'logout'),
  logoutEverywhere: () => call<{ signedOut: true; sessionsEnded: number }>('POST', 'logout-all'),

  listLocations: () => call<AdminLocation[]>('GET', 'locations'),
  createLocation: (fields: LocationFields) => call<AdminLocation>('POST', 'locations', fields),
  updateLocation: (id: string, fields: Partial<LocationFields>) => call<AdminLocation>('PATCH', `locations/${id}`, fields),
  deleteLocation: (id: string) => call<{ deleted: true }>('DELETE', `locations/${id}`),
  reorderLocations: (ids: string[]) => call<{ reordered: true }>('PUT', 'locations/order', { ids }),

  deleteImage: (imageId: string) => call<AdminLocation>('DELETE', `images/${imageId}`),
  reorderImages: (locationId: string, ids: string[]) =>
    call<AdminLocation>('PUT', `locations/${locationId}/images/order`, { ids }),

  /**
   * Adds one photo: get a signed upload URL, send the file straight to
   * storage with it, then tell the server it has arrived.
   */
  async uploadImage(locationId: string, image: Blob): Promise<AdminLocation> {
    const { path, uploadUrl } = await call<{ path: string; uploadUrl: string }>(
      'POST',
      `locations/${locationId}/images/upload-url`,
      { contentType: image.type }
    )
    // The same form supabase-js sends for a Blob. Photo paths are never
    // reused, so the CDN may cache them for a year.
    const form = new FormData()
    form.append('cacheControl', '31536000')
    form.append('', image)
    let upload: Response
    try {
      upload = await fetch(uploadUrl, { method: 'PUT', body: form, headers: { 'x-upsert': 'false' } })
    } catch {
      throw new ApiError(0, 'The photo upload was interrupted. Check your internet connection.')
    }
    if (!upload.ok) {
      const detail = (await upload.json().catch(() => ({}))) as { message?: string; error?: string }
      throw new ApiError(upload.status, `The photo was not accepted by storage: ${detail.message || detail.error || upload.status}`)
    }
    return call<AdminLocation>('POST', `locations/${locationId}/images`, { path })
  },
}
