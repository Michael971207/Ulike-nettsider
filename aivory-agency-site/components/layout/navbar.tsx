"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/lib/data";
import { MobileNav } from "@/components/layout/mobile-nav";

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#0B0F14]/70 backdrop-blur-xl">
      <div className="container-shell flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-[linear-gradient(135deg,rgba(195,255,58,0.18),rgba(124,58,237,0.28))] text-sm font-semibold text-white shadow-[0_10px_30px_rgba(124,58,237,0.2)]">
            A
          </span>
          <div>
            <div className="text-sm font-semibold tracking-[0.18em] text-white/90">AIVORY</div>
            <div className="text-xs text-[#94A3B8]">Studio</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {navigation.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  active ? "bg-white/10 text-white" : "text-[#CBD5E1] hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Link href="/contact" className="btn-primary">
            Start Project
          </Link>
        </div>

        <MobileNav />
      </div>
    </header>
  );
}
