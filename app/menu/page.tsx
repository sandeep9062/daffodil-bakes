import type { Metadata } from 'next'
import { MenuBrowser } from '@/components/menu/menu-browser'
import { categories, type CategoryId } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Menu',
  description: 'Browse cakes, cupcakes, breads, pastries, cookies and donuts from Daffodil Bakery, Panchkula.',
}

export default async function MenuPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const { category } = await searchParams
  const initial = categories.some((c) => c.id === category) ? (category as CategoryId) : 'all'

  return (
    <div className="mx-auto max-w-7xl px-4 pb-8 pt-10 md:px-8 md:pt-14">
      <header className="flex flex-col items-center gap-3 text-center">
        <span className="font-script text-2xl md:text-3xl">The full spread</span>
        <h1 className="text-4xl font-bold md:text-6xl">Our menu</h1>
        <p className="max-w-xl leading-relaxed text-muted-foreground md:text-lg">
          Everything is baked fresh each morning in small batches. Eggless options are marked with a leaf.
        </p>
      </header>
      <MenuBrowser key={initial} initialCategory={initial} />
    </div>
  )
}
