import { useEffect, useRef, useState } from 'react'
import { Button, Container, Form } from 'react-bootstrap'

import LoginField from './LoginField.jsx'
import LoginFooter from './LoginFooter.jsx'
import '../styles/login.css'

export default function LoginScreen({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [pending, setPending] = useState(false)
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(null)
  const usernameRef = useRef(null)
  const passwordRef = useRef(null)

  useEffect(() => {
    return () => clearTimeout(toastTimer.current)
  }, [])

  function showToast(message) {
    clearTimeout(toastTimer.current)
    setToast(message)
    toastTimer.current = setTimeout(() => setToast(null), 3000)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setPending(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 400))
      showToast('Coming Soon – Under Development')
    } finally {
      setPending(false)
    }
  }

  return (
    <main className="login-page d-flex flex-wrap align-items-center justify-content-center">
      <h1 className="visually-hidden">BPEXCH login</h1>

      <Container fluid className="login-limiter px-0">
        <div className="login-card mx-auto">
          <Form className="login-form" onSubmit={handleSubmit}>
            <span className="login-logo">
              <a href="/" className="login-logo-link" aria-label="BPEXCH home">
                <img src="/images/bp-logo.png" alt="BPEXCH" className="login-logo-img" />
              </a>
            </span>

            <LoginField
              id="loginUsername"
              name="username"
              icon="bi-person-fill"
              placeholder="Username"
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              maxLength={50}
              value={username}
              onChange={(value) => setUsername(value)}
              inputRef={usernameRef}
            />

            <LoginField
              id="loginPassword"
              name="password"
              icon="bi-lock-fill"
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              autoComplete="current-password"
              maxLength={64}
              value={password}
              onChange={(value) => setPassword(value)}
              inputRef={passwordRef}
              inputClassName="login-password"
              trailing={
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  className="login-eye"
                >
                  <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`} aria-hidden="true" />
                </button>
              }
            />

            <div className="d-flex flex-wrap justify-content-center w-100">
              <Button type="submit" disabled={pending} className="login-submit">
                {pending ? 'Please wait' : 'Login'}
              </Button>
            </div>

            <p className="visually-hidden" role="status" aria-live="polite">
              {toast || (pending ? 'Please wait' : '')}
            </p>
          </Form>
        </div>
      </Container>

      <div className="login-toast" role="status" aria-live="polite" aria-hidden={toast ? 'false' : 'true'}>
        <i className="bi bi-hourglass-split login-toast-icon" aria-hidden="true" />
        <span>{toast}</span>
      </div>

      <LoginFooter />
    </main>
  )
}
