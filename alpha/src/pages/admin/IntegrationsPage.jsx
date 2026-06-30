import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, Chip } from '@heroui/react'
import { ArrowLeft, RefreshCw, AlertTriangle, Clock, PauseCircle, CheckCircle2, Database } from 'lucide-react'
import { Header } from '../../components/ui/Header'
import { StatCard } from '../../components/ui/StatCard'
import { INTEGRATIONS } from '../../mock/integrations'
import { healthStatus, latencyTone, uptimeTone } from '../../components/ui/colors'
import { useDataSources } from '../../context/DataSourceContext'

function SourceToggle({ enabled, onToggle }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={onToggle}
      title={enabled ? 'Disable this source' : 'Enable this source'}
      className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-1 ${
        enabled ? 'bg-indigo-500' : 'bg-slate-200'
      }`}
    >
      <span
        className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
          enabled ? 'translate-x-4' : 'translate-x-0'
        }`}
      />
    </button>
  )
}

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

function IntegrationCard({ item, refreshing, isEnabled, onToggle }) {
  const health = healthStatus(item.status)
  return (
    <Card className={`surface-card p-5 transition-opacity duration-200 ${!isEnabled ? 'opacity-55' : ''}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${isEnabled ? health.dot : 'bg-slate-300'}`} />
          <div>
            <h3 className="text-[14px] font-semibold text-slate-900">{item.name}</h3>
            <p className="text-[12px] text-slate-400">{item.category}</p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2.5">
          {isEnabled
            ? <Chip size="sm" variant="soft" color={health.color}>{health.label}</Chip>
            : <Chip size="sm" variant="soft" color="default" className="text-slate-400">Paused</Chip>}
          <SourceToggle enabled={isEnabled} onToggle={() => onToggle(item.id)} />
        </div>
      </div>

      <p className="mt-3 text-[12.5px] leading-relaxed text-slate-600">{item.description}</p>

      {isEnabled && item.alert && (
        <div className="mt-3 flex items-start gap-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
          <p className="text-[12px] text-amber-700">{item.alert}</p>
        </div>
      )}

      {!isEnabled && (
        <div className="mt-3 flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-2">
          <PauseCircle className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          <p className="text-[12px] text-slate-500">Ingestion paused — no new signals will be pulled from this source.</p>
        </div>
      )}

      <div className="mt-4 grid grid-cols-3 gap-3">
        <Metric
          label="Latency"
          value={isEnabled ? `${item.latencyMs}ms` : '—'}
          tone={isEnabled ? latencyTone(item.latencyMs) : 'text-slate-400'}
        />
        <Metric
          label="Uptime"
          value={isEnabled ? `${item.uptimePct}%` : '—'}
          tone={isEnabled ? uptimeTone(item.uptimePct) : 'text-slate-400'}
        />
        <Metric
          label="Last Sync"
          value={isEnabled ? item.lastSync : 'Paused'}
          tone={isEnabled ? 'text-slate-700' : 'text-slate-400'}
          icon={refreshing && isEnabled ? RefreshCw : Clock}
          iconSpin={refreshing && isEnabled}
        />
      </div>

      <div className="mt-4 flex items-center justify-between border-t hairline pt-3">
        <p className="truncate font-mono text-[11px] text-slate-400">{item.endpoint}</p>
        <span className={`ml-3 shrink-0 inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[10px] font-medium ${item.chipColor}`}>
          {item.abbr}
        </span>
      </div>
    </Card>
  )
}

function IntegrationsPage() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const { isEnabled, toggle, enabledCount, disabledCount } = useDataSources()

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(t)
  }, [])

  const refresh = () => {
    setRefreshing(true)
    setTimeout(() => setRefreshing(false), 700)
  }

  const healthy = INTEGRATIONS.filter((i) => i.status === 'healthy' && isEnabled(i.id)).length
  const degraded = INTEGRATIONS.filter((i) => i.status !== 'healthy' && isEnabled(i.id)).length

  return (
    <div className="w-full space-y-7 px-4 py-6 sm:px-6 lg:px-8">
      <Header
        title="Data Sources & Integrations"
        subtitle="Choose which sources to pull data from, and monitor live health of every connected system."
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

      {disabledCount > 0 && (
        <div className="flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
          <p className="text-[13px] text-amber-800">
            <span className="font-semibold">{disabledCount} source{disabledCount > 1 ? 's' : ''} paused</span>
            {' '}— signals from these sources will not be ingested until re-enabled.
          </p>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4">
        <StatCard label="Total Sources" value={INTEGRATIONS.length} color="indigo" icon={Database} />
        <StatCard
          label="Active"
          value={enabledCount}
          color="emerald"
          valueClassName="text-emerald-600"
          icon={CheckCircle2}
        />
        <StatCard
          label="Paused"
          value={disabledCount}
          color={disabledCount > 0 ? 'amber' : 'indigo'}
          valueClassName={disabledCount > 0 ? 'text-amber-600' : 'text-slate-900'}
          icon={PauseCircle}
        />
        <StatCard
          label="Degraded / Down"
          value={degraded}
          color={degraded > 0 ? 'amber' : 'indigo'}
          valueClassName={degraded > 0 ? 'text-amber-600' : 'text-slate-900'}
        />
      </div>

      <div>
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Source Configuration — toggle to enable or disable ingestion per source
        </p>

        {loading ? (
          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-52 animate-pulse rounded border hairline bg-slate-100" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
            {INTEGRATIONS.map((item) => (
              <IntegrationCard
                key={item.id}
                item={item}
                refreshing={refreshing}
                isEnabled={isEnabled(item.id)}
                onToggle={toggle}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default IntegrationsPage
