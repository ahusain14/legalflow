'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Search, Mail, Phone, Building2, User, ArrowUpRight } from 'lucide-react'
import {
  clients,
  getCasesForClient,
  clientOutstanding,
  formatDate,
  money,
} from '@/lib/data'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Avatar } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'

export function ClientsView() {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return clients
    return clients.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        (c.company?.toLowerCase().includes(q) ?? false),
    )
  }, [query])

  return (
    <div className="flex flex-col gap-5">
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search clients..."
          className="pl-9"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((client) => {
          const clientCases = getCasesForClient(client.id)
          const active = clientCases.filter((c) => c.status === 'active').length
          const outstanding = clientOutstanding(client.id)
          const isCompany = Boolean(client.company)
          return (
            <Card key={client.id} className="flex flex-col p-5">
              <div className="flex items-start gap-3">
                <Avatar
                  initials={client.name.slice(0, 2).toUpperCase()}
                  colorClassName={client.avatarColor}
                  className="size-11 text-sm"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{client.name}</p>
                  <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-muted-foreground">
                    {isCompany ? (
                      <Building2 className="size-3.5" />
                    ) : (
                      <User className="size-3.5" />
                    )}
                    {isCompany ? 'Organization' : 'Individual'}
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-1.5 text-sm">
                <p className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="size-4 shrink-0" />
                  <span className="truncate">{client.email}</span>
                </p>
                <p className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="size-4 shrink-0" />
                  {client.phone}
                </p>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 rounded-lg bg-muted/50 p-3 text-center">
                <div>
                  <p className="text-base font-semibold tabular-nums">
                    {clientCases.length}
                  </p>
                  <p className="text-[11px] text-muted-foreground">Cases</p>
                </div>
                <div>
                  <p className="text-base font-semibold tabular-nums">{active}</p>
                  <p className="text-[11px] text-muted-foreground">Active</p>
                </div>
                <div>
                  <p
                    className={
                      'text-base font-semibold tabular-nums ' +
                      (outstanding > 0 ? 'text-destructive' : 'text-foreground')
                    }
                  >
                    {outstanding > 0 ? money(outstanding) : '$0'}
                  </p>
                  <p className="text-[11px] text-muted-foreground">Due</p>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-2">
                <p className="text-xs font-medium text-muted-foreground">
                  Recent cases
                </p>
                {clientCases.slice(0, 2).map((c) => (
                  <Link
                    key={c.id}
                    href={`/cases/${c.id}`}
                    className="group flex items-center justify-between gap-2 rounded-md border border-border px-3 py-2 text-sm transition-colors hover:border-primary/40 hover:bg-muted/40"
                  >
                    <span className="truncate">{c.title}</span>
                    <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                  </Link>
                ))}
                {clientCases.length === 0 && (
                  <p className="text-sm text-muted-foreground">No cases yet</p>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
                <span>Client since {formatDate(client.since)}</span>
                <Badge tone="neutral">Last visit {formatDate(client.lastVisit)}</Badge>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
