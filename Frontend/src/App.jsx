
import { useState } from 'react'
import './App.css'

function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userName, setUserName] = useState('')
  const [activePage, setActivePage] = useState('Dashboard')

  const navigationItems = [
    { name: 'Dashboard', icon: '⌂' },
    { name: 'Articles', icon: '▤' },
    { name: 'Create Article', icon: '＋' },
    { name: 'My Requests', icon: '▣' },
    { name: 'User Profile', icon: '◉' }
  ]

  const handleLogin = async (e) => {
    e.preventDefault()
    setMessage('')
    setLoading(true)

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/login`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          credentials: 'include',
          body: JSON.stringify({ email, password })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Login failed')
      }

      setUserName(data.user?.name || email.split('@')[0])
      setIsLoggedIn(true)
      setActivePage('Dashboard')

    } catch (error) {
      setMessage(error.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    try {
      await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/logout`,
        {
          method: 'POST',
          credentials: 'include'
        }
      )
    } catch (error) {
      console.error('Logout error:', error)
    }

    setIsLoggedIn(false)
    setEmail('')
    setPassword('')
    setMessage('')
    setActivePage('Dashboard')
  }

  if (isLoggedIn) {
    return (
      <div className="dashboard-container">

        <aside className="dashboard-sidebar">
          <div className="dashboard-logo">
            <span className="logo-icon">K</span>
            <div>
              <strong>Knowledge Hub</strong>
              <small>WORKSPACE</small>
            </div>
          </div>

          <div className="sidebar-section">
            <p className="sidebar-label">MAIN MENU</p>

            <nav className="dashboard-nav">
              {navigationItems.map((item) => (
                <button
                  key={item.name}
                  className={
                    activePage === item.name
                      ? 'nav-item active'
                      : 'nav-item'
                  }
                  onClick={() => setActivePage(item.name)}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span>{item.name}</span>
                  {activePage === item.name && (
                    <span className="nav-indicator"></span>
                  )}
                </button>
              ))}
            </nav>
          </div>

          <div className="sidebar-bottom">
            <div className="sidebar-help">
              <span className="help-icon">?</span>
              <div>
                <strong>Need help?</strong>
                <small>Explore your workspace</small>
              </div>
            </div>

            <button className="logout-button" onClick={handleLogout}>
              <span>↪</span>
              Logout
            </button>
          </div>
        </aside>

        <main className="dashboard-main">
          <header className="dashboard-header">
            <div className="header-title">
              <p className="eyebrow">KNOWLEDGE HUB / WORKSPACE</p>
              <h2>{activePage}</h2>
            </div>

            <div className="user-badge">
              <span className="user-avatar">
                {userName.charAt(0).toUpperCase()}
              </span>
              <div className="user-details">
                <strong>{userName}</strong>
                <small>Workspace member</small>
              </div>
              <span className="user-menu-icon">⌄</span>
            </div>
          </header>

          {activePage === 'Dashboard' && (
            <section className="dashboard-content">

              <div className="welcome-card">
                <div className="welcome-text">
                  <span className="welcome-label">
                    YOUR KNOWLEDGE WORKSPACE
                  </span>

                  <h1>
                    Welcome back, <span>{userName}!</span>
                  </h1>

                  <p>
                    Discover ideas, share knowledge, and keep your team's
                    information organized in one place.
                  </p>

                  <button
                    className="welcome-button"
                    onClick={() => setActivePage('Articles')}
                  >
                    Explore Articles <span>→</span>
                  </button>
                </div>

                <div className="welcome-decoration">
                  <div className="decoration-circle circle-a"></div>
                  <div className="decoration-circle circle-b"></div>
                  <div className="decoration-book">▤</div>
                </div>
              </div>

              <div className="overview-heading">
                <div>
                  <h3>Workspace Overview</h3>
                  <p>A quick look at your knowledge workspace.</p>
                </div>
                <span className="overview-tag">OVERVIEW</span>
              </div>

              <div className="dashboard-stats">
                <div className="stat-card">
                  <div className="stat-top">
                    <span className="stat-icon articles-icon">▤</span>
                    <span className="stat-arrow">↗</span>
                  </div>
                  <p>Total Articles</p>
                  <h2>—</h2>
                  <small>Article data will appear here</small>
                </div>

                <div className="stat-card">
                  <div className="stat-top">
                    <span className="stat-icon requests-icon">▣</span>
                    <span className="stat-arrow">↗</span>
                  </div>
                  <p>My Requests</p>
                  <h2>—</h2>
                  <small>Request data will appear here</small>
                </div>

                <div className="stat-card">
                  <div className="stat-top">
                    <span className="stat-icon profile-icon">◉</span>
                    <span className="stat-arrow">↗</span>
                  </div>
                  <p>Account Status</p>
                  <h2 className="status-active">Active</h2>
                  <small>You are signed in</small>
                </div>
              </div>

              <div className="dashboard-lower">
                <div className="quick-actions-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Quick Actions</h3>
                      <p>Get things done faster.</p>
                    </div>
                  </div>

                  <div className="quick-actions">
                    <button
                      className="quick-action"
                      onClick={() => setActivePage('Articles')}
                    >
                      <span className="action-icon action-blue">▤</span>
                      <span className="action-text">
                        <strong>Browse Articles</strong>
                        <small>Explore shared knowledge</small>
                      </span>
                      <span className="action-arrow">→</span>
                    </button>

                    <button
                      className="quick-action"
                      onClick={() => setActivePage('Create Article')}
                    >
                      <span className="action-icon action-purple">＋</span>
                      <span className="action-text">
                        <strong>Create Article</strong>
                        <small>Share something useful</small>
                      </span>
                      <span className="action-arrow">→</span>
                    </button>

                    <button
                      className="quick-action"
                      onClick={() => setActivePage('My Requests')}
                    >
                      <span className="action-icon action-orange">▣</span>
                      <span className="action-text">
                        <strong>My Requests</strong>
                        <small>Check your submissions</small>
                      </span>
                      <span className="action-arrow">→</span>
                    </button>
                  </div>
                </div>

                <div className="activity-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Recent Activity</h3>
                      <p>Your latest workspace updates.</p>
                    </div>
                  </div>

                  <div className="empty-activity">
                    <span className="empty-activity-icon">◷</span>
                    <strong>No activity yet</strong>
                    <p>
                      Your recent articles and requests will appear here.
                    </p>
                  </div>
                </div>
              </div>

              <footer className="dashboard-footer">
                <span>Knowledge Hub</span>
                <span>Your knowledge. One connected space.</span>
              </footer>
            </section>
          )}

          {activePage !== 'Dashboard' && (
            <section className="dashboard-placeholder">
              <div className="placeholder-icon">✦</div>
              <span className="eyebrow">KNOWLEDGE HUB WORKSPACE</span>
              <h2>{activePage}</h2>
              <p>
                This section is ready for development. Its functionality
                will be connected to the backend in the next step.
              </p>

              <button
                className="welcome-button"
                onClick={() => setActivePage('Dashboard')}
              >
                ← Back to Dashboard
              </button>
            </section>
          )}
        </main>
      </div>
    )
  }

  return (
    <main className="login-container">
      <section className="brand-panel">
        <div className="brand-content">
          <div className="brand-logo">
            <span className="logo-icon">K</span>
            <span>Knowledge Hub</span>
          </div>

          <div className="brand-message">
            <span className="eyebrow">INTERNAL KNOWLEDGE PLATFORM</span>
            <h1>
              Knowledge is
              <br />
              better when
              <br />
              <span>shared.</span>
            </h1>
            <p>
              Your central space to create, organize and discover knowledge.
              Bring your team's ideas and information together.
            </p>
          </div>

          <div className="brand-footer">
            <span className="footer-dot"></span>
            Your knowledge. One connected space.
          </div>
        </div>

        <div className="decorative-circle circle-one"></div>
        <div className="decorative-circle circle-two"></div>
      </section>

      <section className="form-panel">
        <div className="login-box">
          <div className="mobile-logo">
            <span className="logo-icon">K</span>
            Knowledge Hub
          </div>

          <div className="form-heading">
            <span className="eyebrow">WELCOME BACK</span>
            <h2>Sign in to your account</h2>
            <p>Enter your credentials to access your workspace.</p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </div>

            <button type="submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
              {!loading && <span>→</span>}
            </button>
          </form>

          {message && (
            <p className="status-message" role="alert">
              {message}
            </p>
          )}

          <div className="register-link">
            Don't have an account?
            <button
              type="button"
              onClick={() => setMessage('Registration page is coming next.')}
            >
              Create an account
            </button>
          </div>

          <p className="security-note">
            Secure access to your organization's knowledge.
          </p>
        </div>
      </section>
    </main>
  )
}

export default App
