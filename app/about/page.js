import SectionHeading from '@/components/SectionHeading';
import ImageCard from '@/components/ImageCard';
import { team } from '@/lib/siteData';

const pillars = [
  {
    title: 'Who we are',
    text: 'Bvolae Studios is a future-focused digital studio building premium websites, stronger online identities, and sharper digital experiences for modern businesses.',
  },
  {
    title: 'What we do',
    text: 'We create company websites, service pages, package flows, booking journeys, contact systems, and high-trust digital presentation built to make brands feel more serious online.',
  },
  {
    title: 'Why clients choose us',
    text: 'Because the goal is never just design. We build for trust, clarity, conversion, and premium first impressions without making the final product hard to manage.',
  },
];

const values = [
  {
    title: 'Premium without overbuilding',
    text: 'A business website should feel elevated, modern, and valuable without becoming bloated, confusing, or difficult to update later.',
  },
  {
    title: 'Built with business intent',
    text: 'Every section should support trust, communication, and action. Better structure creates a better impression and a stronger path to contact or booking.',
  },
  {
    title: 'Designed for future growth',
    text: 'Our websites are created to scale with new services, new offers, stronger copy, more projects, and improved digital positioning over time.',
  },
];

const highlights = [
  'Premium visual direction',
  'Clean structure and messaging',
  'Mobile-first presentation',
  'Booking and inquiry routes',
  'Scalable service pages',
  'Stronger first impressions',
];

export default function AboutPage() {
  return (
    <section className="section page-top-space">
      <div className="container page-intro">
        <SectionHeading
          eyebrow="About Bvolae Studios"
          title="We build future-facing websites for businesses that want to look sharper, feel stronger, and grow with more confidence online"
          text="Bvolae Studios blends premium design, modern structure, and business-first thinking to create websites that feel more credible from the very first scroll."
        />

        <div className="card-grid three-columns">
          {pillars.map((item) => (
            <article className="info-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>

        <div className="split-section about-team-section">
          <ImageCard
            src="/images/about-studio.svg"
            alt="Bvolae Studios workflow visual"
            badge="Our vision"
            title="Built for modern brands and future growth"
            text="We do not build websites like static brochures. We build digital foundations that help businesses present themselves better today while staying ready for stronger growth tomorrow."
          />

          <div>
            <SectionHeading
              eyebrow="What makes us different"
              title="A cleaner, more premium, and more strategic way to build your online presence"
              text="A strong website should not only look good. It should guide attention, explain value clearly, create confidence, and make the next step feel natural."
            />

            <div className="card-grid three-columns">
              {values.map((item) => (
                <article className="info-card" key={item.title}>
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
              eyebrow="Our mindset"
              title="We care about how a business is perceived the second someone lands on the page"
              text="The first impression matters. Typography, spacing, colors, trust signals, service flow, and page structure all shape whether a business feels credible or forgettable."
            />

            <div className="info-card">
              <h3>What we aim to deliver</h3>
              <p>
                We want every project to feel clean, premium, modern, and clear. Whether it is a startup, service business, consultant brand, or growing company, the goal is the same: create a digital presence that makes the business feel more established and more ready for serious customers.
              </p>
            </div>
          </div>

          <div className="info-card">
            <h3>What clients can expect</h3>
            <ul className="feature-list">
              {highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="about-team-block">
          <SectionHeading
            eyebrow="Our Team"
            title="The people behind Bvolae Studios"
            text="We are building a studio with stronger visuals, better systems, and a clear focus on premium digital presentation for modern businesses."
          />

          <div className="card-grid two-columns team-grid">
            {team.map((member) => (
              <article className="team-card" key={member.name}>
                {member.image ? (
                  <img src={member.image} alt={member.name} className="team-image" />
                ) : (
                  <div className="team-image team-image-placeholder">
                    {member.name.charAt(0)}
                  </div>
                )}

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
          <h3>Let’s build a website that makes your business feel more premium from day one</h3>
          <p>
            If your current website feels outdated, too basic, unclear, or not aligned with the level you want to present, Bvolae Studios can help turn that first impression into something sharper, more modern, and more effective.
          </p>
        </div>
      </div>
    </section>
  );
}