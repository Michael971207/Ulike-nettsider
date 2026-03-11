"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

export function ServiceCard({
  icon: Icon,
  title,
  description,
  index,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.06 }}
      whileHover={{ y: -6 }}
      className="card-premium group h-full rounded-[26px] p-6 transition-all duration-300 hover:border-white/20"
    >
      <div className="mb-5 inline-flex rounded-2xl border border-white/10 bg-white/5 p-3 text-[#C3FF3A] shadow-[0_0_40px_rgba(195,255,58,0.08)] transition duration-300 group-hover:scale-105 group-hover:bg-white/10">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-[#94A3B8]">{description}</p>
    </motion.article>
  );
}
