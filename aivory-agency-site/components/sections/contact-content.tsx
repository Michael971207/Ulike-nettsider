import { brand, contactFaqs } from "@/lib/data";
import { ContactForm } from "@/components/ui/contact-form";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { Reveal } from "@/components/ui/reveal";

export function ContactContent() {
  return (
    <div className="container-shell pb-20 md:pb-28">
      <div className="grid gap-6 lg:grid-cols-[1.08fr,0.92fr]">
        <ContactForm title="Start your project" />
        <Reveal className="space-y-6">
          <div className="card-premium rounded-[28px] p-6 md:p-8">
            <span className="tag">Contact details</span>
            <h2 className="mt-5 text-3xl font-semibold text-white">Let’s talk about what your website needs next</h2>
            <p className="mt-5 text-base leading-7 text-[#94A3B8]">
              Reach out for a new website, redesign, support, SEO improvements, or ongoing maintenance. We keep the process straightforward and professional.
            </p>
            <div className="mt-8 space-y-4 text-sm text-[#CBD5E1]">
              <div className="rounded-[22px] border border-white/10 bg-white/5 p-4">
                <div className="text-xs uppercase tracking-[0.16em] text-[#94A3B8]">Email</div>
                <div className="mt-2 text-base text-white">{brand.email}</div>
              </div>
              <div className="rounded-[22px] border border-white/10 bg-white/5 p-4">
                <div className="text-xs uppercase tracking-[0.16em] text-[#94A3B8]">WhatsApp</div>
                <div className="mt-2 text-base text-white">{brand.whatsapp}</div>
              </div>
              <div className="rounded-[22px] border border-white/10 bg-white/5 p-4">
                <div className="text-xs uppercase tracking-[0.16em] text-[#94A3B8]">Response expectation</div>
                <div className="mt-2 text-base text-white">Usually within 1–2 business days</div>
              </div>
            </div>
          </div>

          <div className="card-premium rounded-[28px] p-6 md:p-8">
            <h3 className="text-xl font-semibold text-white">Quick questions</h3>
            <p className="mt-3 text-sm leading-6 text-[#94A3B8]">
              If you are still deciding, here are some common answers that help clients move forward.
            </p>
            <div className="mt-6">
              <FaqAccordion items={contactFaqs} />
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
