import Image from "next/image";
import { HomeHero } from "@/components/sections/home-hero";
import { PromoBanner } from "@/components/sections/promo-banner";
import { FinalCTA } from "@/components/sections/final-cta";
import { SectionHeading } from "@/components/ui/section-heading";
import { IconBadge } from "@/components/ui/icon-badge";
import { TreatmentCard } from "@/components/ui/treatment-card";
import { ProductCard } from "@/components/ui/product-card";
import { TestimonialCard } from "@/components/ui/testimonial-card";
import { DoctorCard } from "@/components/ui/doctor-card";
import { FAQAccordion } from "@/components/ui/faq-accordion";
import { CategoryTabs } from "@/components/ui/category-tabs";
import { Reveal } from "@/components/ui/reveal";
import { doctors, productCategories, products, testimonials, treatmentFaqs, treatments, trustFeatures } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <PromoBanner />

      <section className="section-space">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Luxury aesthetics with clinical credibility"
            description="We designed this clinic concept to feel elevated, modern, medically grounded, and highly conversion-focused for real-world beauty and skin businesses."
            align="center"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {trustFeatures.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 0.05}>
                <div className="card-soft p-6">
                  <IconBadge icon={feature.icon} />
                  <h3 className="mt-5 text-xl font-semibold text-text">{feature.title}</h3>
                  <p className="mt-3 leading-7 text-muted">{feature.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Featured Treatments"
            title="Visible results, elegant treatment experiences"
            description="Treatment presentation is built to help clients understand your categories quickly while still feeling aspirational and premium."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
            {treatments.slice(0, 4).map((treatment, index) => (
              <TreatmentCard key={treatment.title} treatment={treatment} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-[#fff6f3]">
        <div className="container-shell grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading
              eyebrow="Clinic Skincare"
              title="A premium skincare section with true e-store energy"
              description="This product area helps aesthetic clinics sell aftercare, serums, sunscreens, and curated routines directly from the same brand experience."
            />
            <CategoryTabs items={productCategories} />
          </div>
          <Reveal>
            <div className="relative h-[380px] overflow-hidden rounded-[2rem] shadow-soft">
              <Image src="https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1200&q=80" alt="Premium skincare products" fill className="object-cover" />
            </div>
          </Reveal>
        </div>
        <div className="container-shell mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {products.slice(0, 4).map((product, index) => (
            <ProductCard key={product.name} product={product} index={index} />
          ))}
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Testimonials"
            title="Client trust should feel warm, polished, and believable"
            description="These cards help transform the site from attractive to persuasive by showing comfort, results, and credibility in the client voice."
            align="center"
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.map((item, index) => (
              <TestimonialCard key={item.name} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-[#fff6f3]">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Meet the Experts"
            title="Show the people behind the treatment experience"
            description="Doctor and specialist profiles strengthen trust and make the brand feel more human, premium, and medically credible."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {doctors.map((doctor, index) => (
              <DoctorCard key={doctor.name} doctor={doctor} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.92fr_1.08fr]">
          <SectionHeading
            eyebrow="FAQ"
            title="Answering the questions that make bookings easier"
            description="A clear FAQ helps hesitant clients feel informed before they commit to a consultation or skincare purchase."
          />
          <FAQAccordion items={treatmentFaqs} />
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
