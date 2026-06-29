import { Link } from 'react-router-dom'
import { Card, CardContent } from '@heroui/react'
import { tint } from './colors'

export function StatCard({ icon: Icon, value, label, color = 'indigo', valueClassName = 'text-slate-900', to, onClick, active = false }) {
  const tone = tint(color)
  const clickable = Boolean(to || onClick)
  return (
    <Card
      className={`surface-card min-h-19 ${clickable ? 'cursor-pointer transition-colors hover:border-indigo-300' : ''} ${active ? 'border-indigo-400 ring-2 ring-[#eef2ff]' : ''}`}
      {...(to ? { render: (domProps) => <Link to={to} {...domProps} /> } : {})}
      {...(onClick ? { onClick } : {})}
    >
      <CardContent className="flex h-full flex-col justify-between gap-1.5 p-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm text-slate-500 truncate">{label}</span>
          {Icon ? (
            <span className={`grid place-items-center rounded ${tone.bg} ${tone.icon} h-7 w-7 shrink-0`}>
              <Icon size={16} />
            </span>
          ) : null}
        </div>
        <div className={`nums text-xl font-semibold tracking-tight leading-none ${valueClassName}`}>{value}</div>
      </CardContent>
    </Card>
  )
}

export default StatCard
