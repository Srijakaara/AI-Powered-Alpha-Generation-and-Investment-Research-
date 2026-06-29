import { Satellite, FileSearch, PieChart, History, Layers } from 'lucide-react'

const PILLAR_ICONS = { Signals: Satellite, Research: FileSearch, Portfolio: PieChart, Memory: History }

// Neutral category/pillar tag — distinct from StatusBadge, which always
// carries status semantics (approved/pending/rejected/escalated). Reuse this
// everywhere an entity needs a plain category label (pillar, source, type).
export function PillarBadge({ label }) {
  const Icon = PILLAR_ICONS[label] ?? Layers
  return (
    <span className="flex items-center gap-1.5 text-[11px] font-medium text-slate-600">
      <Icon size={12} className="text-slate-400" />
      {label}
    </span>
  )
}

export default PillarBadge
