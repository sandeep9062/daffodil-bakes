'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, ShoppingBag } from 'lucide-react'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { useCart } from '@/components/cart/cart-provider'
import { Daffodil } from '@/components/site/motifs'
import { cn } from '@/lib/utils'
import { pill } from '@/lib/format'

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/custom-cake', label: 'Custom Cake' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn('flex items-center gap-2 rounded-full outline-none focus-visible:ring-4 focus-visible:ring-ring/40', className)}>
      <Daffodil className="size-9" />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-xl font-bold tracking-tight">Daffodil</span>
        <span className="font-script text-base text-chocolate/80">bakery</span>
      </span>
    </Link>
  )
}

export function Navbar() {
  const pathname = usePathname()
  const { count, setOpen } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <header
      className={cn(
        'sticky top-0 z-40 transition-all duration-300',
        scrolled ? 'bg-background/90 shadow-md shadow-chocolate/5 backdrop-blur-md' : 'bg-background',
      )}
    >
      <nav aria-label="Main" className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 md:px-8">
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={cn(
                  'rounded-full px-4 py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-4 focus-visible:ring-ring/40',
                  isActive(link.href) ? 'bg-primary text-primary-foreground' : 'hover:bg-muted',
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link href="/menu" className={cn(pill.pink, 'hidden h-10 px-5 text-sm md:inline-flex')}>
            Order Now
          </Link>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`Open cart, ${count} ${count === 1 ? 'item' : 'items'}`}
            className="relative flex size-11 items-center justify-center rounded-full bg-muted transition hover:bg-primary focus-visible:ring-4 focus-visible:ring-ring/40 outline-none"
          >
            <ShoppingBag className="size-5" aria-hidden="true" />
            {count > 0 ? (
              <span className="absolute -right-1 -top-1 flex min-w-5 items-center justify-center rounded-full bg-secondary px-1.5 text-xs font-bold text-secondary-foreground ring-2 ring-background">
                {count}
              </span>
            ) : null}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="flex size-11 items-center justify-center rounded-full bg-muted transition hover:bg-primary focus-visible:ring-4 focus-visible:ring-ring/40 outline-none lg:hidden"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </div>
      </nav>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="w-80 bg-background">
          <SheetHeader className="px-6 pt-6">
            <SheetTitle className="sr-only">Navigation</SheetTitle>
            <Logo />
          </SheetHeader>
          <ul className="flex flex-col gap-1 px-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className={cn(
                    'block rounded-2xl px-4 py-3 font-serif text-2xl font-semibold',
                    isActive(link.href) ? 'bg-primary' : 'hover:bg-muted',
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto p-6">
            <Link href="/menu" onClick={() => setMenuOpen(false)} className={cn(pill.pink, 'w-full')}>
              Order Now
            </Link>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  )
}
