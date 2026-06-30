import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { Card, Chip } from '@heroui/react'
import { ArrowLeft, Bot, Clock, CheckCircle2, AlertTriangle, Shield, PauseCircle } from 'lucide-react'
import { Header } from '../components/ui/Header'
import { StatusBadge } from '../components/ui/StatusBadge'
import { PillarBadge } from '../components/ui/PillarBadge'
import { ConfidenceBar } from '../components/ui/ConfidenceBar'
import { AUDIT_TRAIL } from '../mock/auditTrail'
import { INTEGRATIONS } from '../mock/integrations'
import { healthStatus } from '../components/ui/colors'
import { useDataSources } from '../context/DataSourceContext'

function StepBadge({ n }) {
  return (
    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-[#eef2ff] text-[11px] font-semibold text-[#6366f1]">
      {n}
    </span>
  )
}

function CardHeading({ n, title }) {
  return (
    <div className="mb-4 flex items-center gap-2.5">
      <StepBadge n={n} />
      <h3 className="text-[15px] font-semibold text-slate-900">{title}</h3>
    </div>
  )
}

function SourceProvenanceRow({ sourceIds, isEnabled }) {
  if (!sourceIds || sourceIds.length === 0) return null
  return (
    <div>
      <div className="text-[11px] font-medium uppercase tracking-wide text-slate-400">Data Sources</div>
      <div className="mt-2 flex flex-wrap gap-2">
        {sourceIds.map((id) => {
          const src = INTEGRATIONS.find((i) => i.id === id)
          if (!src) return null
          const health = healthStatus(src.status)
          const disabled = !isEnabled(id)
          return (
            <div
              key={id}
              className={`flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[12px] transition-opacity ${
                disabled
                  ? 'border-slate-200 bg-slate-50 opacity-60'
                  : `${src.chipColor}`
              }`}
            >
              {disabled
                ? <PauseCircle className="h-3 w-3 text-slate-400" />
                : <span className={`h-2 w-2 rounded-full ${health.dot}`} />}
              <span className="font-medium">{src.name}</span>
              {disabled && (
                <span className="ml-0.5 text-[10px] text-slate-400">(paused)</span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

function AuditDetailPage() {
  const { decisionId } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const [loading, setLoading] = useState(true)
  const { isEnabled } = useDataSources()

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400)
    return () => clearTimeout(t)
  }, [])

  const decision = AUDIT_TRAIL.find((e) => e.decisionId === decisionId)

  const back = () => navigate(location.state?.from ?? '/audit')

  if (loading || !decision) {
    return (
      <div className="w-full space-y-5 px-4 py-6 sm:px-6 lg:px-8">
        <Header
          title={`Replay: ${decisionId}`}
          subtitle="Full audit trail — read only"
          actions={(
            <button type="button" onClick={back} className="flex items-center gap-1.5 rounded px-3 py-2 text-sm font-medium text-slate-500 hover:bg-slate-50">
              <ArrowLeft size={15} /> Back
            </button>
          )}
        />
        {loading ? (
          <div className="h-64 w-full max-w-2xl animate-pulse rounded bg-slate-100" />
        ) : (
          <div className="py-12 text-center">
            <p className="text-[13.5px] text-slate-500">
              Decision <strong className="nums font-semibold text-slate-700">{decisionId}</strong> not found in current session.
            </p>
            <button
              type="button"
              onClick={back}
              className="mt-4 inline-flex items-center gap-1.5 rounded border hairline px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              <ArrowLeft size={15} /> Back to Audit Log
            </button>
          </div>
        )}
      </div>
    )
  }

  const steps = [
    {
      icon: <Clock size={14} className="text-slate-400" />,
      title: 'Decision created',
      desc: decision.eventText,
      time: decision.createdAt,
    },
    {
      icon: <Bot size={14} className="text-indigo-500" />,
      title: 'AI proposal generated',
      desc: decision.aiProposal,
      time: decision.createdAt,
    },
    ...(decision.resolvedAt
      ? [{
          icon: decision.overridden
            ? <AlertTriangle size={14} className="text-amber-500" />
            : <CheckCircle2 size={14} className="text-emerald-500" />,
          title: `Human action: ${decision.action}`,
          desc: `${decision.resolvedBy} reviewed and ${decision.action} this decision.`,
          time: decision.resolvedAt,
        }]
      : []),
  ]

  return (
    <div className="w-full space-y-5 px-4 py-6 sm:px-6 lg:px-8">
      <Header
        title={`Replay: ${decision.decisionId}`}
        subtitle="Full audit trail — read only"
        actions={(
          <button type="button" onClick={back} className="flex items-center gap-1.5 rounded px-3 py-2 text-sm font-medium text-slate-500 hover:bg-slate-50">
            <ArrowLeft size={15} /> Back
          </button>
        )}
      />

      <Card className="surface-card p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <PillarBadge label={decision.pillar} />
            <StatusBadge status={decision.status} />
            {decision.overridden && (
              <Chip size="sm" variant="soft" color="warning" className="font-medium">
                Human Override
              </Chip>
            )}
          </div>
          <div className="text-right">
            <div className="nums text-[12px] text-slate-400">{decision.modelVersion}</div>
            <div className="nums text-[12px] text-slate-400">{decision.createdAt}</div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-2">
        <Card className="surface-card p-6">
          <CardHeading n={1} title="Inputs to AI" />
          <div className="space-y-3">
            <div>
              <div className="text-[11px] font-medium uppercase tracking-wide text-slate-400">Subject</div>
              <p className="mt-1 text-[13px] font-medium text-slate-700">{decision.investor}</p>
              <p className="nums text-[12px] text-slate-400">{decision.subjectId}</p>
            </div>
            <div>
              <div className="text-[11px] font-medium uppercase tracking-wide text-slate-400">Event</div>
              <p className="mt-1 text-[13px] leading-relaxed text-slate-700">{decision.eventText}</p>
            </div>
            <SourceProvenanceRow sourceIds={decision.sourceIds} isEnabled={isEnabled} />
            <div className="flex flex-wrap gap-1.5 pt-1">
              {decision.tags.map((tag) => (
                <Chip key={tag} size="sm" variant="soft" color="default" className="bg-slate-100 text-slate-500">
                  {tag}
                </Chip>
              ))}
            </div>
          </div>
        </Card>

        <Card className="surface-card p-6">
          <CardHeading n={2} title="AI Output" />
          <div className="rounded bg-slate-50/60 p-3 text-[13px] text-slate-700">{decision.aiProposal}</div>
          <div className="mt-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="nums text-[13px] font-semibold text-slate-800">{decision.aiConfidence}%</span>
              <span className="text-[12px] text-slate-400">confidence</span>
            </div>
            <span className="nums text-[12px] text-slate-400">{decision.modelVersion}</span>
          </div>
          <div className="mt-2"><ConfidenceBar score={decision.aiConfidence} /></div>
        </Card>

        <Card className="surface-card p-6">
          <CardHeading n={3} title="Rationale & Evidence" />
          <p className="text-[13px] leading-relaxed text-slate-700">{decision.rationale}</p>
          <ul className="mt-4 space-y-2">
            {decision.evidence.map((item) => (
              <li key={item} className="flex items-start gap-2 text-[13px] text-slate-600">
                <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-500" />
                {item}
              </li>
            ))}
          </ul>
        </Card>

        <Card className="surface-card p-6">
          <CardHeading n={4} title="Human Action" />
          {decision.resolvedBy ? (
            <div className="space-y-3">
              <StatusBadge status={decision.action} />
              <div>
                <p className="text-[13px] font-medium text-slate-700">{decision.resolvedBy}</p>
                <p className="nums text-[12px] text-slate-400">{decision.resolvedAt}</p>
              </div>
              {decision.overridden && (
                <div className="rounded border border-amber-200 bg-amber-50 p-3 text-[12.5px] text-amber-700">
                  {decision.overrideReason}
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-1 py-8 text-center text-slate-400">
              <Shield size={28} className="mb-1 text-slate-300" />
              <p className="text-[13px]">Decision still pending</p>
              <p className="text-[12px]">No human action recorded yet</p>
            </div>
          )}
        </Card>
      </div>

      <Card className="surface-card p-6">
        <h3 className="mb-4 text-[15px] font-semibold text-slate-900">Decision Timeline</h3>
        <div>
          {steps.map((step, i) => (
            <div key={step.title} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full border hairline bg-slate-50">
                  {step.icon}
                </div>
                {i < steps.length - 1 && (
                  <div className="my-1 w-px flex-1 bg-[#ececf1]" style={{ minHeight: '24px' }} />
                )}
              </div>
              <div className="pb-4">
                <p className="text-[13px] font-medium text-slate-800">{step.title}</p>
                <p className="text-[12px] text-slate-600">{step.desc}</p>
                <p className="nums text-[12px] text-slate-400">{step.time}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="surface-card p-4">
        <p className="text-[11px] uppercase tracking-wide text-slate-400">Audit Log Entry</p>
        <div className="mt-2 grid grid-cols-2 gap-3 text-[12px] sm:grid-cols-4">
          <div className="text-slate-500">Audit ID: <span className="nums text-slate-700">{decision.decisionId}</span></div>
          <div className="text-slate-500">Model: <span className="nums text-slate-700">{decision.modelVersion}</span></div>
          <div className="text-slate-500">Confidence: <span className="nums text-slate-700">{decision.aiConfidence}%</span></div>
          <div className="text-slate-500">
            Override: <span className={decision.overridden ? 'font-semibold text-amber-600' : 'text-slate-700'}>{decision.overridden ? 'Yes' : 'No'}</span>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default AuditDetailPage
