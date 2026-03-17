"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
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
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const lastScrollY = useRef(0);
  const hideTimer = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const isScrollingUp = currentY < lastScrollY.current;

      setScrolled(currentY > 16);

      if (currentY <= 12) {
        setVisible(true);
        if (hideTimer.current) clearTimeout(hideTimer.current);
      } else if (isScrollingUp) {
        setVisible(true);

        if (hideTimer.current) clearTimeout(hideTimer.current);
        hideTimer.current = setTimeout(() => {
          if (!menuOpen) setVisible(false);
        }, 2000);
      } else {
        if (!menuOpen) setVisible(false);
        if (hideTimer.current) clearTimeout(hideTimer.current);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      setVisible(true);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  return (
    <header
      className={`navbar-wrap ${
        visible || menuOpen ? "navbar-wrap-visible" : "navbar-wrap-hidden"
      }`}
    >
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

          <Link href="/cart" className={`cart-link ${pathname === "/cart" ? "nav-link-active" : ""}`}>
            Cart <span className="cart-count">{count}</span>
          </Link>

          <Link
            href={siteConfig.bookingLink}
            className="button button-small button-primary nav-cta"
          >
            Get a Booking
          </Link>
        </nav>

        <button
          type="button"
          className={`nav-toggle ${menuOpen ? "nav-toggle-open" : ""}`}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div
        className={`mobile-nav-overlay ${
          menuOpen ? "mobile-nav-overlay-open" : ""
        }`}
        onClick={() => setMenuOpen(false)}
      >
        <div
          className={`mobile-nav-panel ${
            menuOpen ? "mobile-nav-panel-open" : ""
          }`}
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

            <Link
              href={siteConfig.bookingLink}
              className="button button-primary mobile-nav-cta"
              onClick={() => setMenuOpen(false)}
            >
              Get a Booking
            </Link>

            <Link
              href={siteConfig.contactLink}
              className="button button-secondary"
              onClick={() => setMenuOpen(false)}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}