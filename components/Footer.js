import Link from 'next/link';
import { siteConfig } from '@/lib/siteData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="brand footer-brand"><span className="brand-mark">B</span><span>{siteConfig.brand}</span></div>
          <p className="footer-copy">Premium websites, booking flows, and practical support for businesses that want a sharper online presence.</p>
        </div>
        <div>
          <h4>Pages</h4>
          <div className="footer-links">
            <Link href="/">Home</Link><Link href="/about">About Us</Link><Link href="/services">Services</Link><Link href="/portfolio">Portfolio</Link><Link href="/support">Contact</Link>
          </div>
        </div>
        <div>
          <h4>Contact</h4>
          <div className="footer-links">
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <a href={`https://wa.me/${siteConfig.whatsappNumber}`} target="_blank" rel="noreferrer">WhatsApp</a>
            <Link href="/support">Get a Booking</Link>
          </div>
        </div>
      </div>
      <div className="container footer-bottom"><span>© 2026 {siteConfig.brand}. All rights reserved.</span></div>
    </footer>
  );
}