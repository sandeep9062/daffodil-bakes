'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Leaf, Star, Truck } from 'lucide-react'
import { FallingPetals } from '@/components/home/falling-petals'
import { Daffodil, Wave } from '@/components/site/motifs'
import { pill } from '@/lib/format'

const floaters = [
  { src: '/images/products/butter-croissant.png', alt: 'Butter croissant', className: 'left-0 top-10 size-24 md:size-32', delay: 0 },
  { src: '/images/products/strawberry-sprinkle-donut.png', alt: 'Strawberry donut', className: '-right-2 top-1/3 size-20 md:size-28', delay: 0.8 },
  { src: '/images/products/pistachio-rose-cupcakes.png', alt: 'Pistachio cupcake', className: 'bottom-6 left-4 size-20 md:size-28', delay: 1.6 },
]

export function Hero() {
  const reduce = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-daffodil/35 via-cream to-strawberry/15">
      <FallingPetals />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-10 md:px-8 lg:grid-cols-2 lg:pb-24 lg:pt-16">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start gap-6"
        >
          <span className="flex items-center gap-2 rounded-full bg-card/80 px-4 py-2 text-sm font-medium shadow-sm ring-1 ring-border">
            <Daffodil className="size-5" />
            Indiranagar, Panchkula · since 2014
          </span>
          <h1 className="text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
            Baked with{' '}
            <span className="relative inline-block">
              <span className="relative z-10 italic">love</span>
              <span aria-hidden="true" className="absolute inset-x-0 bottom-1 -z-0 h-4 -rotate-1 rounded-full bg-strawberry/60 md:h-5" />
            </span>
            , fresh every morning
          </h1>
          <p className="max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground">
            Celebration cakes, slow-fermented sourdough and pastries with a hundred buttery layers — made from scratch
            before sunrise and delivered across Panchkula.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/menu" className={pill.pink}>
              Order Now
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link href="/custom-cake" className={pill.outline}>
              Design Your Cake
            </Link>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm font-medium">
            <li className="flex items-center gap-2">
              <Star className="size-4 fill-daffodil text-daffodil" aria-hidden="true" />
              4.9 from 3,200+ reviews
            </li>
            <li className="flex items-center gap-2">
              <Leaf className="size-4 text-[#2F7A3A]" aria-hidden="true" />
              Eggless options
            </li>
            <li className="flex items-center gap-2">
              <Truck className="size-4" aria-hidden="true" />
              Same-day delivery
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:max-w-lg"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[3rem] border-8 border-card bg-daffodil shadow-2xl shadow-chocolate/20">
            <Image
              src="/images/hero-cake.png"
              alt="Daffodil Bakery's signature lemon cake decorated with fresh daffodils"
              fill
              priority
              sizes="(min-width: 1024px) 512px, 90vw"
              className="object-cover"
            />
          </div>
          {floaters.map((f) => (
            <motion.div
              key={f.src}
              className={`absolute overflow-hidden rounded-full border-4 border-card shadow-xl ${f.className}`}
              animate={reduce ? undefined : { y: [0, -14, 0], rotate: [0, 4, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: f.delay }}
            >
              <Image src={f.src || '/placeholder.svg'} alt={f.alt} fill sizes="128px" className="object-cover" />
            </motion.div>
          ))}
          <div className="absolute -bottom-4 right-6 rotate-[-4deg] rounded-2xl bg-card px-4 py-3 shadow-lg">
            <p className="font-script text-2xl leading-none">Out of the oven</p>
            <p className="text-sm text-muted-foreground">every day at 6:00 AM</p>
          </div>
        </motion.div>
      </div>
      <Wave className="relative text-background" />
    </section>
  )
}
