"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/siteData";
import { useCart } from "@/components/CartContext";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Sample Work" },
  { href: "/support", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { count } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 14);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  return (
    <header className="navbar-wrap">
      <div className={`container navbar ${scrolled ? "navbar-scrolled" : ""}`}>
        <Link href="/" className="brand" aria-label={`${siteConfig.brand} home`}>
          <span className="brand-mark">{siteConfig.logoLetter || "B"}</span>

          <div className="brand-copy">
            <span className="brand-text">{siteConfig.brand}</span>
            <span className="brand-subtext">{siteConfig.tagline}</span>
          </div>
        </Link>

        <nav className="nav-links nav-links-desktop" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link ${isActive(link.href) ? "nav-link-active" : ""}`}
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="/cart"
            className={`cart-link ${pathname === "/cart" ? "nav-link-active" : ""}`}
          >
            Cart <span className="cart-count">{count}</span>
          </Link>

          <Link href={siteConfig.bookingLink} className="button nav-cta">
            Get a Booking
          </Link>
        </nav>

        <button
          type="button"
          className={`nav-toggle ${menuOpen ? "nav-toggle-open" : ""}`}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div
        className={`mobile-nav-overlay ${menuOpen ? "mobile-nav-overlay-open" : ""}`}
        onClick={() => setMenuOpen(false)}
      >
        <div
          id="mobile-menu"
          className={`mobile-nav-panel ${menuOpen ? "mobile-nav-panel-open" : ""}`}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="mobile-nav-header">
            <div className="brand">
              <span className="brand-mark">{siteConfig.logoLetter || "B"}</span>
              <div className="brand-copy">
                <span className="brand-text">{siteConfig.shortBrand}</span>
                <span className="brand-subtext">{siteConfig.microTagline}</span>
              </div>
            </div>

            <button
              type="button"
              className="mobile-nav-close"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              ✕
            </button>
          </div>

          <div className="mobile-nav-links">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={isActive(link.href) ? "mobile-nav-link-active" : ""}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/cart"
              className={`mobile-cart-link ${pathname === "/cart" ? "mobile-nav-link-active" : ""}`}
              onClick={() => setMenuOpen(false)}
            >
              Cart <span className="cart-count">{count}</span>
            </Link>

            <div className="mobile-nav-actions">
              <Link
                href={siteConfig.bookingLink}
                className="button nav-cta mobile-nav-cta"
                onClick={() => setMenuOpen(false)}
              >
                Get a Booking
              </Link>

              <Link
                href={siteConfig.contactLink}
                className="button button-secondary mobile-contact-cta"
                onClick={() => setMenuOpen(false)}
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}