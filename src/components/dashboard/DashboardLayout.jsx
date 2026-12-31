import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from './Sidebar.jsx'
import Topbar from './Topbar.jsx'
import '../../styles/dashboard.css'

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const navigate = useNavigate()

  function handleLogout() {
    navigate('/User/Login')
  }

  return (
    <div className="dash-root">
      <Topbar onToggle={() => setSidebarOpen((v) => !v)} onLogout={handleLogout} />
      <div className="dash-body">
        <Sidebar open={sidebarOpen} />
        <main className="dash-main">
          <div className="dash-content">{children}</div>
        </main>
      </div>
    </div>
  )
}
