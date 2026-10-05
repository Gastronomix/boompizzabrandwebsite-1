/*
 * Add or edit one location. Details are saved with the Save button; photos
 * (PhotoManager) save as soon as they are added, so they appear once the
 * location itself exists — a new location is saved first, then gets photos.
 */
import React, { lazy, Suspense, useState } from 'react'
import { adminApi, type AdminLocation, type LocationFields } from './adminApi'
import { parseCoordinates } from './coordinates'
import PhotoManager from './PhotoManager'
import { HoursPicker, PricePicker } from './RangePickers'
import { Button, Field, inputClass, Notice } from './ui'

const MapPicker = lazy(() => import('./MapPicker'))

interface Props {
  location: AdminLocation | null
  onSaved: (location: AdminLocation, created: boolean) => void
  onPhotosChanged: (location: AdminLocation) => void
  onClose: () => void
  onApiError: (err: unknown) => string
}

// The form keeps coordinates as text so a half-typed number is not lost.
type Form = Omit<LocationFields, 'lat' | 'lng'> & { lat: string; lng: string }

const toForm = (location: AdminLocation | null): Form => ({
  name: location?.name ?? '',
  address: location?.address ?? '',
  city: location?.city ?? 'Bangalore',
  phone: location?.phone ?? '',
  lat: location ? String(location.lat) : '',
  lng: location ? String(location.lng) : '',
  hours: location?.hours ?? '11:00 AM - 11:00 PM',
  averagePricePerPerson: location?.averagePricePerPerson ?? '₹200 - ₹400',
  menuUrl: location?.menuUrl ?? '',
  isPublished: location?.isPublished ?? true,
})

