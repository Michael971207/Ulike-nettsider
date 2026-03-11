import type { ReactNode } from "react";

export function SectionWrapper({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="container-shell py-16 md:py-24">
      <div className="max-w-3xl">
        {eyebrow ? <span className="tag mb-4">{eyebrow}</span> : null}
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-5 max-w-2xl text-base leading-7 text-[#94A3B8] md:text-lg">
            {description}
          </p>
        ) : null}
      </div>
      <div className="mt-12">{children}</div>
    </section>
  );
}
