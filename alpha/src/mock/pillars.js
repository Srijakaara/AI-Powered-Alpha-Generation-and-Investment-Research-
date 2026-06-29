import { Satellite, FileSearch, PieChart, History } from 'lucide-react'

export const PILLARS = [
  { number: '01/', title: 'Alt-Data Signals', description: 'Satellite, card spend, and web-scrape feeds processed into alpha features.', to: '/workbench', Icon: Satellite },
  { number: '02/', title: 'Research-Process AI', description: 'LLM summarisation of earnings calls, broker reports, and filings.', to: '/workbench', Icon: FileSearch },
  { number: '03/', title: 'Portfolio Construction', description: 'Risk-adjusted simulation and regime-aware weighting.', to: '/workbench', Icon: PieChart },
  { number: '04/', title: 'Decision & Outcome Memory', description: 'Every decision stored and replayable, so the system compounds each cycle.', to: '/audit', Icon: History },
]
