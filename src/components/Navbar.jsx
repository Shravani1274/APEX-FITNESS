import { Link } from 'react-router-dom'
import { BrandLockup } from './BrandLockup'

function Navbar({ onLogout, sidebarOpen, onMenuToggle }) {
  return <nav className="navbar navbar-dark px-4 py-3 shadow-sm admin-navbar">
    <div className="d-flex align-items-center admin-navbar-primary">
      <button type="button" className="btn btn-outline-light btn-sm admin-menu-toggle me-3" onClick={onMenuToggle} aria-label={sidebarOpen ? 'Hide main menu' : 'Show main menu'} aria-expanded={sidebarOpen} aria-controls="admin-sidebar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg></button>
      <Link to="/dashboard" className="navbar-brand admin-brand" aria-label="Apex Fitness dashboard"><BrandLockup /></Link>
    </div>
    <div className="d-flex align-items-center gap-3 text-white"><span className="navbar-workspace-label">ADMIN WORKSPACE</span>
      <div className="d-flex align-items-center"><span className="fw-semibold">Admin</span></div>
      <button type="button" className="btn btn-outline-light btn-sm navbar-logout" onClick={onLogout}>Log out</button>
    </div>
  </nav>
}

export default Navbar
