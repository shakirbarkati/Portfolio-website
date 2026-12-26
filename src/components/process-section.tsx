import type { ReactNode } from "react";

const steps: { title: string; description: string }[] = [
  {
    title: "Discovery",
    description:
      "We discuss your business, goals, users, and the everyday problem the solution needs to address.",
  },
  {
    title: "Planning",
    description:
      "I define the scope, key features, priorities, and a practical delivery plan before development begins.",
  },
  {
    title: "UI/UX Design",
    description:
      "The structure and user journey are shaped into a clear interface that fits your workflow.",
  },
  {
    title: "Development",
    description:
      "The approved solution is built in focused stages, with progress kept visible along the way.",
  },
  {
    title: "Testing & Launch",
    description:
      "I check the important flows, fix issues, and prepare the solution for deployment and handover.",
  },
];

export function ProcessSection(): ReactNode {
  return (
    <section
      id="process"
      className="content-section content-section-process"
      aria-labelledby="process-heading"
    >
      <p className="eyebrow">HOW I WORK</p>
      <h2 id="process-heading">A clear process from first conversation to launch.</h2>
      <p className="process-intro">
        Every project follows a practical, collaborative workflow — with the
        scope and priorities shaped around your business needs.
      </p>

      <ol className="process-steps">
        {steps.map((step, index) => (
          <li className="process-step" key={step.title}>
            <span className="process-step-number" aria-label={`Step ${index + 1}`}>
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>

      <a className="hero-about-link projects-cta process-cta" href="#testimonials">
        Testimonials
      </a>
    </section>
  );
}
