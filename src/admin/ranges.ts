/*
 * Opening hours and average price are stored as the text the site shows —
 * "11:00 AM - 11:00 PM", "₹200 - ₹400" — but admins pick them from lists,
 * so the format is always the same. The server checks the same format
 * (HOURS / PRICE_RANGE in api/_lib/locations.js); change both together.
 */

/** Every half hour of the day, "12:00 AM" … "11:30 PM". */
export const TIME_OPTIONS: string[] = Array.from({ length: 48 }, (_, i) => {
  const hour24 = Math.floor(i / 2)
  const minutes = i % 2 ? '30' : '00'
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12
  return `${hour12}:${minutes} ${hour24 < 12 ? 'AM' : 'PM'}`
})

/** ₹50 steps to ₹1,000, then ₹100 steps to ₹3,000. */
export const PRICE_OPTIONS: number[] = [
  ...Array.from({ length: 20 }, (_, i) => (i + 1) * 50),
  ...Array.from({ length: 20 }, (_, i) => 1100 + i * 100),
]

export const formatHours = (opens: string, closes: string) => `${opens} - ${closes}`
export const formatPrice = (from: number, to: number) => `₹${from} - ₹${to}`

/** [opens, closes] if the text is in the picker's format, else null. */
export function parseHours(text: string | undefined): [string, string] | null {
  const parts = text?.split(' - ')
  if (parts?.length !== 2 || !parts.every((part) => TIME_OPTIONS.includes(part))) return null
  return [parts[0], parts[1]]
}

/** [from, to] if the text is in the picker's format, else null. */
export function parsePrice(text: string | undefined): [number, number] | null {
  const match = /^₹(\d+) - ₹(\d+)$/.exec(text ?? '')
  if (!match) return null
  const from = Number(match[1])
  const to = Number(match[2])
  return PRICE_OPTIONS.includes(from) && PRICE_OPTIONS.includes(to) ? [from, to] : null
}
