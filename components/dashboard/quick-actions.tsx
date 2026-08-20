import Link from 'next/link'
import { FilePlus2, UserPlus, Upload, CalendarPlus } from 'lucide-react'
import { cn } from '@/lib/utils'

const actions = [
  { label: 'New Case', icon: FilePlus2, href: '/cases', tone: 'bg-primary/10 text-primary' },
  { label: 'New Client', icon: UserPlus, href: '/clients', tone: 'bg-success/12 text-success' },
  { label: 'Upload Document', icon: Upload, href: '/documents', tone: 'bg-info/10 text-info' },
  { label: 'Add Hearing', icon: CalendarPlus, href: '/calendar', tone: 'bg-warning/18 text-warning-foreground' },
]

export function QuickActions() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {actions.map((a) => {
        const Icon = a.icon
        return (
          <Link
            key={a.label}
            href={a.href}
            className="group flex items-center gap-3 rounded-xl border border-border bg-card p-3.5 shadow-sm transition-all hover:border-ring/40 hover:shadow-md"
          >
            <span
              className={cn(
                'flex size-9 shrink-0 items-center justify-center rounded-lg transition-transform group-hover:scale-105',
                a.tone,
              )}
            >
              <Icon className="size-4.5" />
            </span>
            <span className="text-sm font-medium">{a.label}</span>
          </Link>
        )
      })}
    </div>
  )
}
