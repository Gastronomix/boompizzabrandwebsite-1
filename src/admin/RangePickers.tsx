/*
 * Pickers for the two "from – to" fields. Each has a "show on the site"
 * switch: unticked saves nothing, and the site leaves that line out.
 */
import React from 'react'
import { formatHours, formatPrice, parseHours, parsePrice, PRICE_OPTIONS, TIME_OPTIONS } from './ranges'
import { inputClass } from './ui'

const DEFAULT_HOURS: [string, string] = ['11:00 AM', '11:00 PM']
const DEFAULT_PRICE: [number, number] = [200, 400]

function RangeShell({
  label,
  shown,
  onShownChange,
  legacy,
  onFix,
  children,
}: {
  label: string
  shown: boolean
  onShownChange: (shown: boolean) => void
  legacy?: string
  onFix: () => void
  children: React.ReactNode
}) {
  return (
    <fieldset className="rounded-[10px] border border-black/10 p-3">
      <legend className="px-1 text-sm font-semibold text-black/80">{label}</legend>
      <label className="flex items-center gap-2 text-sm mb-2 cursor-pointer">
        <input
          type="checkbox"
          className="h-4 w-4 accent-[#E52413]"
          checked={shown}
          onChange={(e) => onShownChange(e.target.checked)}
        />
        Show on the website
      </label>
      {shown && children}
      {legacy && (
        <p className="mt-2 text-xs text-[#8a1308]">
          Currently saved as “{legacy}”, which isn’t in the standard format.{' '}
          <button type="button" className="underline font-semibold" onClick={onFix}>
            Use the range above instead
          </button>
        </p>
      )}
    </fieldset>
  )
}

export function HoursPicker({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const parsed = parseHours(value)
  const [opens, closes] = parsed ?? DEFAULT_HOURS
  const shown = value !== ''
  return (
    <RangeShell
      label="Opening hours"
      shown={shown}
      onShownChange={(show) => onChange(show ? formatHours(opens, closes) : '')}
      legacy={shown && !parsed ? value : undefined}
      onFix={() => onChange(formatHours(opens, closes))}
    >
      <div className="grid grid-cols-2 gap-2">
        <label className="block">
          <span className="block text-xs text-black/60 mb-1">Opens</span>
          <select className={inputClass} value={opens} onChange={(e) => onChange(formatHours(e.target.value, closes))}>
            {TIME_OPTIONS.map((time) => (
              <option key={time}>{time}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="block text-xs text-black/60 mb-1">Closes</span>
          <select className={inputClass} value={closes} onChange={(e) => onChange(formatHours(opens, e.target.value))}>
            {TIME_OPTIONS.map((time) => (
              <option key={time}>{time}</option>
            ))}
          </select>
        </label>
      </div>
      <p className="mt-2 text-xs text-black/55">
        Shows as “{formatHours(opens, closes)}”. A closing time earlier than opening means after midnight.
      </p>
    </RangeShell>
  )
}

export function PricePicker({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const parsed = parsePrice(value)
  const [from, to] = parsed ?? DEFAULT_PRICE
  const shown = value !== ''

  // "To" only lists prices above "From"; raising "From" past it pushes it up.
  const setFrom = (next: number) => onChange(formatPrice(next, to > next ? to : nextAbove(next)))
  const setTo = (next: number) => onChange(formatPrice(from, next))

  return (
    <RangeShell
      label="Average price per person"
      shown={shown}
      onShownChange={(show) => onChange(show ? formatPrice(from, to) : '')}
      legacy={shown && !parsed ? value : undefined}
      onFix={() => onChange(formatPrice(from, to))}
    >
      <div className="grid grid-cols-2 gap-2">
        <label className="block">
          <span className="block text-xs text-black/60 mb-1">From</span>
          <select className={inputClass} value={from} onChange={(e) => setFrom(Number(e.target.value))}>
            {PRICE_OPTIONS.slice(0, -1).map((price) => (
              <option key={price} value={price}>
                ₹{price}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="block text-xs text-black/60 mb-1">To</span>
          <select className={inputClass} value={to} onChange={(e) => setTo(Number(e.target.value))}>
            {PRICE_OPTIONS.filter((price) => price > from).map((price) => (
              <option key={price} value={price}>
                ₹{price}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="mt-2 text-xs text-black/55">Shows as “{formatPrice(from, to)} per person”.</p>
    </RangeShell>
  )
}

const nextAbove = (price: number) => PRICE_OPTIONS.find((p) => p > price) ?? price
