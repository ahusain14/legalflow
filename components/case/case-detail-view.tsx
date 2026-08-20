'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  CalendarClock,
  Gavel,
  FileText,
  StickyNote,
  Receipt,
  BellRing,
  Building2,
  Scale,
  Pencil,
} from 'lucide-react'
import type { Case } from '@/lib/data'
import { getClient, getLawyer, formatDate } from '@/lib/data'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Avatar } from '@/components/ui/avatar'
import {
  CaseStatusBadge,
  PriorityBadge,
} from '@/components/status-badges'
import { ProgressTracker } from '@/components/case/progress-tracker'
import { CaseTimeline } from '@/components/case/case-timeline'
import { SummaryCard } from '@/components/case/summary-card'
import {
  HearingsPanel,
  DocumentsPanel,
  NotesPanel,
  PaymentsPanel,
  RemindersPanel,
} from '@/components/case/tab-panels'

const tabs = [
  { id: 'overview', label: 'Overview', icon: Scale },
  { id: 'hearings', label: 'Hearings', icon: Gavel },
  { id: 'documents', label: 'Documents', icon: FileText },
  { id: 'notes', label: 'Notes', icon: StickyNote },
  { id: 'payments', label: 'Payments', icon: Receipt },
  { id: 'reminders', label: 'Reminders', icon: BellRing },
] as const

type TabId = (typeof tabs)[number]['id']

export function CaseDetailView({ caseData }: { caseData: Case }) {
  const [active, setActive] = useState<TabId>('overview')
  const client = getClient(caseData.clientId)
  const lawyer = getLawyer(caseData.lawyerId)

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Link
          href="/cases"
          className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to cases
        </Link>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-muted-foreground">
                {caseData.number}
              </span>
              <CaseStatusBadge status={caseData.status} />
              <PriorityBadge priority={caseData.priority} />
            </div>
            <h1 className="text-2xl font-semibold tracking-tight text-balance">
              {caseData.title}
            </h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="size-4" />
                {caseData.court} · {caseData.courtroom}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Gavel className="size-4" />
                {caseData.judge}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Pencil className="size-4" />
              Edit case
            </Button>
            <Button size="sm">
              <CalendarClock className="size-4" />
              Schedule hearing
            </Button>
          </div>
        </div>
      </div>

      {/* Key facts strip */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Card className="p-4">
          <p className="text-xs text-muted-foreground">Client</p>
          {client && (
            <div className="mt-2 flex items-center gap-2">
              <Avatar
                initials={client.name.slice(0, 2).toUpperCase()}
                colorClassName={client.avatarColor}
                className="size-7 text-[10px]"
              />
              <span className="truncate text-sm font-medium">{client.name}</span>
            </div>
          )}
        </Card>
        <Card className="p-4">
          <p className="text-xs text-muted-foreground">Case type</p>
          <p className="mt-2 text-sm font-medium">{caseData.type}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-muted-foreground">Filed on</p>
          <p className="mt-2 text-sm font-medium">{formatDate(caseData.filedOn)}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-muted-foreground">Handling lawyer</p>
          <p className="mt-2 truncate text-sm font-medium">
            {lawyer?.name ?? '—'}
          </p>
        </Card>
      </div>

      {/* Tabs */}
      <div className="border-b border-border">
        <div className="-mb-px flex gap-1 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = active === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActive(tab.id)}
                className={
                  'inline-flex items-center gap-1.5 whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-medium transition-colors ' +
                  (isActive
                    ? 'border-primary text-foreground'
                    : 'border-transparent text-muted-foreground hover:text-foreground')
                }
              >
                <Icon className="size-4" />
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      {active === 'overview' && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="flex flex-col gap-6 lg:col-span-2">
            <SummaryCard caseData={caseData} />
            <Card className="p-5">
              <h2 className="text-sm font-semibold">Case progress</h2>
              <div className="mt-5">
                <ProgressTracker stages={caseData.stages} />
              </div>
            </Card>
          </div>
          <Card className="p-5">
            <h2 className="text-sm font-semibold">Timeline</h2>
            <div className="mt-4">
              <CaseTimeline events={caseData.timeline} />
            </div>
          </Card>
        </div>
      )}

      {active === 'hearings' && <HearingsPanel caseData={caseData} />}
      {active === 'documents' && <DocumentsPanel caseData={caseData} />}
      {active === 'notes' && <NotesPanel caseData={caseData} />}
      {active === 'payments' && <PaymentsPanel caseData={caseData} />}
      {active === 'reminders' && <RemindersPanel caseData={caseData} />}
    </div>
  )
}
