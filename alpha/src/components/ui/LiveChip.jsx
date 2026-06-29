import { Chip } from '@heroui/react'

export function LiveChip({ label = 'Live · Hourly refresh' }) {
  return (
    <Chip size="sm" variant="soft" color="success">
      <span className="flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
        {label}
      </span>
    </Chip>
  )
}

export default LiveChip
