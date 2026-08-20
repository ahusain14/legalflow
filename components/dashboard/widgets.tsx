import Link from 'next/link'
import {
  Gavel,
  Users,
  Clock,
  MapPin,
  ArrowUpRight,
  CalendarClock,
  ChevronRight,
} from 'lucide-react'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Avatar } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import {
  CaseStatusBadge,
  PaymentStatusBadge,
  PriorityBadge,
  UrgencyDot,
} from '@/components/status-badges'
import {
  cases,
  clients,
  formatDate,
  getClient,
  money,
  recentActivity,
  todaySchedule,
  upcomingDeadlines,
} from '@/lib/data'
import { cn } from '@/lib/utils'

const scheduleTone: Record<string, string> = {
  Hearing: 'bg-primary/10 text-primary',
  Meeting: 'bg-success/12 text-success',
  Deadline: 'bg-warning/18 text-warning-foreground',
}

export function TodaySchedule() {
  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle>Today&apos;s Schedule</CardTitle>
        <span className="text-xs text-muted-foreground">
          {formatDate('2026-08-01')}
        </span>
      </CardHeader>
      <CardContent className="space-y-2 pt-1">
        {todaySchedule.map((s) => (
          <Link
            key={s.id}
            href={`/cases/${s.caseId}`}
            className="flex items-center gap-3 rounded-lg border border-transparent p-2.5 transition-colors hover:border-border hover:bg-muted/50"
          >
            <div className="flex w-14 shrink-0 flex-col items-center">
              <span className="text-sm font-semibold tabular-nums">
                {s.time}
              </span>
              <Badge
                className={cn('mt-1 border-transparent', scheduleTone[s.type])}
              >
                {s.type}
              </Badge>
            </div>
            <div className="h-10 w-px bg-border" />
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-sm font-medium">{s.title}</span>
              <span className="truncate text-xs text-muted-foreground">
                {s.caseTitle}
              </span>
              <span className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                <MapPin className="size-3" />
                {s.location}
              </span>
            </div>
          </Link>
        ))}
      </CardContent>
    </Card>
  )
}

export function UpcomingDeadlines() {
  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle>Upcoming Deadlines</CardTitle>
        <CalendarClock className="size-4 text-muted-foreground" />
      </CardHeader>
      <CardContent className="space-y-1 pt-1">
        {upcomingDeadlines.map((d) => (
          <Link
            key={d.id}
            href={`/cases/${d.caseId}`}
            className="flex items-center gap-3 rounded-lg p-2.5 transition-colors hover:bg-muted/50"
          >
            <UrgencyDot urgency={d.urgency} />
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-sm font-medium">{d.title}</span>
              <span className="truncate text-xs text-muted-foreground">
                {d.kind} · {d.caseTitle}
              </span>
            </div>
            <span
              className={cn(
                'ml-auto shrink-0 text-xs font-medium',
                d.urgency === 'overdue'
                  ? 'text-destructive'
                  : 'text-muted-foreground',
              )}
            >
              {formatDate(d.date)}
            </span>
          </Link>
        ))}
      </CardContent>
    </Card>
  )
}

