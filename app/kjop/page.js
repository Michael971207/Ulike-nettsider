import Link from 'next/link';
import SectionHeading from '@/components/SectionHeading';
import { packages, siteConfig } from '@/lib/siteData';

export default async function KjopPage({ searchParams }) {
  const params = await searchParams;
  const slug = params?.package || 'startup-business';
  const selected = packages.find((item) => item.slug === slug) || packages[0];
  return (
    <section className="section page-top-space"><div className="container page-intro"><SectionHeading eyebrow="Kjøp / Package Details" title={selected.name} text={selected.description} /><div className="split-section"><article className="info-card info-card-tall"><h3>What is included</h3><ul className="feature-list">{selected.items.map((item) => <li key={item}>{item}</li>)}</ul></article><article className="info-card info-card-tall"><h3>Next steps</h3><p>This package can route directly into booking, contact, or WhatsApp follow-up.</p><div className="page-cta-row page-cta-column"><Link href={`/support?package=${selected.slug}`} className="button button-primary">Schedule a booking for this package</Link><a href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(selected.name + ' inquiry')}`} className="button button-secondary">Send by email</a><a href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent('Hi, I want to book the ' + selected.name + ' package.')}`} className="button button-secondary" target="_blank" rel="noreferrer">Send to WhatsApp</a></div></article></div></div></section>
  );
}