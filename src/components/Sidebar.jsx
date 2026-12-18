import { NavLink } from 'react-router-dom'
import { LionMark } from './BrandLockup'

const links = [
  { name: 'Dashboard', path: '/dashboard', icon: 'dashboard' },
  { name: 'Members', path: '/members', icon: 'members' },
  { name: 'Trainers', path: '/trainers', icon: 'trainers' },
  { name: 'Membership Plans', path: '/membership-plans', icon: 'plans' },
  { name: 'Payments', path: '/payments', icon: 'payments' },
  { name: 'Attendance', path: '/attendance', icon: 'attendance' },
  { name: 'Workout Plans', path: '/workout-plans', icon: 'workouts' },
  { name: 'Equipment', path: '/equipment', icon: 'equipment' },
  { name: 'Events', path: '/events', icon: 'events' },
  { name: 'Diet Plans', path: '/diet-plans', icon: 'diet' },
  { name: 'Trainer Schedule', path: '/trainer-schedule', icon: 'schedule' },
]

function SidebarIcon({ name }) {
  const shapes = {
    dashboard: <><rect x="3" y="3" width="8" height="8" rx="1" /><rect x="13" y="3" width="8" height="5" rx="1" /><rect x="13" y="10" width="8" height="11" rx="1" /><rect x="3" y="13" width="8" height="8" rx="1" /></>,
    members: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a6 6 0 0 1 12 0v1m2-10a3 3 0 0 0 0-5m4 15v-1a6 6 0 0 0-3.5-5.5" /></>,
    trainers: <><circle cx="12" cy="7" r="3" /><path d="M5 21v-2a7 7 0 0 1 14 0v2m-9-7 2 2 4-4" /></>,
    plans: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8 8h8m-8 4h8m-8 4h5" /></>,
    payments: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 10h18m-13 5h4" /></>,
    attendance: <><circle cx="12" cy="12" r="9" /><path d="m8 12 2.5 2.5L16 9" /></>,
    workouts: <><path d="M6 7v10m12-10v10M3 9v6m18-6v6M6 12h12" /></>,
    equipment: <><path d="M4 10v4m4-7v10m8-10v10m4-7v4M8 12h8" /></>,
    events: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 10h18m-13 5h3" /></>,
    diet: <><path d="M12 21s-8-4-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 7-8 11-8 11Z" /><path d="M12 10c0 4-2 6-5 7" /></>,
    schedule: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 10h18m3 5 2 2 4-4" /></>,
  }
  return <svg className="sidebar-icon" viewBox="0 0 24 24" aria-hidden="true">{shapes[name]}</svg>
}

function Sidebar({ isOpen, onClose, onNavigate }) {
  return <aside id="admin-sidebar" aria-hidden={!isOpen} inert={!isOpen} className={`sidebar text-white p-3 admin-sidebar ${isOpen ? 'is-open' : 'is-collapsed'}`}>
    <div className="admin-sidebar-heading"><h6 className="text-uppercase text-white-50">Workspace</h6><button type="button" className="admin-sidebar-close" aria-label="Close navigation menu" onClick={onClose}>×</button></div>
    <nav aria-label="Management modules">{links.map(link => <NavLink key={link.path} to={link.path} onClick={onNavigate} className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}><SidebarIcon name={link.icon} /><span>{link.name}</span></NavLink>)}</nav>
    <div className="sidebar-foot"><LionMark className="sidebar-foot-mark" title="Apex Fitness lion emblem" />Apex Fitness Admin</div>
  </aside>
}

export default Sidebar
