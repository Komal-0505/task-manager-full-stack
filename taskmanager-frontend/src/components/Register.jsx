
import { useState } from 'react'
import { registerUser, verifyOtp } from '../services/authService'

function Register({ onNavigateToLogin }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [otp, setOtp] = useState('')

  const [otpStep, setOtpStep] = useState(false)
  const [verified, setVerified] = useState(false)

  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // Handle Registration
  async function handleRegister(event) {
    event.preventDefault()
    setMessage('')
    setError('')

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    try {
      setLoading(true)

      const response = await registerUser({
        name: name.trim(),
        email: email.trim(),
        password,
      })

      setOtpStep(true)
      setMessage(
        response.data?.message ||
          response.data ||
          'Registration successful. Please check your email for the OTP.'
      )
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          'Registration failed. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  // Handle OTP Verification
  async function handleVerifyOtp(event) {
    event.preventDefault()
    setMessage('')
    setError('')

    if (!/^\d{6}$/.test(otp)) {
      setError('Please enter the 6-digit OTP.')
      return
    }

    try {
      setLoading(true)

      const response = await verifyOtp({
        email: email.trim(),
        otp,
      })

      setVerified(true)
      setMessage(
        response.data?.message ||
          response.data ||
          'Email verified successfully. You can log in next.'
      )
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          'OTP verification failed. Please check the OTP and try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      {!otpStep ? (
        <form className="auth-form" onSubmit={handleRegister}>
          <h1>Create Account</h1>
          <p>Register to start managing your tasks.</p>

          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter your full name"
            required
          />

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
            placeholder="Create a password"
            required
          />

          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            id="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            placeholder="Confirm your password"
            required
          />

          {error && <p className="auth-error">{error}</p>}
          {message && <p className="auth-success">{message}</p>}

          <button type="submit" disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>

          <p>
            Already have an account?{' '}
            <button
              type="button"
              onClick={onNavigateToLogin}
            >
              Login
            </button>
          </p>
        </form>
      ) : (
        <form className="auth-form" onSubmit={handleVerifyOtp}>
          <h1>Verify Your Email</h1>

          <p>Enter the 6-digit OTP sent to {email.trim()}.</p>

          {!verified && (
            <>
              <label htmlFor="otp">OTP</label>
              <input
                id="otp"
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={otp}
                onChange={(event) =>
                  setOtp(event.target.value.replace(/\D/g, ''))
                }
                placeholder="Enter 6-digit OTP"
                required
              />
            </>
          )}

          {error && <p className="auth-error">{error}</p>}
          {message && <p className="auth-success">{message}</p>}

          {!verified ? (
            <button type="submit" disabled={loading}>
              {loading ? 'Verifying...' : 'Verify OTP'}
            </button>
          ) : (
            <button
              type="button"
              onClick={onNavigateToLogin}
            >
              Go to Login
            </button>
          )}

          <p>
            Already have an account?{' '}
            <button
              type="button"
              onClick={onNavigateToLogin}
            >
              Login
            </button>
          </p>
        </form>
      )}
    </div>
  )
}

export default Register
