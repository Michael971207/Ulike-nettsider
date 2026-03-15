"use client";

import Link from "next/link";
import { useState } from "react";
import { formatMoney } from "@/lib/siteData";
import { useCart } from "@/components/CartContext";

export default function PackageCard({
  slug,
  name,
  baseRange,
  description,
  summary,
  ctaLabel,
  items = [],
  featured = false,
  currency = "IDR",
}) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const [minPrice, maxPrice] = Array.isArray(baseRange) ? baseRange : [0, 0];
  const priceLabel =
    minPrice && maxPrice
      ? `${formatMoney(minPrice, currency)} – ${formatMoney(maxPrice, currency)}`
      : "Custom pricing";

  const handleAddToCart = () => {
    addToCart({
      slug,
      name,
      priceRange: baseRange,
      description,
      currency,
    });

    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <article
      className={`package-card ${featured ? "package-card-featured" : ""}`}
    >
      <div className="package-card-content">
        <div className="package-card-header">
          <div className="package-top-row">
            <span className="section-badge">
              {featured ? "Most popular" : "Package"}
            </span>

            <span className="package-chip">{slug.replaceAll("-", " ")}</span>
          </div>

          <h3>{name}</h3>
          <p className="package-summary">{summary}</p>
          <p className="package-description">{description}</p>
        </div>

        <div className="package-price-wrap">
          <span className="package-price-label">Starting range</span>
          <div className="package-price">{priceLabel}</div>
        </div>

        <ul className="package-list">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="package-actions">
          <button
            type="button"
            className={`button button-primary ${added ? "button-success" : ""}`}
            onClick={handleAddToCart}
          >
            {added ? "Added to cart" : "Add to Cart"}
          </button>

          <Link
            href={`/kjop?package=${slug}`}
            className="button button-secondary"
          >
            View Details
          </Link>

          <Link
            href={`/support?package=${slug}`}
            className="package-book-link"
          >
            {ctaLabel || "Schedule a booking for this package"}
          </Link>
        </div>
      </div>
    </article>
  );
}