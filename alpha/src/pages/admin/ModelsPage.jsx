import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, Chip } from '@heroui/react'
import { ArrowLeft, Cpu, Activity, CheckCircle2, AlertTriangle } from 'lucide-react'
import { Header } from '../../components/ui/Header'
import { PillarBadge } from '../../components/ui/PillarBadge'
import { StatusBadge } from '../../components/ui/StatusBadge'
import { biasStatus } from '../../components/ui/colors'
import { MODEL_REGISTRY } from '../../mock/modelRegistry'

function ModelCard({ model }) {
  const bias = biasStatus(model.bias.status)
  const BiasIcon = model.bias.status === 'passed' ? CheckCircle2 : AlertTriangle

  return (
    <Card className="surface-card p-0">
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-5">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded bg-[#eef2ff] text-[#6366f1]">
            <Cpu className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-[15px] font-semibold text-slate-900">{model.name}</h3>
            <div className="mt-0.5 flex items-center gap-2">
              <PillarBadge label={model.pillar} />
              <span className="nums text-[12px] text-slate-400">{model.version}</span>
            </div>
          </div>
        </div>
        <StatusBadge status={model.status === 'active' ? 'approved' : 'neutral'} label={model.status === 'active' ? 'Active' : 'Deprecated'} />
      </div>

      <div className="border-t hairline p-6">
        <p className="text-[13px] leading-relaxed text-slate-600">{model.description}</p>

        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {model.metrics.map((m) => (
            <div key={m.label} className="rounded border hairline bg-slate-50/60 p-3 text-center">
              <p className={`nums text-[24px] font-semibold ${m.alert ? 'text-amber-600' : 'text-slate-900'}`}>{m.value}</p>
              <p className="mt-0.5 text-[11px] text-slate-400">{m.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div>
            <h4 className="text-[12px] font-semibold uppercase tracking-wide text-slate-400">Training Info</h4>
            <div className="mt-2 space-y-2 text-[12.5px]">
              <div className="flex justify-between"><span className="text-slate-500">Dataset</span><span className="text-slate-700">{model.training.dataset}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Samples</span><span className="nums text-slate-700">{model.training.samples}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Last Trained</span><span className="nums text-slate-700">{model.training.lastTrained}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Next Review</span><span className="nums text-slate-700">{model.training.nextReview}</span></div>
            </div>
          </div>

          <div>
            <h4 className="text-[12px] font-semibold uppercase tracking-wide text-slate-400">Bias Report</h4>
            <div className="mt-2 rounded border hairline bg-slate-50/60 p-3.5">
              <div className={`flex items-center gap-1.5 text-[12.5px] font-semibold ${bias.color}`}>
                <BiasIcon className="h-3.5 w-3.5" /> Overall Status: {bias.label}
              </div>
              <div className="mt-2 space-y-1.5 text-[12px] text-slate-600">
                <div className="flex justify-between"><span className="text-slate-500">Gender Bias</span><span>{model.bias.genderBias}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Geographic Bias</span><span>{model.bias.geographicBias}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Last Checked</span><span className="nums">{model.bias.lastChecked}</span></div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 border-t hairline pt-5">
          <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wide text-slate-400">
            <Activity className="h-3.5 w-3.5" /> Capabilities
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {model.capabilities.map((cap) => (
              <Chip key={cap} size="sm" variant="soft" color="default" className="bg-slate-100 text-slate-600">
                {cap}
              </Chip>
            ))}
          </div>
        </div>
      </div>
    </Card>
  )
}

function ModelsPage() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="w-full space-y-7 px-4 py-6 sm:px-6 lg:px-8">
      <Header
        title="AI Model Registry"
        subtitle="Governance record for every model in production — accuracy, training data, and fairness checks."
        actions={(
          <button
            type="button"
            onClick={() => navigate('/admin')}
            className="flex items-center gap-1.5 rounded px-3 py-2 text-sm font-medium text-slate-500 hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
        )}
      />

      {loading ? (
        <div className="space-y-5">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-64 animate-pulse rounded border hairline bg-slate-100" />
          ))}
        </div>
      ) : (
        <div className="space-y-5">
          {MODEL_REGISTRY.map((model) => (
            <ModelCard key={model.id} model={model} />
          ))}
        </div>
      )}
    </div>
  )
}

export default ModelsPage
