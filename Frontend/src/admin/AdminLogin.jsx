import React, { useState } from 'react'
import './Admin.css'

const AdminLogin = () => {
  const backendBaseUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`${backendBaseUrl}/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      })
      const data = await res.json()
      if (res.ok && data?.success && data?.token) {
        localStorage.setItem('admin_token', data.token)
        window.location.assign('/admin/forms')
      } else {
        setError('Invalid credentials')
      }
    } catch (e) {
      setError('Network error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="admin-layout admin-layout--centered">
      <form onSubmit={handleSubmit} className="admin-login-card">
        <h2 className="admin-title">Admin Login</h2>
        <p className="admin-subtitle">Sign in to manage leads and portfolio projects.</p>

        <label className="admin-label">Username</label>
        <input value={username} onChange={(e) => setUsername(e.target.value)} className="admin-input" />

        <label className="admin-label">Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="admin-input" />

        {error ? <div className="admin-message admin-message--error">{error}</div> : null}

        <button type="submit" disabled={loading} className="admin-btn admin-btn--primary admin-btn--full">
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>
    </div>
  )
}

export default AdminLogin
