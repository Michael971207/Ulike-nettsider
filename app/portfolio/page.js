import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import ImageCard from "@/components/ImageCard";
import { portfolioItems, siteConfig } from "@/lib/siteData";

const caseMeta = {
  "Bvolae Studios": {
    status: "Live website",
    focus: "Premium agency presentation",
    outcome:
      "A darker and more structured company site with stronger trust signals, clearer service packaging, and a smoother path into inquiry.",
    includes: [
      "Stronger service hierarchy",
      "Package-based sales flow",
      "Premium dark UI direction",
      "Clearer CTA structure",
    ],
  },
  Kakehuset: {
    status: "Live website",
    focus: "Warmer product presentation",
    outcome:
      "A softer and more inviting storefront direction with clearer product visibility, stronger browsing flow, and a more customer-friendly digital experience.",
    includes: [
      "Visual merchandising direction",
      "Product-first page structure",
      "Softer customer-facing tone",
      "Ordering-focused layout thinking",
    ],
  },
  "Sample Startup Site": {
    status: "Showcase concept",
    focus: "Clarity and conversion",
    outcome:
      "A cleaner startup landing-page direction with sharper offer presentation, stronger value communication, and a more credible first impression.",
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
    title: "Structure shapes trust",
    text: "A stronger layout helps visitors understand the business faster and makes the company feel more serious from the first screen.",
  },
  {
    title: "Visual direction shapes perception",
    text: "Color, spacing, typography, and hierarchy can immediately make a brand feel cleaner, more premium, and more established.",
  },
  {
    title: "Flow shapes conversion",
    text: "The best websites move people from attention to interest to action without friction, confusion, or weak calls to action.",
  },
];

export default function PortfolioPage() {
  return (
    <section className="section page-top-space">
      <div className="container page-intro">
        <SectionHeading
          eyebrow="Portfolio / Work"
          title="Selected project directions that show how we build stronger digital presence"
          text="This page is not just a gallery. It shows how we use structure, visual direction, and cleaner business presentation to make a company feel more trustworthy online."
        />

        <div className="portfolio-intro-grid">
          <article className="portfolio-intro-card lift-card">
            <span className="section-badge">What this page shows</span>
            <h3>Not just visual style, but stronger presentation quality</h3>
            <p>
              A premium website should do more than look polished. It should
              explain the business clearly, guide people through the offer, and
              make the company feel more credible from the start.
            </p>
          </article>

          <article className="portfolio-intro-card lift-card">
            <span className="section-badge">Why it matters</span>
            <h3>Your website often creates the first judgment</h3>
            <p>
              Before a client speaks with you, the site already communicates
              quality, seriousness, professionalism, and trust. That is why
              structure and clarity matter just as much as design.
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
              <article key={item.title} className="portfolio-case-card lift-card">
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
                        rel={isExternal ? "noreferrer" : undefined}
                      >
                        Open project
                      </Link>
                    ) : (
                      <Link href="/support" className="button button-primary">
                        Ask about similar project
                      </Link>
                    )}

                    <Link
                      href="/kjop?package=startup-business"
                      className="button button-secondary"
                    >
                      View packages
                    </Link>
                  </div>

                  {hasRealLink && item.displayUrl ? (
                    <p className="project-link-label">
                      Live site: {item.displayUrl}
                    </p>
                  ) : (
                    <p className="project-link-label">Concept showcase</p>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <div className="portfolio-cta-card">
          <div>
            <span className="eyebrow">Next step</span>
            <h3>Want this kind of direction for your own business?</h3>
            <p>
              {siteConfig.brand} helps businesses build cleaner, stronger, and
              more premium websites that improve first impression, trust, and
              inquiry flow.
            </p>
          </div>

          <div className="portfolio-cta-actions">
            <Link href="/support" className="button button-primary">
              Start an inquiry
            </Link>
            <Link
              href="/kjop?package=startup-business"
              className="button button-secondary"
            >
              Explore packages
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}