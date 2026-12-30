import Link from 'next/link'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { categories, contactInfo, openingHours } from '@/lib/data'
import { Daffodil, Wave } from '@/components/site/motifs'

export function Footer() {
  return (
    <footer className="mt-16">
      <Wave className="text-chocolate" />
      <div className="bg-chocolate text-cream">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-10 pt-8 md:grid-cols-2 md:px-8 lg:grid-cols-4">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <Daffodil className="size-10" />
              <span className="font-serif text-2xl font-bold">Daffodil Bakery</span>
            </div>
            <p className="leading-relaxed text-cream/85">
              A little yellow bakery in Indiranagar, baking cakes, breads and happiness from scratch since 2014.
            </p>
            <p className="font-script text-2xl text-daffodil">Baked with love.</p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="font-sans text-sm font-semibold uppercase tracking-widest text-daffodil">Shop</h2>
            <ul className="flex flex-col gap-2">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link href={`/menu?category=${c.id}`} className="text-cream/85 hover:text-daffodil hover:underline">
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/custom-cake" className="text-cream/85 hover:text-daffodil hover:underline">
                  Design your cake
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="font-sans text-sm font-semibold uppercase tracking-widest text-daffodil">Visit us</h2>
            <ul className="flex flex-col gap-3 text-cream/85">
              <li className="flex gap-3">
                <MapPin className="mt-1 size-4 shrink-0 text-daffodil" aria-hidden="true" />
                <span className="leading-relaxed">{contactInfo.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-1 size-4 shrink-0 text-daffodil" aria-hidden="true" />
                <a href={contactInfo.phoneHref} className="hover:text-daffodil hover:underline">
                  {contactInfo.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-1 size-4 shrink-0 text-daffodil" aria-hidden="true" />
                <a href={`mailto:${contactInfo.email}`} className="hover:text-daffodil hover:underline">
                  {contactInfo.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="font-sans text-sm font-semibold uppercase tracking-widest text-daffodil">Opening hours</h2>
            <ul className="flex flex-col gap-2 text-cream/85">
              {openingHours.map((h) => (
                <li key={h.days} className="flex gap-3">
                  <Clock className="mt-1 size-4 shrink-0 text-daffodil" aria-hidden="true" />
                  <span>
                    <span className="block font-medium text-cream">{h.days}</span>
                    {h.hours}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-cream/15">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-cream/70 md:flex-row md:px-8">
            <p>© 2026 Daffodil Bakery. All rights reserved.</p>
            <p>FSSAI Lic. No. 11223344556677 · Made fresh in Bengaluru</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
