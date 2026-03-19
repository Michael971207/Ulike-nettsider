import Link from "next/link";
import { siteConfig } from "@/lib/siteData";

const footerPages = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Sample Work" },
  { href: "/support", label: "Contact" },
];

const footerFlow = [
  { href: "/services", label: "Browse Packages" },
  { href: "/kjop?package=startup-business", label: "Package Details" },
  { href: "/cart", label: "Open Cart" },
  { href: "/support", label: "Start Inquiry" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-column footer-brand-column">
          <Link href="/" className="brand footer-brand">
            <span className="brand-mark">{siteConfig.logoLetter || "B"}</span>
            <div className="brand-copy">
              <span className="brand-text">{siteConfig.brand}</span>
              <span className="brand-subtext">{siteConfig.tagline}</span>
            </div>
          </Link>

          <p className="footer-copy">{siteConfig.footerDescription}</p>

          <div className="footer-mini-note">
            <span>Built for startups, service businesses, consultants, and brands that want a sharper online presence.</span>
          </div>
        </div>

        <div className="footer-column">
          <span className="footer-kicker">Pages</span>
          <h4>Explore the site</h4>
          <div className="footer-links">
            {footerPages.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="footer-column">
          <span className="footer-kicker">Flow</span>
          <h4>Best next steps</h4>
          <div className="footer-links">
            {footerFlow.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="footer-column">
          <span className="footer-kicker">Contact</span>
          <h4>Talk to us directly</h4>
          <div className="footer-links">
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <a
              href={`https://wa.me/${siteConfig.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
            >
              {siteConfig.whatsappDisplay}
            </a>
            <Link href={siteConfig.bookingLink}>Get a Booking</Link>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© 2026 {siteConfig.brand}. All rights reserved.</span>
        <span>{siteConfig.microTagline}</span>
      </div>
    </footer>
  );
}