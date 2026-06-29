import { LineChart, UserCog, ShieldCheck, Settings } from 'lucide-react'

export const PERSONAS = [
  { id: 'executive', name: 'Karan Desai', shortLabel: 'Executive', label: 'Ascend Executive Sponsor', email: 'exec@ascend.com', route: '/dashboard', Icon: LineChart, dotClass: 'dot-muted' },
  { id: 'analyst', name: 'Rohan Mehta', shortLabel: 'Analyst', label: 'Ascend Operational User (Analyst)', email: 'analyst@ascend.com', route: '/workbench', Icon: UserCog, dotClass: 'dot-muted' },
  { id: 'auditor', name: 'Anjali Rao', shortLabel: 'Auditor', label: 'Internal Auditor / Compliance', email: 'auditor@ascend.com', route: '/audit', Icon: ShieldCheck, dotClass: 'dot-dark' },
  { id: 'admin', name: 'Anjali Patel', shortLabel: 'Administrator', label: 'Ascend IT / Platform Admin', email: 'admin@ascend.com', route: '/admin', Icon: Settings, dotClass: 'dot-primary' },
]

export const DEMO_PASSWORD = 'demo123'
