"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import ImageCard from "@/components/ImageCard";
import PackageCard from "@/components/PackageCard";
import CurrencySwitcher from "@/components/CurrencySwitcher";
import homepage1 from "../Homepage-1.JPG";
import homepage2 from "../Homepage-2.JPG";
import {
  packages,
  portfolioItems,
  services,
  team,
  testimonials,
} from "@/lib/siteData";

const orderedPackages = [...packages].sort((a, b) => {
  const order = ["starter-website", "startup-business", "pro-website"];
  return order.indexOf(a.slug) - order.indexOf(b.slug);
});

const trustStats = [
  {
    label: "Package tiers",
    value: "3",
    text: "Starter, Startup Business, and Pro Website.",
  },
  {
    label: "Currency views",
    value: "4",
    text: "IDR, NOK, USD, and EUR package preview.",
  },
  {
    label: "Revision rounds",
    value: "3",
    text: "Included across the package structure.",
  },
  {
    label: "Inquiry routes",
    value: "2",
    text: "Email and WhatsApp handoff built into the flow.",
  },
];

const idealFor = [
  {
    title: "Service businesses",
    text: "For companies that need a cleaner, more serious website that explains services clearly and makes it easier for people to get in touch.",
  },
  {
    title: "Startups",
    text: "For early-stage brands that need a stronger first impression, sharper positioning, and a website that feels more investor- and customer-ready.",
  },
  {
    title: "Consultants & agencies",
    text: "For people selling expertise who need a site that builds more trust and makes the business feel more premium online.",
  },
  {
    title: "Brands upgrading old websites",
    text: "For businesses with outdated pages that no longer reflect the quality of the company behind them.",
  },
];

const reasons = [
  "A stronger homepage structure so visitors understand the offer faster.",
  "A more premium visual system with darker tones, cleaner spacing, and stronger hierarchy.",
  "Package logic that gives people a clearer path from interest to inquiry.",
  "A smoother contact flow through booking, cart, package detail, email, and WhatsApp.",
];

const processSteps = [
  {
    step: "01",
    title: "Discovery & Direction",
    text: "We define what the business needs to communicate, who the website is for, and what kind of structure will make the company feel stronger online.",
  },
  {
    step: "02",
    title: "Design & Build",
    text: "We shape the content flow, service presentation, layout, and package logic so the result feels modern, premium, and easier to trust.",
  },
  {
    step: "03",
    title: "Launch & Support",
    text: "We prepare the site for launch, test responsiveness, tighten the inquiry flow, and keep room for future updates and maintenance.",
  },
];

