import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, Chip } from '@heroui/react'
import { Search, ArrowRight, FileText, Cpu, UserCheck, AlertTriangle } from 'lucide-react'
import { Header } from '../components/ui/Header'
import { StatCard } from '../components/ui/StatCard'
import { StatusBadge } from '../components/ui/StatusBadge'
import { PillarBadge } from '../components/ui/PillarBadge'
import { ConfidenceBar } from '../components/ui/ConfidenceBar'
import { EmptyState } from '../components/ui/EmptyState'
import { AUDIT_TRAIL, PILLAR_OPTIONS, STATUS_OPTIONS } from '../mock/auditTrail'

const SELECT_CLS = 'h-9 rounded border hairline bg-white px-3 text-sm text-slate-700 outline-none focus:border-[#c7cdf9] focus:ring-4 focus:ring-[#eef2ff]'

function AuditLogPage() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [pillar, setPillar] = useState('all')
  const [status, setStatus] = useState('all')
  const [view, setView] = useState('all')

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(t)
  }, [])

  // Audit Log only shows resolved decisions — pending ones still belong to
  // the active Workbench queue, not the immutable history.
  const resolved = useMemo(() => AUDIT_TRAIL.filter((entry) => entry.status !== 'pending'), [])

  const filtered = useMemo(() => {
    return resolved.filter((entry) => {
      const q = search.trim().toLowerCase()
      const matchesSearch = !q
        || entry.decisionId.toLowerCase().includes(q)
        || entry.investor.toLowerCase().includes(q)
        || entry.summary.toLowerCase().includes(q)
        || entry.actor.toLowerCase().includes(q)
      const matchesPillar = pillar === 'all' || entry.pillar === pillar
      const matchesStatus = status === 'all' || entry.status === status
      const matchesView = view === 'all'
        || (view === 'auto' && entry.actorRole === 'system')
        || (view === 'human' && entry.actorRole !== 'system')
        || (view === 'overridden' && entry.overridden)
      return matchesSearch && matchesPillar && matchesStatus && matchesView
    })
  }, [resolved, search, pillar, status, view])

  const toggleView = (key) => setView((v) => (v === key ? 'all' : key))

  const total = resolved.length
  const autoApproved = resolved.filter((e) => e.actorRole === 'system').length
  const humanReviewed = resolved.filter((e) => e.actorRole !== 'system').length
  const overrideCount = resolved.filter((e) => e.overridden).length

  return (
    <div className="w-full space-y-7 px-4 py-6 sm:px-6 lg:px-8">
      <Header
        title="Audit Log"
        subtitle="Immutable record of every AI-proposed and human-reviewed decision, for compliance replay."
        actions={(
          <Chip size="sm" variant="soft" color="warning">{overrideCount} overridden</Chip>
        )}
      />

      <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4">
        <StatCard icon={FileText} color="indigo" value={total} label="Total Logged" onClick={() => setView('all')} active={view === 'all'} />
        <StatCard icon={Cpu} color="orange" value={autoApproved} label="Auto-Approved" onClick={() => toggleView('auto')} active={view === 'auto'} />
        <StatCard icon={UserCheck} color="emerald" value={humanReviewed} label="Human Reviewed" onClick={() => toggleView('human')} active={view === 'human'} />
        <StatCard icon={AlertTriangle} color="amber" value={overrideCount} label="Overridden" onClick={() => toggleView('overridden')} active={view === 'overridden'} />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative w-full sm:w-64">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search decision ID, investor, or actor&hellip;"
            className={`${SELECT_CLS} w-full pl-9`}
          />
        </div>
        <select value={pillar} onChange={(e) => setPillar(e.target.value)} className={SELECT_CLS}>
          <option value="all">All Pillars</option>
          {PILLAR_OPTIONS.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className={SELECT_CLS}>
          <option value="all">All Statuses</option>
          {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>)}
        </select>
        <span className="ml-auto nums text-[12px] text-slate-400">{filtered.length} of {total}</span>
      </div>

      {loading ? (
        <Card className="surface-card p-6">
          <div className="space-y-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-14 animate-pulse rounded-md bg-slate-100" />
            ))}
          </div>
        </Card>
      ) : filtered.length === 0 ? (
        <Card className="surface-card p-6">
          <EmptyState
            icon={Search}
            title="No audit entries found"
            description="Try adjusting your search or filters."
          />
        </Card>
      ) : (
        <Card className="surface-card p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-[13px]">
              <thead>
                <tr className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                  <th className="px-4 py-3 text-left">Decision</th>
                  <th className="px-2 py-3 text-left">Pillar</th>
                  <th className="px-2 py-3 text-left">Status</th>
                  <th className="hidden px-2 py-3 text-left md:table-cell">Investor</th>
                  <th className="hidden px-2 py-3 text-left lg:table-cell">Actor</th>
                  <th className="hidden px-2 py-3 text-left xl:table-cell">AI Confidence</th>
                  <th className="hidden px-2 py-3 text-left lg:table-cell">Override</th>
                  <th className="hidden px-2 py-3 text-left md:table-cell">Timestamp</th>
                  <th className="w-8 px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {filtered.map((entry) => (
                  <tr
                    key={entry.decisionId}
                    onClick={() => navigate(`/audit/${entry.decisionId}`, { state: { from: '/audit' } })}
                    className="cursor-pointer border-t hairline hover:bg-slate-50/60"
                  >
                    <td className="px-4 py-3">
                      <div className="nums text-[13px] font-semibold text-slate-800">{entry.decisionId}</div>
                      <p className="mt-0.5 line-clamp-1 max-w-xs text-[12px] text-slate-400">{entry.summary}</p>
                    </td>
                    <td className="px-2 py-3">
                      <PillarBadge label={entry.pillar} />
                    </td>
                    <td className="px-2 py-3">
                      <StatusBadge status={entry.status} />
                    </td>
                    <td className="hidden px-2 py-3 text-slate-600 md:table-cell">{entry.investor}</td>
                    <td className="hidden px-2 py-3 lg:table-cell">
                      <p className="text-[13px] font-medium text-slate-700">{entry.actor}</p>
                      <p className="text-[12px] capitalize text-slate-400">{entry.actorRole}</p>
                    </td>
                    <td className="hidden px-2 py-3 xl:table-cell">
                      <ConfidenceBar score={entry.aiConfidence} />
                    </td>
                    <td className="hidden px-2 py-3 lg:table-cell">
                      {entry.overridden ? (
                        <span className="flex items-center gap-1 text-[12px] font-medium text-amber-600">
                          <AlertTriangle size={13} /> Override
                        </span>
                      ) : (
                        <span className="text-[12px] text-slate-400">&mdash;</span>
                      )}
                    </td>
                    <td className="hidden nums px-2 py-3 text-slate-400 md:table-cell">{entry.timestamp}</td>
                    <td className="px-4 py-3">
                      <ArrowRight className="h-4 w-4 text-slate-400" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  )
}

export default AuditLogPage
