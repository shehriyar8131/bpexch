import { useRef, useState } from 'react'
import { Button, Container, Form } from 'react-bootstrap'

import LoginField from './LoginField.jsx'
import LoginFooter from './LoginFooter.jsx'

const USERNAME_RE = /^[a-zA-Z0-9_]{3,20}$/
const MIN_PASSWORD = 6

export default function LoginScreen({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)
  const [pending, setPending] = useState(false)
  const usernameRef = useRef(null)
  const passwordRef = useRef(null)

  async function handleSubmit(event) {
    event.preventDefault()
    setError(null)
    setSuccess(null)

    const name = username.trim()

    if (!USERNAME_RE.test(name) || password.length < MIN_PASSWORD) {
      setError('Username/Password Incorrect.')
      return
    }

    setPending(true)
    try {
      const result = await (onLogin ? onLogin({ username: name, password }) : { error: null })
      if (result?.error) {
        setError(result.error)
        return
      }
      setSuccess('Logged in successfully.')
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setPending(false)
    }
  }

  const busyLabel = pending ? 'Please wait' : 'Login'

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
              maxLength={20}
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
                  onClick={() => setShowPassword((value) => !value)}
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
                {busyLabel}
              </Button>
            </div>

            <p className="visually-hidden" role="status" aria-live="polite">
              {pending ? 'Please wait' : ''}
            </p>

            <div className="login-form-msg">
              {error ? (
                <p className="login-form-error" role="alert">
                  {error}
                </p>
              ) : null}
              {!error && success ? (
                <p className="login-success" role="status">
                  {success}
                </p>
              ) : null}
            </div>
          </Form>
        </div>
      </Container>

      <LoginFooter />
    </main>
  )
}
