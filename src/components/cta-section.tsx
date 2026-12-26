import Image from "next/image";
import type { ReactNode } from "react";

const meetingMessage = encodeURIComponent(
  "Hi Shakir, I’d like to schedule a meeting to discuss a project and my business requirements."
);

export function CtaSection(): ReactNode {
  return (
    <section
      id="cta"
      className="content-section content-section-cta"
      aria-labelledby="cta-heading"
    >
      <div className="cta-layout">
        <div className="cta-content">
          <p className="eyebrow">LET’S BUILD SOMETHING USEFUL</p>
          <h2 id="cta-heading">
            Your Business Has Goals. Let’s Build the Digital Tools to Reach Them.
          </h2>
          <p className="cta-copy">
            I help businesses simplify operations and work smarter through
            custom CRM systems, business dashboards and web applications.
            Let’s discuss your needs, identify priorities and plan a practical
            solution that can grow with your business.
          </p>
          <div className="cta-actions">
            <a
              className="hero-about-link cta-button"
              href={`https://wa.me/923213275166?text=${meetingMessage}`}
              target="_blank"
              rel="noreferrer"
            >
              Schedule a Meeting
            </a>
            <a className="hero-about-link cta-secondary-button" href="#contact">
              Contact Us
            </a>
          </div>
        </div>

        <div className="cta-portrait-wrap">
          <svg
            className="cta-arrow"
            viewBox="0 0 120 104"
            role="img"
            aria-label="Arrow pointing towards Shakir’s portrait"
          >
            <path
              d="M12 18 C45 2 89 16 91 52 C92 69 82 79 68 83 M68 83 L86 83 M68 83 L76 66"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="cta-portrait-frame">
            <Image
              src="/shakirbarkati.jpg"
              alt="Muhammad Shakir Barkati"
              width={240}
              height={280}
              sizes="(max-width: 767px) 112px, 160px"
              className="cta-portrait"
            />
          </div>
          <p className="cta-portrait-caption">Your business-focused IT partner</p>
        </div>
      </div>
    </section>
  );
}
