import { useState } from 'react'
import DashboardLayout from './DashboardLayout.jsx'

const MATCHES = [
  { name: 'Abha v Al-Fateh (KSA) / Match Odds',                       amount: '4,193,106' },
  { name: 'AC Monza v AC Milan / Match Odds',                          amount: '814,350'   },
  { name: 'Accrington v Shrewsbury / Match Odds',                      amount: '4,929,598' },
  { name: 'AFC Wimbledon v Peterborough / Match Odds',                 amount: '5,285,862' },
  { name: 'Airbus UK Broughton v Connahs Quay / Match Odds',           amount: '638,408'   },
  { name: 'Al Ahly Cairo v Petrojet / Match Odds',                     amount: '6,395,075' },
  { name: 'Al Nassr v Al-Hilal / Match Odds',                          amount: '1,543,375' },
  { name: 'Al-Ettifaq v Al-Feiha / Match Odds',                        amount: '6,248,217' },
  { name: 'Al-faisaly Amman U21 - Al Salt U21 / Match Odds',           amount: '1,261,123' },
  { name: 'Al-Ittihad v Al-Taawoun Buraidah / Match Odds',             amount: '4,429,667' },
  { name: 'Al-Kholood Club v Al-Hazm (KSA) / Match Odds',             amount: '2,283,775' },
  { name: 'Ammanford AFC v Trefelin / Match Odds',                     amount: '3,089,175' },
  { name: 'Arsenal v Ipswich / Match Odds',                            amount: '6,852,336' },
  { name: 'Auckland FC v Adelaide United / Match Odds',                amount: '215,450'   },
  { name: 'Barnsley v Notts Co / Match Odds',                          amount: '747,501'   },
  { name: 'Beitar Kfar Saba Shlomi - Bnei Yehud FC / Match Odds',     amount: '7,207,550' },
  { name: 'Beitar Nahariya v Maccabi Nujeidat Ahmad / Match Odds',     amount: '4,279,510' },
  { name: 'Birmingham v Portsmouth / Match Odds',                      amount: '992,339'   },
  { name: 'Blackpool v Doncaster / Match Odds',                        amount: '1,047,621' },
  { name: 'Brentford v Chelsea / Match Odds',                          amount: '8,124,900' },
]

export default function DashboardPage() {
  const [search, setSearch] = useState('')

  return (
    <DashboardLayout>

      {/* ── Search-Users card ── */}
      <div className="db-card">
        <div className="db-card-head">
          <i className="bi bi-funnel-fill db-head-icon" />
          <span>Search-Users</span>
        </div>
        <div className="db-search-body">
          <input
            type="text"
            className="db-search-input"
            placeholder="Username"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="db-search-btn">
            <i className="bi bi-search" /> Search
          </button>
        </div>
      </div>

      {/* ── Sport Highlights card ── */}
      <div className="db-card">
        <div className="db-highlights-head">
          <span className="db-highlights-title">Sport Highlights</span>
          <button className="db-refresh-btn">Refresh</button>
        </div>

        <table className="db-table">
          <thead>
            <tr>
              <th className="db-th-left">Soccer</th>
              <th className="db-th-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {MATCHES.map((m, i) => (
              <tr key={i} className={i % 2 === 0 ? 'db-tr-even' : 'db-tr-odd'}>
                <td className="db-td-name"><a href="#">{m.name}</a></td>
                <td className="db-td-amount">{m.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </DashboardLayout>
  )
}
