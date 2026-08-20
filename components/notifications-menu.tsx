'use client'

import { useEffect, useRef, useState } from 'react'
import {
  Bell,
  Gavel,
  CreditCard,
  CalendarClock,
  FileText,
  UserPlus,
} from 'lucide-react'
import { notifications } from '@/lib/data'
import { cn } from '@/lib/utils'

const iconMap = {
  hearing: Gavel,
  payment: CreditCard,
  deadline: CalendarClock,
  document: FileText,
  client: UserPlus,
} as const

export function NotificationsMenu() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const unread = notifications.filter((n) => n.unread).length

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="relative flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        aria-label="Notifications"
      >
        <Bell className="size-4.5" />
        {unread > 0 && (
          <span className="absolute right-1.5 top-1.5 flex size-2 items-center justify-center">
            <span className="absolute inline-flex size-2 animate-ping rounded-full bg-destructive/60" />
            <span className="relative inline-flex size-2 rounded-full bg-destructive" />
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 z-50 mt-2 w-80 overflow-hidden rounded-xl border border-border bg-popover shadow-xl">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <span className="text-sm font-semibold">Notifications</span>
            <span className="rounded-md bg-primary/10 px-1.5 py-0.5 text-xs font-medium text-primary">
              {unread} new
            </span>
          </div>
          <div className="max-h-96 overflow-y-auto">
            {notifications.map((n) => {
              const Icon = iconMap[n.type]
              return (
                <div
                  key={n.id}
                  className={cn(
                    'flex gap-3 px-4 py-3 transition-colors hover:bg-accent',
                    n.unread && 'bg-primary/[0.03]',
                  )}
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                    <Icon className="size-4" />
                  </span>
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <span className="text-sm font-medium leading-tight">
                      {n.title}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {n.description}
                    </span>
                    <span className="text-xs text-muted-foreground/70">
                      {n.time}
                    </span>
                  </div>
                  {n.unread && (
                    <span className="mt-1 size-2 shrink-0 rounded-full bg-primary" />
                  )}
                </div>
              )
            })}
          </div>
          <button className="w-full border-t border-border py-2.5 text-center text-sm font-medium text-primary transition-colors hover:bg-accent">
            View all notifications
          </button>
        </div>
      )}
    </div>
  )
}
