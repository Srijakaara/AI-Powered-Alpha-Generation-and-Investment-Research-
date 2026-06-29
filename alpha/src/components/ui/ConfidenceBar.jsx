import { ProgressBar } from './ProgressBar'
import { scoreStatus, statusTone } from './colors'

// Shared confidence/score indicator — reused wherever a 0-100 score needs
// the same bar + numeric label, instead of a page-local reimplementation.
export function ConfidenceBar({ score }) {
  const tone = statusTone(scoreStatus(score))
  return (
    <div className="flex items-center gap-2 w-28">
      <ProgressBar value={score} status={scoreStatus(score)} />
      <span className={`nums shrink-0 rounded-full ${tone.bg} ${tone.text} px-1.5 py-0.5 text-[11px] font-semibold`}>{score}%</span>
    </div>
  )
}

export default ConfidenceBar
