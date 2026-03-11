import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock3, Flower2, Gift, Truck } from 'lucide-react';
import { SiteLayout } from '@/components/layout';
import { Hero } from '@/components/hero';
import { Reveal } from '@/components/reveal';
import { categories, faqs, featuredBouquets, services } from '@/components/data';
import { Faq } from '@/components/faq';

export default function HomePage() {
  return (
    <SiteLayout>
      <Hero />

      <section className="section-pad pt-4">
        <div className="container-shell grid gap-6 md:grid-cols-3">
          {featuredBouquets.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <article className="card-soft overflow-hidden">
                <div className="flower-frame bg-[#f8ecea] p-5">
                  <Image src={item.image} alt={item.title} width={800} height={900} className="h-[320px] w-full rounded-[22px] object-cover transition duration-500 hover:scale-[1.03]" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-semibold text-plum">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-ink/70">{item.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-plum/70">What we offer</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight text-plum">A florist website demo with a softer luxury look.</h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-ink/70">This concept is designed to show how a florist brand can feel elegant, shoppable, and modern without looking generic. It works for premium florists, gift stores, wedding vendors, and boutique flower brands.</p>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {services.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <article className="card-soft p-6">
                  <h3 className="text-xl font-semibold text-plum">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-ink/70">{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="container-shell card-soft overflow-hidden p-6 md:p-8">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <Reveal>
              <div className="grid grid-cols-2 gap-4">
                {['/occasion-1.svg', '/occasion-2.svg', '/occasion-3.svg', '/occasion-4.svg'].map((src, index) => (
                  <div key={src} className={`flower-frame overflow-hidden rounded-[24px] bg-white ${index === 0 || index === 3 ? 'translate-y-3' : ''}`}>
                    <Image src={src} alt="Floral category visual" width={600} height={700} className="h-[220px] w-full object-cover transition duration-500 hover:scale-[1.05]" />
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="text-sm uppercase tracking-[0.24em] text-plum/70">Occasions</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight text-plum">Made for gifting, events, and recurring flower styling.</h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {categories.map((item) => (
                  <div key={item} className="rounded-2xl border border-plum/10 bg-white px-4 py-4 text-sm font-medium text-ink/75">{item}</div>
                ))}
              </div>
              <Link href="/services" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-plum">Explore services <ArrowRight className="h-4 w-4" /></Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="container-shell grid gap-6 md:grid-cols-3">
          {[
            { icon: Flower2, title: 'Fresh premium stems', body: 'Designed with a softer modern palette and a cleaner editorial finish.' },
            { icon: Truck, title: 'Delivery-friendly presentation', body: 'Wrapped and styled to feel polished from checkout to arrival.' },
            { icon: Gift, title: 'Gift-ready details', body: 'Message cards, premium wrapping, and thoughtful add-ons elevate each order.' },
            { icon: Clock3, title: 'Fast recurring service', body: 'Ideal for offices, cafés, and clients who want flowers refreshed regularly.' },
          ].map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06} className={index === 3 ? 'md:col-span-3 lg:col-span-1' : ''}>
              <article className="card-soft p-6">
                <item.icon className="h-5 w-5 text-plum" />
                <h3 className="mt-4 text-xl font-semibold text-plum">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink/70">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <Reveal>
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-plum/70">Questions</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight text-plum">Helpful answers for flower orders, events, and business clients.</h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-ink/70">This FAQ layout makes the florist demo feel more real and helps sales teams show that the agency can build trust-driven service pages too.</p>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <Faq items={faqs} />
          </Reveal>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-shell">
          <div className="card-soft overflow-hidden px-6 py-10 md:px-10 md:py-14">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-plum/70">Final CTA</p>
                <h2 className="mt-4 text-4xl font-semibold tracking-tight text-plum">Need a florist website that feels premium from first click to checkout?</h2>
                <p className="mt-4 max-w-2xl text-base leading-7 text-ink/70">This demo is designed to show potential clients how a flower brand can look elevated, warm, and conversion-focused online.</p>
              </div>
              <Link href="/contact" className="button-primary">Request this style</Link>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
