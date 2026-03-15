import Link from 'next/link';
import SectionHeading from '@/components/SectionHeading';
import ImageCard from '@/components/ImageCard';
import { portfolioItems } from '@/lib/siteData';

export default function PortfolioPage() {
  return (
    <section className="section page-top-space"><div className="container page-intro"><SectionHeading eyebrow="Portfolio / Work" title="Sample work and live project routes" text="These cards can send visitors straight to the original site or to a project page with more information." align="center" /><div className="card-grid two-columns">{portfolioItems.map((item) => <article key={item.title} className="project-card portfolio-large"><ImageCard {...item} /><div className="project-card-bottom"><p>{item.text}</p><p className="project-review">Review: “{item.review}”</p><Link href={item.href} className="button button-secondary" target={item.href.startsWith('http') ? '_blank' : undefined}>Open project</Link></div></article>)}</div></div></section>
  );
}