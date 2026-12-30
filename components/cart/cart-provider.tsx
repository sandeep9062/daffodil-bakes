'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { toast } from 'sonner'

export type CartItem = {
  key: string
  name: string
  image: string
  unitPrice: number
  quantity: number
  details: string[]
  href?: string
}

type CartContextValue = {
  items: CartItem[]
  count: number
  subtotal: number
  isOpen: boolean
  setOpen: (open: boolean) => void
  addItem: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void
  updateQuantity: (key: string, quantity: number) => void
  removeItem: (key: string) => void
  clear: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export const MAX_QTY = 20

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isOpen, setOpen] = useState(false)

  const addItem = useCallback((item: Omit<CartItem, 'quantity'>, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.key === item.key)
      if (existing) {
        return prev.map((i) =>
          i.key === item.key ? { ...i, quantity: Math.min(MAX_QTY, i.quantity + quantity) } : i,
        )
      }
      return [...prev, { ...item, quantity: Math.min(MAX_QTY, quantity) }]
    })
    toast.success(`${item.name} added to cart`, {
      description: item.details.join(' · ') || undefined,
      action: { label: 'View cart', onClick: () => setOpen(true) },
    })
  }, [])

  const updateQuantity = useCallback((key: string, quantity: number) => {
    setItems((prev) =>
      quantity <= 0
        ? prev.filter((i) => i.key !== key)
        : prev.map((i) => (i.key === key ? { ...i, quantity: Math.min(MAX_QTY, quantity) } : i)),
    )
  }, [])

  const removeItem = useCallback((key: string) => {
    setItems((prev) => {
      const removed = prev.find((i) => i.key === key)
      if (removed) toast(`Removed ${removed.name}`)
      return prev.filter((i) => i.key !== key)
    })
  }, [])

  const clear = useCallback(() => setItems([]), [])

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, i) => sum + i.quantity, 0)
    const subtotal = items.reduce((sum, i) => sum + i.quantity * i.unitPrice, 0)
    return { items, count, subtotal, isOpen, setOpen, addItem, updateQuantity, removeItem, clear }
  }, [items, isOpen, addItem, updateQuantity, removeItem, clear])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
