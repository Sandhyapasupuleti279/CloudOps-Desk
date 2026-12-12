
import { useState, useEffect } from 'react'
import api from './services/api'
import './App.css'

const deployments = [
  { version: 'v2.4.1', service: 'Payment API', environment: 'Production', status: 'Successful', date: 'Dec 11, 2026' },
  { version: 'v2.4.0', service: 'Web Application', environment: 'Production', status: 'Successful', date: 'Dec 10, 2026' },
  { version: 'v1.8.2', service: 'Authentication', environment: 'Staging', status: 'Failed', date: 'Dec 09, 2026' },
]

function App() {
  const [page, setPage] = useState('Dashboard')
  const [incidents, setIncidents] = useState([])
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    title: '',
    service: '',
    severity: 'Medium',
    assignee: '',
  })

  // GET: Load incidents from MongoDB
  useEffect(() => {
    fetchIncidents()
  }, [])

  async function fetchIncidents() {
    try {
      setLoading(true)
      const response = await api.get('/incidents')

      const data = response.data.map(item => ({
        ...item,
        id: item._id,
        date: new Date(item.date).toLocaleDateString('en-US', {
          month: 'short',
          day: '2-digit',
          year: 'numeric',
        }),
      }))

      setIncidents(data)
      setError('')
    } catch (error) {
      console.error('Error fetching incidents:', error)
      setError('Unable to load incidents. Please check the backend server.')
    } finally {
      setLoading(false)
    }
  }

  const openCount = incidents.filter(item => item.status === 'Open').length
  const progressCount = incidents.filter(item => item.status === 'In Progress').length
  const resolvedCount = incidents.filter(item => item.status === 'Resolved').length

  const filteredIncidents = incidents.filter(item => {
    const matchesSearch = `${item.id} ${item.title} ${item.service}`
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesFilter = filter === 'All' || item.status === filter

    return matchesSearch && matchesFilter
  })

  // POST: Create and save a new incident
  async function createIncident(event) {
    event.preventDefault()

    try {
      const response = await api.post('/incidents', {
        title: form.title,
        service: form.service,
        severity: form.severity,
        status: 'Open',
        assignee: form.assignee || 'Unassigned',
      })

      const newIncident = {
        ...response.data,
        id: response.data._id,
        date: new Date(response.data.date).toLocaleDateString('en-US', {
          month: 'short',
          day: '2-digit',
          year: 'numeric',
        }),
      }

      setIncidents(current => [newIncident, ...current])
      setForm({
        title: '',
        service: '',
        severity: 'Medium',
        assignee: '',
      })
      setShowForm(false)
      setPage('Incidents')
      setError('')
    } catch (error) {
      console.error('Error creating incident:', error)
      alert('Unable to create incident. Please try again.')
    }
  }

  // PUT: Update incident status in MongoDB
  async function updateStatus(id, status) {
    try {
      const response = await api.put(`/incidents/${id}`, { status })

      setIncidents(current =>
        current.map(item =>
          item.id === id
            ? { ...item, status: response.data.status }
            : item
        )
      )
    } catch (error) {
      console.error('Error updating incident:', error)
      alert('Unable to update incident status.')
    }
  }

  // DELETE: Remove an incident from MongoDB
  async function deleteIncident(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this incident?'
    )

    if (!confirmDelete) return

    try {
      await api.delete(`/incidents/${id}`)

      setIncidents(current =>
        current.filter(item => item.id !== id)
      )
    } catch (error) {
      console.error('Error deleting incident:', error)
      alert('Unable to delete incident. Please try again.')
    }
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">C</div>
          <div>
            <h2>CloudOps<span>Desk</span></h2>
            <small>OPERATIONS CENTER</small>
          </div>
        </div>

        <div className="workspace">
          <span className="online-dot"></span>
          Production Workspace
          <span className="workspace-arrow">⌄</span>
        </div>

        <p className="menu-label">WORKSPACE</p>
        <nav className="navigation">
          <button
            className={page === 'Dashboard' ? 'nav-item active' : 'nav-item'}
            onClick={() => setPage('Dashboard')}
          >
            <span>▦</span> Dashboard
          </button>

          <button
            className={page === 'Incidents' ? 'nav-item active' : 'nav-item'}
            onClick={() => setPage('Incidents')}
          >
            <span>◉</span> Incidents <b>{openCount}</b>
          </button>

          <button
            className={page === 'Deployments' ? 'nav-item active' : 'nav-item'}
            onClick={() => setPage('Deployments')}
          >
            <span>⇧</span> Deployments
          </button>
        </nav>

        <p className="menu-label">SYSTEM</p>
        <div className="system-status">
          <span className="online-dot"></span>
          All systems operational
        </div>

        <div className="profile">
          <div className="avatar">S</div>
          <div>
            <strong>Sandhya Rama</strong>
            <small>Administrator</small>
          </div>
          <span className="profile-more">•••</span>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="breadcrumb">
              Workspace / <strong>{page}</strong>
            </p>
            <h1>{page === 'Dashboard' ? 'Overview' : page}</h1>
          </div>

          <div className="top-actions">
            <span className="environment">● Production</span>
            <button className="notification">♧</button>
            <div className="top-avatar">S</div>
          </div>
        </header>

        {error && <p className="empty-state">{error}</p>}

        {page === 'Dashboard' && (
          <>
            <section className="welcome-row">
              <div>
                <h2>Welcome back, Sandhya 👋</h2>
                <p>Here's what's happening with your infrastructure today.</p>
              </div>
              <button
                className="primary-button"
                onClick={() => setShowForm(true)}
              >
                + Create Incident
              </button>
            </section>

            <section className="stats-grid">
              <div className="stat-card">
                <div className="stat-heading">Total Incidents <span>◉</span></div>
                <h2>{incidents.length}</h2>
                <p>All recorded incidents</p>
              </div>

              <div className="stat-card">
                <div className="stat-heading">Open Incidents <span className="red">●</span></div>
                <h2>{openCount}</h2>
                <p>Require attention</p>
              </div>

              <div className="stat-card">
                <div className="stat-heading">In Progress <span className="yellow">◷</span></div>
                <h2>{progressCount}</h2>
                <p>Currently being handled</p>
              </div>

              <div className="stat-card">
                <div className="stat-heading">Resolved <span className="green">✓</span></div>
                <h2>{resolvedCount}</h2>
                <p>Successfully resolved</p>
              </div>
            </section>

            <section className="dashboard-grid">
              <div className="panel incidents-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Recent Incidents</h3>
                    <p>Monitor and manage your latest issues.</p>
                  </div>
                  <button className="text-button" onClick={() => setPage('Incidents')}>
                    View all →
                  </button>
                </div>

                {loading ? (
                  <p className="empty-state">Loading incidents...</p>
                ) : (
                  <IncidentTable
                    incidents={incidents.slice(0, 4)}
                    updateStatus={updateStatus}
                    deleteIncident={deleteIncident}
                  />
                )}
              </div>

              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <h3>Infrastructure Health</h3>
                    <p>Current service status</p>
                  </div>
                </div>

                {['Payment API', 'Web Application', 'MongoDB', 'Authentication'].map((service, index) => (
                  <div className="service-row" key={service}>
                    <span className="service-icon">{['↗', '▣', '◈', '♙'][index]}</span>
                    <span className="service-name">{service}</span>
                    <span className="service-health"><i></i> Operational</span>
                  </div>
                ))}

                <div className="health-footer">
                  <span className="online-dot"></span> All services operational
                </div>
              </div>
            </section>

            <section className="panel deployment-panel">
              <div className="panel-heading">
                <div>
                  <h3>Recent Deployments</h3>
                  <p>Latest application releases</p>
                </div>
                <button className="text-button" onClick={() => setPage('Deployments')}>
                  View all →
                </button>
              </div>
              <DeploymentTable />
            </section>
          </>
        )}

        {page === 'Incidents' && (
          <section className="panel full-panel">
            <div className="panel-heading">
              <div>
                <h3>Incident Management</h3>
                <p>Track, search and manage technical incidents.</p>
              </div>
              <button
                className="primary-button"
                onClick={() => setShowForm(true)}
              >
                + Create Incident
              </button>
            </div>

            <div className="filters">
              <input
                placeholder="Search incidents..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />

              <select value={filter} onChange={e => setFilter(e.target.value)}>
                <option>All</option>
                <option>Open</option>
                <option>In Progress</option>
                <option>Resolved</option>
              </select>
            </div>

            {loading ? (
              <p className="empty-state">Loading incidents...</p>
            ) : (
              <>
                <IncidentTable
                  incidents={filteredIncidents}
                  updateStatus={updateStatus}
                  deleteIncident={deleteIncident}
                />
                {filteredIncidents.length === 0 && (
                  <p className="empty-state">No incidents found.</p>
                )}
              </>
            )}
          </section>
        )}

        {page === 'Deployments' && (
          <section className="panel full-panel">
            <div className="panel-heading">
              <div>
                <h3>Deployment History</h3>
                <p>Review application releases and deployment status.</p>
              </div>
            </div>
            <DeploymentTable />
          </section>
        )}

        <footer className="footer">
          CloudOps Desk <span>•</span> Cloud Infrastructure Management
          <span className="footer-right">System status: Operational</span>
        </footer>
      </main>

      {showForm && (
        <div className="modal-overlay">
          <form className="incident-form" onSubmit={createIncident}>
            <div className="modal-heading">
              <div>
                <h2>Create New Incident</h2>
                <p>Record a new infrastructure issue.</p>
              </div>
              <button
                type="button"
                className="close-button"
                onClick={() => setShowForm(false)}
              >
                ×
              </button>
            </div>

            <label>Incident Title</label>
            <input
              required
              value={form.title}
              onChange={e => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. Production API not responding"
            />

            <label>Affected Service</label>
            <input
              required
              value={form.service}
              onChange={e => setForm({ ...form, service: e.target.value })}
              placeholder="e.g. Payment API"
            />

            <label>Severity</label>
            <select
              value={form.severity}
              onChange={e => setForm({ ...form, severity: e.target.value })}
            >
              <option>Critical</option>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>

            <label>Assign To</label>
            <input
              value={form.assignee}
              onChange={e => setForm({ ...form, assignee: e.target.value })}
              placeholder="Engineer name"
            />

            <div className="form-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
              <button type="submit" className="primary-button">
                Create Incident
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

function IncidentTable({ incidents, updateStatus, deleteIncident }) {
  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>INCIDENT</th>
            <th>SERVICE</th>
            <th>SEVERITY</th>
            <th>STATUS</th>
            <th>ASSIGNEE</th>
            <th>ACTION</th>
          </tr>
        </thead>

        <tbody>
          {incidents.map(item => (
            <tr key={item.id}>
              <td>
                <strong>{item.id}</strong>
                <small className="incident-title">{item.title}</small>
              </td>

              <td>{item.service}</td>

              <td>
                <span className={`severity ${item.severity.toLowerCase()}`}>
                  {item.severity}
                </span>
              </td>

              <td>
                <select
                  className={`status-select ${item.status.toLowerCase().replace(' ', '-')}`}
                  value={item.status}
                  onChange={e => updateStatus(item.id, e.target.value)}
                >
                  <option>Open</option>
                  <option>In Progress</option>
                  <option>Resolved</option>
                </select>
              </td>

              <td>{item.assignee}</td>

              <td>
                <button
                  type="button"
                  onClick={() => deleteIncident(item.id)}
                  style={{
                    backgroundColor: '#dc3545',
                    color: 'white',
                    border: 'none',
                    padding: '7px 12px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function DeploymentTable() {
  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>VERSION</th>
            <th>SERVICE</th>
            <th>ENVIRONMENT</th>
            <th>STATUS</th>
            <th>DATE</th>
          </tr>
        </thead>

        <tbody>
          {deployments.map(item => (
            <tr key={item.version}>
              <td><strong>{item.version}</strong></td>
              <td>{item.service}</td>
              <td>{item.environment}</td>
              <td>
                <span className={`severity ${item.status === 'Successful' ? 'resolved' : 'critical'}`}>
                  {item.status}
                </span>
              </td>
              <td>{item.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default App
