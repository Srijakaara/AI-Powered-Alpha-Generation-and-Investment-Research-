import { useAuth } from '../../context/useAuth'
import { useAuditLog } from '../../context/useAuditLog'

function outcomeBadge(outcome) {
  if (outcome === 'Approved') return 'badge-success'
  if (outcome === 'Pending') return 'badge-warning'
  return 'badge-danger'
}

function approverCell(entry) {
  if (entry.approver) return entry.approver
  return `Pending → ${entry.escalatesTo}`
}

function MemoryPanel() {
  const { persona } = useAuth()
  const { log, resolve } = useAuditLog()

  const handleResolve = (id, outcome) => {
    resolve(id, outcome, persona ? persona.shortLabel : 'Operator')
  }

  return (
    <div className="panel">
      <h2>Decision &amp; Outcome Memory</h2>
      <p>Every decision stored and replayable, so the system compounds each cycle.</p>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Time</th>
              <th>Pillar</th>
              <th>Decision</th>
              <th>AI Proposed</th>
              <th>Rationale</th>
              <th>Persona</th>
              <th>Approver</th>
              <th>Outcome</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {log.map((entry) => (
              <tr key={entry.id}>
                <td className="cell-muted">{entry.time}</td>
                <td className="cell-muted">{entry.pillar}</td>
                <td className="cell-ticker cell-wrap">{entry.decision}</td>
                <td className="cell-wrap cell-italic">{entry.aiRecommendation}</td>
                <td className="cell-wrap">{entry.rationale}</td>
                <td className="cell-muted">{entry.persona}</td>
                <td className="cell-muted cell-wrap">{approverCell(entry)}</td>
                <td><span className={`badge ${outcomeBadge(entry.outcome)}`}>{entry.outcome}</span></td>
                <td>
                  {entry.outcome === 'Pending' ? (
                    <div className="record-actions record-actions-inline">
                      <button type="button" className="record-btn record-btn-approve" onClick={() => handleResolve(entry.id, 'Approved')}>
                        Approve
                      </button>
                      <button type="button" className="record-btn record-btn-escalate" onClick={() => handleResolve(entry.id, 'Escalated')}>
                        Escalate
                      </button>
                    </div>
                  ) : (
                    <span className="cell-muted">&mdash;</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default MemoryPanel
