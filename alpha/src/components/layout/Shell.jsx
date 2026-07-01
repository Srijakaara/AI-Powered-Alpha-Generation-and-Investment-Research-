import { useState } from 'react'
import { useAuth } from '../../context/useAuth'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'

export function Shell({ children }) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { persona } = useAuth()

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#fafafb]">
      <div className="flex min-h-0 flex-1">
        {mobileOpen && (
          <div
            className="fixed inset-0 z-30 bg-slate-900/40 md:hidden"
            onClick={() => setMobileOpen(false)}
          />
        )}
        <Sidebar
          collapsed={collapsed}
          onToggle={() => setCollapsed((c) => !c)}
          role={persona?.id}
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
        />
        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <Topbar onMenuClick={() => setMobileOpen((o) => !o)} />
          <main className="flex-1 overflow-y-auto">{children}</main>
        </div>
      </div>
    </div>
  )
}

export default Shell
