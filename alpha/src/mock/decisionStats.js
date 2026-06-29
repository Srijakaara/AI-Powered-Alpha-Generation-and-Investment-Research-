import { Layers, Clock, CheckCircle2, XCircle, ArrowUpCircle } from 'lucide-react'
import { WORKBENCH_QUEUE } from './workbenchQueue'

function countByStatus(status) {
  return WORKBENCH_QUEUE.filter((item) => item.status === status).length
}

// Counts are derived from WORKBENCH_QUEUE so the dashboard cards always match
// what the Workbench page actually shows when a card's filter link is followed.
export const DECISION_STATS = [
  { label: 'Total Decisions', value: String(WORKBENCH_QUEUE.length), icon: Layers, color: 'indigo', filter: 'all' },
  { label: 'Pending Review', value: String(countByStatus('pending')), icon: Clock, color: 'amber', filter: 'pending' },
  { label: 'Approved', value: String(countByStatus('approved')), icon: CheckCircle2, color: 'emerald', filter: 'approved' },
  { label: 'Rejected', value: String(countByStatus('rejected')), icon: XCircle, color: 'rose', filter: 'rejected' },
  { label: 'Escalated', value: String(countByStatus('escalated')), icon: ArrowUpCircle, color: 'orange', filter: 'escalated' },
]
