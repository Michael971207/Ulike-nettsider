import Link from 'next/link';
import SectionHeading from '@/components/SectionHeading';
import PackageCard from '@/components/PackageCard';
import ImageCard from '@/components/ImageCard';
import CurrencySwitcher from '@/components/CurrencySwitcher';
import { packages } from '@/lib/siteData';

const comparison = [
  ['Pages', '1–3 pages', '5–10 pages', 'Custom scope'],
  ['Design style', 'Brand-tailored template', 'Semi-custom premium', 'Custom layout'],
  ['Booking/contact flow', 'Basic contact', 'Stronger CTA flow', 'Advanced inquiry flow'],
  ['SEO setup', 'Basic', 'Basic on-page', 'Project-based'],
  ['Revisions', '3 rounds included', '3 rounds included', '3 rounds included'],
];

const maintenanceItems = [
  'System updates',
  'Security monitoring',
  'Website backups',
  'Minor content updates',
  'Technical support',
  'Monthly performance review',
];

export default function ServicesPage() {
  return (
    <section className="section page-top-space">
      <div className="container container-wide page-intro services-page">
        <SectionHeading
          eyebrow="Services & Packages"
          title="Choose the package that fits your business"
          text="From lean launch websites to more advanced business builds, each package is designed to move clients clearly from interest to booking."
        />

        <div className="services-intro-block">
          <div className="services-intro-copy">
            <span className="eyebrow">Flexible pricing</span>
            <h3>Choose your currency before you continue</h3>
            <p>
              We support IDR, NOK, USD, and EUR so the pricing feels clearer from the
              first click. This creates a smoother buying experience for both local
              and international clients.
            </p>

            <CurrencySwitcher />

            <p className="currency-note">
              Select the currency that matches how you want to view your package range.
            </p>
          </div>

          <ImageCard
            src="/images/services-package.svg"
            alt="Website package visual overview"
            badge="Package overview"
            title="A cleaner route from package to booking"
            text="The package page should feel premium, direct, and easy to act on. Users should understand the offer quickly and know exactly what to do next."
            className="services-hero-card"
          />
        </div>

        <div className="section-block">
          <div className="services-package-grid">
            {packages.map((item, index) => (
              <PackageCard
                key={item.slug}
                {...item}
                featured={index === 0}
              />
            ))}
          </div>
        </div>

        <div className="section-block">
          <SectionHeading
            eyebrow="Comparison"
            title="Quick package comparison"
            text="A simple overview to help clients decide faster before they continue to booking or cart."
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
            <h3>IDR 200,000 – 800,000 / month</h3>
            <p>
              For businesses that want their website to stay polished, updated, and
              reliable after launch.
            </p>
            <ul className="feature-list">
              {maintenanceItems.map((item, index) => (
                <li key={`${item}-${index}`}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="info-card info-card-tall">
            <span className="eyebrow">Need help choosing?</span>
            <h3>Book first, decide after</h3>
            <p>
              Not every client knows the exact package immediately. Start with the
              booking flow and let us guide the scope based on your goals, pages,
              business type, and timeline.
            </p>

            <div className="page-cta-row">
              <Link href="/support" className="button button-primary">
                Get a Booking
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