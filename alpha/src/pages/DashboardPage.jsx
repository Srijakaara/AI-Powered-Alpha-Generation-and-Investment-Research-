import { Card } from '@heroui/react'
import { RefreshCw } from 'lucide-react'
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts'
import { Header } from '../components/ui/Header'
import { IconButton } from '../components/ui/IconButton'
import { LiveChip } from '../components/ui/LiveChip'
import { StatCard } from '../components/ui/StatCard'
import { KPICard } from '../components/ui/KPICard'
import { ActivityList } from '../components/ui/ActivityList'
import { SequenceBar } from '../components/ui/SequenceBar'
import { TINT } from '../components/ui/colors'
import { DECISION_STATS } from '../mock/decisionStats'
import { DASHBOARD_KPIS } from '../mock/dashboardKpis'
import { RISK_BANDS, TURNAROUND_TREND, SYSTEM_HEALTH } from '../mock/riskBands'
import { ACTIVITY_FEED } from '../mock/dashboardActivity'
import { AUDIT_TRAIL, PILLAR_OPTIONS } from '../mock/auditTrail'

const PILLAR_DECISION_DATA = PILLAR_OPTIONS.map((pillar) => {
  const rows = AUDIT_TRAIL.filter((d) => d.pillar === pillar)
  return {
    pillar,
    Pending: rows.filter((d) => d.status === 'pending').length,
    Approved: rows.filter((d) => d.status === 'approved').length,
    Rejected: rows.filter((d) => d.status === 'rejected').length,
    Escalated: rows.filter((d) => d.status === 'escalated').length,
  }
})

function ChartTooltip({ active, payload, label, valueFormatter }) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-sm border border-border bg-white px-3 py-2.5 text-[11px] shadow-md select-none">
      <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">{label}</p>
      <div className="min-w-30 space-y-1.5">
        {payload.map((entry) => (
          <div key={entry.name} className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: entry.color || entry.fill }} />
              <span className="font-medium text-slate-500">{entry.name}</span>
            </div>
            <span className="nums text-right font-semibold text-slate-900">
              {valueFormatter ? valueFormatter(entry.value) : entry.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function DashboardPage() {
  return (
    <div className="w-full space-y-7 px-4 py-6 sm:px-6 lg:px-8">
      <Header
        title="Dashboard"
        subtitle="Cross-pillar overview of signals, research, portfolio, and memory activity."
        actions={(
          <>
            <LiveChip />
            <IconButton icon={RefreshCw} label="Refresh" onClick={() => {}} />
          </>
        )}
      />

      <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-5">
        {DECISION_STATS.map((stat) => (
          <StatCard
            key={stat.label}
            icon={stat.icon}
            value={stat.value}
            label={stat.label}
            color={stat.color}
            to={`/workbench?status=${stat.filter}`}
          />
        ))}
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-[13px] font-semibold uppercase tracking-wide text-slate-500">Key Performance Indicators</h2>
          <span className="text-[11px] text-slate-400">Baseline &rarr; Current &rarr; Target</span>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {DASHBOARD_KPIS.map((kpi) => (
            <KPICard key={kpi.label} {...kpi} to={`/workbench?pillar=${kpi.pillar}`} />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-4 sm:gap-5 lg:grid-cols-12">
        <Card className="surface-card p-6 lg:col-span-8">
          <h3 className="text-[15px] font-semibold text-slate-900">Turnaround Reduction</h3>
          <p className="text-[12.5px] text-slate-400 mt-0.5 mb-4">Hours per case &mdash; W1 to W10</p>
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={TURNAROUND_TREND} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
                <defs>
                  <linearGradient id="turnaroundFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="4 4" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="week" tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 500 }} axisLine={false} tickLine={false} dy={8} />
                <YAxis tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 500 }} axisLine={false} tickLine={false} width={32} />
                <Tooltip content={<ChartTooltip valueFormatter={(v) => `${v}h`} />} />
                <Area
                  type="monotone"
                  dataKey="hours"
                  stroke="#6366f1"
                  strokeWidth={2}
                  fill="url(#turnaroundFill)"
                  activeDot={{ r: 4, strokeWidth: 0, fill: '#6366f1' }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="surface-card p-8 lg:col-span-4">
          <h3 className="text-lg font-semibold text-slate-900">System Health</h3>
          <p className="text-sm text-slate-400 mt-1 mb-8">Live pipeline status</p>
          <div className="space-y-7">
            {SYSTEM_HEALTH.map((row) => (
              <div key={row.label} className="flex items-center justify-between gap-3">
                <span className="text-base text-slate-600">{row.label}</span>
                <span className="inline-flex items-center gap-2 rounded bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-600">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 items-start gap-4 sm:gap-5 lg:grid-cols-12">
        <Card className="surface-card p-8 lg:col-span-8">
          <h3 className="text-lg font-semibold text-slate-900">Decisions by Pillar</h3>
          <p className="text-sm text-slate-400 mt-1 mb-8">Pending &middot; Approved &middot; Rejected &middot; Escalated</p>
          <div className="h-75">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={PILLAR_DECISION_DATA} barSize={16} margin={{ top: 15, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="4 4" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="pillar" tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 500 }} axisLine={false} tickLine={false} dy={8} />
                <YAxis tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 500 }} axisLine={false} tickLine={false} width={32} allowDecimals={false} />
                <Tooltip content={<ChartTooltip valueFormatter={(v) => `${v} Case${v !== 1 ? 's' : ''}`} />} />
                <Legend
                  verticalAlign="bottom"
                  align="center"
                  iconType="circle"
                  iconSize={6}
                  wrapperStyle={{ fontSize: 11, fontWeight: 500, color: '#64748b', paddingTop: 15 }}
                />
                <Bar dataKey="Pending" fill={TINT.amber.hex} radius={[2, 2, 0, 0]} />
                <Bar dataKey="Approved" fill={TINT.emerald.hex} radius={[2, 2, 0, 0]} />
                <Bar dataKey="Rejected" fill={TINT.rose.hex} radius={[2, 2, 0, 0]} />
                <Bar dataKey="Escalated" fill={TINT.orange.hex} radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="surface-card p-8 lg:col-span-4">
          <h3 className="text-lg font-semibold text-slate-900">Decision Risk Bands</h3>
          <p className="text-sm text-slate-400 mt-1 mb-8">Open decisions by severity</p>
          <SequenceBar rows={RISK_BANDS} />
        </Card>
      </div>

      <ActivityList title="Recent Activity" subtitle="Latest cross-pillar events" items={ACTIVITY_FEED} viewAllTo="/workbench" />

    </div>
  )
}

export default DashboardPage
