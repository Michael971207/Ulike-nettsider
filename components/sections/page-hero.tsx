import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
}) {
  return (
    <section className="section-space">
      <div className="container-shell grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="mt-5 font-heading text-5xl leading-tight text-text md:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{description}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative h-[420px] overflow-hidden rounded-[2rem] shadow-soft">
            <Image src={image} alt={title} fill className="object-cover" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
