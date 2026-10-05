/**
 * Reads a latitude and longitude out of whatever an admin pastes: plain
 * "12.9716, 77.5946" (what Google Maps copies when you right-click a spot),
 * or a full Google Maps link. Returns null if there is nothing usable.
 *
 * Short links (maps.app.goo.gl/…) carry no coordinates until opened, so
 * they cannot be read here; the form's hint says to open the link first.
 */
export function parseCoordinates(input: string): { lat: number; lng: number } | null {
  const text = decodeURIComponent(input.trim())
  const patterns = [
    // The place's own pin in a /maps/place/ link — more exact than the view.
    /!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/,
    // The map's centre: /@12.97,77.59,17z
    /@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/,
    // ?q=12.97,77.59 or ?ll=… or a bare pair.
    /(-?\d{1,2}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)/,
  ]
  for (const pattern of patterns) {
    const match = pattern.exec(text)
    if (!match) continue
    const lat = Number(match[1])
    const lng = Number(match[2])
    if (Math.abs(lat) <= 90 && Math.abs(lng) <= 180) return { lat, lng }
  }
  return null
}
