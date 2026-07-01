import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Card, Chip } from '@heroui/react'
import { Search, ArrowRight, AlertTriangle } from 'lucide-react'
import { Header } from '../components/ui/Header'
import { StatusBadge } from '../components/ui/StatusBadge'
import { PillarBadge } from '../components/ui/PillarBadge'
import { ConfidenceBar } from '../components/ui/ConfidenceBar'
import { EmptyState } from '../components/ui/EmptyState'
import { PRIORITY_DOT } from '../components/ui/colors'
import { WORKBENCH_QUEUE, PILLAR_OPTIONS, STATUS_OPTIONS, PRIORITY_OPTIONS } from '../mock/workbenchQueue'
import { INTEGRATIONS } from '../mock/integrations'
import { useDataSources } from '../context/DataSourceContext'

const INPUT_CLASS = 'h-9 rounded border hairline bg-white px-3 text-sm text-slate-700 outline-none focus:border-[#c7cdf9] focus:ring-4 focus:ring-[#eef2ff]'

function SourceChips({ sourceIds, isEnabled }) {
  if (!sourceIds || sourceIds.length === 0) return null
  return (
    <div className="mt-1 flex flex-wrap gap-1">
      {sourceIds.map((id) => {
        const src = INTEGRATIONS.find((i) => i.id === id)
        if (!src) return null
        const disabled = !isEnabled(id)
        return (
          <span
            key={id}
            title={disabled ? `${src.name} — ingestion paused` : src.name}
            className={`inline-flex items-center gap-1 rounded border px-1.5 py-px text-[10px] font-medium leading-none transition-opacity ${
              disabled ? 'border-slate-200 bg-slate-100 text-slate-400 opacity-70' : src.chipColor
            }`}
          >
            {disabled && <AlertTriangle className="h-2.5 w-2.5" />}
            {src.abbr}
          </span>
        )
      })}
    </div>
  )
}

function WorkbenchPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const initialStatus = searchParams.get('status')
  const initialPillar = searchParams.get('pillar')
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [pillar, setPillar] = useState(
    initialPillar && PILLAR_OPTIONS.includes(initialPillar) ? initialPillar : 'all',
  )
  const [status, setStatus] = useState(
    initialStatus && STATUS_OPTIONS.includes(initialStatus) ? initialStatus : 'all',
  )
  const [priority, setPriority] = useState('all')
  const { isEnabled } = useDataSources()

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(t)
  }, [])

  const filtered = useMemo(() => {
    return WORKBENCH_QUEUE.filter((item) => {
      const q = search.trim().toLowerCase()
      const matchesSearch = !q
        || item.ticker.toLowerCase().includes(q)
        || item.name.toLowerCase().includes(q)
        || item.detail.toLowerCase().includes(q)
      const matchesPillar = pillar === 'all' || item.pillar === pillar
      const matchesStatus = status === 'all' || item.status === status
      const matchesPriority = priority === 'all' || item.priority === priority
      return matchesSearch && matchesPillar && matchesStatus && matchesPriority
    })
  }, [search, pillar, status, priority])

  const pendingCount = WORKBENCH_QUEUE.filter((item) => item.status === 'pending').length

  return (
    <div className="w-full space-y-7 px-4 py-6 sm:px-6 lg:px-8">
      <Header
        title="Workbench"
        subtitle="Triage queue for alt-data signals, research notes, and portfolio actions awaiting a decision."
        actions={(
          <Chip size="sm" variant="soft" color="warning">{pendingCount} pending</Chip>
        )}
      />

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative w-full sm:w-64">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search ticker, name, or detail&hellip;"
            className={`${INPUT_CLASS} w-full pl-9`}
          />
        </div>
        <select value={pillar} onChange={(e) => setPillar(e.target.value)} className={INPUT_CLASS}>
          <option value="all">All Pillars</option>
          {PILLAR_OPTIONS.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className={INPUT_CLASS}>
          <option value="all">All Statuses</option>
          {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>)}
        </select>
        <select value={priority} onChange={(e) => setPriority(e.target.value)} className={INPUT_CLASS}>
          <option value="all">All Priorities</option>
          {PRIORITY_OPTIONS.map((p) => <option key={p} value={p}>{p[0].toUpperCase() + p.slice(1)}</option>)}
        </select>
        <span className="ml-auto nums text-[12px] text-slate-400">{filtered.length} of {WORKBENCH_QUEUE.length}</span>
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
            title="No items found"
            description="Try adjusting your search or filters."
          />
        </Card>
      ) : (
        <Card className="surface-card overflow-x-auto p-0">
          <table className="w-full min-w-[640px] text-[13px]">
            <thead>
              <tr className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                <th className="w-10 px-4 py-3" />
                <th className="px-2 py-3 text-left">Entity</th>
                <th className="px-2 py-3 text-left">Status</th>
                <th className="px-2 py-3 text-left">Confidence</th>
                <th className="hidden px-2 py-3 text-left md:table-cell">Pillar</th>
                <th className="hidden px-2 py-3 text-left lg:table-cell">Detail</th>
                <th className="hidden px-2 py-3 text-left xl:table-cell">SLA</th>
                <th className="hidden px-2 py-3 text-left xl:table-cell">Updated</th>
                <th className="w-8 px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr
                  key={item.id}
                  onClick={() => navigate(`/audit/${item.decisionId}`, { state: { from: '/workbench' } })}
                  className="cursor-pointer border-t hairline hover:bg-slate-50/60"
                >
                  <td className="px-4 py-3">
                    <span className={`block h-2 w-2 shrink-0 rounded-full ${PRIORITY_DOT[item.priority]}`} />
                  </td>
                  <td className="px-2 py-3">
                    <div className="font-semibold text-slate-800">{item.ticker}</div>
                    <div className="nums text-[11px] text-slate-400">{item.id} &middot; {item.name}</div>
                    <SourceChips sourceIds={item.sourceIds} isEnabled={isEnabled} />
                  </td>
                  <td className="px-2 py-3">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="px-2 py-3">
                    <ConfidenceBar score={item.score} />
                  </td>
                  <td className="hidden px-2 py-3 md:table-cell">
                    <PillarBadge label={item.pillar} />
                  </td>
                  <td className="hidden max-w-xs px-2 py-3 text-slate-500 lg:table-cell">{item.detail}</td>
                  <td className="hidden px-2 py-3 xl:table-cell">
                    <span className={item.urgent ? 'font-semibold text-rose-600' : 'text-slate-400'}>{item.deadline}</span>
                  </td>
                  <td className="hidden nums px-2 py-3 text-slate-400 xl:table-cell">{item.time}</td>
                  <td className="px-4 py-3">
                    <ArrowRight className="h-4 w-4 text-slate-400" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  )
}

export default WorkbenchPage
