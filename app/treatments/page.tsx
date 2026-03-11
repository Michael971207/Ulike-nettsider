import { FinalCTA } from "@/components/sections/final-cta";
import { PageHero } from "@/components/sections/page-hero";
import { CategoryTabs } from "@/components/ui/category-tabs";
import { FAQAccordion } from "@/components/ui/faq-accordion";
import { SectionHeading } from "@/components/ui/section-heading";
import { TreatmentCard } from "@/components/ui/treatment-card";
import { Reveal } from "@/components/ui/reveal";
import { treatmentFaqs, treatments } from "@/lib/data";

export default function TreatmentsPage() {
  const categories = ["All", ...Array.from(new Set(treatments.map((item) => item.category)))];

  return (
    <>
      <PageHero
        eyebrow="Treatments"
        title="Advanced treatment categories with premium visual presentation"
        description="This treatments page is designed to help clinics present multiple services clearly while still feeling refined, luxurious, and easy to browse on mobile."
        image="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80"
      />

      <section className="pb-8">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Browse Categories"
            title="Filter-style navigation for a smoother treatment journey"
            description="The category row creates a more product-like browsing feel, which works especially well for treatment-heavy clinics."
          />
          <CategoryTabs items={categories} />
        </div>
      </section>

      <section className="section-space pt-8">
        <div className="container-shell grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {treatments.map((treatment, index) => (
            <TreatmentCard key={treatment.title} treatment={treatment} index={index} />
          ))}
        </div>
      </section>

      <section className="section-space bg-[#fff6f3]">
        <div className="container-shell grid gap-6 lg:grid-cols-3">
          {[
            ["Consultation First", "Start with a private assessment so the clinic can recommend the right treatment path instead of guessing."],
            ["Structured Plans", "Support packages, aftercare guidance, and session mapping help clients understand the journey clearly."],
            ["Premium Follow-Up", "Rebooking, skincare support, and progress-focused aftercare keep the experience polished after the visit."],
          ].map(([title, description], index) => (
            <Reveal key={title} delay={index * 0.05}>
              <div className="card-soft p-6">
                <h3 className="text-xl font-semibold text-text">{title}</h3>
                <p className="mt-3 leading-7 text-muted">{description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.92fr_1.08fr]">
          <SectionHeading
            eyebrow="Treatment FAQ"
            title="Reduce friction before clients book"
            description="Answers around sessions, downtime, consultation flow, and aftercare make this page more conversion-focused."
          />
          <FAQAccordion items={treatmentFaqs} />
        </div>
      </section>

      <FinalCTA title="Ready to build your ideal treatment plan?" description="Book a consultation to discuss goals, session timing, and the best treatment path for your skin." />
    </>
  );
}
