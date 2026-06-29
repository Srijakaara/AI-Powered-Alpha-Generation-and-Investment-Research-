import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Card } from '@heroui/react'
import { PillarBadge } from './PillarBadge'

export function ActivityList({ title, subtitle, items, viewAllTo }) {
  return (
    <Card className="surface-card p-0">
      <div className="flex items-start justify-between gap-4 px-6 py-4 border-b hairline">
        <div>
          <h3 className="text-[15px] font-semibold text-slate-900">{title}</h3>
          {subtitle ? <p className="text-[12.5px] text-slate-400 mt-0.5">{subtitle}</p> : null}
        </div>
        {viewAllTo ? (
          <Link
            to={viewAllTo}
            className="flex shrink-0 items-center gap-1 text-[12.5px] font-medium text-indigo hover:text-indigo-emphasis"
          >
            View all
            <ArrowRight size={13} />
          </Link>
        ) : null}
      </div>
      <div>
        {items.map((item) => (
          <Link
            key={item.id}
            to={`/audit/${item.decisionId}`}
            className="flex items-center gap-4 border-b hairline px-6 py-3.5 last:border-0 hover:bg-slate-50/60"
          >
            <div className="min-w-0 flex-1">
              <div className="text-[13.5px] font-medium text-slate-800 truncate">{item.message}</div>
              <div className="nums text-[11px] text-slate-400 mt-0.5">
                {item.decisionId} &middot; {item.pillar}
              </div>
            </div>
            <PillarBadge label={item.pillar} />
            <span className="nums text-[11px] text-slate-400 shrink-0">{item.time}</span>
          </Link>
        ))}
      </div>
    </Card>
  )
}

export default ActivityList
