import { useState } from 'react'
import { useAuth } from '../../context/useAuth'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'

export function Shell({ children }) {
  const [collapsed, setCollapsed] = useState(false)
  const { persona } = useAuth()

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#fafafb]">
      <div className="flex min-h-0 flex-1">
        <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} role={persona?.id} />
        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <Topbar />
          <main className="flex-1 overflow-y-auto">{children}</main>
        </div>
      </div>
    </div>
  )
}

export default Shell
