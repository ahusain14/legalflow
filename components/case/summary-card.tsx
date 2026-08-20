import {
  Phone,
  Mail,
  Building2,
  Scale,
  User,
  CalendarClock,
  Wallet,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import {
  CaseStatusBadge,
  PriorityBadge,
  healthBar,
  healthTone,
} from '@/components/status-badges'
import {
  formatDate,
  getClient,
  getLawyer,
  money,
  type Case,
} from '@/lib/data'
import { cn } from '@/lib/utils'

function HealthRing({ score }: { score: number }) {
  const r = 34
  const c = 2 * Math.PI * r
  const offset = c - (score / 100) * c
  return (
    <div className="relative flex size-24 items-center justify-center">
      <svg className="size-24 -rotate-90" viewBox="0 0 80 80">
        <circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          strokeWidth="7"
          className="stroke-muted"
        />
        <circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          className={cn(
            score >= 85
              ? 'stroke-success'
              : score >= 65
                ? 'stroke-warning'
                : 'stroke-destructive',
          )}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className={cn('text-xl font-semibold', healthTone(score))}>
          {score}%
        </span>
        <span className="text-[10px] text-muted-foreground">Health</span>
      </div>
    </div>
  )
}

function Row({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ElementType
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex items-center gap-3 py-2">
      <Icon className="size-4 shrink-0 text-muted-foreground" />
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="ml-auto text-right text-sm font-medium">{children}</span>
    </div>
  )
}

export function SummaryCard({ caseData }: { caseData: Case }) {
  const client = getClient(caseData.clientId)
  const lawyer = getLawyer(caseData.lawyerId)
  const factors = [
    { ok: caseData.outstandingFees === 0, label: 'Payments up to date' },
    { ok: !!caseData.nextHearing, label: 'Next hearing scheduled' },
    { ok: caseData.healthScore >= 80, label: 'No overdue deadlines' },
    { ok: caseData.documents.length >= 2, label: 'Required documents uploaded' },
  ]

  return (
    <div className="space-y-4">
      {/* Health */}
      <Card>
        <CardContent className="flex items-center gap-4 p-5">
          <HealthRing score={caseData.healthScore} />
          <div className="flex flex-1 flex-col gap-1.5">
            {factors.map((f) => (
              <div key={f.label} className="flex items-center gap-2 text-xs">
                {f.ok ? (
                  <CheckCircle2 className="size-3.5 text-success" />
                ) : (
                  <AlertCircle className="size-3.5 text-warning" />
                )}
                <span
                  className={cn(
                    f.ok ? 'text-foreground' : 'text-muted-foreground',
                  )}
                >
                  {f.label}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Client contact */}
      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle>Client</CardTitle>
          {client?.company && (
            <Building2 className="size-4 text-muted-foreground" />
          )}
        </CardHeader>
        <CardContent className="pt-1">
          <p className="text-sm font-semibold">{client?.name}</p>
          <div className="mt-3 space-y-2">
            <a
              href={`tel:${client?.phone}`}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
            >
              <Phone className="size-3.5" />
              {client?.phone}
            </a>
            <a
              href={`mailto:${client?.email}`}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
            >
              <Mail className="size-3.5" />
              <span className="truncate">{client?.email}</span>
            </a>
          </div>
          <div className="mt-3 flex gap-2">
            <Button variant="outline" size="sm" className="flex-1">
              <Phone />
              Call
            </Button>
            <Button variant="outline" size="sm" className="flex-1">
              <Mail />
              Email
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Case details */}
      <Card>
        <CardHeader>
          <CardTitle>Case Details</CardTitle>
        </CardHeader>
        <CardContent className="divide-y divide-border pt-1">
          <Row icon={Scale} label="Court">
            {caseData.court}
          </Row>
          <Row icon={Building2} label="Courtroom">
            {caseData.courtroom}
          </Row>
          <Row icon={User} label="Judge">
            {caseData.judge}
          </Row>
          <Row icon={Scale} label="Case Type">
            {caseData.type}
          </Row>
          <Row icon={User} label="Assigned">
            {lawyer?.name}
          </Row>
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-muted-foreground">Priority</span>
            <PriorityBadge priority={caseData.priority} />
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-muted-foreground">Status</span>
            <CaseStatusBadge status={caseData.status} />
          </div>
          <Row icon={CalendarClock} label="Next Hearing">
            {caseData.nextHearing ? formatDate(caseData.nextHearing) : '—'}
          </Row>
          <Row icon={Wallet} label="Outstanding">
            <span
              className={cn(
                caseData.outstandingFees > 0
                  ? 'text-destructive'
                  : 'text-success',
              )}
            >
              {money(caseData.outstandingFees)}
            </span>
          </Row>
          <div className="py-3">
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">{caseData.progress}%</span>
            </div>
            <Progress
              value={caseData.progress}
              indicatorClassName={healthBar(caseData.healthScore)}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
