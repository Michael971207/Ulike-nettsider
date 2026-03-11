import Link from "next/link";
import { ContactForm } from "@/components/ui/contact-form";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { ServiceCard } from "@/components/ui/service-card";
import { supportCategories, supportFaqs } from "@/lib/data";

export function SupportContent() {
  return (
    <>
      <SectionWrapper
        eyebrow="Support categories"
        title="A modern support experience for real website needs"
        description="We help with maintenance, updates, technical problems, performance issues, and practical improvements that keep your website in shape."
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {supportCategories.map((item, index) => (
            <ServiceCard key={item.title} {...item} index={index} />
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper
        eyebrow="Maintenance plans"
        title="Ongoing help without the chaos"
        description="Support is most valuable when expectations are clear. We can tailor ongoing maintenance around the level of help, updates, monitoring, and troubleshooting your site needs."
      >
        <div className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
          <div className="card-premium rounded-[28px] p-6 md:p-8">
            <h3 className="text-2xl font-semibold text-white">What we can help with</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                "Monthly maintenance",
                "Content updates",
                "Speed issues",
                "Broken forms or integrations",
                "Security checks",
                "Plugin and system updates",
                "CMS guidance",
                "Technical troubleshooting",
              ].map((item) => (
                <div key={item} className="rounded-[22px] border border-white/10 bg-white/5 p-4 text-sm text-[#CBD5E1]">
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/contact" className="btn-primary">
                Request Support
              </Link>
              <Link href="/contact" className="btn-secondary">
                Ask About Maintenance
              </Link>
            </div>
          </div>
          <ContactForm compact title="Need support or maintenance?" />
        </div>
      </SectionWrapper>

      <SectionWrapper
        eyebrow="FAQ"
        title="Common support questions"
        description="A few answers to the questions clients ask most often before starting support or maintenance."
      >
        <div className="mx-auto max-w-3xl">
          <FaqAccordion items={supportFaqs} />
        </div>
      </SectionWrapper>
    </>
  );
}
