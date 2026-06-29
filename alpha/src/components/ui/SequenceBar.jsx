import { SEQUENCE_PALETTE } from './colors'

// Proportional breakdown using the ordered sequence palette, e.g. risk bands.
// `min` keeps zero-count rows visible as a sliver.
export function SequenceBar({ rows }) {
  const total = rows.reduce((sum, r) => sum + r.count, 0) || 1
  return (
    <div className="space-y-7">
      {rows.map((row, i) => {
        const pct = Math.max(4, (row.count / total) * 100)
        const color = SEQUENCE_PALETTE[i % SEQUENCE_PALETTE.length]
        return (
          <div key={row.label}>
            <div className="flex items-center justify-between text-base mb-2.5">
              <span className="text-slate-500">{row.label}</span>
              <span className="nums font-semibold text-slate-700">{row.count}</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
              <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: color }} />
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default SequenceBar
