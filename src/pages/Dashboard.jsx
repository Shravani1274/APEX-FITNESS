import { Link, useNavigate } from 'react-router-dom'
import { useDemoRecords } from '../hooks/useDemoRecords'
import RecordsLoadNotice from '../components/RecordsLoadNotice'

const currency = value => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value)
const localDateKey = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

function MiniIcon({ name }) {
  const paths = {
    members: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a6 6 0 0 1 12 0v1m2-10a3 3 0 0 0 0-5m4 15v-1a6 6 0 0 0-3.5-5.5" /></>,
    trainers: <><circle cx="12" cy="7" r="3" /><path d="M5 21v-2a7 7 0 0 1 14 0v2m-9-7 2 2 4-4" /></>,
    revenue: <><path d="M12 3v18m5-14H9a3 3 0 0 0 0 6h6a3 3 0 0 1 0 6H6" /></>,
    attendance: <><circle cx="12" cy="12" r="9" /><path d="m8 12 2.5 2.5L16 9" /></>,
    pending: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="dashboard-icon">{paths[name]}</svg>
}

function BarChart({ data, format = value => String(value), label }) {
  const max = Math.max(...data.map(item => item.value), 1)
  const chartHeight = 170
  return <div className="dashboard-chart" role="img" aria-label={label}>
    <div className="chart-grid-lines" aria-hidden="true"><span /><span /><span /><span /></div>
    <div className="chart-bars">{data.map(item => <div className="chart-bar-column" key={item.label}>
      <span className="chart-bar-value">{format(item.value)}</span>
      <div className="chart-bar-track"><div className="chart-bar-fill" style={{ height: `${Math.max(item.value / max * chartHeight, item.value > 0 ? 7 : 0)}px` }} title={`${item.label}: ${format(item.value)}`} /></div>
      <small>{item.label}</small>
    </div>)}</div>
  </div>
}

function GrowthChart({ members }) {
  const months = Array.from({ length: 6 }, (_, index) => {
    const date = new Date()
    date.setDate(1)
    date.setMonth(date.getMonth() - 5 + index)
    return date.toLocaleDateString('en-IN', { month: 'short' })
  })
  const monthKeys = Array.from({ length: 6 }, (_, index) => {
    const date = new Date()
    date.setDate(1)
    date.setMonth(date.getMonth() - 5 + index)
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
  })
  const points = monthKeys.map(key => members.filter(member => String(member.joinDate || '').slice(0, 7) === key).length)
  const max = Math.max(...points, 1)
  const coords = points.map((value, index) => `${34 + index * 105},${166 - value / max * 120}`).join(' ')
  return <div className="growth-chart-wrap" role="img" aria-label={`Member registrations by month from ${months[0]} to ${months[5]}`}>
    <svg className="growth-chart" viewBox="0 0 600 220" preserveAspectRatio="none">
      {[40, 80, 120, 160].map(y => <line key={y} x1="25" y1={y} x2="575" y2={y} className="chart-guide" />)}
      <polyline points={coords} className="growth-line" />
      {points.map((value, index) => <circle key={index} cx={34 + index * 105} cy={166 - value / max * 120} r="4" className="growth-point"><title>{months[index]} member registrations: {value}</title></circle>)}
    </svg>
    <div className="growth-months">{months.map((month, index) => <small key={`${month}-${index}`}>{month}</small>)}</div>
  </div>
}

function MembershipDonut({ plans }) {
  const colors = ['#d6b66b', '#25231f', '#a49a83']
  const slice = plans.length ? 100 / plans.length : 0
  const stops = plans.map((_, index) => `${colors[index % colors.length]} ${index * slice}% ${(index + 1) * slice}%`).join(', ')
  return <div className="distribution-layout">
    <div className="membership-donut" style={{ background: plans.length ? `conic-gradient(${stops})` : '#e9e6de' }} role="img" aria-label={`${plans.length} membership plans`}><span><strong>{plans.length}</strong><small>PLANS</small></span></div>
    <ul className="distribution-legend">{plans.map((plan, index) => <li key={plan.id}><span className="legend-swatch" style={{ background: colors[index % colors.length] }} /><span>{plan.name}<small>{plan.duration}</small></span><strong>{currency(plan.price)}</strong></li>)}</ul>
  </div>
}

function Dashboard() {
  const navigate = useNavigate()
  const [members, , membersState] = useDemoRecords('members')
  const [trainers, , trainersState] = useDemoRecords('trainers')
  const [payments, , paymentsState] = useDemoRecords('payments')
  const [attendance, , attendanceState] = useDemoRecords('attendance')
  const [plans, , plansState] = useDemoRecords('membership-plans')
  const recordStates = [membersState, trainersState, paymentsState, attendanceState, plansState]
  const recordsLoadState = { loading: recordStates.some(state => state.loading), error: recordStates.find(state => state.error)?.error || '' }
  const today = localDateKey(new Date())
  const monthKey = today.slice(0, 7)
  const monthPayments = payments.filter(payment => payment.date.startsWith(monthKey))
  const monthlyRevenue = monthPayments.filter(payment => payment.status === 'Paid').reduce((sum, payment) => sum + Number(payment.amount), 0)
  const pendingPayments = monthPayments.filter(payment => payment.status === 'Pending').reduce((sum, payment) => sum + Number(payment.amount), 0)
  const todayAttendance = attendance.filter(record => record.date === today).length
  const recentPayments = [...payments].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3)
  const recentAttendance = [...attendance].slice(0, 3)
  const revenueBars = monthPayments.map(payment => ({ label: new Date(`${payment.date}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }), value: payment.status === 'Paid' ? Number(payment.amount) : 0 }))
  const attendanceHours = [...new Set(attendance.map(record => record.inTime.split(':')[0]))].sort().map(hour => ({ label: `${hour}:00`, value: attendance.filter(record => record.inTime.startsWith(hour)).length }))

  const metrics = [
    ['Total Members', members.length, 'Database records', 'members', '/members'],
    ['Active Members', members.filter(member => member.status === 'Active').length, 'Based on member status', 'members', '/members'],
    ['Total Trainers', trainers.length, 'Database records', 'trainers', '/trainers'],
    ['Monthly Revenue', currency(monthlyRevenue), 'Paid records this month', 'revenue', '/payments'],
    ["Today's Attendance", todayAttendance, 'Recorded check-ins today', 'attendance', '/attendance'],
    ['Pending Payments', currency(pendingPayments), 'Pending records this month', 'pending', '/payments'],
  ]

  return <div className="container-fluid p-4 apex-dashboard">
    <section className="dashboard-welcome mb-3"><div><div className="eyebrow">APEX FITNESS · ADMIN WORKSPACE</div><h1>Good to see you, Admin.</h1><p>Your operations at a glance.</p></div><div className="dashboard-date"><span>{new Intl.DateTimeFormat('en-IN', { weekday: 'long' }).format(new Date())}</span><strong>{new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date())}</strong></div></section>
    <RecordsLoadNotice state={recordsLoadState} />
    <div className="dashboard-demo-banner" role="status"><span className="demo-pulse" /> LIVE RECORDS <span>Dashboard summaries use records from the connected gym database.</span></div>
    <div className="row g-3 mb-4 dashboard-stats">{metrics.map(([title, value, note, icon, path]) => <div className="col-sm-6 col-xl-4 col-xxl-2" key={title}><Link to={path} className="card metric-card h-100"><div className="metric-top"><span>{title}</span><span className="metric-icon"><MiniIcon name={icon} /></span></div><strong className="metric-value">{value}</strong><small>{note}</small></Link></div>)}</div>

    <div className="dashboard-section-heading" id="analytics"><div><span className="eyebrow dark-eyebrow">BUSINESS OVERVIEW</span><h2>Performance analytics</h2></div><span className="demo-chart-tag">Live database records</span></div>
    <div className="row g-4 mb-4">
      <div className="col-xl-7"><section className="card analytics-card h-100"><div className="analytics-heading"><div><span className="chart-subtitle">PAID TRANSACTIONS · {new Intl.DateTimeFormat('en-IN', { month: 'long', year: 'numeric' }).format(new Date()).toUpperCase()}</span><h3>Monthly revenue</h3></div><Link to="/payments">Payments ↗</Link></div>{revenueBars.length ? <BarChart data={revenueBars} format={currency} label="Recorded paid transaction amounts in the current month" /> : <div className="dashboard-empty">No payment records for this month.</div>}</section></div>
      <div className="col-xl-5"><section className="card analytics-card h-100"><div className="analytics-heading"><div><span className="chart-subtitle">CURRENT PLANS</span><h3>Membership plans</h3></div><Link to="/membership-plans">Plans ↗</Link></div><MembershipDonut plans={plans} /></section></div>
    </div>
    <div className="row g-4 mb-4">
      <div className="col-xl-7"><section className="card analytics-card h-100"><div className="analytics-heading"><div><span className="chart-subtitle">PAST SIX MONTHS</span><h3>Member registrations</h3></div><span className="chart-caption">From join dates</span></div><GrowthChart members={members} /></section></div>
      <div className="col-xl-5"><section className="card analytics-card h-100"><div className="analytics-heading"><div><span className="chart-subtitle">RECORDED CHECK-INS</span><h3>Attendance trends</h3></div><Link to="/attendance">Attendance ↗</Link></div>{attendanceHours.length ? <BarChart data={attendanceHours} label="Recorded attendance check-ins by entry hour" /> : <div className="dashboard-empty">Attendance trends will appear when records are available.</div>}</section></div>
    </div>

    <div className="dashboard-section-heading"><div><span className="eyebrow dark-eyebrow">RECENT ACTIVITY</span><h2>Keep up with the floor</h2></div></div>
    <div className="row g-4 mb-4">
      <div className="col-xl-6"><section className="card recent-card h-100"><div className="analytics-heading"><div><span className="chart-subtitle">DATABASE MEMBER RECORDS</span><h3>Member records</h3></div><Link to="/members">View members ↗</Link></div><p className="demo-table-note">Registration dates are available in the member records.</p><div className="table-responsive"><table className="table dashboard-table"><thead><tr><th>Member</th><th>Plan</th><th>Status</th><th /></tr></thead><tbody>{members.map(member => <tr key={member.id}><td><span className="table-avatar">{member.name.split(' ').map(word => word[0]).join('')}</span>{member.name}</td><td>{member.plan || '—'}</td><td><span className={`status-pill ${member.status === 'Active' ? 'is-active' : 'is-inactive'}`}>{member.status}</span></td><td><Link to="/members" aria-label={`View ${member.name}`}>↗</Link></td></tr>)}</tbody></table></div></section></div>
      <div className="col-xl-6"><section className="card recent-card h-100"><div className="analytics-heading"><div><span className="chart-subtitle">DATABASE PAYMENT RECORDS</span><h3>Recent payments</h3></div><Link to="/payments">View payments ↗</Link></div>{recentPayments.length ? <div className="table-responsive"><table className="table dashboard-table"><thead><tr><th>Member</th><th>Date</th><th>Amount</th><th>Status</th></tr></thead><tbody>{recentPayments.map(payment => <tr key={payment.id}><td>{payment.member}</td><td>{new Date(`${payment.date}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</td><td>{currency(payment.amount)}</td><td><span className={`status-pill ${payment.status === 'Paid' ? 'is-active' : 'is-pending'}`}>{payment.status}</span></td></tr>)}</tbody></table></div> : <div className="dashboard-empty">No payment records yet.</div>}</section></div>
    </div>
    <div className="row g-4 mb-4">
      <div className="col-xl-6"><section className="card recent-card h-100"><div className="analytics-heading"><div><span className="chart-subtitle">DATABASE ATTENDANCE RECORDS</span><h3>Recent attendance</h3></div><Link to="/attendance">View attendance ↗</Link></div><div className="table-responsive"><table className="table dashboard-table"><thead><tr><th>Member</th><th>Check-in</th><th>Date</th><th>Status</th></tr></thead><tbody>{recentAttendance.map(record => <tr key={record.id}><td>{record.member}</td><td>{record.inTime}</td><td>{new Date(`${record.date}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</td><td><span className="status-pill is-active">{record.status}</span></td></tr>)}</tbody></table></div></section></div>
      <div className="col-xl-6"><section className="card recent-card h-100"><div className="analytics-heading"><div><span className="chart-subtitle">MEMBERSHIP ADMIN</span><h3>Upcoming expirations</h3></div><Link to="/membership-plans">Plans ↗</Link></div><div className="dashboard-empty expiration-empty"><span aria-hidden="true">◷</span><p>Expiry dates are not part of the selected member data.</p><Link to="/members">Review member records</Link></div></section></div>
    </div>

    <section className="card quick-actions p-4"><div className="analytics-heading"><div><span className="eyebrow dark-eyebrow">SHORTCUTS</span><h3>Quick actions</h3></div></div><div className="d-flex flex-wrap gap-2"><button type="button" className="btn btn-gold rounded-pill px-4" onClick={() => navigate('/members', { state: { openForm: true } })}>+ Add member</button><button type="button" className="btn btn-outline-dark rounded-pill px-4" onClick={() => navigate('/trainers', { state: { openForm: true } })}>+ Add trainer</button><button type="button" className="btn btn-outline-dark rounded-pill px-4" onClick={() => navigate('/payments', { state: { openForm: true } })}>Record payment</button><button type="button" className="btn btn-outline-dark rounded-pill px-4" onClick={() => navigate('/attendance', { state: { openForm: true } })}>Mark attendance</button><Link to="/dashboard#analytics" className="btn btn-outline-dark rounded-pill px-4">View reports</Link></div></section>
  </div>
}

export default Dashboard
