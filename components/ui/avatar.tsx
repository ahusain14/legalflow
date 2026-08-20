import { cn } from '@/lib/utils'

function Avatar({
  initials,
  className,
  colorClassName,
}: {
  initials: string
  className?: string
  colorClassName?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold',
        colorClassName ?? 'bg-primary/10 text-primary',
        className,
      )}
      aria-hidden="true"
    >
      {initials}
    </span>
  )
}

export { Avatar }
