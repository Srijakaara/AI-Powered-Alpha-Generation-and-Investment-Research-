import { Link } from 'react-router-dom'
import { Card, CardContent, Chip } from '@heroui/react'
import { kpiStatus } from './colors'
import { ProgressBar } from './ProgressBar'

// pct = progress from baseline toward target, using current position.
function progressPct({ baseline, current, target }) {
  if (baseline === target) return 0
  const pct = ((baseline - current) / (baseline - target)) * 100
  return Math.max(0, Math.min(100, pct))
}

export function KPICard({ label, value, baseline, current, target, status = 'on_track', to }) {
  const kpi = kpiStatus(status)
  const pct = progressPct({ baseline, current, target })
  return (
    <Card
      className={`surface-card min-h-23 ${to ? 'cursor-pointer transition-colors hover:border-indigo-300' : ''}`}
      {...(to ? { render: (domProps) => <Link to={to} {...domProps} /> } : {})}
    >
      <CardContent className="flex h-full flex-col gap-1.5 p-3.5">
        <span className="line-clamp-2 shrink-0 text-sm leading-4 text-slate-500" title={label}>
          {label}
        </span>
        <div className="flex shrink-0 items-center justify-between gap-2">
          <span className="nums text-sm font-semibold text-slate-900 leading-none">{value}</span>
          <Chip size="sm" variant="soft" color={kpi.color} className="shrink-0 text-[10px] px-1.5 py-0">
            {kpi.label}
          </Chip>
        </div>
        <div className="mt-auto shrink-0">
          <ProgressBar value={pct} status={status === 'off_track' ? 'critical' : status === 'at_risk' ? 'pending' : 'approved'} />
        </div>
      </CardContent>
    </Card>
  )
}

export default KPICard
