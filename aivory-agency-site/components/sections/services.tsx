import { SectionWrapper } from "@/components/ui/section-wrapper";
import { ServiceCard } from "@/components/ui/service-card";
import { services } from "@/lib/data";

export function ServicesSection() {
  return (
    <SectionWrapper
      eyebrow="Services"
      title="Everything you need to launch, improve, and maintain a serious business website"
      description="From premium design and development to SEO, support, CMS setup, and long-term maintenance, we cover the full website lifecycle."
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {services.map((service, index) => (
          <ServiceCard key={service.title} {...service} index={index} />
        ))}
      </div>
    </SectionWrapper>
  );
}
