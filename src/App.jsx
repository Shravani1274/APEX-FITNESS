import { useEffect, useState } from 'react'
import { Navigate, Outlet, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import ProtectedRoute from './components/ProtectedRoute'
import { AuthProvider, useAuth } from './context/AuthContext'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import Dashboard from './pages/Dashboard'
import Members from './pages/Members'
import Trainers from './pages/Trainers'
import MembershipPlans from './pages/MembershipPlans'
import Payments from './pages/Payments'
import Attendance from './pages/Attendance'
import WorkoutPlans from './pages/WorkoutPlans'
import Equipment from './pages/Equipment'
import Events from './pages/Events'
import DietPlans from './pages/DietPlans'
import TrainerSchedule from './pages/TrainerSchedule'

function AdminLayout() {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(() => window.matchMedia('(min-width: 1024px)').matches)
  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1024px)')
    const syncSidebarToViewport = () => setSidebarOpen(desktopQuery.matches)
    desktopQuery.addEventListener('change', syncSidebarToViewport)
    return () => desktopQuery.removeEventListener('change', syncSidebarToViewport)
  }, [])
  useEffect(() => {
    if (!sidebarOpen || window.matchMedia('(min-width: 1024px)').matches) return undefined

    const previousBodyOverflow = document.body.style.overflow
    const previousRootOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    const closeOnEscape = event => {
      if (event.key === 'Escape') setSidebarOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)

    return () => {
      document.body.style.overflow = previousBodyOverflow
      document.documentElement.style.overflow = previousRootOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [sidebarOpen])
  const handleLogout = async () => { await logout(); navigate('/login', { replace: true }) }
  return <div className="admin-shell"><Navbar onLogout={handleLogout} sidebarOpen={sidebarOpen} onMenuToggle={() => setSidebarOpen(open => !open)} /><div className="admin-layout d-flex"><Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} onNavigate={() => { if (!window.matchMedia('(min-width: 1024px)').matches) setSidebarOpen(false) }} />{sidebarOpen && <button type="button" className="admin-sidebar-backdrop" aria-label="Close navigation menu" onClick={() => setSidebarOpen(false)} />}<main className="flex-grow-1"><Outlet /></main></div></div>
}

function AppRoutes() {
  const location = useLocation()
  useEffect(() => {
    const page = location.pathname === '/' ? 'Train with intention' : location.pathname === '/login' ? 'Member access' : location.pathname.split('/').filter(Boolean).at(-1).replaceAll('-', ' ').replace(/\b\w/g, character => character.toUpperCase())
    document.title = `APEX FITNESS | ${page}`
  }, [location.pathname])
  return <Routes>
    <Route path="/" element={<LandingPage />} /><Route path="/login" element={<LoginPage />} />
    <Route element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
      <Route path="/dashboard" element={<Dashboard />} /><Route path="/members" element={<Members />} />
      <Route path="/trainers" element={<Trainers />} /><Route path="/membership-plans" element={<MembershipPlans />} />
      <Route path="/payments" element={<Payments />} /><Route path="/attendance" element={<Attendance />} />
      <Route path="/workout-plans" element={<WorkoutPlans />} /><Route path="/equipment" element={<Equipment />} />
      <Route path="/events" element={<Events />} /><Route path="/diet-plans" element={<DietPlans />} />
      <Route path="/trainer-schedule" element={<TrainerSchedule />} />
    </Route>
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
}

function App() {
  return <AuthProvider><AppRoutes /></AuthProvider>
}

export default App
