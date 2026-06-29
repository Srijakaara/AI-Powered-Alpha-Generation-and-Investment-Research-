import { ArrowRight } from 'lucide-react'

export function BeforeAfterStat({ before, after, label }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2 border-b border-[var(--color-border)] last:border-0">
      <span className="text-xs font-medium text-zinc-600">{label}</span>
      <span className="flex items-center gap-1.5 nums text-xs">
        <span className="text-zinc-400 line-through">{before}</span>
        <ArrowRight size={11} className="text-indigo-500 shrink-0" />
        <span className="font-bold text-indigo-600">{after}</span>
      </span>
    </div>
  )
}

export default BeforeAfterStat
