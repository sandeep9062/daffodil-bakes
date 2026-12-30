'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ShoppingBag, Trash2 } from 'lucide-react'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { useCart } from '@/components/cart/cart-provider'
import { QuantityStepper } from '@/components/cart/quantity-stepper'
import { DELIVERY_FEE, FREE_DELIVERY_ABOVE } from '@/lib/data'
import { formatINR, pill } from '@/lib/format'
import { cn } from '@/lib/utils'

export function CartSheet() {
  const { items, isOpen, setOpen, subtotal, count, updateQuantity, removeItem } = useCart()
  const remaining = Math.max(0, FREE_DELIVERY_ABOVE - subtotal)
  const progress = Math.min(100, (subtotal / FREE_DELIVERY_ABOVE) * 100)

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent side="right" className="w-full gap-0 bg-background sm:max-w-md">
        <SheetHeader className="border-b border-border px-6 py-5">
          <SheetTitle className="font-serif text-2xl font-bold">Your basket</SheetTitle>
          <SheetDescription className="text-muted-foreground">
            {count === 0 ? 'Nothing here yet' : `${count} ${count === 1 ? 'item' : 'items'}`}
          </SheetDescription>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <div className="flex size-20 items-center justify-center rounded-full bg-primary/40">
              <ShoppingBag className="size-9" aria-hidden="true" />
            </div>
            <p className="font-serif text-2xl font-semibold">Your basket is empty</p>
            <p className="leading-relaxed text-muted-foreground">Fresh bakes are waiting. Go on, treat yourself.</p>
            <Link href="/menu" onClick={() => setOpen(false)} className={pill.primary}>
              Browse the menu
            </Link>
          </div>
        ) : (
          <>
            <div className="border-b border-border bg-muted/60 px-6 py-4">
              <p className="text-sm font-medium">
                {remaining > 0 ? (
                  <>Add {formatINR(remaining)} more for free delivery</>
                ) : (
                  <>You&apos;ve unlocked free delivery!</>
                )}
              </p>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-background" aria-hidden="true">
                <div className="h-full rounded-full bg-pistachio transition-all" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
              {items.map((item) => (
                <li key={item.key} className="flex gap-4 py-5">
                  <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl bg-muted">
                    <Image src={item.image || '/placeholder.svg'} alt="" fill sizes="80px" className="object-cover" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <div className="flex items-start justify-between gap-2">
                      {item.href ? (
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="font-semibold leading-snug hover:underline"
                        >
                          {item.name}
                        </Link>
                      ) : (
                        <p className="font-semibold leading-snug">{item.name}</p>
                      )}
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="rounded-full p-1.5 text-muted-foreground transition hover:bg-muted hover:text-destructive"
                      >
                        <Trash2 className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                    {item.details.length > 0 ? (
                      <p className="text-xs leading-relaxed text-muted-foreground">{item.details.join(' · ')}</p>
                    ) : null}
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <QuantityStepper
                        size="sm"
                        value={item.quantity}
                        onChange={(q) => updateQuantity(item.key, q)}
                        label={item.name}
                        min={0}
                      />
                      <span className="font-semibold">{formatINR(item.unitPrice * item.quantity)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-3 border-t border-border bg-card px-6 py-5">
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Delivery</span>
                <span>{remaining > 0 ? `${formatINR(DELIVERY_FEE)} or free pickup` : 'Free'}</span>
              </div>
              <div className="flex justify-between text-lg font-semibold">
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              <Link href="/checkout" onClick={() => setOpen(false)} className={cn(pill.pink, 'w-full')}>
                Checkout
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-sm font-medium underline-offset-4 hover:underline"
              >
                Continue shopping
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
