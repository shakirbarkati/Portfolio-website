import type { ReactNode } from "react";

export function TestimonialsSection(): ReactNode {
  return (
    <section
      id="testimonials"
      className="content-section content-section-testimonials"
      aria-labelledby="testimonials-heading"
    >
      <p className="eyebrow">CLIENT FEEDBACK</p>
      <h2 id="testimonials-heading">Good work should speak through real experiences.</h2>
      <p className="testimonials-intro">
        I value clear communication, dependable delivery, and solutions that
        make a practical difference to the people using them.
      </p>

      <div className="testimonial-empty-state">
        <span className="testimonial-quote-mark" aria-hidden="true">“</span>
        <h3>Testimonials are coming soon.</h3>
        <p>
          I’m keeping this space reserved for genuine client feedback. No
          placeholder reviews or unverified ratings — only real experiences
          shared with permission.
        </p>
      </div>
    </section>
  );
}
