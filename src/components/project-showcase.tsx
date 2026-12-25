"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa6";

const projects = [
  {
    name: "RxPilot CRM",
    description: "Pharmacy CRM system",
    category: ["CRM", "Pharmacy Management", "Business Software"],
    href: "https://rxpilot-ochre.vercel.app/",
    images: ["/projects/rxpilot1.png", "/projects/rxpilot2.png"],
    overview:
      "A pharmacy-focused CRM concept for bringing everyday customer, product, inventory and order workflows into one organized workspace.",
    challenge:
      "Pharmacy operations can involve several connected workflows. Keeping customer, product and stock information organized is an important day-to-day challenge.",
    solution:
      "A centralized management interface designed to make key pharmacy workflows easier to access and manage.",
    features: [
      "Centralized dashboard",
      "Customer and product management",
      "Inventory and order workflow",
    ],
    role: "Developer",
    stack: ["Technology stack to be confirmed"],
  },
  {
    name: "FlashAI",
    description: "Web application",
    category: ["Web Application", "AI Tools"],
    href: "https://flashai-vert.vercel.app/",
    images: [
      "https://image.thum.io/get/width/1200/crop/800/noanimate/https://flashai-vert.vercel.app/",
    ],
    overview:
      "A web application concept focused on providing users with a clear interface for working with AI-powered functionality.",
    challenge:
      "A useful AI product needs to make its main workflow understandable, accessible and straightforward to use.",
    solution:
      "A focused web interface that gives users a clear starting point and an organized workspace for the application experience.",
    features: [
      "Focused application interface",
      "Clear user workflow",
      "Responsive web experience",
    ],
    role: "Project contribution details to be added.",
    stack: ["Technology stack to be confirmed"],
  },
  {
    name: "NLC",
    description: "Website project",
    category: ["Website", "Business Website"],
    href: "https://nlc-website.vercel.app/",
    images: [
      "https://image.thum.io/get/width/1200/crop/800/noanimate/https://nlc-website.vercel.app/",
    ],
    overview:
      "A business website concept that presents an organization, its information and its services through a structured online presence.",
    challenge:
      "Visitors need to understand an organization and find relevant information without navigating a confusing website.",
    solution:
      "A clear website structure with organized content and straightforward navigation.",
    features: [
      "Structured content sections",
      "Clear navigation",
      "Responsive page layout",
    ],
    role: "Project contribution details to be added.",
    stack: ["Technology stack to be confirmed"],
  },
  {
    name: "Bin Zahra",
    description: "Website project",
    category: ["Website", "Brand Presence"],
    href: "https://binzahra.pk/",
    images: [
      "https://image.thum.io/get/width/1200/crop/800/noanimate/https://binzahra.pk/",
    ],
    overview:
      "A brand website concept designed to introduce the business, present its identity and make important information easy to explore.",
    challenge:
      "A brand website should communicate its identity clearly while helping visitors find the information they need.",
    solution:
      "A clean presentation with a consistent visual direction and accessible content structure.",
    features: [
      "Brand-focused presentation",
      "Organized information",
      "Responsive layout",
    ],
    role: "Project contribution details to be added.",
    stack: ["Technology stack to be confirmed"],
  },
  {
    name: "Get Smart",
    description: "E-commerce website · Mobile phones & accessories",
    category: ["E-commerce", "Retail", "Mobile Phones & Accessories"],
    href: "https://getsmart.com.pk/",
    images: [
      "https://image.thum.io/get/width/1200/crop/800/noanimate/https://getsmart.com.pk/",
    ],
    overview:
      "An e-commerce storefront concept for presenting mobile phones and accessories in an organized online shopping experience.",
    challenge:
      "Online shoppers need to browse products easily and understand the available product information before making a purchase decision.",
    solution:
      "A storefront structure that gives product categories and product discovery a clear place in the shopping journey.",
    features: [
      "Product-focused storefront",
      "Category-based browsing",
      "Responsive shopping experience",
    ],
    role: "Project contribution details to be added.",
    stack: ["Technology stack to be confirmed"],
  },
];

