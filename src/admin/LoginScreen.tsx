import React, { useState } from 'react'
import { adminApi, ApiError } from './adminApi'
import { Button, inputClass, Notice } from './ui'

const LoginScreen: React.FC<{ onSignedIn: () => void }> = ({ onSignedIn }) => {
  const [pin, setPin] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!pin) return
    setBusy(true)
    setError(null)
    try {
      await adminApi.login(pin)
      onSignedIn()
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Something went wrong')
      setPin('')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <form
        onSubmit={submit}
        className="w-full max-w-sm rounded-[20px] bg-white p-8 shadow-[0_8px_32px_rgba(229,36,19,0.12)] border border-[#E52413]/15"
      >
        <h1 className="font-heading uppercase tracking-wide text-3xl text-[#E52413] mb-1">Boom Pizza</h1>
        <p className="text-sm text-black/60 mb-6">Locations admin</p>

        <label htmlFor="admin-pin" className="block text-sm font-semibold text-black/80 mb-1">
          PIN
        </label>
        <input
          id="admin-pin"
          type="password"
          autoComplete="current-password"
          autoFocus
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          className={`${inputClass} mb-4 tracking-widest`}
        />

        {error && (
          <div className="mb-4">
            <Notice kind="error">{error}</Notice>
          </div>
        )}

        <Button type="submit" className="w-full py-3" disabled={busy || !pin}>
          {busy ? 'Checking…' : 'Sign in'}
        </Button>
      </form>
    </div>
  )
}

export default LoginScreen
