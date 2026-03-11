"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import Image from 'next/image';

export function Hero() {
  return (
    <section className="section-pad overflow-hidden">
      <div className="container-shell grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-4 inline-flex rounded-full border border-plum/10 bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-plum">
            Premium florist demo
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.05 }} className="max-w-xl text-5xl font-semibold tracking-tight text-plum md:text-6xl">
            Flowers designed to feel thoughtful, modern, and unforgettable.
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.1 }} className="mt-6 max-w-xl text-base leading-7 text-ink/70 md:text-lg">
            Bloom Garden Florist is a premium showcase demo for modern bouquets, event florals, and polished online ordering experiences.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.15 }} className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="button-primary">Plan an Order</Link>
            <Link href="/services" className="button-secondary">View Collections</Link>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="relative">
          <div className="card-soft flower-frame p-4">
            <div className="relative overflow-hidden rounded-[26px] bg-[#f8ecea]">
              <Image src="/hero-flowers.svg" alt="Abstract bouquet presentation" width={900} height={1100} className="h-auto w-full object-cover" priority />
            </div>
          </div>
          <motion.div animate={{ y: [-6, 6, -6] }} transition={{ duration: 6, repeat: Infinity }} className="absolute -left-4 bottom-10 card-soft hidden w-52 p-4 md:block">
            <p className="text-xs uppercase tracking-[0.18em] text-plum/70">Seasonal favorite</p>
            <p className="mt-2 text-xl font-semibold text-plum">Soft Blush Bouquet</p>
            <p className="mt-2 text-sm text-ink/60">Roses, ranunculus, lisianthus, and airy fillers in a warm editorial palette.</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
