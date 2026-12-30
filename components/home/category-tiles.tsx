import Image from 'next/image'
import Link from 'next/link'
import { categories, products, toneClasses } from '@/lib/data'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/motifs'
import { cn } from '@/lib/utils'

export function CategoryTiles() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20" aria-labelledby="categories-heading">
      <SectionHeading eyebrow="What are you craving?" title="Pick your happy place" />
      <h2 id="categories-heading" className="sr-only">
        Categories
      </h2>
      <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {categories.map((c, i) => {
          const count = products.filter((p) => p.category === c.id).length
          return (
            <li key={c.id}>
              <Reveal delay={i * 0.06}>
                <Link
                  href={`/menu?category=${c.id}`}
                  className={cn(
                    'group flex flex-col items-center gap-3 rounded-[2rem] px-4 pb-5 pt-6 text-center text-chocolate transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-chocolate/10 outline-none focus-visible:ring-4 focus-visible:ring-ring/40',
                    toneClasses[c.tone].bg,
                  )}
                >
                  <span className="relative size-24 overflow-hidden rounded-full border-4 border-cream shadow-md md:size-28">
                    <Image
                      src={c.image || '/placeholder.svg'}
                      alt=""
                      fill
                      sizes="112px"
                      className="object-cover transition-transform duration-500 group-hover:scale-110 motion-reduce:transform-none"
                    />
                  </span>
                  <span className="font-serif text-xl font-bold">{c.name}</span>
                  <span className="text-xs font-medium">
                    {c.blurb} · {count} items
                  </span>
                </Link>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
