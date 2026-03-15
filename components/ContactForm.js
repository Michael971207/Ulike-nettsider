"use client";

import { useState } from 'react';
import { siteConfig } from '@/lib/siteData';

export default function ContactForm({ defaultPackage = '' }) {
  const [form, setForm] = useState({ name: '', email: '', company: '', phone: '', packageName: defaultPackage, message: '' });
  const [submitted, setSubmitted] = useState(false);
  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    const text = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Company: ${form.company}`,
      `Phone: ${form.phone}`,
      `Package: ${form.packageName}`,
      `Message: ${form.message}`,
    ].join('\n');
    const mailUrl = `mailto:${siteConfig.email}?subject=${encodeURIComponent('New booking request from ' + form.name)}&body=${encodeURIComponent(text)}`;
    const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(mailUrl, '_self');
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };
  return (
    <div className="contact-card">
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="input-grid">
          <label>Name<input name="name" value={form.name} onChange={handleChange} placeholder="Your name" required /></label>
          <label>Email<input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@company.com" required /></label>
        </div>
        <div className="input-grid">
          <label>Company<input name="company" value={form.company} onChange={handleChange} placeholder="Your company" /></label>
          <label>Phone / WhatsApp<input name="phone" value={form.phone} onChange={handleChange} placeholder="Your number" required /></label>
        </div>
        <label>Selected Package<input name="packageName" value={form.packageName} onChange={handleChange} placeholder="Starter Website / Startup Business / Pro Website" /></label>
        <label>Project Details<textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell us what you need help with" rows="6" required /></label>
        <button type="submit" className="button button-primary">Send booking to Email & WhatsApp</button>
        {submitted ? <p className="form-note">Your email app and WhatsApp should open with the booking details prefilled.</p> : <p className="form-note">This booking form is set up to route the inquiry through email and WhatsApp.</p>}
      </form>
    </div>
  );
}