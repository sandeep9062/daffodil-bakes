'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { Daffodil } from '@/components/site/motifs'
import { fieldClass, pill } from '@/lib/format'
import { cn } from '@/lib/utils'

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const value = email.trim()
    if (!value) return setError('Please enter your email address.')
    if (!EMAIL_RE.test(value)) return setError('That email doesn’t look quite right.')
    setError('')
    setEmail('')
    toast.success('You’re on the list!', { description: 'Watch your inbox for a 10% welcome treat.' })
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 md:px-8">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-primary px-6 py-12 text-center md:px-12 md:py-16">
        <Daffodil className="absolute -left-6 -top-6 size-28 opacity-90" />
        <Daffodil className="absolute -bottom-8 -right-4 size-36 opacity-90" />
        <div className="relative mx-auto flex max-w-xl flex-col items-center gap-4">
          <span className="font-script text-3xl">Join the bread club</span>
          <h2 className="text-3xl font-bold leading-tight md:text-5xl">Warm news, every Friday</h2>
          <p className="leading-relaxed">
            New flavours, weekend specials and first dibs on festive boxes. Plus 10% off your first order.
          </p>
          <form onSubmit={onSubmit} noValidate className="mt-2 flex w-full flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <div className="flex-1 text-left">
              <input
                id="newsletter-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (error) setError('')
                }}
                aria-invalid={!!error}
                aria-describedby={error ? 'newsletter-error' : undefined}
                className={cn(fieldClass, 'border-chocolate/20')}
              />
              {error ? (
                <p id="newsletter-error" role="alert" className="mt-2 text-sm font-semibold text-destructive">
                  {error}
                </p>
              ) : null}
            </div>
            <button type="submit" className={pill.dark}>
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
