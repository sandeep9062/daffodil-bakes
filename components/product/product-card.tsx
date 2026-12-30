'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Leaf, Plus, Star } from 'lucide-react'
import { useCart } from '@/components/cart/cart-provider'
import { getCategory, toneClasses, type Product } from '@/lib/data'
import { formatINR, roundToTen } from '@/lib/format'
import { cn } from '@/lib/utils'

export function cartKey(productId: string, size: string, flavor?: string, message?: string) {
  return [productId, size, flavor ?? '', message ?? ''].join('|')
}

export function ProductCard({ product, className }: { product: Product; className?: string }) {
  const { addItem } = useCart()
  const tone = toneClasses[getCategory(product.category).tone]
  const defaultSize = product.sizes[0]
  const defaultFlavor = product.flavors?.[0]
  const price = roundToTen(product.price * defaultSize.multiplier)

  const quickAdd = () => {
    addItem({
      key: cartKey(product.id, defaultSize.label, defaultFlavor),
      name: product.name,
      image: product.image,
      unitPrice: price,
      details: [defaultSize.label, defaultFlavor].filter(Boolean) as string[],
      href: `/products/${product.slug}`,
    })
  }

  return (
    <article
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-3xl bg-card shadow-sm ring-1 ring-border transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-chocolate/10',
        className,
      )}
    >
      <div className={cn('relative aspect-square overflow-hidden', tone.soft)}>
        <Image
          src={product.image || '/placeholder.svg'}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-110 motion-reduce:transform-none"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.bestseller ? (
            <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-sm">
              Bestseller
            </span>
          ) : null}
          {product.eggless ? (
            <span className="flex items-center gap-1 rounded-full bg-card px-3 py-1 text-xs font-semibold text-chocolate shadow-sm">
              <Leaf className="size-3 text-[#2F7A3A]" aria-hidden="true" />
              Eggless
            </span>
          ) : null}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <Star className="size-4 fill-daffodil text-daffodil" aria-hidden="true" />
          <span className="font-semibold text-foreground">{product.rating.toFixed(1)}</span>
          <span>({product.reviewCount})</span>
          <span aria-hidden="true">·</span>
          <span className="capitalize">{product.category}</span>
        </div>
        <h3 className="font-serif text-xl font-semibold leading-snug">
          <Link href={`/products/${product.slug}`} className="outline-none after:absolute after:inset-0 focus-visible:underline">
            {product.name}
          </Link>
        </h3>
        <div className="mt-auto flex items-end justify-between gap-3 pt-2">
          <p>
            <span className="block text-xs text-muted-foreground">{defaultSize.label}</span>
            <span className="text-lg font-bold">{formatINR(price)}</span>
          </p>
          <button
            type="button"
            onClick={quickAdd}
            aria-label={`Add ${product.name} (${defaultSize.label}) to cart`}
            className="relative z-10 flex size-11 items-center justify-center rounded-full bg-secondary text-secondary-foreground shadow-md transition hover:scale-110 hover:bg-primary focus-visible:ring-4 focus-visible:ring-ring/40 outline-none motion-reduce:hover:scale-100"
          >
            <Plus className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  )
}
