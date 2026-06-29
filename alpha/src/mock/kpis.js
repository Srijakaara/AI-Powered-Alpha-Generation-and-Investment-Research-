import { TrendingUp, Database, ShieldCheck, Clock, AlertTriangle } from 'lucide-react'

export const KPIS = [
  { metric: 'Analyst productivity', baseline: 'Baseline', target: '+30%', Icon: TrendingUp },
  { metric: 'Alt-data signal coverage', baseline: 'Low', target: 'Moderate', Icon: Database },
  { metric: 'Risk-adjusted return vs benchmark', baseline: 'Baseline', target: '+100 bps', Icon: ShieldCheck },
  { metric: 'Research-to-trade cycle', baseline: 'Baseline', target: '-30%', Icon: Clock },
  { metric: 'Portfolio-risk-event early warning', baseline: 'Baseline', target: '+14 days', Icon: AlertTriangle },
]
