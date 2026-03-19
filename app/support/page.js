import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import ImageCard from "@/components/ImageCard";
import { packages, siteConfig } from "@/lib/siteData";

const faqs = [
  {
    question: "Where does the booking go?",
    answer:
      "The inquiry is prepared for both email and WhatsApp so the handoff is fast and clear.",
  },
  {
    question: "Do you help shape the project before build?",
    answer:
      "Yes. We can help clarify scope, page structure, content needs, and the right package level before work starts.",
  },
  {
    question: "Can the website be expanded later?",
    answer:
      "Yes. The package structure is designed so the first version can stay lean while still being easy to expand later.",
  },
  {
    question: "Do you offer maintenance after launch?",
    answer:
      "Yes. Ongoing maintenance can include updates, backups, monitoring, smaller content changes, and technical support.",
  },
];

export default async function SupportPage({ searchParams }) {
  const params = await searchParams;
  const slug = params?.package ? String(params.package) : "";
  const selected = packages.find((item) => item.slug === slug);
  const selectedPackage = selected?.name || "";

  return (
    <section className="section page-top-space">
      <div className="container page-intro">
        <SectionHeading
          eyebrow="Support & Contact"
          title="Let’s talk about your website project"
          text="This is the final step in the flow: package context, project details, and direct inquiry routing in one place."
        />

        <div className="support-grid">
          <div id="booking-form">
            <ContactForm defaultPackage={selectedPackage} />
          </div>

          <aside className="support-sidebar">
            <article className="info-card">
              <span className="eyebrow">Contact details</span>
              <h3>Direct contact routes</h3>
              <p>Email: {siteConfig.email}</p>
              <p>WhatsApp: {siteConfig.whatsappDisplay}</p>
              <p>Best use: send a project inquiry or package discussion.</p>
            </article>

            <article className="info-card">
              <span className="eyebrow">What happens next</span>
              <h3>Simple next-step process</h3>
              <p>
                After the inquiry, the next step is usually scope clarification,
                package fit, timeline alignment, and then a more concrete plan.
              </p>
            </article>

            <article className="info-card">
              <span className="eyebrow">Direct routes</span>
              <h3>Prefer direct messaging?</h3>
              <div className="page-cta-row page-cta-column">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="button button-secondary"
                >
                  Email Us
                </a>
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}`}
                  className="button button-secondary"
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp Us
                </a>
              </div>
            </article>

            <ImageCard
              src="/images/support/support-team.jpg"
              alt="Support and maintenance illustration"
              badge="Booking"
              title="Book with more context"
              text="The support page now works better as the final handoff point in the buying flow instead of feeling like a generic contact page."
            />
          </aside>
        </div>

        <div className="section-block">
          <SectionHeading
            eyebrow="FAQ"
            title="Common questions"
            text="A few quick answers before you send the inquiry."
          />

          <div className="faq-list">
            {faqs.map((faq) => (
              <article className="faq-item" key={faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}