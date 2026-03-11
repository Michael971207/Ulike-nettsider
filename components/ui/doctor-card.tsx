"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Doctor } from "@/lib/data";

export function DoctorCard({ doctor, index = 0 }: { doctor: Doctor; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.07 }}
      whileHover={{ y: -6 }}
      className="card-soft overflow-hidden"
    >
      <div className="relative h-80">
        <Image src={doctor.image} alt={doctor.name} fill className="object-cover" />
      </div>
      <div className="p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c08b74]">{doctor.title}</p>
        <h3 className="mt-2 font-heading text-2xl text-text">{doctor.name}</h3>
        <p className="mt-3 text-sm leading-7 text-muted">{doctor.bio}</p>
      </div>
    </motion.article>
  );
}
