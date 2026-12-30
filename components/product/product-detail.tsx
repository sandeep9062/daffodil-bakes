'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Clock, Leaf, Plus, Star } from 'lucide-react'
import { useCart } from '@/components/cart/cart-provider'
import { QuantityStepper } from '@/components/cart/quantity-stepper'
import { cartKey } from '@/components/product/product-card'
import { getCategory, type Product } from '@/lib/data'
import { formatINR, roundToTen } from '@/lib/format'
import { cn } from '@/lib/utils'

export function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart()
  const category = getCategory(product.category)
  const defaultSize = product.sizes[0]
  const defaultFlavor = product.flavors?.[0]
  const [selectedSize, setSelectedSize] = useState(defaultSize.label)
  const [selectedFlavor, setSelectedFlavor] = useState(defaultFlavor ?? '')
  const [quantity, setQuantity] = useState(1)
  const [message, setMessage] = useState('')

  const size = product.sizes.find((s) => s.label === selectedSize) ?? defaultSize
  const price = roundToTen(product.price * size.multiplier)

  const addToCart = () => {
    addItem({
      key: cartKey(product.id, selectedSize, selectedFlavor || undefined, message || undefined),
      name: product.name,
      image: product.image,
      unitPrice: price,
      details: [selectedSize, selectedFlavor, message && `Message: ${message}`].filter(Boolean) as string[],
      href: `/products/${product.slug}`,
    }, quantity)
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-5 flex flex-col gap-4">
        <div className="relative aspect-square overflow-hidden rounded-3xl bg-muted">
          <Image src={product.image} alt={product.name} fill className="object-cover" />
          {product.bestseller && (
            <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-sm">Bestseller</span>
          )}
          {product.eggless && (
            <span className="absolute left-3 top-11 flex items-center gap-1 rounded-full bg-card px-3 py-1 text-xs font-semibold text-chocolate shadow-sm">
              <Leaf className="size-3 text-[#2F7A3A]" aria-hidden="true" /> Eggless
            </span>
          )}
        </div>
        {product.gallery?.length && product.gallery.length > 1 && (
          <div className="grid gap-2 grid-cols-4">
            {product.gallery.map((src, i) => (
              <Image key={i} src={src} alt="" fill className="rounded-xl object-cover cursor-pointer hover:ring-2 hover:ring-daffodil transition" sizes="(min-width: 1024px) 20vw, 100vw" />
            ))}
          </div>
        )}
      </div>

      <div className="lg:col-span-7 flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <span className="capitalize text-sm font-medium text-muted-foreground">{category.name}</span>
          <h1 className="font-serif text-4xl font-bold leading-tight md:text-5xl">{product.name}</h1>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Star className="size-4 fill-daffodil text-daffodil" aria-hidden="true" />
            <span className="font-semibold">{product.rating.toFixed(1)}</span>
            <span>({product.reviewCount})</span>
          </div>
        </div>
        <div className="flex items-end gap-4">
          <span className="text-3xl font-bold">{formatINR(price)}</span>
          {size.multiplier !== 1 && <span className="text-sm text-muted-foreground">per {selectedSize}</span>}
        </div>
        <p className="leading-relaxed text-muted-foreground">{product.description}</p>

        {product.sizes.length > 1 && (
          <section className="flex flex-col gap-3">
            <label className="text-sm font-semibold">Size</label>
            <div className="flex gap-2">
              {product.sizes.map((s) => (
                <button key={s.label} type="button" onClick={() => setSelectedSize(s.label)} aria-pressed={selectedSize === s.label} className={cn('px-4 py-2 rounded-xl border text-sm font-medium transition', selectedSize === s.label ? 'border-foreground bg-foreground text-background' : 'border-input bg-card text-muted-foreground hover:border-input')}>{s.label}</button>
              ))}
            </div>
          </section>
        )}

        {product.flavors?.length && product.flavors.length > 1 && (
          <section className="flex flex-col gap-3">
            <label className="text-sm font-semibold">Flavor</label>
            <div className="flex gap-2 flex-wrap">
              {product.flavors.map((f) => (
                <button key={f} type="button" onClick={() => setSelectedFlavor(f)} aria-pressed={selectedFlavor === f} className={cn('px-4 py-2 rounded-xl border text-sm font-medium transition', selectedFlavor === f ? 'border-foreground bg-foreground text-background' : 'border-input bg-card text-muted-foreground hover:border-input')}>{f}</button>
              ))}
            </div>
          </section>
        )}

        {product.allowMessage && (
          <section className="flex flex-col gap-2">
            <label className="text-sm font-semibold">Add a message</label>
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="e.g. Happy Birthday Ananya!" rows={3} className="h-24 w-full rounded-xl border-2 border-input bg-card px-4 text-base text-foreground placeholder:text-muted-foreground/80 outline-none transition focus-visible:border-strawberry focus-visible:ring-4 focus-visible:ring-ring/20" maxLength={30} />
            <p className="text-xs text-muted-foreground">{message.length}/30 characters</p>
          </section>
        )}

        <div className="flex items-center gap-4">
          <QuantityStepper value={quantity} onChange={setQuantity} label={product.name} size="md" />
          <button type="button" onClick={addToCart} className="ml-4 flex-1 sm:ml-0 sm:w-auto inline-flex items-center justify-center gap-2 rounded-full h-12 px-6 bg-primary text-primary-foreground shadow-md shadow-daffodil/30 font-semibold transition hover:-translate-y-0.5 hover:shadow-lg">
            <Plus className="size-5" aria-hidden="true" /> Add to cart
          </button>
        </div>

        {product.bakedAt && (
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Clock className="size-4" aria-hidden="true" />
            <span>Baked fresh at {product.bakedAt}</span>
          </div>
        )}
      </div>
    </div>
  )
}