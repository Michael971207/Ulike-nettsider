"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Treatment } from "@/lib/data";

export function TreatmentCard({ treatment, index = 0 }: { treatment: Treatment; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ y: -8 }}
      className="card-soft overflow-hidden"
    >
      <div className="relative h-64 overflow-hidden">
        <Image src={treatment.image} alt={treatment.title} fill className="object-cover transition duration-500 hover:scale-105" />
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-[#fff2ef] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#c07f71]">
            {treatment.category}
          </span>
          <span className="text-sm text-muted">{treatment.duration}</span>
        </div>
        <h3 className="mt-4 font-heading text-2xl text-text">{treatment.title}</h3>
        <p className="mt-3 text-sm leading-7 text-muted">{treatment.description}</p>
        <div className="mt-5 flex gap-3">
          <a href="/contact" className="button-primary">Book Now</a>
          <a href="/treatments" className="button-secondary">Learn More</a>
        </div>
      </div>
    </motion.article>
  );
}
