import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/motifs";
import { pill } from "@/lib/format";

export function OurStory() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 md:px-8 md:py-20 lg:grid-cols-2">
      <Reveal className="relative mx-auto w-full max-w-md">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-xl">
          <Image
            src="/pics/girl.jpg"
            alt="Head baker Meenakshi dusting flour over fresh loaves"
            fill
            sizes="(min-width: 1024px) 448px, 90vw"
            className="object-cover"
          />
        </div>
        <div className="absolute -bottom-6 -left-4 rotate-[-3deg] rounded-3xl bg-primary px-6 py-4 shadow-lg md:-left-10">
          <p className="font-script text-3xl leading-none">Meenakshi</p>
          <p className="text-sm font-medium">Founder & head baker</p>
        </div>
      </Reveal>
      <Reveal delay={0.1} className="flex flex-col items-start gap-6">
        <SectionHeading
          align="left"
          eyebrow="Our story"
          title="It started with one oven and a jar of starter"
        />
        <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground md:text-lg">
          <p>
            In 2014, Meenakshi left her desk job, borrowed her
            grandmother&apos;s recipes and opened a tiny shop on 12th Main with
            a single deck oven. She named it after the first flower she saw that
            spring — bright, cheerful and stubbornly hopeful.
          </p>
          <p>
            Twelve years on, we still mill some of our own flour, ferment our
            sourdough for 36 hours and laminate every croissant by hand. The
            oven count has grown. The rule hasn&apos;t: if we wouldn&apos;t
            serve it at home, it doesn&apos;t leave the kitchen.
          </p>
        </div>
        <Link href="/about" className={pill.primary}>
          Read our story
          <ArrowRight aria-hidden="true" />
        </Link>
      </Reveal>
    </section>
  );
}
