"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ImageCarousel } from "@/src/components/image-carousel";
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa6";

type Project = {
  name: string;
  description: string;
  category: string[];
  href: string;
  images: string[];
  overview: string;
  challenge: string;
  solution: string;
  features: string[];
  role: string;
  stack: string[];
  constraints?: string[];
  architecture?: string[];
  implementation?: { title: string; details: string[] }[];
  results?: string[];
  testimonial?: { quote: string; name: string };
};

const projects: Project[] = [
  {
    name: "RxPilot CRM",
    description: "Pharmacy CRM & Management System",
    category: ["CRM", "Pharmacy Management", "Inventory", "Procurement"],
    href: "https://rxpilot-ochre.vercel.app/",
    images: [
      "/projects/rxpilot1.png",
      "/projects/rxpilot2.png",
      "/projects/rxpilot3.png",
      "/projects/rxpilot4.png",
      "/projects/rxpilot5.png",
    ],
    overview:
      "RxPilot is a centralized pharmacy CRM built to digitize and coordinate product management, inventory control, vendor management, procurement, sales processing, and taxation. The goal was to bring interconnected pharmacy operations into one maintainable platform.",
    challenge:
      "Traditional pharmacy workflows can become fragmented across product records, vendor pricing, purchasing, stock receiving, and sales. The system needed to support multiple vendors for the same product, prevent duplicate associations, maintain accurate pricing within Trade Price (TP) and Maximum Retail Price (MRP) limits, and make product-level tax visible during sales processing.",
    solution:
      "Developed a modular pharmacy management platform that connects product, vendor, inventory, purchase, sales, and tax workflows. Master product information is kept distinct from vendor-specific purchase pricing, while validations help maintain consistency as records move through the system.",
    features: [
      "Centralized product and pharmacy operations management",
      "Multiple vendor associations for a single product",
      "Vendor-specific purchase price management",
      "Duplicate vendor-product assignment validation",
      "Purchase order and purchase invoice workflows",
      "Sales order processing with product-level tax visibility",
      "Purchase price validation against TP and MRP",
      "Inventory updates connected to purchasing and sales",
    ],
    role: "Full-Stack Developer",
    stack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Material UI",
      "MongoDB",
      "Mongoose",
      "REST API Integration",
      "Node.js",
      "Git & GitHub",
    ],
    constraints: [
      "Maintain data consistency across interconnected modules.",
      "Prevent duplicate vendor-product associations.",
      "Keep stock and financial calculations accurate.",
      "Preserve existing pharmacy workflows while introducing automation.",
      "Keep the architecture modular, scalable, and maintainable.",
    ],
    architecture: [
      "Product Management",
      "Vendor Management",
      "Inventory Management",
      "Purchase Order Management",
      "Purchase Invoice Management",
      "Sales Order Management",
      "Tax Management",
    ],
    implementation: [
      {
        title: "Multi-vendor product association",
        details: [
          "Enabled one product to be associated with multiple vendors.",
          "Stored separate purchase prices for each vendor.",
          "Added validation to prevent duplicate vendor-product assignments.",
        ],
      },
      {
        title: "Product and pricing validation",
        details: [
          "Validated purchase prices against Trade Price (TP) and Maximum Retail Price (MRP).",
          "Improved product selection and unit management.",
          "Maintained consistency between master products and vendor-specific records.",
        ],
      },
      {
        title: "Purchase workflow management",
        details: [
          "Developed structured purchase order management.",
          "Connected purchase orders with purchase invoices.",
          "Improved visibility into completed and pending procurement activities.",
        ],
      },
      {
        title: "Sales order and tax handling",
        details: [
          "Implemented product selection and sales order processing.",
          "Integrated product-level sales tax information.",
          "Displayed tax details in the order summary for clearer customer-facing pricing.",
        ],
      },
      {
        title: "Inventory and data consistency",
        details: [
          "Connected purchasing and sales operations with inventory records.",
          "Improved stock tracking and transaction consistency.",
          "Added workflow validations to reduce incorrect records.",
        ],
      },
    ],
    results: [
      "Centralized pharmacy operations within one system.",
      "Improved visibility into product and vendor information.",
      "More organized procurement and purchasing workflows.",
      "Better control over vendor-specific purchase pricing.",
      "Improved data accuracy through pricing and workflow validations.",
      "Greater transparency in customer-facing sales tax calculations.",
      "Reduced dependency on disconnected manual processes.",
      "More consistent coordination across purchasing, inventory, and sales.",
    ],
    testimonial: {
      quote:
        "This turned out really well. As a businessman, I didn't have much idea about tech, yet you did a great job, guided me thoroughly, and didn't just try to take money for finishing a task—you understood the business problems first and then delivered the right solution. Thanks, brother.",
      name: "Umair Raza",
    },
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
  const [categoryVisible, setCategoryVisible] = useState(false);
  const [categoryPulse, setCategoryPulse] = useState(false);
  const dialogContentRef = useRef<HTMLDivElement>(null);
  const categorySectionRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    const dialogContent = dialogContentRef.current;
    const categorySection = categorySectionRef.current;

    if (!active || !dialogContent || !categorySection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCategoryVisible(true);
          setCategoryPulse(true);
        } else {
          setCategoryVisible(false);
          setCategoryPulse(false);
        }
      },
      {
        root: dialogContent,
        rootMargin: "0px",
        threshold: 0,
      },
    );

    observer.observe(categorySection);
    return () => observer.disconnect();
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
              <button
                type="button"
                onClick={() => {
                  setCategoryVisible(false);
                  setCategoryPulse(false);
                  setActive(project);
                }}
              >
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
              <div className="project-dialog-content" ref={dialogContentRef}>
                <p className="eyebrow">PROJECT CASE STUDY · DRAFT CONTENT</p>
                <h2 id="project-dialog-title">{active.name}</h2>
                <p className="project-dialog-summary">{active.description}</p>
                <ImageCarousel
                  images={active.images}
                  alt={"Screenshot of " + active.name}
                  className="project-dialog-image"
                />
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
                {active.constraints && (
                  <div className="project-dialog-section">
                    <p className="project-dialog-label">KEY CONSTRAINTS</p>
                    <ul className="project-feature-list">
                      {active.constraints.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                )}
                {active.architecture && (
                  <div className="project-dialog-section">
                    <p className="project-dialog-label">SYSTEM ARCHITECTURE</p>
                    <ol className="project-architecture-list">
                      {active.architecture.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ol>
                  </div>
                )}
                {active.implementation && (
                  <div className="project-dialog-section">
                    <p className="project-dialog-label">IMPLEMENTATION & CHALLENGES</p>
                    {active.implementation.map((item) => (
                      <div className="project-dialog-role" key={item.title}>
                        <p><strong>{item.title}</strong></p>
                        <ul className="project-feature-list">
                          {item.details.map((detail) => <li key={detail}>{detail}</li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
                {active.results && (
                  <div className="project-dialog-section">
                    <p className="project-dialog-label">RESULTS & BUSINESS IMPACT</p>
                    <ul className="project-feature-list">
                      {active.results.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                )}
                {active.testimonial && (
                  <div className="project-dialog-section">
                    <p className="project-dialog-label">CLIENT TESTIMONIAL</p>
                    <blockquote className="project-dialog-testimonial">
                      “{active.testimonial.quote}”
                      <footer>— {active.testimonial.name}</footer>
                    </blockquote>
                  </div>
                )}
                <div className="project-dialog-section">
                  <p className="project-dialog-label">KEY FEATURES</p>
                  <ul className="project-feature-list">
                    {active.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>
                <div className="project-dialog-section project-category-section" ref={categorySectionRef}>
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
                  className={`project-dialog-sticky-link${categoryVisible ? " is-category-visible" : ""}${categoryPulse ? " is-category-entering" : ""}`}
                  onAnimationEnd={(event) => {
                    if (event.animationName === "category-button-arrive") {
                      setCategoryPulse(false);
                    }
                  }}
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
