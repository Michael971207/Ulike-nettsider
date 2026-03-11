"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

export function HeroSection() {
  return (
    <section className="container-shell relative py-14 md:py-20 lg:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1.08fr,0.92fr]">
        <Reveal className="max-w-3xl">
          <span className="tag">Premium websites for modern businesses</span>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Beautiful Websites Built to Grow Modern Businesses
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-[#94A3B8] md:text-lg">
            We design, build, and maintain high-performing websites that help brands look credible, convert better,
            and scale with confidence.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link href="/contact" className="btn-primary">
              Start Your Project
            </Link>
            <Link href="#pricing" className="btn-secondary">
              View Packages
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-3 text-sm text-[#CBD5E1]">
            {[
              "Website Design",
              "Development",
              "SEO / SEO AI",
              "Maintenance",
              "Support",
            ].map((item) => (
              <span key={item} className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
                {item}
              </span>
            ))}
          </div>
        </Reveal>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="absolute -left-8 top-10 h-36 w-36 rounded-full bg-[#7C3AED]/30 blur-3xl" />
          <div className="absolute bottom-8 right-0 h-40 w-40 rounded-full bg-[#38BDF8]/25 blur-3xl" />

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="card-premium glow-ring relative overflow-hidden rounded-[32px] p-4 md:p-5"
          >
            <div className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-sm font-medium text-white">Launch-ready agency website</p>
                  <p className="mt-1 text-xs text-[#94A3B8]">Premium product-style layout system</p>
                </div>
                <span className="rounded-full border border-[#C3FF3A]/20 bg-[#C3FF3A]/10 px-3 py-1 text-xs font-medium text-[#D8FF86]">
                  Growth-ready
                </span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[24px] border border-white/10 bg-[#0F1520] p-4">
                  <div className="mb-4 h-36 rounded-[20px] bg-[linear-gradient(135deg,rgba(195,255,58,0.18),rgba(124,58,237,0.24))]" />
                  <p className="text-sm font-medium text-white">Trust-first visuals</p>
                  <p className="mt-2 text-xs leading-5 text-[#94A3B8]">Strong sections, premium spacing, and a high-end presentation layer.</p>
                </div>
                <div className="space-y-4">
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                    className="rounded-[24px] border border-white/10 bg-[#0F1520] p-4"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex rounded-2xl border border-white/10 bg-white/5 p-2 text-[#C3FF3A]">
                        <Sparkles className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-sm font-medium text-white">Premium UI system</p>
                        <p className="text-xs text-[#94A3B8]">Modern, dark, elegant</p>
                      </div>
                    </div>
                  </motion.div>
                  <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
                    className="rounded-[24px] border border-white/10 bg-[#0F1520] p-4"
                  >
                    <div className="mb-3 flex items-center justify-between text-sm text-[#CBD5E1]">
                      <span>Business package</span>
                      <span className="text-[#C3FF3A]">Most Popular</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10">
                      <div className="h-2 w-2/3 rounded-full bg-[linear-gradient(90deg,#C3FF3A_0%,#7C3AED_100%)]" />
                    </div>
                    <div className="mt-4 flex items-center justify-between text-xs text-[#94A3B8]">
                      <span>Built to scale</span>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
