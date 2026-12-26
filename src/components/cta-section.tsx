import type { ReactNode } from "react";

export function CtaSection(): ReactNode {
  return (
    <section
      id="cta"
      className="content-section content-section-cta"
      aria-labelledby="cta-heading"
    >
      <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
      <h2 id="cta-heading">Let’s turn a business challenge into a practical solution.</h2>
      <p className="cta-copy">
        Start with a conversation. We’ll understand your workflow, identify
        priorities, and shape a solution around what your business actually needs.
      </p>
      <a className="hero-about-link cta-button" href="#contact">
        Discuss Your Project
      </a>
    </section>
  );
}
