import { createContext, useContext, useState } from 'react'
import { INTEGRATIONS } from '../mock/integrations'

const DataSourceContext = createContext(null)

const STORAGE_KEY = 'ascend_datasource_config'

function getInitialEnabled() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) return JSON.parse(saved)
  } catch {}
  return Object.fromEntries(INTEGRATIONS.map((i) => [i.id, true]))
}

export function DataSourceProvider({ children }) {
  const [enabled, setEnabled] = useState(getInitialEnabled)

  const toggle = (id) => {
    setEnabled((prev) => {
      const next = { ...prev, [id]: !prev[id] }
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)) } catch {}
      return next
    })
  }

  const isEnabled = (id) => enabled[id] !== false
  const enabledCount = Object.values(enabled).filter(Boolean).length
  const disabledCount = INTEGRATIONS.length - enabledCount

  return (
    <DataSourceContext.Provider value={{ enabled, toggle, isEnabled, enabledCount, disabledCount }}>
      {children}
    </DataSourceContext.Provider>
  )
}

export const useDataSources = () => useContext(DataSourceContext)
