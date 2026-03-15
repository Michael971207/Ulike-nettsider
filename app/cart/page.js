"use client";

import Link from 'next/link';
import SectionHeading from '@/components/SectionHeading';
import { useCart } from '@/components/CartContext';
import { formatMoney } from '@/lib/siteData';

export default function CartPage() {
  const { cart, removeFromCart, clearCart, currency } = useCart();
  return (
    <section className="section page-top-space"><div className="container page-intro"><SectionHeading eyebrow="Cart" title="Your selected packages" text="Review the packages here, then continue to booking or contact." />{cart.length === 0 ? <article className="info-card"><h3>Your cart is empty</h3><p>Add a package from the home page or services page to continue.</p><Link href="/services" className="button button-primary">Browse Packages</Link></article> : <div className="cart-list">{cart.map((item) => <article className="info-card cart-item" key={item.slug}><div><h3>{item.name}</h3><p>{formatMoney(item.baseRange[0], currency)} – {formatMoney(item.baseRange[1], currency)}</p><p>Quantity: {item.quantity}</p></div><div className="page-cta-row page-cta-column-mobile"><Link href={`/support?package=${item.slug}`} className="button button-primary">Get a Booking</Link><button type="button" className="button button-secondary" onClick={() => removeFromCart(item.slug)}>Remove</button></div></article>)}<div className="page-cta-row"><button type="button" className="button button-secondary" onClick={clearCart}>Clear Cart</button><Link href="/support" className="button button-primary">Continue to Contact</Link></div></div>}</div></section>
  );
}