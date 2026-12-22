"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, ExternalLink, MessageSquareText, X, ZoomIn } from "lucide-react";
import { projects, type InquiryField } from "@/data/portfolio";

const DEFAULT_PROJECT_IMAGE = "/images/projects/project-placeholder.svg";

function getProjectImages(project: (typeof projects)[number]) {
  const images = project.images?.length ? project.images : project.image ? [project.image] : [];
  return images.length ? images : [DEFAULT_PROJECT_IMAGE];
}

type Project = (typeof projects)[number];
type InquiryMode = "meeting" | "contact";

function InquiryForm({ fields, submitLabel }: { fields: InquiryField[]; submitLabel: string }) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
  };

  const renderField = (field: InquiryField) => {
    const common = {
      id: field.name,
      name: field.name,
      required: field.required,
      placeholder: field.placeholder,
      className: "mt-2 w-full rounded-xl border border-navy/15 bg-white px-3.5 py-3 text-sm text-navy outline-none transition placeholder:text-slate/60 focus:border-teal focus:ring-2 focus:ring-teal/20",
    };

    if (field.type === "textarea") {
      return <textarea {...common} rows={3} />;
    }
    if (field.type === "select") {
      return (
        <select {...common} defaultValue="">
          <option value="" disabled>Select an option</option>
          {field.options?.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
      );
    }
    return <input {...common} type={field.type} />;
  };

  return (
    <form onSubmit={handleSubmit} className="mt-5 space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name} className={field.type === "textarea" ? "sm:col-span-2" : ""}>
            <label htmlFor={field.name} className="text-xs font-semibold text-navy">
              {field.label}{field.required ? <span className="ml-1 text-coral">*</span> : null}
            </label>
            {renderField(field)}
          </div>
        ))}
      </div>
      <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-teal hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal sm:w-auto">
        {submitLabel} <ArrowUpRight className="size-4" />
      </button>
      <p className="text-[11px] leading-5 text-slate">Frontend preview only. Your details are not sent or stored.</p>
    </form>
  );
}

function ProjectCard({ project, onZoom, onInquiry }: { project: Project; onZoom: () => void; onInquiry: () => void }) {
  const images = getProjectImages(project);
  const [imageIndex, setImageIndex] = useState(0);
  const hasMultipleImages = images.length > 1;

  const previousImage = () => setImageIndex((current) => (current - 1 + images.length) % images.length);
  const nextImage = () => setImageIndex((current) => (current + 1) % images.length);

  useEffect(() => {
    if (!hasMultipleImages) return;
    const interval = window.setInterval(() => setImageIndex((current) => (current + 1) % images.length), 4000);
    return () => window.clearInterval(interval);
  }, [hasMultipleImages, images.length]);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-navy/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/5">
      <div className="relative aspect-[16/10] overflow-hidden bg-[#E9EEF3]">
        <img
          key={images[imageIndex]}
          src={images[imageIndex]}
          alt={`${project.title} project preview ${imageIndex + 1}`}
          className="h-full w-full object-contain p-3"
          loading="lazy"
          onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = DEFAULT_PROJECT_IMAGE; }}
        />
        <span className="absolute right-4 top-4 rounded-full border border-white/60 bg-white/90 px-3 py-1 text-[10px] font-semibold text-navy shadow-sm">{project.category}</span>
        <div className="absolute inset-0 flex items-center justify-center gap-3 bg-navy/65 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
          <button type="button" onClick={onZoom} aria-label={`Zoom ${project.title} preview`} className="inline-flex size-11 items-center justify-center rounded-full bg-white text-navy shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal">
            <ZoomIn className="size-5" />
          </button>
          {project.url ? (
            <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} in a new tab`} className="inline-flex size-11 items-center justify-center rounded-full bg-teal text-navy shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              <ExternalLink className="size-5" />
            </a>
          ) : null}
        </div>
        {hasMultipleImages ? (
          <>
            <button type="button" onClick={previousImage} aria-label={`Previous ${project.title} image`} className="absolute left-3 top-1/2 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-navy shadow-md transition hover:bg-teal focus-visible:outline-2 focus-visible:outline-teal"><ArrowLeft className="size-4" /></button>
            <button type="button" onClick={nextImage} aria-label={`Next ${project.title} image`} className="absolute right-3 top-1/2 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-navy shadow-md transition hover:bg-teal focus-visible:outline-2 focus-visible:outline-teal"><ArrowRight className="size-4" /></button>
          </>
        ) : null}
      </div>
      {hasMultipleImages ? (
        <div className="flex gap-2 overflow-x-auto border-b border-navy/5 px-4 py-2" aria-label={`${project.title} image thumbnails`}>
          {images.map((image, index) => (
            <button key={image + index} type="button" onClick={() => setImageIndex(index)} aria-label={`Show ${project.title} image ${index + 1}`} aria-current={imageIndex === index ? "true" : undefined} className={`h-12 w-20 shrink-0 overflow-hidden rounded-md border-2 bg-[#E9EEF3] p-1 transition ${imageIndex === index ? "border-teal" : "border-transparent opacity-70 hover:opacity-100"}`}>
              <img src={image} alt="" className="h-full w-full object-contain" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = DEFAULT_PROJECT_IMAGE; }} />
            </button>
          ))}
        </div>
      ) : null}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-7 text-slate">{project.description}</p>
        {project.technologies?.length ? (
          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((technology) => <span key={technology} className="rounded-full bg-off-white px-3 py-1.5 text-[10px] font-medium text-slate">{technology}</span>)}
          </div>
        ) : null}
        <div className="mt-6 flex flex-wrap gap-3 border-t border-navy/10 pt-5">
          {project.inquiry ? (
            <button type="button" onClick={onInquiry} className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy transition-colors hover:text-teal">Discuss this project <ArrowUpRight className="size-3.5" /></button>
          ) : project.url ? (
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy transition-colors hover:text-teal">Visit project <ArrowUpRight className="size-3.5" /></a>
          ) : null}
          {project.sourceUrl ? <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate transition-colors hover:text-teal">Source code <ArrowUpRight className="size-3.5" /></a> : null}
        </div>
      </div>
    </article>
  );
}

