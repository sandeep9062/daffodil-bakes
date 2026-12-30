import { Hero } from '@/components/home/hero'
import { CategoryTiles } from '@/components/home/category-tiles'
import { BestSellers } from '@/components/home/best-sellers'
import { FreshBakes } from '@/components/home/fresh-bakes'
import { OfferBanner } from '@/components/home/offer-banner'
import { OurStory } from '@/components/home/our-story'
import { ReviewsCarousel } from '@/components/home/reviews-carousel'
import { Gallery } from '@/components/home/gallery'
import { Newsletter } from '@/components/home/newsletter'

export default function HomePage() {
  return (
    <>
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
