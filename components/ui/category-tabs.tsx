"use client";

import { motion } from "framer-motion";

export function CategoryTabs({ items }: { items: string[] }) {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {items.map((item, index) => (
        <motion.button
          key={item}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.04 }}
          whileHover={{ y: -2 }}
          className={`rounded-full px-4 py-2 text-sm font-medium ${
            index === 0
              ? "bg-[#D97779] text-white shadow-[0_16px_30px_rgba(217,119,121,0.22)]"
              : "border border-[#ecd8d2] bg-white text-text"
          }`}
        >
          {item}
        </motion.button>
      ))}
    </div>
  );
}
