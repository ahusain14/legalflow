import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { CaseStage } from '@/lib/data'

const statusLabel: Record<CaseStage['status'], string> = {
  completed: 'Completed',
  'in-progress': 'In Progress',
  pending: 'Pending',
  'not-started': 'Not Started',
}

export function ProgressTracker({ stages }: { stages: CaseStage[] }) {
  return (
    <div className="flex flex-col gap-4 overflow-x-auto md:flex-row md:items-start md:gap-0">
      {stages.map((stage, i) => {
        const done = stage.status === 'completed'
        const active = stage.status === 'in-progress'
        const isLast = i === stages.length - 1
        return (
          <div
            key={stage.name}
            className="flex items-start gap-3 md:min-w-0 md:flex-1 md:flex-col md:items-center md:gap-2"
          >
            <div className="flex items-center md:w-full md:flex-col">
              <div className="flex items-center md:w-full">
                <span
                  className={cn(
                    'flex size-7 shrink-0 items-center justify-center rounded-full border-2 text-xs font-semibold',
                    done && 'border-primary bg-primary text-primary-foreground',
                    active && 'border-primary bg-primary/10 text-primary',
                    !done &&
                      !active &&
                      'border-border bg-card text-muted-foreground',
                  )}
                >
                  {done ? <Check className="size-4" /> : i + 1}
                </span>
                {!isLast && (
                  <span
                    className={cn(
                      'hidden h-0.5 flex-1 md:block',
                      done ? 'bg-primary' : 'bg-border',
                    )}
                  />
                )}
              </div>
            </div>
            <div className="flex flex-col md:items-center md:text-center">
              <span
                className={cn(
                  'text-sm font-medium leading-tight',
                  !done && !active && 'text-muted-foreground',
                )}
              >
                {stage.name}
              </span>
              <span
                className={cn(
                  'text-xs',
                  active ? 'text-primary' : 'text-muted-foreground',
                )}
              >
                {statusLabel[stage.status]}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
