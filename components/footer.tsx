import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-plum/10 bg-white/70 py-12">
      <div className="container-shell grid gap-8 md:grid-cols-4">
        <div>
          <p className="text-lg font-semibold text-plum">Bloom Garden Florist</p>
          <p className="mt-3 text-sm leading-6 text-ink/65">Elegant flower styling for everyday gifting, events, and premium business spaces.</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">Pages</p>
          <div className="mt-3 space-y-2 text-sm text-ink/70">
            <Link href="/">Home</Link><br />
            <Link href="/about">About</Link><br />
            <Link href="/services">Services</Link><br />
            <Link href="/contact">Contact</Link>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">Services</p>
          <div className="mt-3 space-y-2 text-sm text-ink/70">
            <p>Bouquets</p>
            <p>Event Florals</p>
            <p>Corporate Flowers</p>
            <p>Subscriptions</p>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">Contact</p>
          <div className="mt-3 space-y-2 text-sm text-ink/70">
            <p>hello@bloomgarden.demo</p>
            <p>+62 000 0000 000</p>
            <p>Jakarta, Indonesia</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
