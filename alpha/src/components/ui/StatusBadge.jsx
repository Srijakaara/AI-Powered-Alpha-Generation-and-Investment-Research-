import { Chip } from '@heroui/react'
import { statusTone } from './colors'

export function StatusBadge({ status, label }) {
  const tone = statusTone(status)
  return (
    <Chip
      size="sm"
      variant="soft"
      color="default"
      className={`flex items-center gap-1.5 rounded-full ${tone.bg} ${tone.text} font-semibold uppercase tracking-wide text-[11px]`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${tone.dot}`} />
      {label ?? status}
    </Chip>
  )
}

export default StatusBadge
