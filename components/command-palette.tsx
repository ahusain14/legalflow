'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Scale,
  Users,
  FileText,
  CreditCard,
  Gavel,
  Search as SearchIcon,
  CornerDownLeft,
} from 'lucide-react'
import { cases, clients, getClient } from '@/lib/data'
import { cn } from '@/lib/utils'

type Result = {
  id: string
  group: 'Cases' | 'Clients' | 'Documents' | 'Hearings'
  label: string
  sub: string
  href: string
  icon: React.ElementType
}

function buildResults(): Result[] {
  const results: Result[] = []
  for (const c of cases) {
    results.push({
      id: `case-${c.id}`,
      group: 'Cases',
      label: c.title,
      sub: `${c.number} · ${getClient(c.clientId)?.name ?? ''}`,
      href: `/cases/${c.id}`,
      icon: Scale,
    })
  }
  for (const cl of clients) {
    results.push({
      id: `client-${cl.id}`,
      group: 'Clients',
      label: cl.name,
      sub: cl.email,
      href: `/clients/${cl.id}`,
      icon: Users,
    })
  }
  for (const c of cases) {
    for (const d of c.documents) {
      results.push({
        id: `doc-${c.id}-${d.id}`,
        group: 'Documents',
        label: d.name,
        sub: `${d.type} · ${c.title}`,
        href: `/cases/${c.id}`,
        icon: FileText,
      })
    }
    for (const h of c.hearings) {
      results.push({
        id: `hearing-${c.id}-${h.id}`,
        group: 'Hearings',
        label: `${c.title} — hearing`,
        sub: `${h.date} · ${h.courtroom}`,
        href: `/cases/${c.id}`,
        icon: CreditCard,
      })
    }
  }
  return results
}

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const all = useMemo(buildResults, [])

  const filtered = useMemo(() => {
    if (!query.trim()) return all.slice(0, 8)
    const q = query.toLowerCase()
    return all
      .filter(
        (r) =>
          r.label.toLowerCase().includes(q) || r.sub.toLowerCase().includes(q),
      )
      .slice(0, 12)
  }, [query, all])

  const grouped = useMemo(() => {
    const map = new Map<string, Result[]>()
    for (const r of filtered) {
      if (!map.has(r.group)) map.set(r.group, [])
      map.get(r.group)!.push(r)
    }
    return Array.from(map.entries())
  }, [filtered])

  useEffect(() => {
    if (!open) setQuery('')
  }, [open])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onOpenChange(false)
    }
    if (open) document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onOpenChange])

  if (!open) return null

  function go(href: string) {
    onOpenChange(false)
    router.push(href)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-foreground/30 p-4 pt-[12vh] backdrop-blur-sm"
      onClick={() => onOpenChange(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Global search"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-xl border border-border bg-popover shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border px-4">
          <SearchIcon className="size-4.5 shrink-0 text-muted-foreground" />
          {/* eslint-disable-next-line jsx-a11y/no-autofocus */}
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cases, clients, documents, hearings..."
            className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          <kbd className="hidden rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline">
            ESC
          </kbd>
        </div>

        <div className="max-h-[52vh] overflow-y-auto p-2">
          {grouped.length === 0 && (
            <div className="flex flex-col items-center gap-2 px-4 py-10 text-center">
              <Gavel className="size-6 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                No results for &ldquo;{query}&rdquo;
              </p>
            </div>
          )}
          {grouped.map(([group, items]) => (
            <div key={group} className="mb-1">
              <p className="px-2 py-1.5 text-xs font-medium text-muted-foreground">
                {group}
              </p>
              {items.map((r) => {
                const Icon = r.icon
                return (
                  <button
                    key={r.id}
                    onClick={() => go(r.href)}
                    className={cn(
                      'group flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left transition-colors',
                      'hover:bg-accent',
                    )}
                  >
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary">
                      <Icon className="size-4" />
                    </span>
                    <span className="flex min-w-0 flex-col">
                      <span className="truncate text-sm font-medium">
                        {r.label}
                      </span>
                      <span className="truncate text-xs text-muted-foreground">
                        {r.sub}
                      </span>
                    </span>
                    <CornerDownLeft className="ml-auto size-3.5 text-muted-foreground opacity-0 group-hover:opacity-100" />
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
