import SectionHeading from '@/components/SectionHeading';
import ContactForm from '@/components/ContactForm';
import ImageCard from '@/components/ImageCard';
import { siteConfig } from '@/lib/siteData';

const faqs = [
  { question: 'Where does the booking go?', answer: 'The booking flow prepares both email and WhatsApp so the inquiry can be sent to both channels quickly.' },
  { question: 'Do you offer website maintenance after launch?', answer: 'Yes. Ongoing maintenance can include updates, backups, monitoring, content help, and general technical support.' },
  { question: 'Can the website be expanded later?', answer: 'Yes. The package structure is designed to keep the first launch simple while making it easy to add more sections or features later.' },
  { question: 'Can I go straight from package to booking?', answer: 'Yes. Package cards route directly into booking and can also be added to the cart for a clearer sales flow.' },
];

export default async function SupportPage({ searchParams }) {
  const params = await searchParams;
  const selectedPackage = params?.package ? String(params.package).replace(/-/g, ' ') : 'your package';
  return (
    <section className="section page-top-space"><div className="container page-intro"><SectionHeading eyebrow="Support & Contact" title="Let’s talk about your website project" text="Use the form below to send a booking request toward email and WhatsApp." /><div className="support-grid"><div id="booking-form"><ContactForm defaultPackage={selectedPackage} /></div><aside className="support-sidebar"><article className="info-card"><h3>Contact details</h3><p>Email: {siteConfig.email}</p><p>WhatsApp: {siteConfig.whatsappDisplay}</p><p>Best action: Get a booking or send a package inquiry</p></article><article className="info-card"><h3>Direct routes</h3><div className="page-cta-row page-cta-column"><a href={`mailto:${siteConfig.email}`} className="button button-secondary">Email Us</a><a href={`https://wa.me/${siteConfig.whatsappNumber}`} className="button button-secondary" target="_blank" rel="noreferrer">WhatsApp Us</a></div></article><ImageCard src="/images/support-visual.svg" alt="Support and maintenance illustration" badge="Booking" title="Book by form, email, or WhatsApp" text="The page is now built to route people into direct contact instead of leaving them unsure about the next step." /></aside></div><div className="section-block"><SectionHeading eyebrow="FAQ" title="Common questions" text="A few quick answers before you send the inquiry." /><div className="faq-list">{faqs.map((faq) => <article className="faq-item" key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></article>)}</div></div></div></section>
  );
}