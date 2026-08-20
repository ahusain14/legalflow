import {
  UserPlus,
  FileInput,
  FileText,
  Gavel,
  PauseCircle,
  StickyNote,
  CreditCard,
  ScrollText,
  CheckCircle2,
  Files,
} from 'lucide-react'
import { formatDate, type TimelineEvent } from '@/lib/data'
import { cn } from '@/lib/utils'

const config: Record<
  TimelineEvent['type'],
  { icon: React.ElementType; tone: string }
> = {
  'client-created': { icon: UserPlus, tone: 'bg-success/12 text-success' },
  'case-filed': { icon: FileInput, tone: 'bg-primary/10 text-primary' },
  evidence: { icon: Files, tone: 'bg-info/10 text-info' },
  hearing: { icon: Gavel, tone: 'bg-primary/10 text-primary' },
  adjourned: { icon: PauseCircle, tone: 'bg-warning/18 text-warning-foreground' },
  note: { icon: StickyNote, tone: 'bg-muted text-muted-foreground' },
  document: { icon: FileText, tone: 'bg-info/10 text-info' },
  payment: { icon: CreditCard, tone: 'bg-success/12 text-success' },
  judgment: { icon: ScrollText, tone: 'bg-primary/10 text-primary' },
  closed: { icon: CheckCircle2, tone: 'bg-success/12 text-success' },
}

export function CaseTimeline({ events }: { events: TimelineEvent[] }) {
  const ordered = [...events].sort((a, b) => b.date.localeCompare(a.date))
  return (
    <ol className="relative">
      {ordered.map((e, i) => {
        const { icon: Icon, tone } = config[e.type]
        const isLast = i === ordered.length - 1
        return (
          <li key={e.id} className="relative flex gap-4 pb-6 last:pb-0">
            {!isLast && (
              <span className="absolute left-4 top-9 h-[calc(100%-1rem)] w-px bg-border" />
            )}
            <span
              className={cn(
                'relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full ring-4 ring-card',
                tone,
              )}
            >
              <Icon className="size-4" />
            </span>
            <div className="flex min-w-0 flex-1 flex-col pt-0.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium">{e.title}</span>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {formatDate(e.date)}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">{e.description}</p>
              <span className="mt-0.5 text-xs text-muted-foreground/70">
                by {e.actor}
              </span>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
