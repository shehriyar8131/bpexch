export default function Topbar({ onToggle, onLogout }) {
  return (
    <header className="dash-topbar">
      <div className="dash-topbar-left">
        <button className="dash-hamburger" onClick={onToggle} aria-label="Toggle sidebar">
          <i className="bi bi-list" />
        </button>
        <span className="dash-topbar-brand">BPEXCH</span>
        <nav className="dash-topnav">
          <a href="#" className="dash-topnav-link dash-topnav-active">Dashboard</a>
          <a href="#" className="dash-topnav-link">Users</a>
          <a href="#" className="dash-topnav-link">Reports</a>
        </nav>
      </div>
      <div className="dash-topbar-right">
        <span className="dash-topbar-user">
          Iqbakpkr (Super Admin) <i className="bi bi-caret-down-fill dash-caret" />
        </span>
        <span className="dash-topbar-sep">▸</span>
        <span className="dash-topbar-stat">B: 0</span>
        <span className="dash-topbar-stat">Exp: <span className="dash-exp">-2,025</span></span>
      </div>
    </header>
  )
}
