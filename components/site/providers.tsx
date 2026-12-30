'use client'

import { MotionConfig } from 'framer-motion'
import { Toaster } from '@/components/ui/sonner'
import { CartProvider } from '@/components/cart/cart-provider'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        {children}
        <Toaster theme="light" position="top-center" richColors={false} />
      </CartProvider>
    </MotionConfig>
  )
}
