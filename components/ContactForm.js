"use client";

import { useEffect, useMemo, useState } from "react";
import { packages, siteConfig } from "@/lib/siteData";
import { useCart } from "@/components/CartContext";

export default function ContactForm({ defaultPackage = "" }) {
  const { cart, currency } = useCart();

  const cartPackageNames = useMemo(
    () => cart.map((item) => item.name),
    [cart]
  );

  const derivedPackage = useMemo(() => {
    if (defaultPackage) return defaultPackage;
    if (cartPackageNames.length === 1) return cartPackageNames[0];
    if (cartPackageNames.length > 1) return `${cartPackageNames.length} selected packages`;
    return "";
  }, [defaultPackage, cartPackageNames]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    packageName: derivedPackage,
    timeline: "",
    budget: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setForm((current) => {
      if (current.packageName) return current;
      return { ...current, packageName: derivedPackage };
    });
  }, [derivedPackage]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const selectedCartLine =
      cartPackageNames.length > 0 ? cartPackageNames.join(", ") : "None";

    const text = [
      "New website inquiry",
      "",
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Company: ${form.company || "Not provided"}`,
      `Phone / WhatsApp: ${form.phone}`,
      `Selected package: ${form.packageName || "Not specified"}`,
      `Cart packages: ${selectedCartLine}`,
      `Preferred timeline: ${form.timeline || "Not specified"}`,
      `Budget range: ${form.budget || "Not specified"}`,
      `Currency view: ${currency}`,
      "",
      "Project details:",
      form.message,
    ].join("\n");

    const subject = `Website inquiry — ${form.company || form.name}`;
    const mailUrl = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(text)}`;
    const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;

    window.open(mailUrl, "_self");
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <div className="contact-card">
      <div className="contact-form-intro">
        <span className="eyebrow">Booking form</span>
        <h3>Send a proper project inquiry</h3>
        <p>
          This form is designed to make the handoff clearer before the inquiry
          goes to email and WhatsApp.
        </p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="contact-form-section">
          <div className="input-grid">
            <label>
              Name
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                required
              />
            </label>

            <label>
              Email
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@company.com"
                required
              />
            </label>
          </div>

          <div className="input-grid">
            <label>
              Company
              <input
                name="company"
                value={form.company}
                onChange={handleChange}
                placeholder="Your company"
              />
            </label>

            <label>
              Phone / WhatsApp
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Your number"
                required
              />
            </label>
          </div>
        </div>

        <div className="contact-form-section">
          <div className="input-grid">
            <label>
              Selected package
              <select
                name="packageName"
                value={form.packageName}
                onChange={handleChange}
              >
                <option value="">Not sure yet</option>
                {packages.map((item) => (
                  <option key={item.slug} value={item.name}>
                    {item.name}
                  </option>
                ))}
                {cartPackageNames.length > 1 && (
                  <option value={`${cartPackageNames.length} selected packages`}>
                    {cartPackageNames.length} selected packages
                  </option>
                )}
              </select>
            </label>

            <label>
              Preferred timeline
              <select
                name="timeline"
                value={form.timeline}
                onChange={handleChange}
              >
                <option value="">Select timeline</option>
                <option value="As soon as possible">As soon as possible</option>
                <option value="Within 1–2 weeks">Within 1–2 weeks</option>
                <option value="Within 1 month">Within 1 month</option>
                <option value="Flexible timeline">Flexible timeline</option>
              </select>
            </label>
          </div>

          <label>
            Budget range
            <select
              name="budget"
              value={form.budget}
              onChange={handleChange}
            >
              <option value="">Select budget range</option>
              <option value="Starter-level budget">Starter-level budget</option>
              <option value="Mid-range budget">Mid-range budget</option>
              <option value="Premium budget">Premium budget</option>
              <option value="Need guidance first">Need guidance first</option>
            </select>
          </label>
        </div>

        <div className="contact-form-section">
          <label>
            Project details
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us what kind of website you need, what the business does, what pages you want, and what kind of style or goals you have."
              rows="7"
              required
            />
          </label>
        </div>

        <div className="form-summary-card">
          <span className="eyebrow">Inquiry summary</span>
          <div className="form-summary-grid">
            <div className="form-summary-box">
              <span>Package</span>
              <strong>{form.packageName || "Not selected yet"}</strong>
            </div>

            <div className="form-summary-box">
              <span>Timeline</span>
              <strong>{form.timeline || "Not selected yet"}</strong>
            </div>

            <div className="form-summary-box">
              <span>Budget</span>
              <strong>{form.budget || "Not selected yet"}</strong>
            </div>

            <div className="form-summary-box">
              <span>Cart context</span>
              <strong>
                {cartPackageNames.length > 0
                  ? cartPackageNames.join(", ")
                  : "No cart packages"}
              </strong>
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="button button-primary">
            Prepare Email & WhatsApp Inquiry
          </button>
        </div>

        {submitted ? (
          <p className="form-note form-note-success">
            Your email app and WhatsApp should now open with the inquiry details
            prefilled.
          </p>
        ) : (
          <p className="form-note">
            This sends a cleaner inquiry summary through both email and WhatsApp.
          </p>
        )}
      </form>
    </div>
  );
}