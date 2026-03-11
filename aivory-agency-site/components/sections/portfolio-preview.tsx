"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { SectionWrapper } from "@/components/ui/section-wrapper";

const items = [
  {
    title: "Luxury service brand",
    category: "Multi-page company website",
    description: "A premium marketing site concept designed to communicate trust, clarity, and elevated positioning.",
  },
  {
    title: "Growth-focused business site",
    category: "Lead-generation website",
    description: "A scalable structure with strong sections, conversion paths, and room for content and SEO growth.",
  },
  {
    title: "Modern support-driven website",
    category: "Service website",
    description: "A cleaner support and contact experience with stronger content hierarchy and simpler user flow.",
  },
];

export function PortfolioPreviewSection() {
  return (
    <SectionWrapper
      eyebrow="Portfolio preview"
      title="Designed to support future case studies and client growth"
      description="This section is intentionally flexible, so you can replace these placeholders with real projects, screenshots, or success stories later."
    >
      <div className="grid gap-5 lg:grid-cols-3">
        {items.map((item, index) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: index * 0.07 }}
            whileHover={{ y: -6 }}
            className="card-premium overflow-hidden rounded-[28px]"
          >
            <div className="h-56 bg-[linear-gradient(135deg,rgba(195,255,58,0.18),rgba(124,58,237,0.28),rgba(56,189,248,0.16))]" />
            <div className="p-6">
              <div className="text-xs uppercase tracking-[0.16em] text-[#B8F34B]">{item.category}</div>
              <h3 className="mt-3 text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#94A3B8]">{item.description}</p>
            </div>
          </motion.article>
        ))}
      </div>
      <div className="mt-8 flex justify-start">
        <Link href="/contact" className="btn-secondary">
          Ask About Your Project
        </Link>
      </div>
    </SectionWrapper>
  );
}
