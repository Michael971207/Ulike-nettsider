import Image from 'next/image';
import { SiteLayout } from '@/components/layout';
import { Reveal } from '@/components/reveal';
import { categories, services } from '@/components/data';

export default function ServicesPage() {
  return (
    <SiteLayout>
      <section className="section-pad">
        <div className="container-shell">
          <Reveal>
            <p className="text-sm uppercase tracking-[0.24em] text-plum/70">Services</p>
            <h1 className="mt-4 max-w-3xl text-5xl font-semibold tracking-tight text-plum">From bouquet drops to full event styling, this demo shows how services can be presented clearly.</h1>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {services.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <article className="card-soft p-7">
                  <h2 className="text-2xl font-semibold text-plum">{item.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-ink/70">{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="container-shell grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <Reveal>
            <div className="card-soft p-4">
              <Image src="/delivery-scene.svg" alt="Delivery and bouquet presentation" width={1200} height={900} className="h-auto w-full rounded-[24px]" />
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="text-4xl font-semibold tracking-tight text-plum">Perfect for gifting categories, curated collections, and recurring flower plans.</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {categories.map((item) => (
                <span key={item} className="rounded-full border border-plum/10 bg-white px-4 py-2 text-sm text-ink/75">{item}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
