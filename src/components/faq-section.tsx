import type { ReactNode } from "react";

const faqs = [
  {
    question: "How do you decide the project price?",
    answer:
      "Pricing is project-based, not hourly or a fixed package. We first discuss your business needs, current workflow, and priorities. I then define the recommended solution, features, and scope, document the agreed requirements, and share the proposal and invoice. We can start with essential functionality and expand in phases to keep the initial investment manageable.",
  },
  {
    question: "How long will my project take?",
    answer:
      "The timeline depends on the agreed scope, complexity, and priorities. After understanding the requirements, I provide a project-specific delivery plan. A timeline discussed for one project should not be treated as a standard timeline for every project.",
  },
  {
    question: "What is the payment schedule?",
    answer:
      "The standard milestone schedule is 30% to start after the requirements, solution, and scope are approved; 20% when approximately 30–40% is complete; 20% around 80% completion; 20% around 90–95% completion; and the final 10% at completion and handover. The agreed project document and invoice confirm the applicable schedule.",
  },
  {
    question: "When do I receive the complete project and access?",
    answer:
      "Once the remaining balance is cleared, I provide the complete agreed project handover and access, along with a walkthrough so you understand what has been delivered. Any third-party account ownership, subscription, or hosting arrangements are handled according to the project agreement.",
  },
  {
    question: "Will you train me or my team to use the software?",
    answer:
      "Yes. The handover includes a complete video guide and a live training session to walk you or your team through the delivered software and its main workflows.",
  },
  {
    question: "What support is included after delivery?",
    answer:
      "A 15-day post-delivery support period is included unless the project agreement specifies otherwise. Reported issues are generally addressed as soon as possible and may take up to 3 working days; a major issue can require up to a week. New features or changes outside the approved scope are chargeable. Larger projects can have an extended support period by mutual agreement.",
  },
  {
    question: "Can I cancel a project after it has started?",
    answer:
      "If you cancel on the same day or the day after paying the advance, before any work has been delivered, 70% of the advance is refunded. If you cancel one day before the planned delivery or on the delivery day, 40% of the advance is refunded. Once approximately 50–70% of the project is complete, payments already received are not refunded and completed work is handed over. After completed work has been delivered and paid for, no refund is due. If I cannot continue the project, payment for features not yet completed is refunded while payment for completed features is retained. The approved project agreement records the applicable terms and takes precedence.",
  },
  {
    question: "Can we work together on an ongoing basis?",
    answer:
      "Yes. I am open to long-term collaboration for ongoing development, improvements, maintenance, and support. The scope and commercial terms for continuing work are agreed separately.",
  },
  {
    question: "Are you currently accepting new projects?",
    answer:
      "Yes. I am currently accepting new projects and available for full-time project work. Availability and the start date are confirmed during the initial discussion.",
  },
  {
    question: "How do you handle my information?",
    answer:
      "Project information is used to understand, discuss, and deliver the requested work. A dedicated Privacy Policy page will be published at /privacy-policy. Until then, please avoid submitting passwords, payment-card details, or other highly sensitive information through this form.",
  },
];

export function FaqSection(): ReactNode {
  return (
    <section
      id="faq"
      className="content-section content-section-faq"
      aria-labelledby="faq-heading"
    >
      <p className="eyebrow">COMMON QUESTIONS</p>
      <h2 id="faq-heading">A few things worth knowing before we begin.</h2>
      <p className="faq-intro">
        Clear expectations, agreed scope, and transparent communication help
        every project run smoothly.
      </p>

      <div className="faq-list">
        {faqs.map((faq, index) => (
          <details className="faq-item" key={faq.question}>
            <summary>
              <span className="faq-number">{String(index + 1).padStart(2, "0")}</span>
              <span>{faq.question}</span>
              <span className="faq-indicator" aria-hidden="true" />
            </summary>
            <div className="faq-answer">
              <p>{faq.answer}</p>
            </div>
          </details>
        ))}
      </div>

      <a className="hero-about-link projects-cta" href="#contact">
        Ask a Question
      </a>
    </section>
  );
}
