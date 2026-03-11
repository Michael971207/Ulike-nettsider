import { Clock3, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/ui/contact-form";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { brand } from "@/lib/data";

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact & Booking"
        title="Book a consultation with comfort and clarity"
        description="Use this page for first-time consultation requests, treatment questions, skincare support, and a polished booking flow that feels easy to trust."
        image="https://images.unsplash.com/photo-1517498327491-f903e1e281cd?auto=format&fit=crop&w=1200&q=80"
      />

      <section className="section-space">
        <div className="container-shell grid gap-10 lg:grid-cols-[1.02fr_0.98fr]">
          <div>
            <SectionHeading
              eyebrow="Booking Form"
              title="Tell us what you are looking for"
              description="Clients can request consultations, treatment guidance, or skincare recommendations through a calm and professional booking form."
            />
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          <div className="space-y-6">
            {[ 
              { icon: Phone, title: "Phone", value: brand.phone },
              { icon: MessageCircle, title: "WhatsApp", value: brand.whatsapp },
              { icon: MapPin, title: "Clinic Address", value: brand.address },
              { icon: Clock3, title: "Opening Hours", value: "Mon–Sat · 10:00 AM – 8:00 PM" },
            ].map(({ icon: Icon, title, value }, index) => (
              <Reveal key={title} delay={index * 0.05}>
                <div className="card-soft flex items-start gap-4 p-6">
                  <div className="rounded-2xl bg-[#fff1ee] p-3 text-rose"><Icon className="h-5 w-5" /></div>
                  <div>
                    <h3 className="font-semibold text-text">{title}</h3>
                    <p className="mt-2 leading-7 text-muted">{value}</p>
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal>
              <div className="card-soft overflow-hidden">
                <div className="flex h-[280px] items-center justify-center bg-[linear-gradient(135deg,#fff4ef_0%,#f8e7e4_100%)] p-8 text-center">
                  <div>
                    <p className="eyebrow">Map Placeholder</p>
                    <h3 className="mt-4 font-heading text-3xl text-text">Clinic location and directions</h3>
                    <p className="mt-3 max-w-sm leading-7 text-muted">Replace this block with an embedded map, clinic entrance visual, parking info, or transportation guidance.</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="card-soft p-6">
                <h3 className="text-xl font-semibold text-text">Booking Notes</h3>
                <p className="mt-3 leading-7 text-muted">Consultations are recommended before first-time procedures. Treatment suitability, number of sessions, and aftercare will be explained during your visit.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