const LocationEditor: React.FC<Props> = ({ location, onSaved, onPhotosChanged, onClose, onApiError }) => {
  const [form, setForm] = useState<Form>(() => toForm(location))
  const [paste, setPaste] = useState('')
  const [pasteMessage, setPasteMessage] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)

  const set = <K extends keyof Form>(key: K, value: Form[K]) => {
    setForm((current) => ({ ...current, [key]: value }))
    setSaved(false)
  }

  const lat = Number(form.lat)
  const lng = Number(form.lng)
  const coordinatesValid =
    form.lat.trim() !== '' && form.lng.trim() !== '' && Math.abs(lat) <= 90 && Math.abs(lng) <= 180 && !isNaN(lat) && !isNaN(lng)

  const applyPaste = (text: string) => {
    setPaste(text)
    if (!text.trim()) return setPasteMessage(null)
    const found = parseCoordinates(text)
    if (found) {
      set('lat', String(found.lat))
      set('lng', String(found.lng))
      setPasteMessage(`Found ${found.lat}, ${found.lng} — check the pin below.`)
    } else if (/goo\.gl|maps\.app/.test(text)) {
      setPasteMessage('Short links have no coordinates in them. Open the link, then copy the full address bar instead.')
    } else {
      setPasteMessage('No coordinates found in that. Try right-clicking the spot in Google Maps and copying the numbers.')
    }
  }

  const save = async (event: React.FormEvent) => {
    event.preventDefault()
    setError(null)
    if (!coordinatesValid) {
      setError('Add the location on the map: paste a Google Maps link or the coordinates.')
      return
    }
    const fields: LocationFields = { ...form, lat, lng }
    setSaving(true)
    try {
      const result = location ? await adminApi.updateLocation(location.id, fields) : await adminApi.createLocation(fields)
      setForm(toForm(result))
      setSaved(true)
      onSaved(result, !location)
    } catch (err) {
      setError(onApiError(err))
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button variant="ghost" onClick={onClose}>
          ← All locations
        </Button>
        {location && (
          <a href="/#locations" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#E52413] underline">
            View on site ↗
          </a>
        )}
      </div>

      <form onSubmit={save} className="rounded-[16px] bg-white border border-black/10 p-5 sm:p-6 space-y-5">
        <h2 className="text-2xl font-bold">{location ? `Edit ${location.name}` : 'New location'}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Name" hint="Shown as the heading, e.g. “Koramangala”.">
            <input className={inputClass} value={form.name} onChange={(e) => set('name', e.target.value)} required maxLength={120} />
          </Field>
          <Field label="Phone">
            <input className={inputClass} type="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} required maxLength={40} />
          </Field>
        </div>

        <Field label="Address">
          <textarea
            className={inputClass}
            rows={3}
            value={form.address}
            onChange={(e) => set('address', e.target.value)}
            required
            maxLength={500}
          />
        </Field>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Field label="City">
            <input className={inputClass} value={form.city} onChange={(e) => set('city', e.target.value)} maxLength={80} />
          </Field>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <HoursPicker value={form.hours} onChange={(value) => set('hours', value)} />
          <PricePicker value={form.averagePricePerPerson} onChange={(value) => set('averagePricePerPerson', value)} />
        </div>

        <Field label="Menu link" hint="The “View Menu” button opens this. Must start with https://">
          <input
            className={inputClass}
            type="url"
            value={form.menuUrl}
            onChange={(e) => set('menuUrl', e.target.value)}
            placeholder="https://"
            maxLength={2000}
          />
        </Field>

        <fieldset className="space-y-3">
          <legend className="text-sm font-semibold text-black/80 mb-1">Map position</legend>
          <Field
            label="Paste a Google Maps link or coordinates"
            hint="In Google Maps, right-click the shop and click the numbers at the top to copy them, then paste here."
          >
            <input
              className={inputClass}
              value={paste}
              onChange={(e) => applyPaste(e.target.value)}
              placeholder="12.9352, 77.6245  or  https://www.google.com/maps/place/…"
            />
          </Field>
          {pasteMessage && <p className="text-sm text-black/70">{pasteMessage}</p>}
          <div className="grid grid-cols-2 gap-4">
            <Field label="Latitude">
              <input className={inputClass} inputMode="decimal" value={form.lat} onChange={(e) => set('lat', e.target.value)} required />
            </Field>
            <Field label="Longitude">
              <input className={inputClass} inputMode="decimal" value={form.lng} onChange={(e) => set('lng', e.target.value)} required />
            </Field>
          </div>
          {coordinatesValid ? (
            <>
              <Suspense fallback={<div className="rounded-[12px] bg-black/5" style={{ height: 280 }} />}>
                <MapPicker
                  lat={lat}
                  lng={lng}
                  onMove={(a, b) => {
                    set('lat', String(a))
                    set('lng', String(b))
                  }}
                />
              </Suspense>
              <p className="text-xs text-black/55">Drag the pin, or click the map, to move it onto the shop.</p>
            </>
          ) : (
            <p className="text-sm text-black/50">The map appears once there are coordinates.</p>
          )}
        </fieldset>

        <label className="flex items-start gap-3 rounded-[10px] bg-black/[0.03] p-3 cursor-pointer">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 accent-[#E52413]"
            checked={form.isPublished}
            onChange={(e) => set('isPublished', e.target.checked)}
          />
          <span>
            <span className="block text-sm font-semibold">Show on the website</span>
            <span className="block text-xs text-black/60">
              Untick to hide this location from the site without deleting it — for an outlet that has not opened yet, or is
              closed for a while.
            </span>
          </span>
        </label>

        {error && <Notice kind="error">{error}</Notice>}
        {saved && !error && <Notice kind="success">Saved. The website shows the change within about a minute.</Notice>}

        <div className="flex flex-wrap gap-3">
          <Button type="submit" disabled={saving} className="px-6">
            {saving ? 'Saving…' : location ? 'Save changes' : 'Create location'}
          </Button>
          <Button variant="secondary" onClick={onClose} disabled={saving}>
            {saved ? 'Done' : 'Cancel'}
          </Button>
        </div>
      </form>

      <div className="rounded-[16px] bg-white border border-black/10 p-5 sm:p-6">
        {location ? (
          <PhotoManager location={location} onChange={onPhotosChanged} onApiError={onApiError} />
        ) : (
          <p className="text-sm text-black/60">Create the location first, then you can add its photos here.</p>
        )}
      </div>
    </div>
  )
}

export default LocationEditor
