import { useState } from 'react'
import toast, { Toaster } from 'react-hot-toast'
import './App.css'

const VALID_CREDENTIALS = {
  demo: 'demo123',
  admin: 'admin123',
}

function App() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loggedInUser, setLoggedInUser] = useState(null)

  function handleSubmit(e) {
    e.preventDefault()
    const name = username.trim()
    const pass = password

    if (!name || !pass) {
      toast.error('Please enter both username and password.')
      return
    }

    const expected = VALID_CREDENTIALS[name]
    if (expected !== undefined && expected === pass) {
      setLoggedInUser(name)
      setUsername('')
      setPassword('')
      return
    }

    toast.error('Wrong username or password.')
  }

  function handleLogout() {
    setLoggedInUser(null)
    setUsername('')
    setPassword('')
  }

  return (
    <>
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 4500,
          style: {
            borderRadius: '10px',
            padding: '12px 16px',
          },
          error: {
            style: {
              background: 'var(--toast-error-bg)',
              color: 'var(--toast-error-fg)',
            },
          },
        }}
      />

      <div className="app-shell">
        {loggedInUser ? (
          <div className="card success-card">
            <p className="success-greeting">Hi, {loggedInUser}</p>
            <p className="success-subtitle">You are signed in.</p>
            <button type="button" className="btn secondary" onClick={handleLogout}>
              Sign out
            </button>
          </div>
        ) : (
          <div className="card">
            <h1 className="card-title">Sign in</h1>
            <p className="card-lead">Use demo / demo123 or admin / admin123</p>

            <form className="login-form" onSubmit={handleSubmit} noValidate>
              <label className="field">
                <span className="field-label">Username</span>
                <input
                  className="input"
                  type="text"
                  name="username"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Your username"
                />
              </label>

              <label className="field">
                <span className="field-label">Password</span>
                <input
                  className="input"
                  type="password"
                  name="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Your password"
                />
              </label>

              <button type="submit" className="btn primary">
                Log in
              </button>
            </form>
          </div>
        )}
      </div>
    </>
  )
}

export default App
