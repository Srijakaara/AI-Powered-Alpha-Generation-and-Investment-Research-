import { Card, CardContent } from '@heroui/react'

export function EmptyState({ icon: Icon, title, description }) {
  return (
    <Card className="surface-card">
      <CardContent className="flex flex-col items-center justify-center gap-2 p-10 text-center">
        {Icon ? <Icon size={28} className="text-zinc-300" /> : null}
        <div className="font-semibold text-zinc-700">{title}</div>
        {description ? <p className="text-sm text-zinc-500 max-w-sm">{description}</p> : null}
      </CardContent>
    </Card>
  )
}

export default EmptyState
