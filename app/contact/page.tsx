import type { Metadata } from "next";
import { contactInfo, openingHours } from "@/lib/data";
import { SectionHeading } from "@/components/site/motifs";
import { Reveal } from "@/components/site/reveal";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact Us — Daffodil Bakery",
  description:
    "Get in touch with Daffodil Bakery. Find our address, phone number, and opening hours for our shop in Panchkula.",
};

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Get in touch"
          title="We'd love to hear from you"
          description="Whether you have questions about our menu, want to place a custom cake order, or just want to say hi, we're here to help."
        />
      </Reveal>

      <div className="mt-16 grid gap-12 lg:grid-cols-2">
        <Reveal delay={0.1}>
          <div className="flex flex-col gap-8 rounded-3xl bg-secondary/50 p-8 shadow-sm border border-secondary">
            <h3 className="text-2xl font-bold">Visit or Reach Us</h3>
            <ul className="flex flex-col gap-6">
              <li className="flex gap-4">
                <MapPin className="size-6 shrink-0 text-daffodil" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Address</p>
                  <a href={contactInfo.mapsHref} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:underline">
                    {contactInfo.address}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <Phone className="size-6 shrink-0 text-daffodil" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Phone</p>
                  <a href={contactInfo.phoneHref} className="text-muted-foreground hover:underline">
                    {contactInfo.phone}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <Mail className="size-6 shrink-0 text-daffodil" aria-hidden="true" />
                <div>
                  <p className="font-semibold">Email</p>
                  <a href={`mailto:${contactInfo.email}`} className="text-muted-foreground hover:underline">
                    {contactInfo.email}
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="flex flex-col gap-8">
            <h3 className="text-2xl font-bold">Opening Hours</h3>
            <ul className="flex flex-col gap-4">
              {openingHours.map((h) => (
                <li key={h.days} className="flex gap-4 p-4 rounded-xl bg-muted/50">
                  <Clock className="size-6 shrink-0 text-daffodil" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">{h.days}</p>
                    <p className="text-muted-foreground">{h.hours}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <Link
                href={contactInfo.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                Chat on WhatsApp
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
