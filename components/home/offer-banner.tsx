'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { toast } from 'sonner'
import { Reveal } from '@/components/site/reveal'
import { pill } from '@/lib/format'

const CODE = 'HELLO2027'

export function OfferBanner() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CODE)
      setCopied(true)
      toast.success('Code copied — apply it at checkout')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error(`Couldn't copy. Your code is ${CODE}`)
    }
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
      <Reveal>
        <div className="relative grid overflow-hidden rounded-[2.5rem] bg-lavender text-chocolate md:grid-cols-2">
          <div className="relative z-10 flex flex-col items-start gap-5 p-8 md:p-12">
            <span className="rounded-full bg-cream px-4 py-1.5 text-xs font-bold uppercase tracking-widest">
              New Year special · till 10 Jan
            </span>
            <h2 className="text-4xl font-bold leading-tight md:text-5xl">Ring in 2027 with 20% off celebration cakes</h2>
            <p className="max-w-md leading-relaxed">
              Party-sized cakes, champagne-truffle cupcakes and midnight cookie boxes. Order 48 hours ahead for guaranteed
              delivery on the 31st.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={copy}
                className="flex h-12 items-center gap-3 rounded-full border-2 border-dashed border-chocolate bg-cream/70 px-5 font-mono font-bold tracking-wider transition hover:bg-cream focus-visible:ring-4 focus-visible:ring-ring/40 outline-none"
                aria-label={`Copy discount code ${CODE}`}
              >
                {CODE}
                {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
              </button>
              <Link href="/menu?category=cakes" className={pill.dark}>
                Shop cakes
              </Link>
            </div>
          </div>
          <div className="relative min-h-72 md:min-h-full">
            <Image
              src="/images/products/chocolate-truffle-cake.png"
              alt="Chocolate truffle celebration cake"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover md:rounded-l-[2.5rem]"
            />
          </div>
        </div>
      </Reveal>
    </section>
  )
}
