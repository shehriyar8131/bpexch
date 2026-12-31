import { useState } from 'react'
import DashboardLayout from './DashboardLayout.jsx'

const MATCHES = [
  { name: 'Abha v Al-Fateh (KSA) / Match Odds', amount: '4,193,106' },
  { name: 'AC Monza v AC Milan / Match Odds', amount: '814,350' },
  { name: 'Accrington v Shrewsbury / Match Odds', amount: '4,929,598' },
  { name: 'AFC Wimbledon v Peterborough / Match Odds', amount: '5,285,862' },
  { name: 'Airbus UK Broughton v Connahs Quay / Match Odds', amount: '638,408' },
  { name: 'Al Ahly Cairo v Petrojet / Match Odds', amount: '6,395,075' },
  { name: 'Al Nassr v Al-Hilal / Match Odds', amount: '1,543,375' },
  { name: 'Al-Ettifaq v Al-Feiha / Match Odds', amount: '6,248,217' },
  { name: 'Al-faisaly Amman U21 - Al Salt U21 / Match Odds', amount: '1,261,123' },
  { name: 'Al-Ittihad v Al-Taawoun Buraidah / Match Odds', amount: '4,429,667' },
  { name: 'Al-Kholood Club v Al-Hazm (KSA) / Match Odds', amount: '2,283,775' },
  { name: 'Ammanford AFC v Trefelin / Match Odds', amount: '3,089,175' },
  { name: 'Arsenal v Ipswich / Match Odds', amount: '6,852,336' },
  { name: 'Auckland FC v Adelaide United / Match Odds', amount: '215,450' },
  { name: 'Barnsley v Notts Co / Match Odds', amount: '747,501' },
  { name: 'Beitar Kfar Saba Shlomi - Bnei Yehud FC / Match Odds', amount: '7,207,550' },
  { name: 'Beitar Nahariya v Maccabi Nujeidat Ahmad / Match Odds', amount: '4,279,510' },
  { name: 'Birmingham v Portsmouth / Match Odds', amount: '992,339' },
  { name: 'Blackpool v Doncaster / Match Odds', amount: '1,047,621' },
  { name: 'Brentford v Chelsea / Match Odds', amount: '8,124,900' },
]

export default function DashboardPage() {
  const [search, setSearch] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)

  return (
    <DashboardLayout>
      {/* Search Users */}
      <div className="dash-section">
        <div className="dash-section-header">
          <i className="bi bi-funnel-fill me-2" />
          Search-Users
        </div>
        <div className="dash-search-row">
          <input
            type="text"
            className="dash-search-input"
            placeholder="Username"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="dash-search-btn">
            <i className="bi bi-search me-1" /> Search
          </button>
        </div>
      </div>

      {/* Sport Highlights */}
      <div className="dash-section">
        <div className="dash-highlights-header">
          <span className="dash-highlights-title">Sport Highlights</span>
          <button className="dash-refresh-btn" onClick={() => setRefreshKey((k) => k + 1)}>
            Refresh
          </button>
        </div>

        <table className="dash-table" key={refreshKey}>
          <thead>
            <tr>
              <th className="dash-th-sport">Soccer</th>
              <th className="dash-th-amount">Amount</th>
            </tr>
          </thead>
          <tbody>
            {MATCHES.map((match, i) => (
              <tr key={i} className="dash-tr">
                <td className="dash-td-link">
                  <a href="#">{match.name}</a>
                </td>
                <td className="dash-td-amount">{match.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  )
}
