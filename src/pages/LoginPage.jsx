import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { BrandLockup } from '../components/BrandLockup'

let initializedGoogleClientId = null
let activeGoogleCredentialHandler = null

function LoginPage() {
  const { user, loginWithGoogle } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const googleButton = useRef(null)
  const loginRequestInFlight = useRef(false)

  useEffect(() => {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID
    if (!clientId) return undefined
    let active = true
    const handleCredential = async response => {
      if (!active || !response?.credential || loginRequestInFlight.current) return
      loginRequestInFlight.current = true
      setError('')
      setSubmitting(true)
      try { await loginWithGoogle(response.credential); navigate('/dashboard', { replace: true }) }
      catch (loginError) { setError(loginError.message || 'Unable to sign in with Google. Please try again.') }
      finally { loginRequestInFlight.current = false; setSubmitting(false) }
    }
    const render = () => {
      if (!active || !googleButton.current || !window.google?.accounts?.id) return
      activeGoogleCredentialHandler = handleCredential
      if (initializedGoogleClientId !== clientId) {
        window.google.accounts.id.initialize({
          client_id: clientId,
          callback: response => activeGoogleCredentialHandler?.(response),
        })
        initializedGoogleClientId = clientId
      }
      googleButton.current.replaceChildren()
      window.google.accounts.id.renderButton(googleButton.current, { theme: 'outline', size: 'large', shape: 'pill', text: 'continue_with', width: 340 })
    }
    const script = document.querySelector('script[data-google-identity]')
    const handleScriptLoad = () => render()
    const handleScriptError = () => { if (active) setError('Google sign-in could not load. Check your connection and try again.') }
    if (window.google?.accounts?.id) render()
    else {
      script?.addEventListener('load', handleScriptLoad)
      script?.addEventListener('error', handleScriptError)
    }
    return () => {
      active = false
      script?.removeEventListener('load', handleScriptLoad)
      script?.removeEventListener('error', handleScriptError)
      if (activeGoogleCredentialHandler === handleCredential) activeGoogleCredentialHandler = null
    }
  }, [loginWithGoogle, navigate])

  if (user) return <Navigate to="/dashboard" replace />

  async function handleGoogleUnavailable() {
    setSubmitting(true)
    setError('Google Login is not configured yet. Set VITE_GOOGLE_CLIENT_ID in gym-react/.env.')
    setSubmitting(false)
  }

  return (
    <main className="login-page">
      <section className="login-visual">
        <Link className="login-brand" to="/" aria-label="Apex Fitness home"><BrandLockup /></Link>
        <div className="login-visual-copy">
          <div className="eyebrow">APEX FITNESS · ADMIN WORKSPACE</div>
          <h1>Train with<br />clear <em>purpose.</em></h1>
          <p>Manage your members, team, and daily operations from the APEX FITNESS workspace.</p>
        </div>
        <span className="login-visual-footer">STRENGTH IN EVERY DETAIL</span>
      </section>
      <section className="login-form-side">
        <Link className="login-mobile-brand" to="/" aria-label="Apex Fitness home"><BrandLockup /></Link>
        <div className="login-card">
          <Link className="back-link" to="/">← Back to home</Link>
          <div className="eyebrow dark-eyebrow mt-5">ADMIN WORKSPACE</div>
          <h2>Welcome back</h2>
          <p className="text-secondary mb-4">Sign in to continue to your dashboard.</p>
          <div>
            {error && <div className="alert alert-danger py-2" role="alert">{error}</div>}
            {import.meta.env.VITE_GOOGLE_CLIENT_ID ? <div className="d-flex justify-content-center" ref={googleButton} aria-label="Continue with Google" /> : <button className="btn btn-login-submit btn-lg w-100 rounded-pill" type="button" disabled={submitting} onClick={handleGoogleUnavailable}>Continue with Google</button>}
            {submitting && <p className="small text-secondary text-center mt-3" role="status">Signing in securely…</p>}
          </div>
        </div>
      </section>
    </main>
  )
}

export default LoginPage
