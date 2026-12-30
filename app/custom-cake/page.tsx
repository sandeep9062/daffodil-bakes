import type { Metadata } from "next";
import { cakeBuilder, contactInfo } from "@/lib/data";
import { SectionHeading } from "@/components/site/motifs";
import { Reveal } from "@/components/site/reveal";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Design Your Custom Cake — Daffodil Bakery",
  description:
    "Design your perfect celebration cake at Daffodil Bakery. Choose from our variety of sizes, flavors, frostings, and colors to create a unique cake for your special occasion.",
};

export default function CustomCakePage() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Custom Creations"
          title="Design your dream cake"
          description="Celebrate your special moments with a cake tailored just for you. Choose your preferred size, flavor, frosting, and color to bring your vision to life."
        />
      </Reveal>

      <div className="mt-16 grid gap-12 lg:grid-cols-2">
        <Reveal delay={0.1}>
          <div className="flex flex-col gap-8">
            <h3 className="text-2xl font-bold">How to Order</h3>
            <p className="text-muted-foreground leading-relaxed">
              We specialize in custom celebration cakes, baked fresh in Panchkula. To start your custom order, please browse our customization options below and reach out to us on WhatsApp with your preferences.
            </p>
            <Link
              href={contactInfo.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Start your custom order on WhatsApp
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="space-y-8">
            <h3 className="text-2xl font-bold">Customization Options</h3>
            
            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Sizes</h4>
              <div className="grid grid-cols-2 gap-4">
                {cakeBuilder.sizes.map((size) => (
                  <div key={size.id} className="p-4 rounded-xl bg-secondary/50 border border-secondary">
                    <p className="font-bold">{size.label}</p>
                    <p className="text-sm text-muted-foreground">{size.serves}</p>
                    <p className="text-sm font-semibold mt-1">₹{size.price}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Flavors</h4>
              <div className="flex flex-wrap gap-2">
                {cakeBuilder.flavors.map((flavor) => (
                  <span key={flavor.id} className="px-3 py-1 rounded-full bg-muted text-sm font-medium">
                    {flavor.label} {flavor.extra > 0 ? `(+₹${flavor.extra})` : ""}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-lg">Frostings</h4>
              <div className="space-y-2">
                {cakeBuilder.frostings.map((frosting) => (
                  <div key={frosting.id} className="flex justify-between items-center p-3 rounded-lg bg-secondary/30">
                    <span className="font-medium">{frosting.label}</span>
                    <span className="text-sm text-muted-foreground">{frosting.note}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
