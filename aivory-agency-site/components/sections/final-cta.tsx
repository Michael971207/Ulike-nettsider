import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";

export function FinalCtaSection() {
  return (
    <section className="container-shell py-16 md:py-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-[34px] border border-white/10 bg-[linear-gradient(135deg,rgba(195,255,58,0.12)_0%,rgba(124,58,237,0.18)_48%,rgba(56,189,248,0.14)_100%)] px-6 py-10 shadow-[0_30px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl md:px-10 md:py-14">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(195,255,58,0.10),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(56,189,248,0.16),transparent_28%)]" />
          <div className="relative z-10 max-w-3xl">
            <span className="tag">Start now</span>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
              Let’s Build a Website Your Business Can Actually Grow With
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[#CBD5E1] md:text-lg">
              Whether you need a launch-ready business website, better performance, or long-term support, we can help you build something that feels premium and works hard for the business.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link href="/contact" className="btn-primary">
                Start Your Project
              </Link>
              <Link href="/contact" className="btn-secondary">
                Book a Call
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
