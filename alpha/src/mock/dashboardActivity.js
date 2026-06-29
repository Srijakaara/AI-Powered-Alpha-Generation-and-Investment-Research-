import { AUDIT_TRAIL } from './auditTrail'

// Derived from AUDIT_TRAIL (most recent 5) so each row links to a real
// decision page instead of a free-floating mock entry.
export const ACTIVITY_FEED = AUDIT_TRAIL.slice(0, 5).map((d) => ({
  id: d.decisionId,
  decisionId: d.decisionId,
  pillar: d.pillar,
  message: d.summary,
  time: d.timestamp,
}))
