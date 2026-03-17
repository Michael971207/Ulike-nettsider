"use client";

import Link from "next/link";
import { useMemo } from "react";
import SectionHeading from "@/components/SectionHeading";
import CurrencySwitcher from "@/components/CurrencySwitcher";
import { useCart } from "@/components/CartContext";
import { formatMoney } from "@/lib/siteData";

export default function CartPage() {
  const { cart, removeFromCart, clearCart, currency } = useCart();

  const totals = useMemo(() => {
    return cart.reduce(
      (acc, item) => {
        const [min = 0, max = 0] = item.baseRange || [0, 0];
        acc.min += min * item.quantity;
        acc.max += max * item.quantity;
        acc.items += item.quantity;
        return acc;
      },
      { min: 0, max: 0, items: 0 }
    );
  }, [cart]);

  const totalLabel =
    cart.length > 0
      ? `${formatMoney(totals.min, currency)} – ${formatMoney(
          totals.max,
          currency
        )}`
      : "No estimate yet";

  return (
    <section className="section page-top-space">
      <div className="container container-wide page-intro">
        <SectionHeading
          eyebrow="Cart"
          title="Review your selected packages"
          text="This page gives a clearer overview before you continue into booking or direct contact."
        />

        {cart.length === 0 ? (
          <article className="cart-empty-card">
            <div className="cart-empty-copy">
              <span className="section-badge">Nothing selected yet</span>
              <h3>Your cart is empty</h3>
              <p>
                Add a package from the services page or package detail page to
                continue with the booking flow.
              </p>
            </div>

            <div className="cart-empty-actions">
              <Link href="/services" className="button button-primary">
                Browse Packages
              </Link>
              <Link href="/" className="button button-secondary">
                Back to Home
              </Link>
            </div>
          </article>
        ) : (
          <div className="cart-shell">
            <div className="cart-main">
              <div className="cart-toolbar">
                <div>
                  <span className="eyebrow">Selected packages</span>
                  <h3>{totals.items} item(s) in your cart</h3>
                </div>

                <div className="cart-toolbar-right">
                  <span className="detail-mini-label">View pricing in</span>
                  <CurrencySwitcher />
                </div>
              </div>

              <div className="cart-items-grid">
                {cart.map((item) => {
                  const [min = 0, max = 0] = item.baseRange || [0, 0];
                  const rangeLabel = `${formatMoney(
                    min,
                    currency
                  )} – ${formatMoney(max, currency)}`;

                  const quantityMin = min * item.quantity;
                  const quantityMax = max * item.quantity;
                  const quantityLabel = `${formatMoney(
                    quantityMin,
                    currency
                  )} – ${formatMoney(quantityMax, currency)}`;

                  return (
                    <article className="cart-item-card" key={item.slug}>
                      <div className="cart-item-top">
                        <div>
                          <span className="section-badge">Package</span>
                          <h3>{item.name}</h3>
                          <p className="cart-item-slug">
                            {item.slug.replaceAll("-", " ")}
                          </p>
                        </div>

                        <div className="cart-quantity-badge">
                          Qty {item.quantity}
                        </div>
                      </div>

                      <div className="cart-item-meta">
                        <div className="cart-meta-box">
                          <span>Per package</span>
                          <strong>{rangeLabel}</strong>
                        </div>

                        <div className="cart-meta-box">
                          <span>Total for this item</span>
                          <strong>{quantityLabel}</strong>
                        </div>
                      </div>

                      <div className="cart-link-row">
                        <Link
                          href={`/kjop?package=${item.slug}`}
                          className="button button-secondary"
                        >
                          View Details
                        </Link>

                        <Link
                          href={`/support?package=${item.slug}`}
                          className="button button-primary"
                        >
                          Book This Package
                        </Link>

                        <button
                          type="button"
                          className="button button-secondary"
                          onClick={() => removeFromCart(item.slug)}
                        >
                          Remove
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            <aside className="cart-sidebar">
              <article className="cart-summary-card">
                <span className="eyebrow">Order summary</span>
                <h3>Your current estimate</h3>

                <div className="cart-total-range">
                  <span>Estimated combined range</span>
                  <strong>{totalLabel}</strong>
                </div>

                <div className="cart-summary-lines">
                  <div className="cart-line">
                    <span>Packages selected</span>
                    <strong>{cart.length}</strong>
                  </div>

                  <div className="cart-line">
                    <span>Total quantity</span>
                    <strong>{totals.items}</strong>
                  </div>

                  <div className="cart-line">
                    <span>Currency view</span>
                    <strong>{currency}</strong>
                  </div>
                </div>

                <p className="cart-summary-note">
                  Final pricing depends on scope, content depth, revisions, and
                  any added customisation. This is a cleaner estimate layer
                  before booking.
                </p>

                <div className="cart-actions-stack">
                  <Link href="/support" className="button button-primary">
                    Continue to Contact
                  </Link>

                  <Link href="/services" className="button button-secondary">
                    Add More Packages
                  </Link>

                  <button
                    type="button"
                    className="button button-secondary"
                    onClick={clearCart}
                  >
                    Clear Cart
                  </button>
                </div>
              </article>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}