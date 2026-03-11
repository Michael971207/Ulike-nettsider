"use client";

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const active = open === index;
        return (
          <div key={item.q} className="card-soft overflow-hidden">
            <button className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left" onClick={() => setOpen(active ? null : index)}>
              <span className="font-medium text-plum">{item.q}</span>
              <ChevronDown className={`h-5 w-5 text-plum transition ${active ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence initial={false}>
              {active && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-5 text-sm leading-6 text-ink/70">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
