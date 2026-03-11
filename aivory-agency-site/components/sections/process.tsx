"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { processSteps } from "@/lib/data";

export function ProcessSection() {
  return (
    <SectionWrapper
      eyebrow="Process"
      title="A clear workflow from first conversation to long-term support"
      description="Our process is designed to stay straightforward for business owners while still giving the project enough strategic depth and technical quality."
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {processSteps.map((step, index) => (
          <motion.article
            key={step.title}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: index * 0.07 }}
            className="card-premium rounded-[28px] p-6"
          >
            <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-sm font-semibold text-[#C3FF3A]">
              {index + 1}
            </div>
            <h3 className="text-xl font-semibold text-white">{step.title}</h3>
            <p className="mt-3 text-sm leading-6 text-[#94A3B8]">{step.description}</p>
          </motion.article>
        ))}
      </div>
    </SectionWrapper>
  );
}
