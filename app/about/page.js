import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import ImageCard from "@/components/ImageCard";
import { siteConfig, team } from "@/lib/siteData";

const proofStats = [
  {
    label: "Package tiers",
    value: "3",
    text: "A clear structure from lean launch to more premium website builds.",
  },
  {
    label: "Core focus",
    value: "Trust",
    text: "We design for clarity, credibility, and stronger first impressions.",
  },
  {
    label: "Inquiry routes",
    value: "2",
    text: "Email and WhatsApp are built into the handoff flow.",
  },
  {
    label: "Approach",
    value: "Practical",
    text: "Premium without turning the project into something bloated.",
  },
];

const principles = [
  {
    title: "Business-first design",
    text: "A strong website should help the business feel easier to understand, more credible, and more aligned with the quality of the actual offer.",
  },
  {
    title: "Premium without unnecessary complexity",
    text: "We want the result to feel elevated and polished, but still practical to launch, maintain, and grow over time.",
  },
  {
    title: "Clear structure creates trust",
    text: "Layout, spacing, service hierarchy, and call-to-action placement shape whether a visitor trusts the business quickly.",
  },
];

const expectations = [
  "Clearer service presentation and stronger page hierarchy",
  "A more premium and modern digital look",
  "Better package and inquiry flow",
  "A site that feels more serious on both desktop and mobile",
  "A structure that is easier to expand later",
  "A cleaner first impression for real clients and leads",
];

const processSteps = [
  {
    step: "01",
    title: "Understand the business",
    text: "We look at what the company offers, who it serves, what feels unclear today, and what kind of online impression the brand should create.",
  },
  {
    step: "02",
    title: "Shape the structure",
    text: "We define the most useful pages, service flow, messaging direction, and call-to-action path so the website feels sharper and more intentional.",
  },
  {
    step: "03",
    title: "Build with polish",
    text: "The visual system, responsiveness, spacing, and content hierarchy are refined so the final site feels premium and business-ready.",
  },
  {
    step: "04",
    title: "Prepare the next step",
    text: "The result should not just look good at launch. It should also be easier to maintain, improve, and scale when the business grows.",
  },
];

export default function AboutPage() {
  return (
    <section className="section page-top-space">
      <div className="container page-intro">
        <SectionHeading
          eyebrow={`About ${siteConfig.brand}`}
          title="We build websites that make businesses feel clearer, stronger, and more premium online"
          text="We are not trying to build the most complicated websites. We are trying to build better digital first impressions, cleaner business presentation, and a more confident path from visitor to inquiry."
        />

        <div className="about-proof-grid">
          {proofStats.map((item) => (
            <article className="about-proof-card" key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
              <p>{item.text}</p>
            </article>
          ))}
        </div>

        <div className="about-story-grid">
          <ImageCard
            src="/images/about/about-top-left.jpg"
            alt={`${siteConfig.brand} studio workflow visual`}
            badge="Our direction"
            title="A studio built around sharper structure, stronger trust, and better digital presentation"
            text="The goal is to help businesses look more aligned with the level they actually operate at. A cleaner site can change how serious a company feels from the first scroll."
          />

          <div className="about-story-copy">
            <SectionHeading
              eyebrow="What we believe"
              title="A website should support the business, not just decorate it"
              text="A lot of websites look acceptable but still fail to create confidence. We focus on how the whole experience feels: how fast the value becomes clear, how trustworthy the brand looks, and how naturally the visitor moves to the next step."
            />

            <div className="card-grid three-columns">
              {principles.map((item) => (
                <article className="info-card lift-card" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="split-section">
          <div>
            <SectionHeading
              eyebrow="What clients should feel"
              title="The best result is when the business looks more established the moment someone lands on the site"
              text="That feeling usually comes from better hierarchy, cleaner spacing, stronger messaging, more deliberate visual direction, and a clearer path to contact."
            />

            <div className="info-card">
              <h3>What we aim to improve</h3>
              <ul className="feature-list">
                {expectations.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="info-card about-side-card">
            <span className="eyebrow">Why it matters</span>
            <h3>
              People judge the business through the website faster than most
              companies realize
            </h3>
            <p>
              Before someone speaks to your team, they often judge trust,
              seriousness, quality, and relevance from the page itself. That is
              why design, structure, service clarity, and inquiry flow all
              matter more than they seem to at first glance.
            </p>
            <p>
              We want the site to feel calm, premium, modern, and easy to trust
              without becoming visually noisy or strategically vague.
            </p>
          </div>
        </div>

        <div className="about-process-block">
          <SectionHeading
            eyebrow="How we work"
            title="A practical process with a more polished result"
            text="The workflow is designed to stay simple enough to move fast, while still producing something that feels much more considered than a basic company site."
          />

          <div className="about-process-grid">
            {processSteps.map((item) => (
              <article className="about-process-card" key={item.step}>
                <span className="section-badge">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="about-team-block">
          <SectionHeading
            eyebrow="Our Team"
            title={`The people behind ${siteConfig.brand}`}
            text="We are building a studio that combines cleaner design direction, stronger digital structure, and practical execution."
          />

          <div className="card-grid two-columns team-grid">
            {team.map((member) => (
              <article className="team-card lift-card" key={member.name}>
                <div className="team-image-frame">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="team-image"
                      style={{
                        objectPosition:
                          member.imagePosition || "center center",
                      }}
                    />
                  ) : (
                    <div className="team-image-placeholder">
                      <span>
                        {member.initials || member.name.charAt(0)}
                      </span>
                    </div>
                  )}
                </div>

                <div className="team-card-content">
                  <h3>{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <p>{member.subtitle}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="info-card about-cta-card">
          <span className="section-badge">Next step</span>
          <h3>Explore the packages or start a direct inquiry</h3>
          <p>
            If your business needs a cleaner, more modern, and more credible
            online presence, the next step is to review the package options and
            start the inquiry flow.
          </p>

          <div className="about-cta-actions">
            <Link href="/services" className="button button-primary">
              Browse Packages
            </Link>
            <Link href="/support" className="button button-secondary">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}