import { Link } from 'react-router-dom'
import { Card, CardContent, Chip } from '@heroui/react'
import { Target, ArrowRight, Sparkles, Database } from 'lucide-react'
import { Eyebrow } from '../components/ui/Eyebrow'
import { BeforeAfterStat } from '../components/ui/BeforeAfterStat'
import { STATS } from '../mock/stats'
import { KPIS } from '../mock/kpis'
import { PILLARS } from '../mock/pillars'

const FOOTER_CELLS = [
  { value: PILLARS.length.toString(), label: 'AI Pillars Active' },
  { value: '100%', label: 'Decisions Audit-Logged' },
  { value: 'Human + AI', label: 'Decision Model' },
]

const ctaButtonClass = 'inline-flex items-center justify-center gap-2 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white! transition-colors hover:bg-indigo-700'

function HomePage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-foreground">
      <header className="relative overflow-hidden bg-white">
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 md:px-12 md:py-28 lg:py-32 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <Eyebrow icon={<Sparkles size={12} />}>Ascend Capital AMC</Eyebrow>
            <h1 className="mb-6 font-bold tracking-tight text-4xl md:text-5xl lg:text-6xl leading-[1.1] text-zinc-900">
              Research that <span className="text-indigo-600">compounds, not resets.</span>
            </h1>
            <p className="mb-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
              AMCs with AI research intelligence achieve 2&ndash;4% better risk-adjusted returns within
              24 months. AI proposes, the analyst decides &mdash; every decision is stored so the next
              cycle starts smarter than the last.
            </p>

            <div className="mb-10 flex flex-wrap gap-3">
              <Link to="/dashboard" className={ctaButtonClass}>
                Executive Dashboard
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="flex flex-wrap gap-6">
              {STATS.map((stat) => (
                <div key={stat.label} className="flex items-start gap-2">
                  <stat.Icon size={16} className="text-indigo-600 mt-0.5 shrink-0" />
                  <div>
                    <div className="nums font-semibold text-zinc-900 text-sm leading-tight">{stat.value}</div>
                    <div className="text-xs text-muted-foreground leading-tight">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Card className="surface-card w-full">
              <CardContent className="p-4 space-y-0.5">
                <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                  <Target size={12} />
                  Impact Targets &middot; Week 10
                </div>
                {KPIS.map((kpi) => (
                  <BeforeAfterStat
                    key={kpi.metric}
                    label={kpi.metric}
                    before={kpi.baseline}
                    after={kpi.target}
                  />
                ))}

                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-border">
                  {FOOTER_CELLS.map((cell) => (
                    <div key={cell.label} className="text-center">
                      <div className="nums font-semibold text-zinc-900 text-sm leading-tight mb-0.5">{cell.value}</div>
                      <div className="text-[10px] text-muted-foreground leading-tight">{cell.label}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </header>

      <section id="pillars" className="bg-muted py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="mb-12 text-center">
            <Eyebrow icon={<Database size={12} />}>Four Pillars</Eyebrow>
            <h2 className="mb-4 font-bold tracking-tight text-3xl md:text-4xl text-zinc-900">What the Workbench runs</h2>
            <p className="mx-auto max-w-xl text-base leading-relaxed text-muted-foreground">
              Four capabilities, working together to take research from signal to decision.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PILLARS.map((pillar) => (
              <Card
                key={pillar.number}
                className="surface-card transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                render={(domProps) => <Link to={pillar.to} {...domProps} />}
              >
                <CardContent className="p-6">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-sm bg-indigo-50">
                    <pillar.Icon size={20} className="text-indigo-600" />
                  </div>
                  <div className="nums mb-2 text-[11px] font-bold tracking-widest text-indigo-600">{pillar.number}</div>
                  <h3 className="mb-2 font-semibold tracking-tight text-zinc-900">{pillar.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{pillar.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white border-t border-border py-20 md:py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Chip
            size="sm"
            variant="soft"
            color="default"
            className="bg-indigo-50 text-indigo-600 font-semibold uppercase tracking-wider text-[11px] mb-4"
          >
            Get Started
          </Chip>
          <h2 className="mb-4 font-bold tracking-tight text-3xl md:text-4xl text-zinc-900">Ready to see it live?</h2>
          <p className="mx-auto mb-8 max-w-lg text-base leading-relaxed text-muted-foreground">
            Sign in as any of the 4 demo personas and explore the full platform &mdash; with a full
            audit trail behind every decision.
          </p>
          <div className="mb-8 flex flex-wrap justify-center gap-4">
            <Link to="/login" className={ctaButtonClass}>
              Sign In
              <ArrowRight size={16} />
            </Link>
          </div>
          <p className="text-xs text-muted-foreground">
            Demo environment &mdash; personas, KPIs, and signal data shown here are simulated for evaluation purposes, not live trading data.
          </p>
        </div>
      </section>
    </div>
  )
}

export default HomePage