export default function HomePage() {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffsetY(window.scrollY * 0.14);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <section className="hero section">
        <div className="hero-bg-orb hero-bg-orb-1" />
        <div className="hero-bg-orb hero-bg-orb-2" />
        <div className="hero-grid-lines" />

        <div className="container hero-grid hero-grid-wide">
          <div className="hero-copy hero-reveal">
            <span className="eyebrow">Bvolae Studios</span>

            <h1>
              Premium business websites that make your company feel stronger
              online.
            </h1>

            <p className="hero-text">
              We build modern websites for startups, service businesses,
              consultants, and brands that want a cleaner digital presence,
              stronger trust, and a clearer path from first impression to
              inquiry.
            </p>

            <p className="hero-text hero-text-secondary">
              The goal is not just to make the page look better. The goal is to
              make the business feel more serious, more premium, and easier to
              understand from the first screen.
            </p>

            <div className="hero-actions">
              <Link
                href="/kjop?package=startup-business"
                className="button button-primary"
              >
                Explore Packages
              </Link>
              <Link href="/support" className="button button-secondary">
                Start an Inquiry
              </Link>
            </div>

            <div className="hero-badges">
              <span>Premium UI</span>
              <span>Mobile Friendly</span>
              <span>Package-based flow</span>
              <span>Email + WhatsApp Inquiry</span>
            </div>

            <div className="hero-mini-stats">
              <div className="hero-stat-card">
                <strong>3</strong>
                <span>Package tiers</span>
              </div>
              <div className="hero-stat-card">
                <strong>4</strong>
                <span>Currency views</span>
              </div>
              <div className="hero-stat-card">
                <strong>3</strong>
                <span>Revision rounds</span>
              </div>
            </div>

            <div className="hero-proof-strip">
              <div className="hero-proof-item">
                <span>Built for</span>
                <strong>Startups & service brands</strong>
              </div>
              <div className="hero-proof-item">
                <span>Best outcome</span>
                <strong>Cleaner trust & stronger inquiry flow</strong>
              </div>
            </div>
          </div>

          <div className="hero-visual-wrap hero-reveal-delay">
            <div
              className="hero-stack"
              style={{ transform: `translateY(${Math.min(offsetY, 28)}px)` }}
            >
              <div className="hero-floating-card hero-floating-card-top">
                <span className="pill">Clearer value</span>
                <h3>More than a pretty website</h3>
                <p>
                  The structure is designed to present the business better,
                  explain the offer faster, and guide visitors into the next
                  step.
                </p>
              </div>

              <ImageCard
                src= {homepage1.src}
                alt="Bvolae Studios homepage preview"
                className="hero-visual-card"
                badge="Modern digital presence"
                title="A premium website system with stronger structure, package logic, and inquiry flow"
                text="The homepage is built to do more than look modern. It is designed to help a business feel clearer, more serious, and more ready for real clients."
              />

              <div className="hero-floating-card hero-floating-card-bottom">
                <span className="pill">Practical flow</span>
                <h3>Packages, cart, support</h3>
                <p>
                  The visitor can move from interest to detail, selection, and
                  contact without getting lost in the process.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section reveal-section">
        <div className="container">
          <div className="proof-strip-grid">
            {trustStats.map((item) => (
              <article className="proof-card" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section reveal-section">
        <div className="container">
          <SectionHeading
            eyebrow="Who it is for"
            title="A better fit for businesses that want to look more established online"
            text="This is not positioned like a random template service. The offer is strongest for businesses that need a cleaner digital presence and a more serious first impression."
          />

          <div className="card-grid four-columns audience-grid">
            {idealFor.map((item) => (
              <article className="info-card lift-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section reveal-section">
        <div className="container">
          <SectionHeading
            eyebrow="Why Bvolae"
            title="A stronger website is about clarity, trust, and how the business feels online"
            text="The design matters, but what matters more is whether the visitor understands the business, trusts the offer, and knows where to go next."
          />

          <div className="card-grid two-columns">
            {reasons.map((reason) => (
              <article className="info-card lift-card" key={reason}>
                <p>{reason}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section reveal-section">
        <div className="container">
          <SectionHeading
            eyebrow="Services"
            title="What we help businesses build"
            text="We keep the offer practical and premium so the final website feels stronger, clearer, and easier to convert from."
          />

          <div className="card-grid three-columns">
            {services.map((service) => (
              <article className="info-card lift-card" key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section reveal-section">
        <div className="container page-intro home-packages-section">
          <div className="home-packages-head">
            <SectionHeading
              eyebrow="Packages"
              title="Choose a package and preview pricing in multiple currencies"
              text="Compare the package levels more clearly, switch currency instantly, and move forward with the option that fits your business stage best."
            />

            <div className="home-packages-controls">
              <span className="eyebrow">Flexible pricing</span>
              <h3>Preview package pricing in your preferred currency</h3>
              <p>
                Switch between IDR, NOK, USD, and EUR before you continue. This
                gives visitors a cleaner way to compare scope and understand the
                offer.
              </p>

              <CurrencySwitcher />

              <p className="currency-note">
                Displayed values use estimated conversion for IDR, NOK, USD, and
                EUR.
              </p>
            </div>
          </div>

          <div className="services-package-grid">
            {orderedPackages.map((item) => (
              <PackageCard
                key={item.slug}
                {...item}
                featured={item.slug === "startup-business"}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section reveal-section">
        <div className="container split-section">
          <ImageCard
            src= {homepage2.src}
            alt="Bvolae Studios second homepage showcase"
            badge="Client showcase"
            title="A warmer customer-facing direction for brands that need product presentation and a stronger visual identity"
            text="This second homepage example shows how the same premium structure can be adapted into a different visual direction without losing clarity."
          />

          <div>
            <SectionHeading
              eyebrow="How we work"
              title="A simple process with a stronger final result"
              text="The workflow is designed to stay practical and collaborative while still producing something that feels polished and serious."
            />

            <div className="card-grid">
              {processSteps.map((item) => (
                <article className="info-card lift-card" key={item.step}>
                  <span className="section-badge">{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section reveal-section">
        <div className="container">
          <SectionHeading
            eyebrow="Sample Work"
            title="Projects and directions that show how the website quality can look"
            text="This gives visitors a more concrete sense of style, structure, and how the work can translate into different types of businesses."
          />

          <div className="card-grid three-columns">
            {portfolioItems.map((item) => {
              const isExternal =
                typeof item.href === "string" && item.href.startsWith("http");
              const hasRealLink =
                typeof item.href === "string" &&
                item.href.length > 0 &&
                item.href !== "#";

              return (
                <article className="project-card lift-card" key={item.title}>
                  <ImageCard {...item} />
                  <div className="project-card-bottom">
                    <p className="project-review">“{item.review}”</p>

                    {hasRealLink ? (
                      <>
                        <Link
                          href={item.href}
                          className="button button-secondary"
                          target={isExternal ? "_blank" : undefined}
                          rel={isExternal ? "noreferrer" : undefined}
                        >
                          Visit project
                        </Link>

                        {item.displayUrl ? (
                          <span className="project-link-label">
                            Live site: {item.displayUrl}
                          </span>
                        ) : null}
                      </>
                    ) : (
                      <>
                        <Link
                          href="/support"
                          className="button button-secondary"
                        >
                          Ask about similar project
                        </Link>
                        <span className="project-link-label">
                          Concept showcase
                        </span>
                      </>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section reveal-section">
        <div className="container">
          <SectionHeading
            eyebrow="Our Team"
            title="The people behind Bvolae Studios"
            text="The team section helps the brand feel more real, more credible, and more established for potential clients."
          />

          <div className="card-grid four-columns team-grid">
            {team.map((member) => (
              <article className="team-card lift-card" key={member.name}>
                {member.image ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    className="team-image"
                    style={{ objectPosition: member.imagePosition || "center" }}
                  />
                ) : (
                  <div className="team-image team-image-placeholder">
                    {member.initials}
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
      </section>

      <section className="section reveal-section">
        <div className="container">
          <SectionHeading
            eyebrow="Feedback"
            title="Social proof that makes the homepage feel more trusted"
            text="These can be swapped later with real client reviews, but they already help the page feel more grounded and credible."
          />

          <div className="card-grid three-columns">
            {testimonials.map((item) => (
              <article
                className="info-card review-card lift-card"
                key={item.name}
              >
                <p>“{item.quote}”</p>
                <h3>{item.name}</h3>
                <span className="review-company">{item.company}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section reveal-section">
        <div className="container final-cta">
          <div>
            <span className="eyebrow">Ready to move</span>
            <h2>
              Pick a package, start an inquiry, or review your cart and move
              forward.
            </h2>
            <p>
              Whether you are launching from zero or replacing an outdated site,
              Bvolae Studios helps you build a website that feels cleaner, more
              premium, and more ready for real business.
            </p>
          </div>

          <div className="cta-actions">
            <Link
              href="/kjop?package=startup-business"
              className="button button-primary"
            >
              View Packages
            </Link>
            <Link href="/support" className="button button-secondary">
              Contact Us
            </Link>
            <Link href="/cart" className="button button-secondary">
              Open Cart
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}