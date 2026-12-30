'use client'

import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Leaf, Search, X } from 'lucide-react'
import { categories, products, type CategoryId } from '@/lib/data'
import { ProductCard } from '@/components/product/product-card'
import { fieldClass } from '@/lib/format'
import { cn } from '@/lib/utils'

type Sort = 'popular' | 'rating' | 'price-asc' | 'price-desc'

export function MenuBrowser({ initialCategory }: { initialCategory: CategoryId | 'all' }) {
  const [category, setCategory] = useState<CategoryId | 'all'>(initialCategory)
  const [query, setQuery] = useState('')
  const [egglessOnly, setEgglessOnly] = useState(false)
  const [sort, setSort] = useState<Sort>('popular')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = products.filter(
      (p) =>
        (category === 'all' || p.category === category) &&
        (!egglessOnly || p.eggless) &&
        (!q ||
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.includes(q))),
    )
    const sorted = [...list]
    if (sort === 'popular') sorted.sort((a, b) => b.reviewCount - a.reviewCount)
    if (sort === 'rating') sorted.sort((a, b) => b.rating - a.rating)
    if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price)
    return sorted
  }, [category, query, egglessOnly, sort])

  const tabs: { id: CategoryId | 'all'; label: string }[] = [
    { id: 'all', label: 'All' },
    ...categories.map((c) => ({ id: c.id, label: c.name })),
  ]

  const reset = () => {
    setCategory('all')
    setQuery('')
    setEgglessOnly(false)
  }

  return (
    <div className="mt-10 flex flex-col gap-8">
      <div className="sticky top-18 z-20 -mx-4 flex flex-col gap-4 bg-background/95 px-4 py-4 backdrop-blur md:-mx-8 md:px-8">
        <div role="tablist" aria-label="Categories" className="no-scrollbar flex gap-2 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={category === t.id}
              onClick={() => setCategory(t.id)}
              className={cn(
                'shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition outline-none focus-visible:ring-4 focus-visible:ring-ring/40',
                category === t.id ? 'bg-foreground text-background' : 'bg-muted hover:bg-primary',
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <label htmlFor="menu-search" className="sr-only">
              Search the menu
            </label>
            <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              id="menu-search"
              type="search"
              placeholder="Search croissants, sourdough, chocolate…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className={cn(fieldClass, 'pl-12')}
            />
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              aria-pressed={egglessOnly}
              onClick={() => setEgglessOnly((v) => !v)}
              className={cn(
                'flex h-12 shrink-0 items-center gap-2 rounded-xl border-2 px-4 text-sm font-semibold transition outline-none focus-visible:ring-4 focus-visible:ring-ring/40',
                egglessOnly ? 'border-pistachio bg-pistachio' : 'border-input bg-card hover:border-pistachio',
              )}
            >
              <Leaf className="size-4" aria-hidden="true" />
              Eggless only
            </button>
            <label htmlFor="menu-sort" className="sr-only">
              Sort by
            </label>
            <select
              id="menu-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className={cn(fieldClass, 'w-auto cursor-pointer pr-8 text-sm font-semibold')}
            >
              <option value="popular">Most popular</option>
              <option value="rating">Top rated</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </div>
        </div>
      </div>

      <p className="text-sm text-muted-foreground" aria-live="polite">
        Showing {results.length} {results.length === 1 ? 'bake' : 'bakes'}
      </p>

      {results.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-3xl bg-muted px-6 py-16 text-center">
          <p className="font-serif text-2xl font-semibold">No bakes match that just yet</p>
          <p className="text-muted-foreground">Try a different search, or clear your filters.</p>
          <button
            type="button"
            onClick={reset}
            className="flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-semibold"
          >
            <X className="size-4" aria-hidden="true" />
            Clear filters
          </button>
        </div>
      ) : (
        <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {results.map((p) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="flex"
              >
                <ProductCard product={p} className="w-full" />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </div>
  )
}
