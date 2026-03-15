"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import SectionHeading from "@/components/SectionHeading";
import CurrencySwitcher from "@/components/CurrencySwitcher";
import { useCart } from "@/components/CartContext";
import { formatMoney, packages, siteConfig } from "@/lib/siteData";

const packageMeta = {
  "starter-website": {
    badge: "Lean launch",
    scope: "1–3 pages",
    delivery: "Fast and efficient first launch",
    bestFor: [
      "Solo founders launching their first serious website",
      "Local businesses that need a clean digital presence quickly",
      "Service companies that want a simple, clear inquiry route",
    ],
  },
  "startup-business": {
    badge: "Most balanced",
    scope: "5–10 pages",
    delivery: "Broader structure with stronger content depth",
    bestFor: [
      "Startups preparing for growth and stronger positioning",
      "Agencies and consultants that need more credibility online",
      "Businesses that want a clearer sales flow from page to inquiry",
    ],
  },
  "pro-website": {
    badge: "Premium build",
    scope: "Custom scope",
    delivery: "More advanced digital presentation and flexibility",
    bestFor: [
      "Established brands that want a richer premium experience",
      "Businesses that need custom sections and stronger visual direction",
      "Companies building a more scalable site for long-term growth",
    ],
  },
};

const processSteps = [
  {
    step: "01",
    title: "Discovery",
    text: "We understand your business, priorities, audience, and what kind of structure will make the site feel stronger.",
  },
  {
    step: "02",
    title: "Design direction",
    text: "We shape the layout, hierarchy, visual tone, and conversion path so the website feels modern and clear.",
  },
  {
    step: "03",
    title: "Build & launch",
    text: "We build, test, refine, and prepare the project for launch with room for future updates and support.",
  },
];

export default function KjopPage() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("package") || "startup-business";

  const selected = useMemo(
    () => packages.find((item) => item.slug === slug) || packages[0],
    [slug]
  );

  const meta = packageMeta[selected.slug] || packageMeta["startup-business"];
  const { currency, addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const [minPrice, maxPrice] = Array.isArray(selected.baseRange)
    ? selected.baseRange
    : [0, 0];

  const priceLabel =
    minPrice && maxPrice
      ? `${formatMoney(minPrice, currency)} – ${formatMoney(maxPrice, currency)}`
      : "Custom pricing";

  const handleAddToCart = () => {
    addToCart(selected.slug);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  const emailHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    `${selected.name} inquiry`
  )}`;

  const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hi, I want to discuss the ${selected.name} package.`
  )}`;

  return (
    <section className="section page-top-space">
      <div className="container container-wide page-intro">
        <SectionHeading
          eyebrow="Package Details"
          title={selected.name}
          text={selected.description}
        />

        <div className="detail-package-tabs">
          {packages.map((item) => (
            <Link
              key={item.slug}
              href={`/kjop?package=${item.slug}`}
              className={`detail-package-tab ${
                item.slug === selected.slug ? "detail-package-tab-active" : ""
              }`}
            >
              <span>{item.name}</span>
              <small>{packageMeta[item.slug]?.badge || "Package"}</small>
            </Link>
          ))}
        </div>

        <div className="detail-layout">
          <div className="detail-main">
            <article className="detail-hero-card">
              <div className="detail-hero-top">
                <div>
                  <span className="section-badge">{meta.badge}</span>
                  <h2>{selected.name}</h2>
                  <p className="detail-hero-summary">{selected.summary}</p>
                </div>

                <div className="detail-currency-block">
                  <span className="detail-mini-label">View pricing in</span>
                  <CurrencySwitcher />
                </div>
              </div>

              <div className="detail-stat-grid">
                <article className="detail-stat-card">
                  <span>Scope</span>
                  <strong>{meta.scope}</strong>
                </article>

                <article className="detail-stat-card">
                  <span>Pricing range</span>
                  <strong>{priceLabel}</strong>
                </article>

                <article className="detail-stat-card">
                  <span>Revisions</span>
                  <strong>3 rounds included</strong>
                </article>

                <article className="detail-stat-card">
                  <span>Delivery focus</span>
                  <strong>{meta.delivery}</strong>
                </article>
              </div>
            </article>

            <div className="detail-content-grid">
              <article className="info-card info-card-tall">
                <span className="eyebrow">Included</span>
                <h3>What this package includes</h3>
                <ul className="feature-list">
                  {selected.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>

              <article className="info-card info-card-tall">
                <span className="eyebrow">Best fit</span>
                <h3>Who this package is best for</h3>
                <ul className="feature-list">
                  {meta.bestFor.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </div>

            <article className="detail-process-card">
              <div className="detail-process-head">
                <span className="eyebrow">How it works</span>
                <h3>From package choice to launch</h3>
                <p>
                  The goal is to make the buying process feel clear, practical,
                  and premium from the first click to the final delivery.
                </p>
              </div>

              <div className="detail-process-grid">
                {processSteps.map((item) => (
                  <article className="detail-step-card" key={item.step}>
                    <span className="detail-step-number">{item.step}</span>
                    <h4>{item.title}</h4>
                    <p>{item.text}</p>
                  </article>
                ))}
              </div>
            </article>
          </div>

          <aside className="detail-sidebar">
            <article className="detail-price-card">
              <span className="eyebrow">Selected package</span>
              <h3>{selected.name}</h3>

              <div className="detail-price-box">
                <span>Estimated range</span>
                <strong>{priceLabel}</strong>
                <p>
                  Final pricing depends on structure, number of sections,
                  content depth, and required customisation.
                </p>
              </div>

              <div className="detail-sidebar-points">
                <div>
                  <span>Package focus</span>
                  <strong>{meta.badge}</strong>
                </div>
                <div>
                  <span>Scope</span>
                  <strong>{meta.scope}</strong>
                </div>
                <div>
                  <span>Support</span>
                  <strong>Optional after launch</strong>
                </div>
              </div>

              <div className="package-actions">
                <button
                  type="button"
                  className={`button button-primary ${
                    added ? "button-success" : ""
                  }`}
                  onClick={handleAddToCart}
                >
                  {added ? "Added to cart" : "Add to Cart"}
                </button>

                <Link
                  href={`/support?package=${selected.slug}`}
                  className="button button-secondary"
                >
                  Schedule a booking
                </Link>

                <Link href="/cart" className="button button-secondary">
                  Open Cart
                </Link>

                <a href={emailHref} className="package-book-link">
                  Send by email
                </a>

                <a
                  href={whatsappHref}
                  className="package-book-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  Send to WhatsApp
                </a>
              </div>
            </article>
          </aside>
        </div>
      </div>
    </section>
  );
}