"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { brand, navLinks } from "@/lib/data";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#f2dfdb]/80 bg-white/70 backdrop-blur-xl">
      <div className="container-shell flex h-20 items-center justify-between gap-6">
        <Link href="/" className="min-w-0 font-heading text-2xl text-text">
          {brand.name}
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-muted transition hover:text-text">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link href="/contact" className="button-primary">Book Now</Link>
        </div>

        <button onClick={() => setOpen((v) => !v)} className="rounded-full border border-[#edd8d2] p-2 md:hidden">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="border-t border-[#f2dfdb] bg-white px-4 py-4 md:hidden">
          <div className="container-shell flex flex-col gap-4">
            {navLinks.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm font-medium text-text" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link href="/contact" className="button-primary w-full text-center" onClick={() => setOpen(false)}>
              Book Now
            </Link>
          </div>
        </motion.div>
      ) : null}
    </header>
  );
}
