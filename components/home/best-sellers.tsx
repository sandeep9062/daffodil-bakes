import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { products } from '@/lib/data'
import { ProductCard } from '@/components/product/product-card'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/motifs'
import { pill } from '@/lib/format'

export function BestSellers() {
  const best = products.filter((p) => p.bestseller).slice(0, 8)
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          align="left"
          eyebrow="Loved by Panchkula"
          title="Our best sellers"
          description="The bakes our regulars come back for, week after week."
        />
        <Link href="/menu" className={pill.outline}>
          View full menu
          <ArrowRight aria-hidden="true" />
        </Link>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {best.map((p, i) => (
          <Reveal key={p.id} delay={(i % 4) * 0.08} className="flex">
            <ProductCard product={p} className="w-full" />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
