import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { LogOut, User, LayoutDashboard, Settings, FileText, Users } from 'lucide-react'
import '../styles/Dashboard.css'

function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo">JP</div>
          <h2>Jai Project</h2>
        </div>
        
        <nav className="sidebar-nav">
          <a href="#" className="nav-item active">
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </a>
          <a href="#" className="nav-item">
            <Users size={20} />
            <span>Users</span>
          </a>
          <a href="#" className="nav-item">
            <FileText size={20} />
            <span>Reports</span>
          </a>
          <a href="#" className="nav-item">
            <Settings size={20} />
            <span>Settings</span>
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Header */}
        <header className="dashboard-header">
          <div className="header-left">
            <h1>Dashboard</h1>
          </div>
          <div className="header-right">
            <div className="user-info">
              <div className="user-avatar">
                <User size={20} />
              </div>
              <div className="user-details">
                <span className="user-name">{user?.name || user?.email || 'User'}</span>
                <span className="user-role">{user?.role || 'Administrator'}</span>
              </div>
            </div>
            <button className="logout-btn" onClick={handleLogout}>
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="dashboard-content">
          <div className="welcome-section">
            <h2>Welcome back, {user?.name || 'User'}!</h2>
            <p>Here's an overview of your ERP system.</p>
          </div>

          {/* Stats Cards */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon blue">
                <Users size={24} />
              </div>
              <div className="stat-info">
                <h3>1,234</h3>
                <p>Total Users</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon green">
                <FileText size={24} />
              </div>
              <div className="stat-info">
                <h3>567</h3>
                <p>Reports</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon purple">
                <Settings size={24} />
              </div>
              <div className="stat-info">
                <h3>89</h3>
                <p>Active Projects</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon orange">
                <LayoutDashboard size={24} />
              </div>
              <div className="stat-info">
                <h3>45</h3>
                <p>Tasks Pending</p>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="recent-section">
            <h3>Recent Activity</h3>
            <div className="activity-list">
              <div className="activity-item">
                <div className="activity-dot blue"></div>
                <div className="activity-content">
                  <p>New user registered</p>
                  <span>2 minutes ago</span>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-dot green"></div>
                <div className="activity-content">
                  <p>Report generated successfully</p>
                  <span>15 minutes ago</span>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-dot purple"></div>
                <div className="activity-content">
                  <p>Settings updated</p>
                  <span>1 hour ago</span>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-dot orange"></div>
                <div className="activity-content">
                  <p>System backup completed</p>
                  <span>3 hours ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Dashboard