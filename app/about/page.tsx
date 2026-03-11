import Image from 'next/image';
import Link from 'next/link';
import { SiteLayout } from '@/components/layout';
import { Reveal } from '@/components/reveal';

export default function AboutPage() {
  return (
    <SiteLayout>
      <section className="section-pad">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-plum/70">About Bloom Garden</p>
              <h1 className="mt-4 text-5xl font-semibold tracking-tight text-plum">A soft luxury florist concept designed for modern gifting.</h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-ink/70">Bloom Garden is a portfolio demo for florist brands, boutique flower shops, and gifting businesses that want something more elevated than a generic store template.</p>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="card-soft p-4">
              <Image src="/shop-interior.svg" alt="Florist studio visual" width={1200} height={900} className="h-auto w-full rounded-[24px]" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="container-shell grid gap-6 md:grid-cols-3">
          {[
            ['Thoughtful visual language', 'Soft color contrast, rounded layouts, and editorial spacing make the brand feel premium but approachable.'],
            ['Designed for modern commerce', 'The layout supports featured products, recurring services, category browsing, and CTA-driven gifting.'],
            ['Ready to customize', 'The entire structure can be adapted for real florist clients with products, payment flow, and delivery logic.'],
          ].map(([title, body], index) => (
            <Reveal key={title} delay={index * 0.06}>
              <article className="card-soft p-6">
                <h2 className="text-xl font-semibold text-plum">{title}</h2>
                <p className="mt-3 text-sm leading-6 text-ink/70">{body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="pb-20">
        <div className="container-shell card-soft px-6 py-10 md:px-10 md:py-14">
          <h2 className="text-4xl font-semibold tracking-tight text-plum">Want this style adapted for a real flower business?</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-ink/70">We can turn this demo structure into a real florist website with products, collections, delivery options, and booking flows.</p>
          <Link href="/contact" className="button-primary mt-8">Talk to us</Link>
        </div>
      </section>
    </SiteLayout>
  );
}
