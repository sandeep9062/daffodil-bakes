import type { Metadata } from "next";
import { SectionHeading } from "@/components/site/motifs";
import { Reveal } from "@/components/site/reveal";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About Us — Daffodil Bakery",
  description:
    "Learn the story behind Daffodil Bakery in Panchkula. From our humble beginnings in 2014 to our commitment to artisanal baking, sourdough, and quality ingredients.",
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Our Journey"
          title="Baked with love, fresh every morning"
          description="At Daffodil Bakery, we believe that bread is more than just food—it's an experience. We are dedicated to bringing the warmth of artisanal, slow-fermented, and freshly baked goods to Panchkula."
        />
      </Reveal>

      <section className="mt-16 grid gap-12 lg:grid-cols-2 items-center">
        <Reveal delay={0.1}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lg">
            <Image
              src="/pics/pexels-enginakyurt-4177740.jpg"
              alt="Bakery interior with fresh bread"
              fill
              className="object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={0.2} className="flex flex-col gap-6">
          <h3 className="text-2xl font-bold">From Passion to Bakery</h3>
          <p className="text-muted-foreground leading-relaxed text-lg">
            What started in 2014 with a single deck oven and a handful of
            grandmother&apos;s recipes has grown into a community cornerstone.
            Founder Meenakshi envisioned a place where the community could find
            honest, high-quality, and delicious bakes.
          </p>
          <p className="text-muted-foreground leading-relaxed text-lg">
            Every day, we continue that legacy by milling our own flour,
            fermenting our sourdough for 36 hours, and laminating every
            croissant by hand. Our commitment to quality means if we wouldn&apos;t
            serve it at home, it doesn&apos;t leave our kitchen.
          </p>
        </Reveal>
      </section>

      <section className="mt-24">
        <Reveal>
          <SectionHeading
            eyebrow="Our Values"
            title="What drives us"
          />
        </Reveal>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {[
            {
              title: "Quality First",
              desc: "We use only the finest, freshest ingredients—no compromises, no artificial additives.",
            },
            {
              title: "Artisanal Craft",
              desc: "From slow-fermentation to hand-lamination, we respect traditional baking techniques.",
            },
            {
              title: "Community Focused",
              desc: "We are proud to serve the Panchkula community and aim to spread happiness with every bake.",
            },
          ].map((value, i) => (
            <Reveal key={i} delay={0.1 + i * 0.1}>
              <div className="p-8 rounded-3xl bg-secondary/50 shadow-sm border border-secondary">
                <h4 className="text-xl font-bold mb-3">{value.title}</h4>
                <p className="text-muted-foreground">{value.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
