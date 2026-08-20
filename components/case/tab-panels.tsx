import {
  Plus,
  Gavel,
  MapPin,
  User,
  Download,
  Sparkles,
  FileText,
  File,
  Image as ImageIcon,
  ScrollText,
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { PaymentStatusBadge, UrgencyDot } from '@/components/status-badges'
import {
  formatDate,
  money,
  type Case,
  type CaseDocument,
  type DocType,
} from '@/lib/data'
import { cn } from '@/lib/utils'

function SectionHeader({
  title,
  action,
}: {
  title: string
  action: string
}) {
  return (
    <div className="flex items-center justify-between">
      <h3 className="text-sm font-semibold">{title}</h3>
      <Button variant="outline" size="sm">
        <Plus />
        {action}
      </Button>
    </div>
  )
}

const hearingTone = {
  upcoming: 'info' as const,
  completed: 'success' as const,
  adjourned: 'warning' as const,
}

export function HearingsPanel({ caseData }: { caseData: Case }) {
  const ordered = [...caseData.hearings].sort((a, b) =>
    b.date.localeCompare(a.date),
  )
  return (
    <div className="space-y-4">
      <SectionHeader title="Hearing History" action="Add Hearing" />
      <div className="space-y-3">
        {ordered.map((h) => (
          <Card key={h.id}>
            <CardContent className="p-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Gavel className="size-4" />
                </span>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold">
                    {formatDate(h.date)} · {h.time}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {h.outcome}
                  </span>
                </div>
                <Badge variant={hearingTone[h.status]} className="ml-auto">
                  {h.status}
                </Badge>
              </div>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="size-3" />
                  {h.courtroom}
                </span>
                <span className="flex items-center gap-1">
                  <User className="size-3" />
                  {h.judge}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{h.notes}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

const docIcon: Record<DocType, React.ElementType> = {
  Orders: ScrollText,
  Judgments: ScrollText,
  Evidence: FileText,
  Petitions: FileText,
  Contracts: File,
  Photos: ImageIcon,
  Other: File,
}

const folders: DocType[] = [
  'Orders',
  'Judgments',
  'Evidence',
  'Petitions',
  'Contracts',
  'Photos',
  'Other',
]

export function DocumentsPanel({ caseData }: { caseData: Case }) {
  const counts = folders.map((f) => ({
    name: f,
    count: caseData.documents.filter((d) => d.type === f).length,
  }))
  return (
    <div className="space-y-4">
      <SectionHeader title="Documents" action="Upload" />

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
        {counts.map((f) => {
          const Icon = docIcon[f.name]
          return (
            <div
              key={f.name}
              className="flex flex-col items-center gap-1.5 rounded-lg border border-border bg-card p-3 text-center"
            >
              <Icon className="size-5 text-primary" />
              <span className="text-xs font-medium">{f.name}</span>
              <span className="text-[10px] text-muted-foreground">
                {f.count} file{f.count === 1 ? '' : 's'}
              </span>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {caseData.documents.map((d: CaseDocument) => {
          const Icon = docIcon[d.type]
          return (
            <Card key={d.id} className="transition-colors hover:border-ring/40">
              <CardContent className="flex items-start gap-3 p-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <Icon className="size-5" />
                </span>
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-sm font-medium">{d.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {d.type} · {d.size} · {formatDate(d.uploadedAt)}
                  </span>
                  {d.aiSummary && (
                    <Badge variant="info" className="mt-2 w-fit">
                      <Sparkles className="size-3" />
                      AI Summary
                    </Badge>
                  )}
                </div>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Download ${d.name}`}
                >
                  <Download />
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

export function NotesPanel({ caseData }: { caseData: Case }) {
  return (
    <div className="space-y-4">
      <SectionHeader title="Notes" action="Add Note" />
      <div className="space-y-3">
        {caseData.notes.map((n) => (
          <Card key={n.id}>
            <CardContent className="p-4">
              <div className="flex items-center gap-2.5">
                <Avatar initials={n.authorInitials} className="size-7 text-[10px]" />
                <span className="text-sm font-medium">{n.author}</span>
                <span className="ml-auto text-xs text-muted-foreground">
                  {n.timestamp}
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {n.content}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

export function PaymentsPanel({ caseData }: { caseData: Case }) {
  const paid = caseData.payments.reduce((s, p) => s + p.paidAmount, 0)
  const total = caseData.payments.reduce((s, p) => s + p.amount, 0)
  const outstanding = total - paid
  const summary = [
    { label: 'Total Billed', value: money(total), tone: 'text-foreground' },
    { label: 'Paid', value: money(paid), tone: 'text-success' },
    {
      label: 'Outstanding',
      value: money(outstanding),
      tone: outstanding > 0 ? 'text-destructive' : 'text-success',
    },
  ]
  return (
    <div className="space-y-4">
      <SectionHeader title="Payments" action="Add Payment" />

      <div className="grid grid-cols-3 gap-3">
        {summary.map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className={cn('mt-1 text-lg font-semibold tabular-nums', s.tone)}>
                {s.value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40 text-left text-xs font-medium text-muted-foreground">
                <th className="px-4 py-2.5">Invoice</th>
                <th className="px-4 py-2.5">Description</th>
                <th className="px-4 py-2.5">Due</th>
                <th className="px-4 py-2.5 text-right">Amount</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-4 py-2.5" />
              </tr>
            </thead>
            <tbody>
              {caseData.payments.map((p) => (
                <tr
                  key={p.id}
                  className="border-b border-border last:border-0"
                >
                  <td className="px-4 py-3 font-mono text-xs">{p.invoice}</td>
                  <td className="px-4 py-3">{p.description}</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {formatDate(p.dueDate)}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums">
                    {money(p.amount)}
                  </td>
                  <td className="px-4 py-3">
                    <PaymentStatusBadge status={p.status} />
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Button variant="ghost" size="icon-sm" aria-label="Download receipt">
                      <Download />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}

export function RemindersPanel({ caseData }: { caseData: Case }) {
  if (caseData.reminders.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 py-16 text-center">
        <p className="text-sm font-medium">No reminders</p>
        <p className="text-sm text-muted-foreground">
          This case has no active reminders.
        </p>
      </div>
    )
  }
  return (
    <div className="space-y-4">
      <SectionHeader title="Reminders" action="Add Reminder" />
      <div className="space-y-2">
        {caseData.reminders.map((r) => (
          <Card key={r.id}>
            <CardContent className="flex items-center gap-3 p-4">
              <UrgencyDot urgency={r.urgency} />
              <div className="flex flex-col">
                <span className="text-sm font-medium">{r.title}</span>
                <span className="text-xs text-muted-foreground">{r.kind}</span>
              </div>
              <div className="ml-auto flex items-center gap-3">
                <span
                  className={cn(
                    'text-sm font-medium',
                    r.urgency === 'overdue'
                      ? 'text-destructive'
                      : r.urgency === 'soon'
                        ? 'text-warning-foreground'
                        : 'text-muted-foreground',
                  )}
                >
                  {formatDate(r.date)}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

export function ProgressLegend({ caseData }: { caseData: Case }) {
  return (
    <Progress value={caseData.progress} />
  )
}
