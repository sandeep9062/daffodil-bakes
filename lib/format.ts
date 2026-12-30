const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

export function formatINR(value: number) {
  return inr.format(value)
}

export function roundToTen(value: number) {
  return Math.round(value / 10) * 10
}

export const pillBase =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 outline-none focus-visible:ring-4 focus-visible:ring-ring/40 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0'

export const pill = {
  primary: `${pillBase} h-12 px-6 bg-primary text-primary-foreground shadow-md shadow-daffodil/30 hover:-translate-y-0.5 hover:shadow-lg`,
  pink: `${pillBase} h-12 px-6 bg-secondary text-secondary-foreground shadow-md shadow-strawberry/25 hover:-translate-y-0.5 hover:shadow-lg`,
  dark: `${pillBase} h-12 px-6 bg-foreground text-background hover:-translate-y-0.5 hover:shadow-lg`,
  outline: `${pillBase} h-12 px-6 border-2 border-foreground text-foreground hover:bg-foreground hover:text-background`,
}

export const fieldClass =
  'h-12 w-full rounded-xl border-2 border-input bg-card px-4 text-base text-foreground placeholder:text-muted-foreground/80 outline-none transition focus-visible:border-strawberry focus-visible:ring-4 focus-visible:ring-ring/20 aria-invalid:border-destructive'
