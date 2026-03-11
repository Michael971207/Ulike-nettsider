import Image from "next/image";
import { PageHero } from "@/components/sections/page-hero";
import { FinalCTA } from "@/components/sections/final-cta";
import { DoctorCard } from "@/components/ui/doctor-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { doctors } from "@/lib/data";

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Lumina"
        title="An elegant clinic brand built on care, expertise, and trust"
        description="This About page is designed to help a beauty clinic feel polished, premium, and human while still reinforcing professionalism and long-term credibility."
        image="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=80"
      />

      <section className="section-space">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.92fr_1.08fr]">
          <SectionHeading
            eyebrow="Our Philosophy"
            title="Beauty care should feel refined, honest, and medically informed"
            description="We believe premium aesthetic brands should combine warm service, visible results, and careful treatment planning instead of selling one-size-fits-all procedures."
          />
          <div className="space-y-6">
            {[
              "Every client journey begins with listening, understanding, and recommending only what genuinely fits their goals.",
              "Our care promise centers on comfort, clear communication, thoughtful aftercare, and treatment experiences that feel elevated from start to finish.",
              "The brand language, product styling, and visual system are all built to feel luxurious without losing clarity or credibility.",
            ].map((paragraph, index) => (
              <Reveal key={paragraph} delay={index * 0.05}>
                <div className="card-soft p-6 leading-7 text-muted">{paragraph}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-[#fff6f3]">
        <div className="container-shell grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading
              eyebrow="Premium Care Promise"
              title="Designed for clients who want confidence, not confusion"
              description="This section helps clinics communicate standards around comfort, hygiene, treatment planning, and brand trust in a softer more premium tone."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Private consultations",
                "Tailored treatment plans",
                "Clear aftercare guidance",
                "Premium environment",
              ].map((item) => (
                <div key={item} className="card-soft p-5 text-sm font-medium text-text">{item}</div>
              ))}
            </div>
          </div>
          <Reveal>
            <div className="relative h-[420px] overflow-hidden rounded-[2rem] shadow-soft">
              <Image src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80" alt="Clinic interior aesthetic" fill className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Our Team"
            title="The faces behind the clinic experience"
            description="Use the team section to build emotional trust and show the expertise that supports the brand promise."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {doctors.map((doctor, index) => (
              <DoctorCard key={doctor.name} doctor={doctor} index={index} />
            ))}
          </div>
        </div>
      </section>

      <FinalCTA title="Want a clinic experience that feels premium from the first visit?" description="Book a consultation and let us guide you toward the treatments and skincare that fit your goals best." />
    </>
  );
}
