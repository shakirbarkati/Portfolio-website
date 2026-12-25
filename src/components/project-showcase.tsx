"use client";

import { useEffect, useState } from "react";

const projects = [
  { name: "RxPilot CRM", description: "Pharmacy CRM system", category: "CRM · Pharmacy", href: "https://rxpilot-ochre.vercel.app/" },
  { name: "FlashAI", description: "Web application", category: "Web Application", href: "https://flashai-vert.vercel.app/" },
  { name: "NLC", description: "Website project", category: "Website", href: "https://nlc-website.vercel.app/" },
  { name: "Bin Zahra", description: "Website project", category: "Website", href: "https://binzahra.pk/" },
  { name: "Get Smart", description: "E-commerce website · Mobile phones & accessories", category: "E-commerce · Retail", href: "https://getsmart.com.pk/" },
];

export function ProjectShowcase() {
  const [active, setActive] = useState<(typeof projects)[number] | null>(null);

  useEffect(() => {
    if (!active) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  return (
    <>
      <div className="project-list">
        {projects.map((project, index) => (
          <article className="project-item" key={project.name}>
            <div className="project-details">
              <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
              <div><h3>{project.name}</h3><p>{project.description}</p></div>
            </div>
            <div className="project-actions">
              <a href={project.href} target="_blank" rel="noopener noreferrer">Visit Live Site <span aria-hidden="true">↗</span></a>
              <button type="button" onClick={() => setActive(project)}>View Case Study</button>
            </div>
          </article>
        ))}
      </div>
      {active && (
        <div className="project-dialog-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setActive(null);
        }}>
          <section className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="project-dialog-title">
            <button className="project-dialog-close" type="button" onClick={() => setActive(null)} aria-label="Close project details">×</button>
            <p className="eyebrow">PROJECT CASE STUDY</p>
            <h2 id="project-dialog-title">{active.name}</h2>
            <p className="project-dialog-summary">{active.description}</p>
            <div className="project-dialog-section">
              <p className="project-dialog-label">PROJECT OVERVIEW</p>
              <p>{active.description}</p>
            </div>
            <div className="project-dialog-section">
              <p className="project-dialog-label">PROJECT CATEGORY</p>
              <div className="project-tags"><span>{active.category}</span></div>
            </div>
            <a className="project-dialog-live-link" href={active.href} target="_blank" rel="noopener noreferrer">Visit Live Site <span aria-hidden="true">↗</span></a>
          </section>
        </div>
      )}
    </>
  );
}
