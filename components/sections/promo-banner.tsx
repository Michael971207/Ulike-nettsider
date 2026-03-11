import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";

export function PromoBanner() {
  return (
    <section className="pb-8 md:pb-14">
      <div className="container-shell">
        <Reveal>
          <div className="card-soft grid overflow-hidden md:grid-cols-[0.95fr_1.05fr]">
            <div className="relative h-72 md:h-full">
              <Image src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1200&q=80" alt="Seasonal treatment offer" fill className="object-cover" />
            </div>
            <div className="flex flex-col justify-center p-8 md:p-12">
              <span className="eyebrow w-fit">Seasonal Campaign</span>
              <h2 className="mt-4 font-heading text-4xl text-text">Glow Renewal Facial Package</h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-muted">
                Book a consultation and receive a curated facial bundle with hydration, brightening, and post-treatment skincare guidance for a limited seasonal offer.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/contact" className="button-primary">Claim Offer</Link>
                <Link href="/products" className="button-secondary">Shop Skincare</Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
