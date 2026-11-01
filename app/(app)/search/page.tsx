'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Search as SearchIcon, FileText, Users, Scale } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { cases, clients } from '@/lib/data'

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const caseResults = useMemo(() => q ? cases.filter(c => `${c.title} ${c.number} ${c.type}`.toLowerCase().includes(q)) : [], [q])
  const clientResults = useMemo(() => q ? clients.filter(c => `${c.name} ${c.email} ${c.company ?? ''}`.toLowerCase().includes(q)) : [], [q])
  return <><PageHeader title="Search" description="Find matters, clients, and documents across your workspace." /><div className="space-y-5"><div className="relative max-w-2xl"><SearchIcon className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"/><Input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by case, client, or keyword..." className="h-12 pl-12 text-base"/></div>{!q?<Card className="flex flex-col items-center justify-center p-14 text-center"><SearchIcon className="size-10 text-muted-foreground/40"/><p className="mt-4 font-medium">Search your practice</p><p className="mt-1 max-w-sm text-sm text-muted-foreground">Start typing to find cases and clients by name, case number, or email.</p></Card>:<div className="grid gap-5 lg:grid-cols-2"><Card className="overflow-hidden"><div className="border-b border-border p-4"><p className="font-medium">Cases <span className="text-muted-foreground">({caseResults.length})</span></p></div>{caseResults.map(c=><Link key={c.id} href={`/cases/${c.id}`} className="flex items-center gap-3 border-b border-border p-4 last:border-0 hover:bg-muted/40"><div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary"><Scale className="size-4"/></div><div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{c.title}</p><p className="text-xs text-muted-foreground">{c.number} · {c.type}</p></div><Badge tone={c.status==='active'?'info':'neutral'}>{c.status}</Badge></Link>)}{caseResults.length===0&&<p className="p-6 text-sm text-muted-foreground">No case matches.</p>}</Card><Card className="overflow-hidden"><div className="border-b border-border p-4"><p className="font-medium">Clients <span className="text-muted-foreground">({clientResults.length})</span></p></div>{clientResults.map(c=><div key={c.id} className="flex items-center gap-3 border-b border-border p-4 last:border-0"><div className="flex size-9 items-center justify-center rounded-lg bg-muted text-muted-foreground"><Users className="size-4"/></div><div className="min-w-0"><p className="truncate text-sm font-medium">{c.name}</p><p className="truncate text-xs text-muted-foreground">{c.email}</p></div></div>)}{clientResults.length===0&&<p className="p-6 text-sm text-muted-foreground">No client matches.</p>}</Card></div>}</div></>
}
