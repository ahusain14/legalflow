'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, SlidersHorizontal, Gavel } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Avatar } from '@/components/ui/avatar'
import { Card } from '@/components/ui/card'
import {
  CaseStatusBadge,
  PriorityBadge,
  healthTone,
} from '@/components/status-badges'
import {
  cases,
  formatDate,
  getClient,
  getLawyer,
  type Case,
} from '@/lib/data'
import { cn } from '@/lib/utils'

type Filter =
  | 'all'
  | 'active'
  | 'closed'
  | 'Civil'
  | 'Criminal'
  | 'High Court'
  | 'District Court'
  | 'high'

const filters: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All Cases' },
  { key: 'active', label: 'Active' },
  { key: 'closed', label: 'Closed' },
  { key: 'Civil', label: 'Civil' },
  { key: 'Criminal', label: 'Criminal' },
  { key: 'High Court', label: 'High Court' },
  { key: 'District Court', label: 'District Court' },
  { key: 'high', label: 'High Priority' },
]

function matches(c: Case, f: Filter) {
  switch (f) {
    case 'all':
      return true
    case 'active':
      return c.status === 'active'
    case 'closed':
      return c.status === 'closed'
    case 'Civil':
    case 'Criminal':
      return c.type === f
    case 'High Court':
    case 'District Court':
      return c.court === f
    case 'high':
      return c.priority === 'high'
  }
}

export function CasesView() {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  const rows = useMemo(() => {
    const q = query.toLowerCase()
    return cases.filter((c) => {
      if (!matches(c, filter)) return false
      if (!q) return true
      const client = getClient(c.clientId)?.name ?? ''
      return (
        c.title.toLowerCase().includes(q) ||
        c.number.toLowerCase().includes(q) ||
        client.toLowerCase().includes(q)
      )
    })
  }, [query, filter])

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cases or clients..."
            className="pl-9"
          />
        </div>
        <div className="flex items-center gap-1 text-sm text-muted-foreground sm:ml-auto">
          <SlidersHorizontal className="size-4" />
          <span>
            {rows.length} of {cases.length}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={cn(
              'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
              filter === f.key
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-card text-muted-foreground hover:border-ring/40 hover:text-foreground',
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40 text-left text-xs font-medium text-muted-foreground">
                <th className="px-4 py-2.5 font-medium">Case</th>
                <th className="px-4 py-2.5 font-medium">Client</th>
                <th className="px-4 py-2.5 font-medium">Court</th>
                <th className="px-4 py-2.5 font-medium">Status</th>
                <th className="px-4 py-2.5 font-medium">Priority</th>
                <th className="px-4 py-2.5 font-medium">Next Hearing</th>
                <th className="px-4 py-2.5 font-medium">Lawyer</th>
                <th className="px-4 py-2.5 font-medium">Health</th>
                <th className="px-4 py-2.5 font-medium">Updated</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((c) => {
                const client = getClient(c.clientId)
                const lawyer = getLawyer(c.lawyerId)
                return (
                  <tr
                    key={c.id}
                    onClick={() => router.push(`/cases/${c.id}`)}
                    className="cursor-pointer border-b border-border transition-colors last:border-0 hover:bg-muted/40"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <Gavel className="size-4" />
                        </span>
                        <div className="flex flex-col">
                          <span className="font-medium leading-tight">
                            {c.title}
                          </span>
                          <span className="font-mono text-xs text-muted-foreground">
                            {c.number}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {client?.name}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {c.court}
                    </td>
                    <td className="px-4 py-3">
                      <CaseStatusBadge status={c.status} />
                    </td>
                    <td className="px-4 py-3">
                      <PriorityBadge priority={c.priority} />
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {c.nextHearing ? formatDate(c.nextHearing) : '—'}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Avatar
                          initials={lawyer?.initials ?? '?'}
                          className="size-6 text-[10px]"
                        />
                        <span className="text-muted-foreground">
                          {lawyer?.name.split(' ')[0]}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={cn(
                          'font-medium tabular-nums',
                          healthTone(c.healthScore),
                        )}
                      >
                        {c.healthScore}%
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {formatDate(c.lastUpdated)}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        {rows.length === 0 && (
          <div className="flex flex-col items-center gap-2 py-16 text-center">
            <Gavel className="size-7 text-muted-foreground" />
            <p className="text-sm font-medium">No cases found</p>
            <p className="text-sm text-muted-foreground">
              Try adjusting your search or filters.
            </p>
          </div>
        )}
      </Card>
    </div>
  )
}
