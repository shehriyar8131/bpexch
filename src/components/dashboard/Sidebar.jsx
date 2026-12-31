import { useState } from 'react'

const mainLinks = [
  { label: 'Dashboard',        icon: 'bi-speedometer2',      active: true },
  { label: 'Users',            icon: 'bi-people-fill' },
  { label: 'Current Position', icon: 'bi-layout-text-sidebar-reverse' },
  { label: 'Reports',          icon: 'bi-bar-chart-fill' },
  { label: 'Bet Lock',         icon: 'bi-lock-fill' },
  { label: 'Star Casino',      icon: 'bi-star-fill' },
  { label: 'World Casino',     icon: 'bi-globe2' },
  { label: 'BetFair Games',    icon: 'bi-controller' },
  { label: 'Deposits',         icon: 'bi-wallet2' },
  { label: 'Withdrawals',      icon: 'bi-arrow-up-circle-fill' },
  { label: 'All Bets',         icon: 'bi-list-check' },
  { label: 'Payment Accounts', icon: 'bi-person-badge-fill' },
  { label: 'Invite Link',      icon: 'bi-link-45deg' },
]

const sports = [
  { label: 'Soccer',     icon: 'bi-dribbble' },
  { label: 'Tennis',     icon: 'bi-circle' },
  { label: 'Cricket',    icon: 'bi-trophy-fill' },
  { label: 'Horse Race', icon: 'bi-flag-fill' },
  { label: 'Greyhound',  icon: 'bi-wind' },
]

export default function Sidebar({ open }) {
  const [expandedSport, setExpandedSport] = useState(null)

  return (
    <aside className={`dash-sidebar ${open ? '' : 'is-closed'}`}>
      <nav className="dash-sidebar-nav">
        {mainLinks.map((link) => (
          <a
            key={link.label}
            href="#"
            className={`dash-nav-item${link.active ? ' is-active' : ''}`}
          >
            <i className={`bi ${link.icon} dash-nav-icon`} />
            <span className="dash-nav-label">{link.label}</span>
          </a>
        ))}

        <div className="dash-nav-divider" />

        {sports.map((sport) => (
          <div key={sport.label}>
            <button
              className="dash-nav-item dash-nav-sport-btn"
              onClick={() =>
                setExpandedSport(expandedSport === sport.label ? null : sport.label)
              }
            >
              <i className={`bi ${sport.icon} dash-nav-icon`} />
              <span className="dash-nav-label">{sport.label}</span>
              <i
                className={`bi ${
                  expandedSport === sport.label ? 'bi-chevron-up' : 'bi-chevron-right'
                } dash-nav-arrow`}
              />
            </button>
          </div>
        ))}
      </nav>

      <div className="dash-sidebar-footer">
        <i className="bi bi-chevron-double-left" />
      </div>
    </aside>
  )
}
