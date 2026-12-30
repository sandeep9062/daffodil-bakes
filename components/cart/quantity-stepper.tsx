'use client'

import { Minus, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { MAX_QTY } from '@/components/cart/cart-provider'

export function QuantityStepper({
  value,
  onChange,
  label,
  min = 1,
  max = MAX_QTY,
  size = 'md',
}: {
  value: number
  onChange: (value: number) => void
  label: string
  min?: number
  max?: number
  size?: 'sm' | 'md'
}) {
  const btn = cn(
    'flex items-center justify-center rounded-full transition hover:bg-primary disabled:opacity-40 disabled:hover:bg-transparent outline-none focus-visible:ring-4 focus-visible:ring-ring/40',
    size === 'sm' ? 'size-8' : 'size-11',
  )
  return (
    <div
      role="group"
      aria-label={`Quantity for ${label}`}
      className={cn('inline-flex items-center rounded-full border-2 border-input bg-card', size === 'sm' ? 'p-0.5' : 'p-1')}
    >
      <button
        type="button"
        className={btn}
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label={value === 1 && min === 0 ? `Remove ${label}` : 'Decrease quantity'}
      >
        <Minus className="size-4" aria-hidden="true" />
      </button>
      <span aria-live="polite" className={cn('text-center font-semibold tabular-nums', size === 'sm' ? 'w-7 text-sm' : 'w-10')}>
        {value}
      </span>
      <button
        type="button"
        className={btn}
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label="Increase quantity"
      >
        <Plus className="size-4" aria-hidden="true" />
      </button>
    </div>
  )
}
