"use client";

import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { nav } from './data';

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-plum/5 bg-white/70 backdrop-blur-xl">
      <div className="container-shell flex h-16 items-center justify-between">
        <Link href="/" className="text-lg font-semibold tracking-tight text-plum">Bloom Garden</Link>
        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-ink/75 transition hover:text-plum">{item.label}</Link>
          ))}
          <Link href="/contact" className="button-primary">Order Flowers</Link>
        </nav>
        <button onClick={() => setOpen((v) => !v)} className="rounded-full border border-plum/10 p-2 text-plum md:hidden">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-plum/5 bg-white md:hidden"
          >
            <div className="container-shell flex flex-col gap-4 py-4">
              {nav.map((item) => (
                <Link key={item.href} href={item.href} className="text-sm text-ink/80" onClick={() => setOpen(false)}>{item.label}</Link>
              ))}
              <Link href="/contact" className="button-primary" onClick={() => setOpen(false)}>Order Flowers</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
