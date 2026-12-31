import { useState } from 'react'

const sports = [
  { label: 'Soccer', icon: 'bi-dribbble' },
  { label: 'Tennis', icon: 'bi-circle' },
  { label: 'Cricket', icon: 'bi-trophy' },
  { label: 'Horse Race', icon: 'bi-flag' },
  { label: 'Greyhound', icon: 'bi-wind' },
]

const mainLinks = [
  { label: 'Dashboard', icon: 'bi-speedometer2', active: true },
  { label: 'Users', icon: 'bi-people' },
  { label: 'Current Position', icon: 'bi-bar-chart-line' },
  { label: 'Reports', icon: 'bi-file-earmark-text' },
  { label: 'Bet Lock', icon: 'bi-lock' },
  { label: 'Star Casino', icon: 'bi-star' },
  { label: 'World Casino', icon: 'bi-globe' },
  { label: 'BetFair Games', icon: 'bi-controller' },
  { label: 'Deposits', icon: 'bi-wallet2' },
  { label: 'Withdrawals', icon: 'bi-cash-stack' },
  { label: 'All Bets', icon: 'bi-list-ul' },
  { label: 'Payment Accounts', icon: 'bi-credit-card' },
  { label: 'Invite Link', icon: 'bi-link-45deg' },
]

export default function Sidebar({ open }) {
  const [expandedSport, setExpandedSport] = useState(null)

  return (
    <aside className={`dash-sidebar ${open ? 'is-open' : 'is-closed'}`}>
      <nav className="dash-sidebar-nav">
        {mainLinks.map((link) => (
          <a
            key={link.label}
            href="#"
            className={`dash-nav-item ${link.active ? 'is-active' : ''}`}
          >
            <i className={`bi ${link.icon} dash-nav-icon`} />
            <span className="dash-nav-label">{link.label}</span>
          </a>
        ))}

        <div className="dash-nav-divider" />

        {sports.map((sport) => (
          <div key={sport.label}>
            <button
              className="dash-nav-item dash-nav-sport"
              onClick={() => setExpandedSport(expandedSport === sport.label ? null : sport.label)}
            >
              <i className={`bi ${sport.icon} dash-nav-icon`} />
              <span className="dash-nav-label">{sport.label}</span>
              <i className={`bi ${expandedSport === sport.label ? 'bi-chevron-up' : 'bi-chevron-right'} dash-nav-arrow`} />
            </button>
          </div>
        ))}
      </nav>

      <button className="dash-sidebar-collapse">
        <i className="bi bi-chevron-double-left" />
      </button>
    </aside>
  )
}
