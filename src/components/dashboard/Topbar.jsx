export default function Topbar({ onToggle, onLogout }) {
  return (
    <header className="dash-topbar">
      <div className="dash-topbar-left">
        <button className="dash-hamburger" onClick={onToggle} aria-label="Toggle sidebar">
          <i className="bi bi-list" />
        </button>
        <span className="dash-topbar-brand">BPEXCH</span>
        <nav className="dash-topnav">
          <a href="#" className="dash-topnav-link active">Dashboard</a>
          <a href="#" className="dash-topnav-link">Users</a>
          <a href="#" className="dash-topnav-link">Reports</a>
        </nav>
      </div>
      <div className="dash-topbar-right">
        <span className="dash-user-info">
          <span className="dash-username">Iqbakpkr (Super Admin)</span>
          <span className="dash-balance">B: 0</span>
          <span className="dash-exposure">Exp: -2,025</span>
        </span>
        <button className="dash-logout-btn" onClick={onLogout}>
          <i className="bi bi-box-arrow-right" />
        </button>
      </div>
    </header>
  )
}