export function ProjectShowcase() {
  const [active, setActive] = useState<(typeof projects)[number] | null>(null);

  useEffect(() => {
    if (!active) return;

    const previousBodyOverflow = document.body.style.overflow;
    const contentScroll =
      document.querySelector<HTMLElement>(".content-scroll");
    const previousContentOverflow = contentScroll?.style.overflow;

    document.body.style.overflow = "hidden";
    if (contentScroll) contentScroll.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      if (contentScroll)
        contentScroll.style.overflow = previousContentOverflow ?? "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active]);

  return (
    <>
      <div className="project-list">
        {projects.map((project, index) => (
          <article className="project-item" key={project.name}>
            <div className="project-details">
              <span className="project-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
              </div>
            </div>
            <div className="project-actions">
              <a href={project.href} target="_blank" rel="noopener noreferrer">
                Visit Live Site <span aria-hidden="true">↗</span>
              </a>
              <button type="button" onClick={() => setActive(project)}>
                View Case Study
              </button>
            </div>
          </article>
        ))}
      </div>
      {active &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="project-dialog-backdrop"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setActive(null);
            }}
          >
            <section
              className="project-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-dialog-title"
            >
              <button
                className="project-dialog-close"
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close project details"
              >
                ×
              </button>
              <div className="project-dialog-content">
                <p className="eyebrow">PROJECT CASE STUDY · DRAFT CONTENT</p>
                <h2 id="project-dialog-title">{active.name}</h2>
                <p className="project-dialog-summary">{active.description}</p>
                <div className="project-dialog-image">
                  {active.images.map((image, index) => (
                    <img
                      key={image}
                      src={image}
                      alt={`Screenshot ${index + 1} of ${active.name}`}
                    />
                  ))}
                  <span>Project screenshots · {active.images.length} image(s)</span>
                </div>
                <div className="project-dialog-section">
                  <p className="project-dialog-label">PROJECT OVERVIEW</p>
                  <p>{active.overview}</p>
                  <div className="project-dialog-role">
                    <p className="project-dialog-label">MY ROLE</p>
                    <p>{active.role}</p>
                  </div>
                </div>
                <div className="project-dialog-section">
                  <p className="project-dialog-label">THE CHALLENGE</p>
                  <p>{active.challenge}</p>
                </div>
                <div className="project-dialog-section">
                  <p className="project-dialog-label">THE APPROACH</p>
                  <p>{active.solution}</p>
                </div>
                <div className="project-dialog-section">
                  <p className="project-dialog-label">KEY FEATURES</p>
                  <ul className="project-feature-list">
                    {active.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>
                <div className="project-dialog-section">
                  <p className="project-dialog-label">CATEGORY & TAGS</p>
                  <div className="project-tags">
                    {active.category.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="project-dialog-section">
                  <p className="project-dialog-label">TECHNOLOGIES</p>
                  <div className="project-tags">
                    {active.stack.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="project-dialog-footer">
                <nav
                  className="project-dialog-socials"
                  aria-label="Social media profiles"
                >
                  <a
                    href="https://linkedin.com/in/shakir-barkati-27331427b"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    title="LinkedIn"
                  >
                    <FaLinkedinIn aria-hidden="true" size={16} />
                  </a>
                  <a
                    href="https://github.com/shakirbarkati"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    title="GitHub"
                  >
                    <FaGithub aria-hidden="true" size={16} />
                  </a>
                  <a
                    href="https://www.instagram.com/shakirbarkati.dev/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    title="Instagram"
                  >
                    <FaInstagram aria-hidden="true" size={16} />
                  </a>
                  <a
                    href="https://www.facebook.com/shakirbarkati.dev313"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    title="Facebook"
                  >
                    <FaFacebookF aria-hidden="true" size={16} />
                  </a>
                </nav>
                <a
                  className="project-dialog-sticky-link"
                  href={active.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit Live Site <span aria-hidden="true">↗</span>
                </a>
              </div>
            </section>
          </div>,
          document.body,
        )}
    </>
  );
}
