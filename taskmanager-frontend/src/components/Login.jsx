import { useState } from 'react'
import { loginUser } from '../services/authService'
function Login({ onLoginSuccess, onNavigateToRegister }) {  const [email, setEmail] = useState(
'')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setMessage('')
    setError('')

    try {
      setLoading(true)

      const response = await loginUser({
        email: email.trim(),
        password,
      })

      // The backend may return the token directly or inside an object.
      const token =
        typeof response.data === 'string'
          ? response.data
          : response.data?.token

      if (!token) {
        setError('Login succeeded, but no token was received.')
        return
      }

      localStorage.setItem('token', token)
      setMessage('Login successful.')

      if (onLoginSuccess) {
        onLoginSuccess(token)
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          'Login failed. Please check your email and password.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h1>Login</h1>
        <p>Log in to manage your tasks.</p>

        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your email"
          required
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Enter your password"
          required
        />

        {error && <p className="auth-error">{error}</p>}
        {message && <p className="auth-success">{message}</p>}

        <button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
                <p>
          Don't have an account?{' '}
          <button
            type="button"
            onClick={onNavigateToRegister}
          >
            Register
          </button>
        </p>
      </form>
    </div>
  )
}

export default Login