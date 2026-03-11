import { SectionWrapper } from "@/components/ui/section-wrapper";
import { ServiceCard } from "@/components/ui/service-card";
import { reasons } from "@/lib/data";

export function WhyChooseSection() {
  return (
    <SectionWrapper
      eyebrow="Why choose us"
      title="Built for trust, performance, and long-term growth"
      description="We focus on websites that do more than look good. They need to support sales, strengthen credibility, and remain easy to manage after launch."
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {reasons.map((reason, index) => (
          <ServiceCard key={reason.title} {...reason} index={index} />
        ))}
      </div>
    </SectionWrapper>
  );
}
