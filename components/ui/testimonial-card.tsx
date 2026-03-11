"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Testimonial } from "@/lib/data";

export function TestimonialCard({ item, index = 0 }: { item: Testimonial; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="card-soft p-6"
    >
      <div className="flex items-center gap-4">
        <div className="relative h-14 w-14 overflow-hidden rounded-full">
          <Image src={item.image} alt={item.name} fill className="object-cover" />
        </div>
        <div>
          <h3 className="font-semibold text-text">{item.name}</h3>
          <p className="text-sm text-muted">{item.treatment}</p>
        </div>
      </div>
      <p className="mt-5 leading-7 text-muted">“{item.quote}”</p>
    </motion.article>
  );
}
