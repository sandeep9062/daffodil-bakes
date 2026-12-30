import Image from 'next/image'
import Link from 'next/link'
import { Clock } from 'lucide-react'
import { products } from '@/lib/data'
import { SectionHeading, Wave } from '@/components/site/motifs'
import { formatINR } from '@/lib/format'

export function FreshBakes() {
  const fresh = products
    .filter((p) => p.bakedAt)
    .sort((a, b) => toMinutes(a.bakedAt!) - toMinutes(b.bakedAt!))

  return (
    <section aria-labelledby="fresh-heading">
      <Wave className="text-pistachio/30" />
      <div className="bg-pistachio/30 py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div id="fresh-heading">
            <SectionHeading
              eyebrow="Still warm"
              title="Today's fresh bakes"
              description="Straight from our ovens this morning. Here's what came out, and when."
            />
          </div>
        </div>
        <ul className="no-scrollbar mx-auto mt-10 flex max-w-7xl snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 md:px-8">
          {fresh.map((p) => (
            <li key={p.id} className="w-64 shrink-0 snap-start md:w-72">
              <Link
                href={`/products/${p.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl bg-card shadow-sm ring-1 ring-border transition hover:-translate-y-1 hover:shadow-lg outline-none focus-visible:ring-4 focus-visible:ring-ring/40"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={p.image || '/placeholder.svg'}
                    alt={p.name}
                    fill
                    sizes="288px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110 motion-reduce:transform-none"
                  />
                  <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-chocolate px-3 py-1 text-xs font-semibold text-cream">
                    <Clock className="size-3" aria-hidden="true" />
                    Baked {p.bakedAt}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 p-4">
                  <span className="font-serif text-lg font-semibold leading-snug">{p.name}</span>
                  <span className="shrink-0 font-semibold">{formatINR(p.price)}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <Wave className="text-pistachio/30" flip />
    </section>
  )
}

function toMinutes(time: string) {
  const [hm, period] = time.split(' ')
  const [h, m] = hm.split(':').map(Number)
  return ((h % 12) + (period === 'PM' ? 12 : 0)) * 60 + m
}
