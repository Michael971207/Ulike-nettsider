import { SiteLayout } from '@/components/layout';
import { Reveal } from '@/components/reveal';

export default function ContactPage() {
  return (
    <SiteLayout>
      <section className="section-pad">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-plum/70">Contact</p>
              <h1 className="mt-4 text-5xl font-semibold tracking-tight text-plum">Let’s create a florist website that feels premium and easy to shop.</h1>
              <p className="mt-6 max-w-lg text-base leading-7 text-ink/70">Use this demo contact page to show how a real florist brand could capture leads, event inquiries, and recurring flower requests.</p>
              <div className="mt-8 space-y-3 text-sm text-ink/70">
                <p>hello@bloomgarden.demo</p>
                <p>+62 000 0000 000</p>
                <p>Response time: usually within 1 business day</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <form className="card-soft grid gap-4 p-6 md:p-8">
              <input className="rounded-2xl border border-plum/10 bg-white px-4 py-3 text-sm outline-none" placeholder="Your name" />
              <input className="rounded-2xl border border-plum/10 bg-white px-4 py-3 text-sm outline-none" placeholder="Email address" />
              <input className="rounded-2xl border border-plum/10 bg-white px-4 py-3 text-sm outline-none" placeholder="What do you need?" />
              <textarea className="min-h-[160px] rounded-2xl border border-plum/10 bg-white px-4 py-3 text-sm outline-none" placeholder="Tell us about the florist website or floral project" />
              <button type="submit" className="button-primary w-full sm:w-fit">Send inquiry</button>
            </form>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
