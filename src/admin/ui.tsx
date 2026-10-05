/*
 * Small building blocks the admin screens share. Plain Tailwind in the
 * site's red, but with a system font for forms: the brand fonts are display
 * faces and hard to read at input sizes.
 */
import React from 'react'

export const RED = '#E52413'

export function Button({
  variant = 'primary',
  className = '',
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'danger' | 'ghost' }) {
  const styles = {
    primary: 'bg-[#E52413] text-white hover:bg-[#c41e10] disabled:bg-[#E52413]/50',
    secondary: 'bg-white text-black border border-black/20 hover:border-black/50 disabled:opacity-50',
    danger: 'bg-white text-[#b3180b] border border-[#E52413]/40 hover:bg-[#E52413] hover:text-white disabled:opacity-50',
    ghost: 'bg-transparent text-black/70 hover:text-black hover:bg-black/5 disabled:opacity-40',
  }[variant]
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 rounded-[10px] px-4 py-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed ${styles} ${className}`}
      {...props}
    />
  )
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string
  hint?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <label className="block">
      <span className="block text-sm font-semibold text-black/80 mb-1">{label}</span>
      {children}
      {hint && <span className="block text-xs text-black/55 mt-1">{hint}</span>}
    </label>
  )
}

export const inputClass =
  'w-full rounded-[10px] border border-black/20 bg-white px-3 py-2 text-base text-black outline-none focus:border-[#E52413] focus:ring-2 focus:ring-[#E52413]/20'

export function Notice({ kind, children }: { kind: 'error' | 'success' | 'info'; children: React.ReactNode }) {
  const styles = {
    error: 'bg-[#fdecea] text-[#8a1308] border-[#E52413]/30',
    success: 'bg-[#e8f6ec] text-[#1b5e2e] border-[#2e7d43]/30',
    info: 'bg-black/[0.03] text-black/75 border-black/10',
  }[kind]
  return (
    <div role={kind === 'error' ? 'alert' : 'status'} className={`rounded-[10px] border px-4 py-3 text-sm ${styles}`}>
      {children}
    </div>
  )
}

/**
 * An in-page "are you sure?". Browser confirm() dialogs block the page and
 * look like phishing; this sits where the admin is already looking.
 */
export function ConfirmBar({
  message,
  confirmLabel,
  busy,
  onConfirm,
  onCancel,
}: {
  message: React.ReactNode
  confirmLabel: string
  busy?: boolean
  onConfirm: () => void
  onCancel: () => void
}) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-[10px] border border-[#E52413]/40 bg-[#fdecea] px-4 py-3 text-sm text-[#8a1308]">
      <span className="flex-1 min-w-[12rem]">{message}</span>
      <Button variant="secondary" onClick={onCancel} disabled={busy}>
        Cancel
      </Button>
      <Button onClick={onConfirm} disabled={busy}>
        {busy ? 'Working…' : confirmLabel}
      </Button>
    </div>
  )
}
