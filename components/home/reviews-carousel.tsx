'use client'

import { useRef } from 'react'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'
import { reviews, toneClasses } from '@/lib/data'
import { SectionHeading } from '@/components/site/motifs'
import { cn } from '@/lib/utils'

export function ReviewsCarousel() {
  const trackRef = useRef<HTMLUListElement>(null)

  const scroll = (dir: 1 | -1) => {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector('li')
    const step = card ? card.getBoundingClientRect().width + 24 : track.clientWidth
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollBy({ left: dir * step, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <section className="bg-strawberry/15 py-16 md:py-20" aria-roledescription="carousel" aria-label="Customer reviews">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading align="left" eyebrow="Kind words" title="Sweet things people say" />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label="Previous reviews"
              className="flex size-12 items-center justify-center rounded-full border-2 border-foreground transition hover:bg-foreground hover:text-background focus-visible:ring-4 focus-visible:ring-ring/40 outline-none"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              aria-label="Next reviews"
              className="flex size-12 items-center justify-center rounded-full border-2 border-foreground transition hover:bg-foreground hover:text-background focus-visible:ring-4 focus-visible:ring-ring/40 outline-none"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
        <ul ref={trackRef} className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2">
          {reviews.map((r, i) => (
            <li
              key={r.name}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${reviews.length}`}
              className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
            >
              <figure className="flex h-full flex-col gap-4 rounded-3xl bg-card p-7 shadow-sm ring-1 ring-border">
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5" aria-label={`${r.rating} out of 5 stars`} role="img">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star
                        key={s}
                        aria-hidden="true"
                        className={cn('size-4', s < r.rating ? 'fill-daffodil text-daffodil' : 'text-border')}
                      />
                    ))}
                  </div>
                  <Quote className="size-8 text-strawberry" aria-hidden="true" />
                </div>
                <blockquote className="flex-1 text-pretty leading-relaxed">{`"${r.text}"`}</blockquote>
                <figcaption className="flex items-center gap-3">
                  <span
                    className={cn(
                      'flex size-11 items-center justify-center rounded-full font-serif text-lg font-bold',
                      toneClasses[r.tone].bg,
                    )}
                    aria-hidden="true"
                  >
                    {r.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-semibold">{r.name}</span>
                    <span className="text-sm text-muted-foreground">{r.location}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
