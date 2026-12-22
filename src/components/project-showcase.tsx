"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, X, ZoomIn } from "lucide-react";
import { projects } from "@/data/portfolio";

const DEFAULT_PROJECT_IMAGE = "/images/projects/project-placeholder.svg";

function getProjectImage(project: (typeof projects)[number]) {
  return project.image || project.images?.[0] || DEFAULT_PROJECT_IMAGE;
}

export function ProjectShowcase() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeProject = activeIndex === null ? null : projects[activeIndex];

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") setActiveIndex((current) => current === null ? null : (current + 1) % projects.length);
      if (event.key === "ArrowLeft") setActiveIndex((current) => current === null ? null : (current - 1 + projects.length) % projects.length);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex]);

  return (
    <>
      <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => (
          <article key={project.id} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-navy/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/5">
            <div className="relative aspect-[16/10] overflow-hidden bg-[#E9EEF3]">
              <img
                src={getProjectImage(project)}
                alt={`${project.title} project preview`}
                className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-[1.02]"
                loading="lazy"
                onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = DEFAULT_PROJECT_IMAGE; }}
              />
              <span className="absolute right-4 top-4 rounded-full border border-white/60 bg-white/90 px-3 py-1 text-[10px] font-semibold text-navy shadow-sm">{project.category}</span>
              <div className="absolute inset-0 flex items-center justify-center gap-3 bg-navy/65 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                <button type="button" onClick={() => setActiveIndex(index)} aria-label={`Zoom ${project.title} preview`} className="inline-flex size-11 items-center justify-center rounded-full bg-white text-navy shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal">
                  <ZoomIn className="size-5" />
                </button>
                {project.url ? (
                  <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} in a new tab`} className="inline-flex size-11 items-center justify-center rounded-full bg-teal text-navy shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                    <ExternalLink className="size-5" />
                  </a>
                ) : null}
              </div>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-slate">{project.description}</p>
              {project.technologies?.length ? (
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => <span key={technology} className="rounded-full bg-off-white px-3 py-1.5 text-[10px] font-medium text-slate">{technology}</span>)}
                </div>
              ) : null}
              <div className="mt-6 flex flex-wrap gap-3 border-t border-navy/10 pt-5">
                {project.url ? <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy transition-colors hover:text-teal">Visit project <ArrowUpRight className="size-3.5" /></a> : null}
                {project.sourceUrl ? <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate transition-colors hover:text-teal">Source code <ArrowUpRight className="size-3.5" /></a> : null}
              </div>
            </div>
          </article>
        ))}
      </div>

      {activeProject && activeIndex !== null ? (
        <div
          role="presentation"
          onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveIndex(null); }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/75 p-3 backdrop-blur-sm sm:p-6"
        >
          <section role="dialog" aria-modal="true" aria-labelledby="project-dialog-title" className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/20 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-navy/10 px-5 py-4 sm:px-7">
              <div><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-teal">Project preview</p><h2 id="project-dialog-title" className="mt-1 text-lg font-semibold text-navy">{activeProject.title}</h2></div>
              <button type="button" onClick={() => setActiveIndex(null)} aria-label="Close project preview" className="flex size-10 items-center justify-center rounded-full bg-off-white text-navy transition-colors hover:bg-teal/15 focus-visible:outline-2 focus-visible:outline-teal"><X className="size-5" /></button>
            </div>
            <div className="overflow-y-auto">
              <div className="flex min-h-[220px] items-center justify-center bg-[#E9EEF3] p-4 sm:min-h-[360px] sm:p-7">
                <img src={getProjectImage(activeProject)} alt={`${activeProject.title} full project preview`} className="max-h-[52vh] w-full object-contain" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = DEFAULT_PROJECT_IMAGE; }} />
              </div>
              <div className="p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3"><span className="rounded-full bg-teal/10 px-3 py-1.5 text-[10px] font-bold text-teal">{activeProject.category}</span><span className="text-xs text-slate">{activeIndex + 1} / {projects.length}</span></div>
                <p className="mt-4 text-sm leading-7 text-slate">{activeProject.description}</p>
                {activeProject.technologies?.length ? <div className="mt-5 flex flex-wrap gap-2">{activeProject.technologies.map((technology) => <span key={technology} className="rounded-full bg-off-white px-3 py-1.5 text-[10px] font-medium text-slate">{technology}</span>)}</div> : null}
                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-navy/10 pt-5">
                  {activeProject.url ? <a href={activeProject.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-semibold text-navy hover:text-teal">Visit project <ArrowUpRight className="size-4" /></a> : null}
                  {activeProject.sourceUrl ? <a href={activeProject.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-semibold text-slate hover:text-teal">Source code <ArrowUpRight className="size-4" /></a> : null}
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-navy/10 bg-white px-4 py-3 sm:px-7">
              <button type="button" onClick={() => setActiveIndex((activeIndex - 1 + projects.length) % projects.length)} className="inline-flex items-center gap-2 rounded-full border border-navy/10 px-4 py-2.5 text-xs font-semibold text-navy hover:border-teal hover:bg-teal/5"><ArrowLeft className="size-4" /> Previous</button>
              <button type="button" onClick={() => setActiveIndex((activeIndex + 1) % projects.length)} className="inline-flex items-center gap-2 rounded-full bg-navy px-4 py-2.5 text-xs font-semibold text-white hover:bg-navy/90">Next <ArrowRight className="size-4" /></button>
            </div>
          </section>
        </div>
      ) : null}
    </>
  );
}
