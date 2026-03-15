import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import ImageCard from "@/components/ImageCard";
import { portfolioItems, siteConfig } from "@/lib/siteData";

const caseMeta = {
  "Bvolae Studios": {
    status: "Live direction",
    focus: "Premium agency presentation",
    outcome:
      "A darker, cleaner company site with structured packages, better trust cues, and a smoother path into inquiry.",
    includes: [
      "Stronger service hierarchy",
      "Package-based sales flow",
      "Premium dark UI direction",
      "Clearer CTA structure",
    ],
  },
  Kakehuset: {
    status: "Project direction",
    focus: "Warmer product presentation",
    outcome:
      "A more inviting storefront direction with stronger product visibility, clearer browsing, and better customer flow.",
    includes: [
      "Visual merchandising direction",
      "Product-first page structure",
      "Softer customer-facing tone",
      "Ordering-focused layout thinking",
    ],
  },
  "Sample Startup Site": {
    status: "Startup concept",
    focus: "Clarity and conversion",
    outcome:
      "A more serious startup landing-page direction with a clearer offer, sharper message hierarchy, and stronger first-screen communication.",
    includes: [
      "Stronger hero messaging",
      "Cleaner value presentation",
      "Sharper conversion structure",
      "More credible startup feel",
    ],
  },
};

const showcasePoints = [
  {
    title: "Structure matters",
    text: "These projects show how layout, service breakdown, and content flow change how serious a business feels online.",
  },
  {
    title: "Visual direction matters",
    text: "The right color system, spacing, typography, and card hierarchy can make a company feel far more premium immediately.",
  },
  {
    title: "Flow matters",
    text: "A stronger website should help visitors move from first impression to package, details, and contact without friction.",
  },
];

export default function PortfolioPage() {
  return (
    <section className="section page-top-space">
      <div className="container page-intro">
        <SectionHeading
          eyebrow="Portfolio / Work"
          title="Project directions and showcase work that demonstrate how we build trust online"
          text="This page is less about collecting random screenshots and more about showing the kind of structure, polish, and clarity we bring into different business types."
        />

        <div className="portfolio-intro-grid">
          <article className="portfolio-intro-card">
            <span className="section-badge">What this page shows</span>
            <h3>Not just visual style, but business presentation quality</h3>
            <p>
              The strongest websites are not only prettier. They feel clearer,
              more intentional, and easier to trust. These projects show how we
              approach that across different categories and business needs.
            </p>
          </article>

          <article className="portfolio-intro-card">
            <span className="section-badge">Why it matters</span>
            <h3>A website often shapes the first judgment of your business</h3>
            <p>
              Before a client speaks with you, the site already communicates
              quality, seriousness, clarity, and professionalism. That is why
              the structure of the page matters as much as the visuals.
            </p>
          </article>
        </div>

        <div className="card-grid three-columns portfolio-proof-grid">
          {showcasePoints.map((item) => (
            <article className="info-card lift-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>

        <div className="portfolio-case-grid">
          {portfolioItems.map((item) => {
            const meta = caseMeta[item.title] || {
              status: "Showcase",
              focus: "Project direction",
              outcome: item.review,
              includes: [],
            };

            const isExternal =
              typeof item.href === "string" && item.href.startsWith("http");
            const hasRealLink =
              typeof item.href === "string" &&
              item.href.length > 0 &&
              item.href !== "#";

            return (
              <article key={item.title} className="portfolio-case-card">
                <div className="portfolio-case-visual">
                  <ImageCard {...item} />
                </div>

                <div className="portfolio-case-content">
                  <div className="portfolio-case-top">
                    <div>
                      <span className="eyebrow">{meta.status}</span>
                      <h3>{item.title}</h3>
                      <p className="portfolio-case-focus">{meta.focus}</p>
                    </div>

                    <span className="portfolio-case-badge">{item.badge}</span>
                  </div>

                  <p className="portfolio-case-text">{item.text}</p>

                  <div className="portfolio-case-panels">
                    <div className="portfolio-panel">
                      <span>Outcome</span>
                      <strong>{meta.outcome}</strong>
                    </div>

                    <div className="portfolio-panel">
                      <span>What this demonstrates</span>
                      <ul className="feature-list">
                        {meta.includes.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <p className="project-review">“{item.review}”</p>

                  <div className="portfolio-case-actions">
                    {hasRealLink ? (
                      <Link
                        href={item.href}
                        className="button button-primary"
                        target={isExternal ? "_blank" : undefined}
                      >
                        Open Project
                      </Link>
                    ) : (
                      <Link href="/support" className="button button-primary">
                        Ask About Similar Project
                      </Link>
                    )}

                    <Link href="/services" className="button button-secondary">
                      View Packages
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="portfolio-cta-card">
          <div>
            <span className="eyebrow">Next step</span>
            <h3>Want something in this direction for your business?</h3>
            <p>
              {siteConfig.brand} can help shape a cleaner, more premium, and
              more trustworthy website direction for your company, whether you
              are launching from scratch or replacing something outdated.
            </p>
          </div>

          <div className="portfolio-cta-actions">
            <Link href="/support" className="button button-primary">
              Start an Inquiry
            </Link>
            <Link href="/kjop?package=startup-business" className="button button-secondary">
              Explore Packages
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
