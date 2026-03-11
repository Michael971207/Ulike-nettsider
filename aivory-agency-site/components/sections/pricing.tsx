import { SectionWrapper } from "@/components/ui/section-wrapper";
import { PricingCard } from "@/components/ui/pricing-card";
import { pricingPlans } from "@/lib/data";

export function PricingSection() {
  return (
    <section id="pricing">
      <SectionWrapper
        eyebrow="Pricing"
        title="Flexible packages for different business stages"
        description="Choose a starting point that fits your current needs. Every project is designed to look premium and leave room for future growth."
      >
        <div className="grid gap-5 xl:grid-cols-4">
          {pricingPlans.map((plan, index) => (
            <PricingCard key={plan.title} plan={plan} index={index} />
          ))}
        </div>
        <div className="mt-8 rounded-[24px] border border-white/10 bg-white/5 p-5 text-sm leading-6 text-[#94A3B8]">
          Prices may vary depending on project scope and complexity. Third-party services such as hosting, domain,
          payment gateway, WhatsApp API, booking tools, and similar tools are not included unless explicitly stated.
        </div>
      </SectionWrapper>
    </section>
  );
}