export function RecentCases() {
  const recent = [...cases]
    .sort((a, b) => b.lastUpdated.localeCompare(a.lastUpdated))
    .slice(0, 5)
  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle>Recent Cases</CardTitle>
        <Link
          href="/cases"
          className="flex items-center gap-0.5 text-xs font-medium text-primary hover:underline"
        >
          View all <ChevronRight className="size-3.5" />
        </Link>
      </CardHeader>
      <CardContent className="pt-1">
        <div className="divide-y divide-border">
          {recent.map((c) => (
            <Link
              key={c.id}
              href={`/cases/${c.id}`}
              className="-mx-2 flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-muted/50"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Gavel className="size-4" />
              </span>
              <div className="flex min-w-0 flex-col">
                <span className="truncate text-sm font-medium">{c.title}</span>
                <span className="truncate text-xs text-muted-foreground">
                  {c.number} · {getClient(c.clientId)?.name}
                </span>
              </div>
              <div className="ml-auto hidden shrink-0 items-center gap-2 sm:flex">
                <PriorityBadge priority={c.priority} />
                <CaseStatusBadge status={c.status} />
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export function PendingPayments() {
  const pending = cases
    .flatMap((c) =>
      c.payments
        .filter((p) => p.status !== 'paid')
        .map((p) => ({ ...p, caseTitle: c.title, caseId: c.id })),
    )
    .slice(0, 4)
  const total = pending.reduce((s, p) => s + (p.amount - p.paidAmount), 0)
  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle>Pending Payments</CardTitle>
        <span className="text-sm font-semibold text-destructive">
          {money(total)}
        </span>
      </CardHeader>
      <CardContent className="space-y-1 pt-1">
        {pending.map((p) => (
          <Link
            key={`${p.caseId}-${p.id}`}
            href={`/cases/${p.caseId}`}
            className="flex items-center gap-3 rounded-lg p-2.5 transition-colors hover:bg-muted/50"
          >
            <div className="flex min-w-0 flex-col">
              <span className="truncate text-sm font-medium">
                {p.caseTitle}
              </span>
              <span className="truncate text-xs text-muted-foreground">
                {p.invoice} · due {formatDate(p.dueDate)}
              </span>
            </div>
            <div className="ml-auto flex shrink-0 items-center gap-2">
              <span className="text-sm font-medium tabular-nums">
                {money(p.amount - p.paidAmount)}
              </span>
              <PaymentStatusBadge status={p.status} />
            </div>
          </Link>
        ))}
      </CardContent>
    </Card>
  )
}

export function RecentActivity() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="pt-1">
        <ol className="space-y-4">
          {recentActivity.map((a) => (
            <li key={a.id} className="flex gap-3">
              <Avatar initials={a.initials} className="size-7 text-[10px]" />
              <div className="flex min-w-0 flex-col">
                <p className="text-sm leading-snug">
                  <span className="font-medium">{a.actor}</span>{' '}
                  <span className="text-muted-foreground">{a.action}</span>{' '}
                  <Link
                    href={`/cases/${a.caseId}`}
                    className="font-medium text-foreground hover:text-primary hover:underline"
                  >
                    {a.target}
                  </Link>
                </p>
                <span className="text-xs text-muted-foreground">{a.time}</span>
              </div>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  )
}

export function DashboardStats() {
  const activeCases = cases.filter((c) => c.status === 'active').length
  const totalOutstanding = cases.reduce((s, c) => s + c.outstandingFees, 0)
  const hearingsThisWeek = cases.filter((c) => c.nextHearing).length
  const stats = [
    {
      label: 'Active Cases',
      value: activeCases,
      icon: Gavel,
      tone: 'bg-primary/10 text-primary',
    },
    {
      label: 'Total Clients',
      value: clients.length,
      icon: Users,
      tone: 'bg-success/12 text-success',
    },
    {
      label: 'Hearings Scheduled',
      value: hearingsThisWeek,
      icon: CalendarClock,
      tone: 'bg-info/10 text-info',
    },
    {
      label: 'Outstanding Fees',
      value: money(totalOutstanding),
      icon: ArrowUpRight,
      tone: 'bg-warning/18 text-warning-foreground',
    },
  ]
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((s) => {
        const Icon = s.icon
        return (
          <Card key={s.label}>
            <CardContent className="flex items-center gap-3 p-4">
              <span
                className={cn(
                  'flex size-10 shrink-0 items-center justify-center rounded-lg',
                  s.tone,
                )}
              >
                <Icon className="size-5" />
              </span>
              <div className="flex flex-col">
                <span className="text-xl font-semibold tracking-tight tabular-nums">
                  {s.value}
                </span>
                <span className="text-xs text-muted-foreground">{s.label}</span>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
