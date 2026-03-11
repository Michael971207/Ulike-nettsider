"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { addons } from "@/lib/data";

export function AddonsSection() {
  return (
    <SectionWrapper
      eyebrow="Add-ons"
      title="Extend the website as your business grows"
      description="You can start lean and add more advanced features when the business is ready. The structure is designed to support that evolution."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {addons.map((item, index) => (
          <motion.div
            key={item}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.03 }}
            whileHover={{ y: -4 }}
            className="rounded-[22px] border border-white/10 bg-[#161F2B]/75 p-4 text-sm text-[#CBD5E1] shadow-[0_12px_30px_rgba(0,0,0,0.18)] backdrop-blur"
          >
            {item}
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
