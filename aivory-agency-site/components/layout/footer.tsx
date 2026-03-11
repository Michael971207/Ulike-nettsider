import Link from "next/link";
import { brand, navigation } from "@/lib/data";

const services = [
  "Website Design",
  "Website Development",
  "SEO / SEO AI",
  "Maintenance",
  "Support",
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0A0E13]">
      <div className="container-shell py-14">
        <div className="grid gap-10 md:grid-cols-[1.3fr,0.8fr,0.8fr,1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-[linear-gradient(135deg,rgba(195,255,58,0.18),rgba(124,58,237,0.28))] text-sm font-semibold text-white">
                A
              </span>
              <div>
                <div className="text-sm font-semibold tracking-[0.18em] text-white/90">AIVORY</div>
                <div className="text-xs text-[#94A3B8]">Studio</div>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-6 text-[#94A3B8]">
              Premium websites for modern businesses that want to look credible, perform better, and grow with confidence.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#94A3B8]">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Services</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#94A3B8]">
              {services.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Contact</h3>
            <div className="mt-4 space-y-3 text-sm text-[#94A3B8]">
              <p>{brand.email}</p>
              <p>{brand.whatsapp}</p>
              <div className="pt-2 text-white/70">Social placeholders</div>
              <div className="flex gap-3 text-sm">
                <span className="rounded-full border border-white/10 px-3 py-1">Instagram</span>
                <span className="rounded-full border border-white/10 px-3 py-1">LinkedIn</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-[#94A3B8] md:flex-row md:items-center md:justify-between">
          <p>© 2026 {brand.name}. All rights reserved.</p>
          <p>Designed for premium presentation and easy future expansion.</p>
        </div>
      </div>
    </footer>
  );
}
