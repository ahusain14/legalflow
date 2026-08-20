import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type {
  CasePriority,
  CaseStatus,
  PaymentStatus,
  ReminderUrgency,
} from '@/lib/data'

export function CaseStatusBadge({ status }: { status: CaseStatus }) {
  const map = {
    active: { label: 'Active', variant: 'success' as const },
    closed: { label: 'Closed', variant: 'neutral' as const },
    'on-hold': { label: 'On Hold', variant: 'warning' as const },
  }
  const { label, variant } = map[status]
  return <Badge variant={variant}>{label}</Badge>
}

export function PriorityBadge({ priority }: { priority: CasePriority }) {
  const map = {
    high: { label: 'High', variant: 'destructive' as const },
    medium: { label: 'Medium', variant: 'warning' as const },
    low: { label: 'Low', variant: 'neutral' as const },
  }
  const { label, variant } = map[priority]
  return (
    <Badge variant={variant}>
      <span
        className={cn(
          'size-1.5 rounded-full',
          priority === 'high' && 'bg-destructive',
          priority === 'medium' && 'bg-warning',
          priority === 'low' && 'bg-muted-foreground',
        )}
      />
      {label}
    </Badge>
  )
}

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  const map = {
    paid: { label: 'Paid', variant: 'success' as const },
    pending: { label: 'Pending', variant: 'neutral' as const },
    overdue: { label: 'Overdue', variant: 'destructive' as const },
    partial: { label: 'Partial', variant: 'warning' as const },
  }
  const { label, variant } = map[status]
  return <Badge variant={variant}>{label}</Badge>
}

export function UrgencyDot({ urgency }: { urgency: ReminderUrgency }) {
  return (
    <span
      className={cn(
        'size-2 shrink-0 rounded-full',
        urgency === 'upcoming' && 'bg-success',
        urgency === 'soon' && 'bg-warning',
        urgency === 'overdue' && 'bg-destructive',
      )}
      aria-hidden="true"
    />
  )
}

export function healthTone(score: number) {
  if (score >= 85) return 'text-success'
  if (score >= 65) return 'text-warning-foreground'
  return 'text-destructive'
}

export function healthBar(score: number) {
  if (score >= 85) return 'bg-success'
  if (score >= 65) return 'bg-warning'
  return 'bg-destructive'
}
