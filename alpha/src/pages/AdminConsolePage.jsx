import { Link } from 'react-router-dom'
import { Card, Chip } from '@heroui/react'
import { SlidersHorizontal, Plug, Cpu, ArrowRight, Settings, Users } from 'lucide-react'
import { Header } from '../components/ui/Header'
import { StatCard } from '../components/ui/StatCard'
import { ADMIN_USERS } from '../mock/adminUsers'
import { AUTONOMY_RULES } from '../mock/autonomyRules'
import { INTEGRATIONS } from '../mock/integrations'
import { MODEL_REGISTRY } from '../mock/modelRegistry'
import { useDataSources } from '../context/DataSourceContext'

const unhealthyCount = INTEGRATIONS.filter((i) => i.status !== 'healthy').length
const activeModelCount = MODEL_REGISTRY.filter((m) => m.status === 'active').length
const deprecatedModelCount = MODEL_REGISTRY.length - activeModelCount

function AdminConsolePage() {
  const { enabledCount, disabledCount } = useDataSources()

  const HUB_LINKS = [
    {
      to: '/admin/autonomy', title: 'Autonomy Envelope', icon: SlidersHorizontal,
      description: 'Which decisions the AI may resolve without a human.',
      summary: `${AUTONOMY_RULES.length} rules configured`,
    },
    {
      to: '/admin/integrations', title: 'Data Sources & Integrations', icon: Plug,
      description: 'Enable or disable data sources. Monitor live health of every connected system.',
      summary: disabledCount > 0
        ? `${disabledCount} source${disabledCount > 1 ? 's' : ''} paused · ${enabledCount} active`
        : `${enabledCount} sources active${unhealthyCount > 0 ? ` · ${unhealthyCount} degraded` : ''}`,
      warn: disabledCount > 0 || unhealthyCount > 0,
    },
    {
      to: '/admin/models', title: 'AI Model Registry', icon: Cpu,
      description: 'Accuracy, training data, and fairness checks per model.',
      summary: `${activeModelCount} active · ${deprecatedModelCount} deprecated`,
    },
  ]

  return (
    <div className="w-full space-y-7 px-4 py-6 sm:px-6 lg:px-8">
      <Header
        title="Admin Console"
        subtitle="User access, permissions, and system configuration."
        actions={(
          <Chip size="sm" variant="soft" color="default" className="gap-1.5 text-[11px]">
            <Settings size={12} />
            Admin only
          </Chip>
        )}
      />

      <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4">
        <StatCard icon={Users} color="indigo" value={ADMIN_USERS.length} label="Active Users" />
        <StatCard icon={Cpu} color="indigo" value={MODEL_REGISTRY.length} label="AI Models" />
        <StatCard
          icon={Plug}
          color={disabledCount > 0 ? 'amber' : 'indigo'}
          value={enabledCount}
          label="Active Sources"
          valueClassName={disabledCount > 0 ? 'text-amber-600' : undefined}
        />
        <StatCard icon={SlidersHorizontal} color="indigo" value={AUTONOMY_RULES.length} label="Autonomy Rules" />
      </div>

      <div>
        <div className="mb-3 flex items-baseline justify-between gap-4">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Configuration</span>
          <span className="text-[12px] text-slate-400">Click a tile to configure</span>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3">
          {HUB_LINKS.map((link) => (
            <Card
              key={link.to}
              className="surface-card flex flex-col p-5 text-left transition-colors hover:bg-slate-50/60"
              render={(domProps) => <Link to={link.to} {...domProps} />}
            >
              <div className="mb-4 grid h-10 w-10 place-items-center rounded-sm bg-indigo-50 text-indigo-600">
                <link.icon className="h-5 w-5" />
              </div>
              <h3 className="mb-1 text-[15px] font-semibold tracking-tight text-slate-900">{link.title}</h3>
              <p className="mb-4 flex-1 text-[13px] leading-relaxed text-slate-500">{link.description}</p>
              <div className="flex items-center justify-between">
                <span className={link.warn ? 'text-[12px] font-medium text-amber-600' : 'text-[12px] text-slate-400'}>
                  {link.summary}
                </span>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AdminConsolePage
