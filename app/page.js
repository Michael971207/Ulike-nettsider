"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import ImageCard from "@/components/ImageCard";
import PackageCard from "@/components/PackageCard";
import CurrencySwitcher from "@/components/CurrencySwitcher";
import {
  packages,
  portfolioItems,
  services,
  team,
  testimonials,
} from "@/lib/siteData";

const reasons = [
  "A more premium first impression with darker violet tones, stronger contrast, and cleaner visual hierarchy.",
  "Clear package structure so potential clients understand what they get and where to go next.",
  "Better contact and booking flow with WhatsApp, support routes, and stronger call-to-actions.",
  "Mobile-friendly layout built for smoother scrolling, better readability, and more modern interaction.",
];

const processSteps = [
  {
    step: "01",
    title: "Discovery & Direction",
    text: "We understand the business, the audience, and what kind of website presence will actually make the brand feel stronger online.",
  },
  {
    step: "02",
    title: "Design & Structure",
    text: "We shape the page flow, service sections, package logic, and conversion path so the site feels clear, modern, and premium.",
  },
  {
    step: "03",
    title: "Build & Launch",
    text: "We develop the website, test responsiveness, connect the booking flow, and prepare the project for launch and future updates.",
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
              Future-facing websites for businesses that want to look more
              premium online.
            </h1>

            <p className="hero-text">
              We build modern business websites with stronger structure,
              cleaner design direction, smoother contact flow, and a more
              serious digital presence from the first screen.
            </p>

            <p className="hero-text hero-text-secondary">
              Whether you need a startup website, a service-based business
              website, or a more advanced package with stronger detail and
              presentation, Bvolae Studios helps you launch something that
              feels sharper, clearer, and more trustworthy.
            </p>

            <div className="hero-actions">
              <Link href="/support" className="button button-primary">
                Get a Booking
              </Link>
              <Link
                href="/kjop?package=startup-business"
                className="button button-secondary"
              >
                View Packages
              </Link>
            </div>

            <div className="hero-badges">
              <span>Premium UI</span>
              <span>Mobile Friendly</span>
              <span>3 Revisions</span>
              <span>WhatsApp Booking</span>
            </div>

            <div className="hero-mini-stats">
              <div className="hero-stat-card">
                <strong>4</strong>
                <span>Currency views</span>
              </div>
              <div className="hero-stat-card">
                <strong>24/7</strong>
                <span>Project updates</span>
              </div>
              <div className="hero-stat-card">
                <strong>3x</strong>
                <span>Revision rounds</span>
              </div>
            </div>
          </div>

          <div className="hero-visual-wrap hero-reveal-delay">
            <div
              className="hero-stack"
              style={{ transform: `translateY(${Math.min(offsetY, 28)}px)` }}
            >
              <div className="hero-floating-card hero-floating-card-top">
                <span className="pill">Premium direction</span>
                <h3>Cleaner homepage structure</h3>
                <p>
                  Better page flow, more detail, stronger CTA placement, and a
                  more serious brand feel from the start.
                </p>
              </div>

              <ImageCard
                src="/images/hero-dashboard.svg"
                alt="Bvolae Studios premium website concept"
                className="hero-visual-card"
                badge="Modern digital presence"
                title="A homepage designed to feel cleaner, stronger, and easier to trust"
                text="The structure is built to explain the offer fast, highlight the packages clearly, and guide visitors toward contact, booking, or the next step without confusion."
              />

              <div className="hero-floating-card hero-floating-card-bottom">
                <span className="pill">Mobile-ready</span>
                <h3>Built for scroll behavior</h3>
                <p>
                  Smoother sections, cleaner spacing, and more comfortable
                  reading on both mobile and desktop.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section reveal-section">
        <div className="container">
          <SectionHeading
            eyebrow="Why Bvolae"
            title="A stronger website is not just about design, it is about how the business feels online"
            text="The right structure can make a company look clearer, more modern, and easier to trust. That is what we focus on from the first screen to the final call-to-action."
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
            text="We keep the offer practical and premium so the business gets a website that looks stronger, explains more clearly, and converts better."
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
        <div className="container split-layout">
          <div>
            <SectionHeading
              eyebrow="Packages"
              title="Choose a package and preview pricing across multiple currencies"
              text="The package area is built to feel clearer and more useful, with stronger detail, better comparison, and an easier path into booking."
            />
            <CurrencySwitcher />
            <p className="currency-note">
              Displayed values use estimated conversion for IDR, NOK, USD, and
              EUR.
            </p>
          </div>

          <div className="card-grid three-columns compact-grid">
            {packages.map((item, index) => (
              <PackageCard key={item.slug} {...item} featured={index === 0} />
            ))}
          </div>
        </div>
      </section>

      <section className="section reveal-section">
        <div className="container split-section">
          <ImageCard
            src="/images/service-showcase.svg"
            alt="Bvolae Studios service showcase"
            badge="Premium website system"
            title="More than a landing page, this is a stronger business presentation"
            text="We focus on layout, clarity, visuals, and conversion direction so the homepage does not just exist, it actually supports the business."
          />

          <div>
            <SectionHeading
              eyebrow="How we work"
              title="A simple process with a more premium result"
              text="The workflow is designed to stay practical, collaborative, and easier to manage while still producing something that looks serious and modern."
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
            eyebrow="Our Team"
            title="The people behind Bvolae Studios"
            text="The team section helps the website feel more real, more credible, and more established for potential clients."
          />

          <div className="card-grid four-columns team-grid">
            {team.map((member) => (
              <article className="team-card lift-card" key={member.name}>
                {member.image ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    className="team-image"
                  />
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
      </section>

      <section className="section reveal-section">
        <div className="container">
          <SectionHeading
            eyebrow="Sample Work"
            title="Projects and website directions we can show on the page"
            text="This section helps prove the quality visually and gives visitors a more concrete sense of what kind of work Bvolae Studios can produce."
          />

          <div className="card-grid three-columns">
            {portfolioItems.map((item) => (
              <article className="project-card lift-card" key={item.title}>
                <ImageCard {...item} />
                <div className="project-card-bottom">
                  <p className="project-review">“{item.review}”</p>
                  <Link
                    href={item.href}
                    className="button button-secondary"
                    target={item.href && item.href.startsWith("http") ? "_blank" : undefined}
                  >
                    Visit project
                  </Link>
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
            title="Homepage reviews that help build trust"
            text="These can be replaced later with real client feedback, but they already give the homepage more confidence and social proof."
          />

          <div className="card-grid three-columns">
            {testimonials.map((item) => (
              <article className="info-card review-card lift-card" key={item.name}>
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
              Book a website project, explore the packages, or go directly to
              contact.
            </h2>
            <p>
              Whether you are starting from zero or replacing an outdated site,
              Bvolae Studios can help you launch a website that feels cleaner,
              more premium, and more ready for real business.
            </p>
          </div>

          <div className="cta-actions">
            <Link href="/cart" className="button button-primary">
              Open Cart
            </Link>
            <Link href="/support" className="button button-secondary">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}