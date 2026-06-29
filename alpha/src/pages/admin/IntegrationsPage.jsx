import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, Chip } from '@heroui/react'
import { ArrowLeft, RefreshCw, AlertTriangle, Clock } from 'lucide-react'
import { Header } from '../../components/ui/Header'
import { StatCard } from '../../components/ui/StatCard'
import { INTEGRATIONS } from '../../mock/integrations'
import { healthStatus, latencyTone, uptimeTone } from '../../components/ui/colors'

function Metric({ label, value, tone, icon: Icon, iconSpin = false }) {
  return (
    <div>
      <p className={`nums flex items-center gap-1 text-[13px] font-semibold ${tone ?? 'text-slate-800'}`}>
        {Icon ? <Icon className={`h-3 w-3 ${iconSpin ? 'animate-spin' : ''}`} /> : null}
        {value}
      </p>
      <p className="text-[11px] text-slate-400">{label}</p>
    </div>
  )
}

function IntegrationCard({ item, refreshing }) {
  const health = healthStatus(item.status)
  return (
    <Card className="surface-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${health.dot}`} />
          <div>
            <h3 className="text-[14px] font-semibold text-slate-900">{item.name}</h3>
            <p className="text-[12px] text-slate-400">{item.category}</p>
          </div>
        </div>
        <Chip size="sm" variant="soft" color={health.color} className="shrink-0">{health.label}</Chip>
      </div>

      <p className="mt-3 text-[12.5px] leading-relaxed text-slate-600">{item.description}</p>

      {item.alert && (
        <div className="mt-3 flex items-start gap-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
          <p className="text-[12px] text-amber-700">{item.alert}</p>
        </div>
      )}

      <div className="mt-4 grid grid-cols-3 gap-3">
        <Metric label="Latency" value={`${item.latencyMs}ms`} tone={latencyTone(item.latencyMs)} />
        <Metric label="Uptime" value={`${item.uptimePct}%`} tone={uptimeTone(item.uptimePct)} />
        <Metric
          label="Last Sync"
          value={item.lastSync}
          tone="text-slate-700"
          icon={refreshing ? RefreshCw : Clock}
          iconSpin={refreshing}
        />
      </div>

      <p className="mt-4 truncate border-t hairline pt-3 font-mono text-[11px] text-slate-400">{item.endpoint}</p>
    </Card>
  )
}

function IntegrationsPage() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(t)
  }, [])

  const refresh = () => {
    setRefreshing(true)
    setTimeout(() => setRefreshing(false), 700)
  }

  const total = INTEGRATIONS.length
  const healthy = INTEGRATIONS.filter((i) => i.status === 'healthy').length
  const degraded = INTEGRATIONS.filter((i) => i.status !== 'healthy').length

  return (
    <div className="w-full space-y-7 px-4 py-6 sm:px-6 lg:px-8">
      <Header
        title="Integrations"
        subtitle="Live health for every external system the platform depends on."
        actions={(
          <>
            <button
              type="button"
              onClick={refresh}
              className="grid h-9 w-9 place-items-center rounded text-slate-500 hover:bg-slate-100"
            >
              <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
            </button>
            <button
              type="button"
              onClick={() => navigate('/admin')}
              className="flex items-center gap-1.5 rounded px-3 py-2 text-sm font-medium text-slate-500 hover:bg-slate-50"
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </button>
          </>
        )}
      />

      <div className="grid grid-cols-3 gap-4 sm:gap-5">
        <StatCard label="Total Systems" value={total} color="indigo" />
        <StatCard label="Healthy" value={healthy} color="emerald" valueClassName="text-emerald-600" />
        <StatCard
          label="Degraded"
          value={degraded}
          color={degraded > 0 ? 'amber' : 'indigo'}
          valueClassName={degraded > 0 ? 'text-amber-600' : 'text-slate-900'}
        />
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-44 animate-pulse rounded border hairline bg-slate-100" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
          {INTEGRATIONS.map((item) => (
            <IntegrationCard key={item.id} item={item} refreshing={refreshing} />
          ))}
        </div>
      )}
    </div>
  )
}

export default IntegrationsPage
