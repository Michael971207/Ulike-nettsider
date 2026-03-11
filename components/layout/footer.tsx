import Link from "next/link";
import { Instagram, Facebook, MessageCircle } from "lucide-react";
import { brand, navLinks, productCategories, treatments } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-[#f1ddd8] bg-[#fff6f3]">
      <div className="container-shell py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h3 className="font-heading text-3xl text-text">{brand.name}</h3>
            <p className="mt-4 max-w-md leading-7 text-muted">{brand.tagline}. Designed as a premium clinic website demo with booking, treatments, skincare products, and trust-building content.</p>
          </div>
          <div>
            <h4 className="font-semibold text-text">Quick Links</h4>
            <div className="mt-4 space-y-3">
              {navLinks.map((item) => (
                <Link key={item.href} href={item.href} className="block text-sm text-muted transition hover:text-text">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-text">Treatments</h4>
            <div className="mt-4 space-y-3">
              {treatments.slice(0, 4).map((item) => (
                <p key={item.title} className="text-sm text-muted">{item.title}</p>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-text">Contact</h4>
            <div className="mt-4 space-y-3 text-sm text-muted">
              <p>{brand.email}</p>
              <p>{brand.phone}</p>
              <p>{brand.address}</p>
              <div className="flex gap-3 pt-2 text-text">
                <Instagram className="h-5 w-5" />
                <Facebook className="h-5 w-5" />
                <MessageCircle className="h-5 w-5" />
              </div>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-[#efd8d2] pt-6 text-sm text-muted">
          © 2026 {brand.name}. All rights reserved. Product categories include {productCategories.slice(1, 4).join(", ")} and more.
        </div>
      </div>
    </footer>
  );
}
