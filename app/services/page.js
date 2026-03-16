import Link from 'next/link';
import SectionHeading from '@/components/SectionHeading';
import PackageCard from '@/components/PackageCard';
import ImageCard from '@/components/ImageCard';
import CurrencySwitcher from '@/components/CurrencySwitcher';
import { packages } from '@/lib/siteData';

const comparison = [
  ['Best for', 'Solo founders, local services, lean launches', 'Growing businesses, agencies, stronger digital presence', 'Established brands, premium services, deeper structure'],
  ['Pages', '1–3 pages', '5–10 pages', 'Custom scope'],
  ['Design style', 'Clean premium template setup', 'Semi-custom premium build', 'Custom layout and brand direction'],
  ['Conversion flow', 'Clear contact CTA', 'Stronger inquiry and trust flow', 'Advanced inquiry flow and service positioning'],
  ['SEO setup', 'Basic foundation', 'Basic on-page setup', 'Project-based strategy'],
  ['Admin handover', 'Simple guidance', 'CMS editing guidance', 'Walkthrough and support documentation'],
  ['Revisions', '3 rounds included', '3 rounds included', '3 rounds included'],
];

const maintenanceItems = [
  'System updates and technical upkeep',
  'Security monitoring and basic protection',
  'Website backups and recovery readiness',
  'Minor content and text updates',
  'Ongoing technical support',
  'Monthly performance review',
];

const decisionPoints = [
  'Choose a package based on your business stage, not only page count.',
  'Use Starter if you need something sharp, fast, and simple.',
  'Use Startup Business if you need a stronger service structure and more trust-building content.',
  'Use Pro if you want a more premium experience, custom sections, and future-ready growth.',
];

const orderedPackages = [...packages].sort((a, b) => {
  const order = ['starter-website', 'startup-business', 'pro-website'];
  return order.indexOf(a.slug) - order.indexOf(b.slug);
});

export default function ServicesPage() {
  return (
    <section className="section page-top-space">
      <div className="container container-wide page-intro services-page">
        <SectionHeading
          eyebrow="Services & Packages"
          title="Choose the website package that fits your business"
          text="From lean launch websites to more advanced business builds, every package is designed to make your offer clearer, more premium, and easier for customers to act on."
        />

        <div className="services-intro-block">
          <div className="services-intro-copy">
            <span className="eyebrow">Flexible pricing</span>
            <h3>Choose your currency before you compare</h3>
            <p>
              We support IDR, NOK, USD, and EUR so you can view the package range in
              the format that feels most natural to you from the start.
            </p>

            <CurrencySwitcher />

            <p className="currency-note">
              Pick your preferred currency, compare the package levels, and continue
              with the option that best matches your business goals.
            </p>
          </div>

          <ImageCard
            src="/images/services-package.svg"
            alt="Website package visual overview"
            badge="Package overview"
            title="A clearer route from package to inquiry"
            text="This page should help visitors understand the difference between each package fast, feel confident in the scope, and know exactly what to do next."
            className="services-hero-card"
          />
        </div>

        <div className="section-block">
          <SectionHeading
            eyebrow="Packages"
            title="Built for different business stages"
            text="Start lean, step up when you need more structure, or go more premium when brand, positioning, and scale matter more."
          />

          <div className="services-package-grid">
            {orderedPackages.map((item) => (
              <PackageCard
                key={item.slug}
                {...item}
                featured={item.slug === 'startup-business'}
              />
            ))}
          </div>
        </div>

        <div className="section-block">
          <SectionHeading
            eyebrow="Comparison"
            title="Quick package comparison"
            text="A simple side-by-side overview to help you decide faster before moving into booking or cart."
          />

          <div className="table-wrap">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Starter Website</th>
                  <th>Startup Business</th>
                  <th>Pro Website</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, rowIndex) => (
                  <tr key={`${row[0]}-${rowIndex}`}>
                    {row.map((cell, cellIndex) => (
                      <td key={`${row[0]}-${cellIndex}`}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="section-block services-bottom-grid">
          <article className="info-card info-card-tall">
            <span className="eyebrow">Monthly Website Maintenance</span>
            <h3>Keep the site updated after launch</h3>
            <p>
              For businesses that want their website to stay polished, secure, and
              reliable after the initial launch phase.
            </p>

            <ul className="feature-list">
              {maintenanceItems.map((item, index) => (
                <li key={`${item}-${index}`}>{item}</li>
              ))}
            </ul>

            <p className="currency-note">
              Maintenance pricing depends on update frequency, website size, and
              support level.
            </p>
          </article>

          <article className="info-card info-card-tall">
            <span className="eyebrow">Need help choosing?</span>
            <h3>You do not need to know everything yet</h3>
            <p>
              Many clients are unsure about the exact package at first. That is
              normal. The best next step is simply to start the conversation and let
              us guide the scope based on your business, goals, timeline, and page
              needs.
            </p>

            <ul className="feature-list">
              {decisionPoints.map((item, index) => (
                <li key={`${item}-${index}`}>{item}</li>
              ))}
            </ul>

            <div className="page-cta-row">
              <Link href="/support" className="button button-primary">
                Book a Consultation
              </Link>
              <Link href="/cart" className="button button-secondary">
                Open Cart
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}