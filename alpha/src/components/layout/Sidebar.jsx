import { NavLink } from 'react-router-dom'
import { Home, LayoutDashboard, Briefcase, ClipboardList, Settings, Sparkles, ChevronsLeft, ChevronsRight } from 'lucide-react'

const NAV = [
  { label: 'Home', path: '/', icon: Home, end: true, roles: ['executive', 'analyst', 'auditor', 'admin'] },
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, roles: ['executive', 'analyst', 'auditor', 'admin'] },
  { label: 'Workbench', path: '/workbench', icon: Briefcase, roles: ['analyst', 'admin'] },
  { label: 'Audit Log', path: '/audit', icon: ClipboardList, roles: ['executive', 'auditor', 'admin'] },
  { label: 'Admin Console', path: '/admin', icon: Settings, roles: ['admin'] },
]

export function Sidebar({ collapsed, onToggle, role, mobileOpen, onCloseMobile }) {
  const items = NAV.filter((item) => item.roles.includes(role))

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 flex w-60 shrink-0 flex-col border-r hairline bg-white transition-transform duration-200 ease-out md:relative md:z-auto md:translate-x-0 md:transition-[width] ${
        mobileOpen ? 'translate-x-0' : '-translate-x-full'
      } ${collapsed ? 'md:w-[68px]' : 'md:w-60'}`}
    >
      <div className={`flex h-14 items-center gap-2.5 border-b hairline ${collapsed ? 'md:justify-center md:px-0' : ''} px-4`}>
        <div className="grid h-8 w-8 shrink-0 place-items-center rounded bg-[#6366f1] text-white shadow-sm">
          <Sparkles size={17} />
        </div>
        <div className={`leading-tight ${collapsed ? 'md:hidden' : ''}`}>
          <div className="text-[15px] font-semibold tracking-tight text-slate-900">Alpha</div>
          <div className="-mt-0.5 text-[11px] text-slate-400">Ascend Capital AMC</div>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto p-3">
        <div className={`px-3 pb-1.5 text-[11px] font-medium uppercase tracking-wider text-slate-400 ${collapsed ? 'md:hidden' : ''}`}>
          Workspace
        </div>
        {items.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            title={item.label}
            onClick={onCloseMobile}
            className={({ isActive }) => [
              'group flex items-center gap-3 rounded px-3 py-2 text-sm font-medium transition-colors',
              collapsed ? 'md:justify-center md:px-0' : '',
              isActive ? 'bg-[#eef2ff] text-[#4f46e5]' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900',
            ].join(' ')}
          >
            {({ isActive }) => (
              <>
                <item.icon
                  size={17}
                  className={isActive ? 'text-[#6366f1]' : 'text-slate-400 group-hover:text-slate-600'}
                />
                <span className={collapsed ? 'md:hidden' : ''}>{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="border-t hairline p-3">
        <button
          type="button"
          onClick={onToggle}
          className="hidden w-full items-center gap-2.5 rounded px-3 py-2 text-sm font-medium text-slate-500 hover:bg-slate-50 md:flex"
        >
          {collapsed ? <ChevronsRight size={18} /> : <ChevronsLeft size={18} />}
          <span className={collapsed ? 'md:hidden' : ''}>Collapse</span>
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
