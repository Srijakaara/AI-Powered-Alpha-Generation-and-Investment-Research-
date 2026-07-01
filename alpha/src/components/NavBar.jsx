import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom'
import { Home, LayoutDashboard, Briefcase, ClipboardList, Settings, LogOut } from 'lucide-react'
import { useAuth } from '../context/useAuth'

const LINKS = [
  { to: '/', label: 'Home', end: true, Icon: Home },
  { to: '/dashboard', label: 'Dashboard', Icon: LayoutDashboard },
  { to: '/workbench', label: 'Workbench', Icon: Briefcase },
  { to: '/audit', label: 'Audit Log', Icon: ClipboardList },
  { to: '/admin', label: 'Admin Console', Icon: Settings },
]

function Brand() {
  return (
    <NavLink to="/" end className="brand">
      <img src="/kaaralogo.jpg" alt="Kaara" className="brand-logo" />
      <span className="brand-name">Alpha</span>
    </NavLink>
  )
}

function HomeBrand() {
  return (
    <NavLink to="/" end className="flex items-center gap-2">
      <img src="/ascend-alpha-logo.svg" alt="Ascend Alpha" className="h-8 w-8" />
      <span className="text-sm font-semibold tracking-tight text-slate-900">Ascend Alpha</span>
    </NavLink>
  )
}

function NavBar() {
  const { persona, logout } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  const handleSignOut = () => {
    logout()
    navigate('/')
  }

  if (pathname === '/login') {
    return null
  }

  if (isHome) {
    return (
      <nav className="h-20 sticky top-0 z-50 flex items-center justify-between border-b border-border bg-white/80 backdrop-blur-md px-4 sm:px-6 md:px-12">
        <HomeBrand />
        <div className="flex items-center gap-2 sm:gap-3">
          <a href="#pillars" className="hidden text-sm font-medium text-zinc-600 hover:text-indigo-600 sm:inline">Features</a>
          <Link
            to="/dashboard"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-indigo-600 px-3 py-2 text-sm font-semibold text-white! transition-colors hover:bg-indigo-700 sm:px-4"
          >
            <span className="hidden sm:inline">Go to </span>Dashboard
          </Link>
        </div>
      </nav>
    )
  }

  return (
    <nav className="navbar">
      <Brand />
      <div className="nav-links">
        {LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            <link.Icon size={15} className="nav-link-icon" />
            {link.label}
          </NavLink>
        ))}
        {persona ? (
          <button type="button" className="nav-auth" onClick={handleSignOut}>
            <LogOut size={15} className="nav-link-icon" />
            {persona.label.split(' ')[0]} &middot; Sign Out
          </button>
        ) : (
          <NavLink to="/login" className={({ isActive }) => `nav-auth${isActive ? ' active' : ''}`}>
            Sign In
          </NavLink>
        )}
      </div>
    </nav>
  )
}

export default NavBar
