import { useState } from 'react'
import { AUDIT_LOG } from '../mock/auditLog'
import { AuditLogContext } from './audit-log-context'

const STORAGE_KEY = 'alpha.auditLog'

function readStoredLog() {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return AUDIT_LOG
  try {
    return JSON.parse(raw)
  } catch {
    return AUDIT_LOG
  }
}

export function AuditLogProvider({ children }) {
  const [log, setLog] = useState(readStoredLog)

  const resolve = (id, outcome, approverName) => {
    setLog((current) => {
      const next = current.map((entry) =>
        entry.id === id
          ? { ...entry, outcome, approver: approverName, escalatesTo: undefined }
          : entry,
      )
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }

  return (
    <AuditLogContext.Provider value={{ log, resolve }}>
      {children}
    </AuditLogContext.Provider>
  )
}
