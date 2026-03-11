import Image from "next/image";
import Link from "next/link";
import { brand } from "@/lib/data";
import { Reveal } from "@/components/ui/reveal";

export function HomeHero() {
  return (
    <section className="overflow-hidden bg-hero-glow section-space">
      <div className="container-shell grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <Reveal>
          <span className="eyebrow">{brand.tagline}</span>
          <h1 className="mt-5 font-heading text-5xl leading-[1.04] text-text md:text-7xl">
            Feel Confident in Your Skin
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
            Advanced laser, facial, and beauty treatments designed for visible results, expert care, and a premium clinic experience.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact" className="button-primary">Book Consultation</Link>
            <Link href="/treatments" className="button-secondary">Explore Treatments</Link>
          </div>
          <div className="mt-10 grid max-w-xl gap-4 sm:grid-cols-3">
            {[
              ["2,500+", "Client visits"],
              ["95%", "Repeat bookings"],
              ["30+", "Premium treatments"],
            ].map(([number, label]) => (
              <div key={label} className="card-soft p-4 text-center">
                <div className="font-heading text-3xl text-text">{number}</div>
                <div className="mt-1 text-sm text-muted">{label}</div>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative h-[540px] overflow-hidden rounded-[2.5rem] shadow-soft">
            <Image
              src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80"
              alt="Luxury clinic consultation"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#9b6f65]/20 via-transparent to-white/10" />
            <div className="absolute bottom-6 left-6 right-6 rounded-[1.75rem] bg-white/78 p-5 backdrop-blur-md shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b77a64]">Premium Consultation Experience</p>
              <p className="mt-2 text-sm leading-7 text-muted">Private skin analysis, tailored treatment guidance, and aftercare planning designed to feel calm, elevated, and genuinely supportive.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