export function ProjectShowcase() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [inquiryMode, setInquiryMode] = useState<InquiryMode | null>(null);
  const activeProject = activeIndex === null ? null : projects[activeIndex];
  const activeImages = activeProject ? getProjectImages(activeProject) : [];
  const inquiry = activeProject?.inquiry;

  const openPreview = (projectIndex: number) => {
    setActiveIndex(projectIndex);
    setActiveImageIndex(0);
    setInquiryMode(null);
  };

  const openInquiry = (projectIndex: number) => {
    setActiveIndex(projectIndex);
    setActiveImageIndex(0);
    setInquiryMode(null);
  };

  const closeDialog = () => {
    setActiveIndex(null);
    setInquiryMode(null);
  };

  const showPreviousImage = () => setActiveImageIndex((current) => (current - 1 + activeImages.length) % activeImages.length);
  const showNextImage = () => setActiveImageIndex((current) => (current + 1) % activeImages.length);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeDialog();
      if (activeImages.length > 1 && event.key === "ArrowRight") showNextImage();
      if (activeImages.length > 1 && event.key === "ArrowLeft") showPreviousImage();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, activeImageIndex, activeImages.length]);

  return (
    <>
      <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} onZoom={() => openPreview(index)} onInquiry={() => openInquiry(index)} />
        ))}
      </div>

      {activeProject && activeIndex !== null ? (
        <div
          role="presentation"
          onMouseDown={(event) => { if (event.target === event.currentTarget) closeDialog(); }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/75 p-3 backdrop-blur-sm sm:p-6"
        >
          <section role="dialog" aria-modal="true" aria-labelledby="project-dialog-title" className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/20 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-navy/10 px-5 py-4 sm:px-7">
              <div><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-teal">{inquiry ? "Project inquiry" : "Project preview"}</p><h2 id="project-dialog-title" className="mt-1 text-lg font-semibold text-navy">{inquiry?.title ?? activeProject.title}</h2></div>
              <button type="button" onClick={closeDialog} aria-label="Close project dialog" className="flex size-10 items-center justify-center rounded-full bg-off-white text-navy transition-colors hover:bg-teal/15 focus-visible:outline-2 focus-visible:outline-teal"><X className="size-5" /></button>
            </div>
            <div className="overflow-y-auto">
              <div className="relative bg-[#E9EEF3] p-4 sm:p-7">
                <div className="flex min-h-[180px] items-center justify-center sm:min-h-[300px]">
                  <img key={activeImages[activeImageIndex]} src={activeImages[activeImageIndex]} alt={`${activeProject.title} screenshot ${activeImageIndex + 1}`} className="max-h-[42vh] w-full object-contain" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = DEFAULT_PROJECT_IMAGE; }} />
                </div>
                {activeImages.length > 1 ? (
                  <>
                    <button type="button" onClick={showPreviousImage} aria-label="Previous image" className="absolute left-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-navy shadow-md transition hover:bg-teal focus-visible:outline-2 focus-visible:outline-teal sm:left-5"><ArrowLeft className="size-5" /></button>
                    <button type="button" onClick={showNextImage} aria-label="Next image" className="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-navy shadow-md transition hover:bg-teal focus-visible:outline-2 focus-visible:outline-teal sm:right-5"><ArrowRight className="size-5" /></button>
                  </>
                ) : null}
              </div>
              {activeImages.length > 1 ? (
                <div className="flex gap-3 overflow-x-auto border-b border-navy/10 px-5 py-3 sm:px-7" aria-label="Project image thumbnails">
                  {activeImages.map((image, index) => (
                    <button key={image + index} type="button" onClick={() => setActiveImageIndex(index)} aria-label={`Show image ${index + 1}`} aria-current={activeImageIndex === index ? "true" : undefined} className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 bg-[#E9EEF3] p-1 transition ${activeImageIndex === index ? "border-teal" : "border-transparent opacity-70 hover:opacity-100"}`}>
                      <img src={image} alt="" className="h-full w-full object-contain" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = DEFAULT_PROJECT_IMAGE; }} />
                    </button>
                  ))}
                </div>
              ) : null}
              <div className="p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3"><span className="rounded-full bg-teal/10 px-3 py-1.5 text-[10px] font-bold text-teal">{activeProject.category}</span>{activeImages.length > 1 ? <span className="text-xs text-slate">{activeImageIndex + 1} / {activeImages.length} images</span> : null}</div>
                <p className="mt-4 text-sm leading-7 text-slate">{activeProject.description}</p>
                {activeProject.technologies?.length ? <div className="mt-5 flex flex-wrap gap-2">{activeProject.technologies.map((technology) => <span key={technology} className="rounded-full bg-off-white px-3 py-1.5 text-[10px] font-medium text-slate">{technology}</span>)}</div> : null}
                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-navy/10 pt-5">
                  {activeProject.url ? <a href={activeProject.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-semibold text-navy hover:text-teal">View live project <ArrowUpRight className="size-4" /></a> : null}
                  {activeProject.sourceUrl ? <a href={activeProject.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-semibold text-slate hover:text-teal">Source code <ArrowUpRight className="size-4" /></a> : null}
                </div>

                {inquiry ? (
                  <div className="mt-8 border-t border-navy/10 pt-7">
                    <h3 className="text-xl font-semibold tracking-tight text-navy">{inquiry.title}</h3>
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-slate">{inquiry.description}</p>
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      <button type="button" onClick={() => setInquiryMode(inquiryMode === "meeting" ? null : "meeting")} aria-expanded={inquiryMode === "meeting"} className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${inquiryMode === "meeting" ? "border-teal bg-teal/10" : "border-navy/10 bg-white hover:border-teal/60 hover:bg-off-white"}`}>
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-navy text-white"><CalendarDays className="size-5" /></span>
                        <span><span className="block text-sm font-semibold text-navy">Schedule a Meeting</span><span className="mt-1 block text-xs leading-5 text-slate">Choose a preferred date and time.</span></span>
                      </button>
                      <button type="button" onClick={() => setInquiryMode(inquiryMode === "contact" ? null : "contact")} aria-expanded={inquiryMode === "contact"} className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${inquiryMode === "contact" ? "border-teal bg-teal/10" : "border-navy/10 bg-white hover:border-teal/60 hover:bg-off-white"}`}>
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-navy text-white"><MessageSquareText className="size-5" /></span>
                        <span><span className="block text-sm font-semibold text-navy">Contact Us</span><span className="mt-1 block text-xs leading-5 text-slate">Share a few details about your business.</span></span>
                      </button>
                    </div>
                    {inquiryMode === "meeting" ? (
                      <div className="mt-5 rounded-2xl border border-navy/10 bg-off-white/70 p-4 sm:p-5">
                        <h4 className="font-semibold text-navy">{inquiry.scheduleMeeting.title}</h4>
                        <p className="mt-1 text-xs leading-5 text-slate">{inquiry.scheduleMeeting.description}</p>
                        <InquiryForm fields={inquiry.scheduleMeeting.fields} submitLabel={inquiry.scheduleMeeting.submitLabel} />
                      </div>
                    ) : null}
                    {inquiryMode === "contact" ? (
                      <div className="mt-5 rounded-2xl border border-navy/10 bg-off-white/70 p-4 sm:p-5">
                        <h4 className="font-semibold text-navy">{inquiry.contactUs.title}</h4>
                        <p className="mt-1 text-xs leading-5 text-slate">{inquiry.contactUs.description}</p>
                        <InquiryForm fields={inquiry.contactUs.fields} submitLabel={inquiry.contactUs.submitLabel} />
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </div>
          </section>
        </div>
      ) : null}
    </>
  );
}
