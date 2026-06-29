import { useContext } from 'react'
import { AuditLogContext } from './audit-log-context'

export function useAuditLog() {
  return useContext(AuditLogContext)
}
