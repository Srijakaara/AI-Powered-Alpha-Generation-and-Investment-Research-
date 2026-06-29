import { statusTone } from './colors'

// Shared track/fill primitive. Pass either `status` (for the standard
// indigo/emerald/amber/rose/orange semantics) or an explicit `color` hex
// (for ordered/sequential breakdowns like risk bands). `min` guarantees a
// visible sliver for zero-count rows.
export function ProgressBar({ value, status = 'active', color, min = 0 }) {
  const tone = statusTone(status)
  const pct = Math.max(min, Math.min(100, value))
  return (
    <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
      <div
        className={color ? 'h-full rounded-full' : `h-full rounded-full ${tone.fill}`}
        style={{ width: `${pct}%`, ...(color ? { backgroundColor: color } : {}) }}
      />
    </div>
  )
}

export default ProgressBar
