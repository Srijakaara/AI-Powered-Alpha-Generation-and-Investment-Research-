import { Chip } from '@heroui/react'

export function Eyebrow({ icon, children }) {
  return (
    <Chip
      size="sm"
      variant="soft"
      color="default"
      className="bg-indigo-50 text-indigo-600 font-semibold uppercase tracking-wider text-[11px] mb-3"
    >
      <span className="flex items-center gap-1.5">
        {icon}
        {children}
      </span>
    </Chip>
  )
}

export default Eyebrow
