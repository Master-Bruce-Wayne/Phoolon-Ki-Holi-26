import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import ParticipationPage from './ParticipationPage'

export default function Account({ signup = false }: { signup?: boolean }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [complete, setComplete] = useState(false)
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const values = Object.fromEntries(new FormData(event.currentTarget))
    setError('')
    if (signup && values.password !== values.confirmPassword) {
      setError('Your passwords must match.')
      return
    }
    setBusy(true)
    try {
      const base = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')
      const response = await fetch(
        base + '/api/v1/user/' + (signup ? 'register' : 'login'),
        {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
          signal: AbortSignal.timeout(12000),
        },
      )
      if (!response.headers.get('content-type')?.includes('application/json'))
        throw new Error(
          'Account service is unavailable. Please try again later.',
        )
      const result = await response.json()
      if (!response.ok || !result.success)
        throw new Error(
          result.message || 'Please check your details and try again.',
        )
      setComplete(true)
    } catch (err) {
      setError(
        err instanceof TypeError ||
          (err instanceof DOMException && err.name === 'TimeoutError')
          ? 'Could not reach the account service. Please try again.'
          : err instanceof Error
            ? err.message
            : 'Please try again.',
      )
    } finally {
      setBusy(false)
    }
  }
  return (
    <ParticipationPage
      name={signup ? 'Create an account' : 'Sign in'}
      introduction={
        signup
          ? 'Register your details with the festival team.'
          : 'Sign in with your registered mobile number.'
      }
      photo={5}
    >
      {complete ? (
        <div role="status">
          <p>{signup ? 'Your account is ready.' : 'You are signed in.'}</p>
          <Link className="button" to={signup ? '/login' : '/'}>
            {signup ? 'Sign in' : 'Return home'}
          </Link>
        </div>
      ) : (
        <form className="form" onSubmit={submit}>
          {signup && (
            <>
              <label>
                Your name
                <input name="name" required autoComplete="name" />
              </label>
              <label>
                Email
                <input
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                />
              </label>
            </>
          )}
          <label>
            Mobile number
            <input
              type="tel"
              name="phone"
              required
              autoComplete="tel-national"
              pattern="[0-9]{10}"
              title="Enter a 10-digit mobile number"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              name="password"
              required
              autoComplete={signup ? 'new-password' : 'current-password'}
            />
          </label>
          {signup && (
            <label>
              Confirm password
              <input
                type="password"
                required
                name="confirmPassword"
                autoComplete="new-password"
              />
            </label>
          )}
          {error && <p role="alert">{error}</p>}
          <button disabled={busy} className="button">
            {busy ? 'Please wait…' : signup ? 'Create account' : 'Sign in'}
          </button>
          <Link className="text-link" to={signup ? '/login' : '/register'}>
            {signup ? 'Already have an account? Sign in' : 'Create an account'}
          </Link>
        </form>
      )}
    </ParticipationPage>
  )
}
