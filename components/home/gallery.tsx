import Image from 'next/image'
import { Camera, Heart } from 'lucide-react'
import { galleryPosts } from '@/lib/data'
import { SectionHeading } from '@/components/site/motifs'
import { Reveal } from '@/components/site/reveal'

export function Gallery() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
      <SectionHeading
        eyebrow="@daffodilbakery"
        title="Fresh from our feed"
        description="Tag us in your bakes for a chance to be featured — we love seeing where our cakes end up."
      />
      <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {galleryPosts.map((post, i) => (
          <li key={post.image + i} className={i === 1 ? 'md:col-span-2 md:row-span-2' : undefined}>
            <Reveal delay={(i % 4) * 0.05} className="h-full">
              <a
                href="#"
                className="group relative block aspect-square h-full overflow-hidden rounded-3xl outline-none focus-visible:ring-4 focus-visible:ring-ring/40"
                aria-label={`${post.alt}, ${post.likes.toLocaleString('en-IN')} likes`}
              >
                <Image
                  src={post.image || '/placeholder.svg'}
                  alt={post.alt}
                  fill
                  sizes={i === 1 ? '(min-width: 768px) 50vw, 50vw' : '(min-width: 768px) 25vw, 50vw'}
                  className="object-cover transition-transform duration-500 group-hover:scale-110 motion-reduce:transform-none"
                />
                <span className="absolute inset-0 flex items-center justify-center gap-2 bg-chocolate/60 font-semibold text-cream opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Heart className="size-5 fill-strawberry text-strawberry" aria-hidden="true" />
                  {post.likes.toLocaleString('en-IN')}
                </span>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
      <p className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
        <Camera className="size-4" aria-hidden="true" />
        Follow along for daily drops and behind-the-scenes
      </p>
    </section>
  )
}
