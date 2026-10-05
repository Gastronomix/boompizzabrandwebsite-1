/*
 * A small map with a draggable pin, so an admin can check the coordinates
 * land on the right building and nudge them if not. Lazy-loaded by the
 * editor: Leaflet is only fetched when a location is being edited.
 */
import React, { useEffect, useMemo } from 'react'
import { MapContainer, TileLayer, Marker, useMap, useMapEvents } from 'react-leaflet'
import { DivIcon } from 'leaflet'
import 'leaflet/dist/leaflet.css'

const pin = new DivIcon({
  className: '',
  html: `<svg width="32" height="42" viewBox="0 0 24 32" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0C5.4 0 0 5.4 0 12c0 9 12 20 12 20s12-11 12-20C24 5.4 18.6 0 12 0z" fill="#E52413" stroke="#fff" stroke-width="1.5"/>
    <circle cx="12" cy="12" r="4.5" fill="#fff"/></svg>`,
  iconSize: [32, 42],
  iconAnchor: [16, 42],
})

// Keeps the view on the pin when the coordinates are typed or pasted.
const FollowPin: React.FC<{ lat: number; lng: number }> = ({ lat, lng }) => {
  const map = useMap()
  useEffect(() => {
    map.setView([lat, lng], Math.max(map.getZoom(), 15), { animate: true })
  }, [map, lat, lng])
  return null
}

const ClickToMove: React.FC<{ onMove: (lat: number, lng: number) => void }> = ({ onMove }) => {
  useMapEvents({ click: (e) => onMove(e.latlng.lat, e.latlng.lng) })
  return null
}

const round = (n: number) => Math.round(n * 1e7) / 1e7

const MapPicker: React.FC<{
  lat: number
  lng: number
  onMove: (lat: number, lng: number) => void
}> = ({ lat, lng, onMove }) => {
  const handlers = useMemo(
    () => ({
      dragend: (e: { target: { getLatLng: () => { lat: number; lng: number } } }) => {
        const p = e.target.getLatLng()
        onMove(round(p.lat), round(p.lng))
      },
    }),
    [onMove]
  )

  return (
    <div className="overflow-hidden rounded-[12px] border border-black/15" style={{ height: 280 }}>
      <MapContainer center={[lat, lng]} zoom={15} style={{ height: '100%', width: '100%' }} scrollWheelZoom={false}>
        {/* Standard OpenStreetMap: street names and building outlines make it
            easy to see whether the pin is on the right shop. */}
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
          maxZoom={19}
        />
        <Marker position={[lat, lng]} icon={pin} draggable eventHandlers={handlers} />
        <FollowPin lat={lat} lng={lng} />
        <ClickToMove onMove={(a, b) => onMove(round(a), round(b))} />
      </MapContainer>
    </div>
  )
}

export default MapPicker
