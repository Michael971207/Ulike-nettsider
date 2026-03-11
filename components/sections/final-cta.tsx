import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";

export function FinalCTA({
  title = "Start Your Skin Journey With Confidence",
  description = "Book a consultation, ask about the right treatment path, or explore clinic skincare designed to support your results.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="section-space">
      <div className="container-shell">
        <Reveal>
          <div className="overflow-hidden rounded-[2.5rem] bg-[linear-gradient(135deg,#fff0ec_0%,#fff6f0_55%,#f8e7e4_100%)] p-8 shadow-soft md:p-14">
            <span className="eyebrow">Book Your Visit</span>
            <h2 className="mt-5 max-w-3xl font-heading text-4xl leading-tight text-text md:text-5xl">{title}</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{description}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="button-primary">Book Consultation</Link>
              <Link href="/products" className="button-secondary">Shop Products</Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
