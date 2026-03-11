import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { processSteps, reasons } from "@/lib/data";

export function AboutContent() {
  return (
    <div className="container-shell pb-20 md:pb-28">
      <div className="grid gap-6 lg:grid-cols-[1.05fr,0.95fr]">
        <Reveal className="card-premium rounded-[30px] p-6 md:p-8">
          <span className="tag">Who we are</span>
          <h2 className="mt-5 text-3xl font-semibold text-white">A studio focused on premium websites that stay useful after launch</h2>
          <p className="mt-5 text-base leading-7 text-[#94A3B8]">
            We help businesses build websites that look premium, perform well, and are easy to maintain over time. Our
            goal is not just to make something visually polished. We want the site to support trust, growth, and day-to-day business needs.
          </p>
          <p className="mt-4 text-base leading-7 text-[#94A3B8]">
            That means better structure, cleaner content flow, stronger performance, and support that continues after launch.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="card-premium rounded-[30px] p-6 md:p-8">
          <span className="tag">What we believe</span>
          <h2 className="mt-5 text-3xl font-semibold text-white">A business website should feel credible, clear, and scalable</h2>
          <p className="mt-5 text-base leading-7 text-[#94A3B8]">
            We believe design should communicate trust fast. Development should be clean and scalable. Support should feel practical, not vague. And the website should be easy to evolve when the business grows.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {reasons.map((reason) => (
              <span key={reason.title} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-[#CBD5E1]">
                {reason.title}
              </span>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="mt-6 card-premium rounded-[30px] p-6 md:p-8">
        <div className="max-w-3xl">
          <span className="tag">Our process</span>
          <h2 className="mt-5 text-3xl font-semibold text-white">Structured enough to deliver quality, simple enough for clients to follow</h2>
          <p className="mt-5 text-base leading-7 text-[#94A3B8]">
            We keep the process clean and collaborative. The goal is to make progress visible and decision-making easier while protecting quality across design, development, and launch.
          </p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {processSteps.map((step, index) => (
            <div key={step.title} className="rounded-[24px] border border-white/10 bg-white/5 p-5">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-[#0F1520] text-sm font-semibold text-[#C3FF3A]">
                {index + 1}
              </div>
              <h3 className="text-lg font-semibold text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#94A3B8]">{step.description}</p>
            </div>
          ))}
        </div>
      </div>

      <Reveal className="mt-6 rounded-[30px] border border-white/10 bg-[linear-gradient(135deg,rgba(195,255,58,0.10),rgba(124,58,237,0.14))] p-6 md:p-8">
        <h2 className="text-3xl font-semibold text-white">Why clients choose us</h2>
        <p className="mt-5 max-w-3xl text-base leading-7 text-[#CBD5E1]">
          Clients choose us because they want a website that feels more serious than a basic template, but still remains practical to manage, grow, and improve over time.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Link href="/contact" className="btn-primary">
            Start Your Project
          </Link>
          <Link href="/support" className="btn-secondary">
            Explore Support
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
