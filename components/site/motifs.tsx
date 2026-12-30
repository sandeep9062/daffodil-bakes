import { cn } from '@/lib/utils'

export function Daffodil({ className, title }: { className?: string; title?: string }) {
  const petals = [0, 60, 120, 180, 240, 300]
  return (
    <svg
      viewBox="0 0 100 100"
      className={cn('size-8', className)}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title ? <title>{title}</title> : null}
      {petals.map((deg) => (
        <ellipse
          key={deg}
          cx="50"
          cy="24"
          rx="14"
          ry="24"
          fill="var(--cream)"
          stroke="var(--daffodil)"
          strokeWidth="4"
          transform={`rotate(${deg} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="17" fill="var(--daffodil)" />
      <circle cx="50" cy="50" r="9" fill="#F5A623" />
    </svg>
  )
}

export function Wave({
  className,
  flip = false,
}: {
  className?: string
  flip?: boolean
}) {
  return (
    <svg
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn('block h-10 w-full md:h-16', flip && 'rotate-180', className)}
    >
      <path
        d="M0,40 C120,80 240,0 360,40 C480,80 600,0 720,40 C840,80 960,0 1080,40 C1200,80 1320,0 1440,40 L1440,80 L0,80 Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
}: {
  eyebrow: string
  title: string
  description?: string
  align?: 'center' | 'left'
  className?: string
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        align === 'center' ? 'items-center text-center' : 'items-start text-left',
        className,
      )}
    >
      <span className="font-script text-2xl text-chocolate/80 md:text-3xl">{eyebrow}</span>
      <h2 className="text-3xl font-bold leading-tight md:text-5xl">{title}</h2>
      {description ? (
        <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground md:text-lg">{description}</p>
      ) : null}
    </div>
  )
}
