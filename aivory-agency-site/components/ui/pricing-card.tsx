"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import type { PricingPlan } from "@/lib/data";

export function PricingCard({ plan, index }: { plan: PricingPlan; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      whileHover={{ y: -8 }}
      className={`relative flex h-full flex-col rounded-[28px] border p-6 shadow-[0_20px_60px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-all duration-300 ${
        plan.highlighted
          ? "border-[#C3FF3A]/30 bg-[linear-gradient(180deg,rgba(195,255,58,0.10),rgba(124,58,237,0.08),rgba(22,31,43,0.90))]"
          : "border-white/10 bg-[#161F2B]/80"
      }`}
    >
      {plan.highlighted ? (
        <span className="mb-5 inline-flex w-fit rounded-full border border-[#C3FF3A]/30 bg-[#C3FF3A]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#D8FF86]">
          Most Popular
        </span>
      ) : null}
      <div>
        <h3 className="text-xl font-semibold text-white">{plan.title}</h3>
        <p className="mt-4 text-2xl font-semibold leading-tight text-white">{plan.price}</p>
        <p className="mt-3 text-sm leading-6 text-[#94A3B8]">{plan.subtitle}</p>
        {plan.description ? (
          <p className="mt-4 text-sm leading-6 text-[#CBD5E1]">{plan.description}</p>
        ) : null}
      </div>
      <ul className="mt-6 flex-1 space-y-3">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm leading-6 text-[#CBD5E1]">
            <span className="mt-0.5 inline-flex rounded-full border border-[#C3FF3A]/20 bg-[#C3FF3A]/10 p-1 text-[#C3FF3A]">
              <Check className="h-3.5 w-3.5" />
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <Link href="/contact" className={`mt-8 ${plan.highlighted ? "btn-primary" : "btn-secondary"}`}>
        {plan.cta}
      </Link>
    </motion.article>
  );
}
