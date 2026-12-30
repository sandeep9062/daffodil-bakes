import { Hero } from '@/components/home/hero'
import { CategoryTiles } from '@/components/home/category-tiles'
import { BestSellers } from '@/components/home/best-sellers'
import { FreshBakes } from '@/components/home/fresh-bakes'
import { OfferBanner } from '@/components/home/offer-banner'
import { OurStory } from '@/components/home/our-story'
import { ReviewsCarousel } from '@/components/home/reviews-carousel'
import { Gallery } from '@/components/home/gallery'
import { Newsletter } from '@/components/home/newsletter'
import { OrganizationSchema } from '@/components/site/organization-schema'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Daffodil Bakery — Celebration Cakes, Sourdough & Pastries in Bengaluru',
  description:
    'Boutique bakery in Indiranagar, Bengaluru. Celebration cakes, slow-fermented sourdough, pastries, cookies and donuts. Eggless options, custom cakes and same-day delivery. Baked fresh every morning since 2014.',
  keywords: [
    'bakery Bengaluru',
    'celebration cakes Bengaluru',
    'sourdough Bengaluru',
    'eggless cakes Bengaluru',
    'custom cakes Bengaluru',
    'same-day delivery bakery',
    'Daffodil Bakery Indiranagar',
    'fresh pastries Bengaluru',
  ],
  authors: [{ name: 'Meenakshi', url: 'https://daffodilbakery.in' }],
  creator: 'Daffodil Bakery',
  publisher: 'Daffodil Bakery',
  robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Daffodil Bakery',
    title: 'Daffodil Bakery — Celebration Cakes, Sourdough & Pastries in Bengaluru',
    description:
      'Boutique bakery in Indiranagar, Bengaluru. Celebration cakes, slow-fermented sourdough, pastries, cookies and donuts. Eggless options, custom cakes and same-day delivery.',
    url: 'https://daffodilbakery.in/',
    images: [
      {
        url: '/images/og-homepage.jpg',
        width: 1200,
        height: 630,
        alt: 'Daffodil Bakery homepage — celebration cakes and fresh pastries',
        type: 'image/jpeg',
      },
      {
        url: '/images/og-homepage.png',
        width: 1200,
        height: 630,
        alt: 'Daffodil Bakery homepage — celebration cakes and fresh pastries',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Daffodil Bakery — Celebration Cakes, Sourdough & Pastries in Bengaluru',
    description:
      'Boutique bakery in Indiranagar, Bengaluru. Celebration cakes, slow-fermented sourdough, pastries, cookies and donuts.',
    images: ['/images/og-homepage.jpg'],
  },
  alternates: {
    canonical: 'https://daffodilbakery.in/',
  },
  other: {
    'business-type': 'bakery',
    'area-served': 'Bengaluru, Karnataka',
    'price-range': '₹₹',
  },
}

export default function HomePage() {
  return (
    <>
      <OrganizationSchema />
      <Hero />
      <CategoryTiles />
      <BestSellers />
      <FreshBakes />
      <OfferBanner />
      <OurStory />
      <ReviewsCarousel />
      <Gallery />
      <Newsletter />
    </>
  )
}
