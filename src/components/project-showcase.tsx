"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, MessageSquareText, X, ZoomIn } from "lucide-react";
import { projects, type InquiryField } from "@/data/portfolio";

const DEFAULT_PROJECT_IMAGE = "/images/projects/project-placeholder.svg";

function getProjectImages(project: (typeof projects)[number]) {
  const images = project.images?.length ? project.images : project.image ? [project.image] : [];
  return images.length ? images : [DEFAULT_PROJECT_IMAGE];
}

type Project = (typeof projects)[number];
type InquiryMode = "meeting" | "contact";

function DateTimeField({ field }: { field: InquiryField }) {
  const isDate = field.type === "date";
  const formatHint = isDate ? "DD/MM/YYYY" : "HH:MM (24-hour)";
  const placeholder = isDate ? "DD/MM/YYYY" : "HH:MM";
  const pickerRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);

  const openPicker = () => {
    const picker = pickerRef.current;
    if (!picker) return;
    try {
      picker.showPicker?.();
    } catch {
      picker.focus();
    }
  };

  const handlePickerChange = (nextValue: string) => {
    if (!nextValue) {
      setValue("");
      return;
    }
    if (isDate) {
      const [year, month, day] = nextValue.split("-");
      setValue(\`\${day}/\${month}/\${year}\`);
    } else {
      setValue(nextValue);
    }
  };

  const handleTextChange = (nextValue: string) => {
    setValue(nextValue);
    if (isDate) {
      const match = nextValue.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
      if (match) {
        const [, day, month, year] = match;
        const candidate = new Date(Number(year), Number(month) - 1, Number(day));
        if (candidate.getFullYear() === Number(year) && candidate.getMonth() === Number(month) - 1 && candidate.getDate() === Number(day)) {
          if (pickerRef.current) pickerRef.current.value = \`\${year}-\${month}-\${day}\`;
        }
      } else if (pickerRef.current) {
        pickerRef.current.value = "";
      }
    } else {
      const match = nextValue.match(/^([01]\d|2[0-3]):([0-5]\d)$/);
      if (pickerRef.current) pickerRef.current.value = match ? nextValue : "";
    }
  };

  const active = focused || value.length > 0;

  return (
    <div className="relative mt-2">
      <input
        id={field.name}
        name={field.name}
        type="text"
        inputMode={isDate ? "numeric" : "decimal"}
        autoComplete="off"
        required={field.required}
        value={value}
        placeholder={active ? placeholder : ""}
        maxLength={isDate ? 10 : 5}
        pattern={isDate ? "(0[1-9]|[12][0-9]|3[01])/(0[1-9]|1[0-2])/[0-9]{4}" : "([01][0-9]|2[0-3]):[0-5][0-9]"}
        title={isDate ? "Use DD/MM/YYYY format" : "Use 24-hour HH:MM format"}
        onChange={(event) => handleTextChange(event.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onClick={openPicker}
        aria-describedby={\`\${field.name}-format-hint\`}
        className="h-12 w-full rounded-xl border border-navy/15 bg-white px-4 pr-12 text-sm font-medium text-navy shadow-sm outline-none transition-all placeholder:text-slate/55 hover:border-navy/30 focus:border-teal focus:ring-4 focus:ring-teal/10"
      />
      <label
        htmlFor={field.name}
        className={\`pointer-events-none absolute left-3 z-10 bg-white px-1 text-xs font-semibold text-navy transition-all \${active ? "-top-2.5" : "top-3.5"}\`}
      >
        {field.label}
        {field.required ? <span className="ml-1 text-coral">*</span> : null}
        {active ? <span className="ml-2 font-medium text-teal">{formatHint} · type or select</span> : null}
      </label>
      <button
        type="button"
        onClick={openPicker}
        aria-label={isDate ? "Open date picker" : "Open time picker"}
        className="absolute right-2 top-1/2 z-10 flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate transition hover:bg-teal/10 hover:text-navy focus-visible:outline-2 focus-visible:outline-teal"
      >
        {isDate ? <CalendarDays className="size-4" /> : <span className="text-xs font-semibold">24h</span>}
      </button>
      <input
        ref={pickerRef}
        type={field.type}
        tabIndex={-1}
        aria-hidden="true"
        value={isDate
          ? (() => {
              const match = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
              return match ? \`\${match[3]}-\${match[2]}-\${match[1]}\` : "";
            })()
          : /^([01]\d|2[0-3]):([0-5]\d)$/.test(value) ? value : ""}
        onChange={(event) => handlePickerChange(event.target.value)}
        className="pointer-events-none absolute size-px opacity-0"
      />
      <span id={\`\${field.name}-format-hint\`} className="sr-only">
        Enter {isDate ? "a date as day, month, year" : "a time in 24-hour hours and minutes"} or use the picker.
      </span>
    </div>
  );
}

function InquiryForm({ fields, submitLabel }: { fields: InquiryField[]; submitLabel: string }) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
  };

  const renderField = (field: InquiryField) => {
    if (field.type === "date" || field.type === "time") return <DateTimeField field={field} />;

    const common = {
      id: field.name,
      name: field.name,
      required: field.required,
      placeholder: field.placeholder,
      className: `mt-2 h-12 w-full min-w-0 rounded-xl border border-navy/15 bg-white px-4 text-sm text-navy shadow-sm outline-none transition-all placeholder:text-slate/55 hover:border-navy/30 focus:border-teal focus:ring-4 focus:ring-teal/10 ${field.type === "date" || field.type === "time" ? "cursor-pointer font-medium [color-scheme:light] [&::-webkit-calendar-picker-indicator]:ml-2 [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:rounded-md [&::-webkit-calendar-picker-indicator]:p-1 [&::-webkit-calendar-picker-indicator]:transition [&::-webkit-calendar-picker-indicator]:hover:bg-teal/10" : ""}`,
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
            {field.type === "date" || field.type === "time" ? renderField(field) : <><label htmlFor={field.name} className="text-xs font-semibold text-navy">{field.label}{field.required ? <span className="ml-1 text-coral">*</span> : null}</label>{renderField(field)}</>}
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
          {project.inquiry ? (
            <button type="button" onClick={onInquiry} aria-label={`Discuss ${project.title}`} className="inline-flex size-11 items-center justify-center rounded-full bg-teal text-navy shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              <ArrowUpRight className="size-5" />
            </button>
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
  const [activeDialog, setActiveDialog] = useState<"preview" | "inquiry" | null>(null);
  const [inquiryMode, setInquiryMode] = useState<InquiryMode>("meeting");
  const activeProject = activeIndex === null ? null : projects[activeIndex];
  const activeImages = activeProject ? getProjectImages(activeProject) : [];
  const inquiry = activeProject?.inquiry;

  const openPreview = (projectIndex: number) => {
    setActiveIndex(projectIndex);
    setActiveImageIndex(0);
    setInquiryMode(null);
    setActiveDialog("preview");
  };

  const openInquiry = (projectIndex: number) => {
    setActiveIndex(projectIndex);
    setInquiryMode("meeting");
    setActiveDialog("inquiry");
  };

  const closeDialog = () => {
    setActiveDialog(null);
    setInquiryMode(null);
  };

  const switchToInquiry = () => {
    setActiveDialog("inquiry");
    setInquiryMode("meeting");
  };

  const showPreviousImage = () => setActiveImageIndex((current) => (current - 1 + activeImages.length) % activeImages.length);
  const showNextImage = () => setActiveImageIndex((current) => (current + 1) % activeImages.length);

  useEffect(() => {
    if (activeDialog === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeDialog();
      if (activeDialog === "preview" && activeImages.length > 1 && event.key === "ArrowRight") showNextImage();
      if (activeDialog === "preview" && activeImages.length > 1 && event.key === "ArrowLeft") showPreviousImage();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeDialog, activeIndex, activeImageIndex, activeImages.length]);

  return (
    <>
      <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} onZoom={() => openPreview(index)} onInquiry={() => openInquiry(index)} />
        ))}
      </div>

      {activeDialog === "preview" && activeProject && activeIndex !== null ? (
        <div role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeDialog(); }} className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/75 p-3 backdrop-blur-sm sm:p-6">
          <section role="dialog" aria-modal="true" aria-labelledby="project-preview-title" className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/20 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-navy/10 px-5 py-4 sm:px-7">
              <div><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-teal">Project preview</p><h2 id="project-preview-title" className="mt-1 text-lg font-semibold text-navy">{activeProject.title}</h2></div>
              <button type="button" onClick={closeDialog} aria-label="Close project preview" className="flex size-10 items-center justify-center rounded-full bg-off-white text-navy transition-colors hover:bg-teal/15 focus-visible:outline-2 focus-visible:outline-teal"><X className="size-5" /></button>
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
                  <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-teal/20 bg-off-white p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                    <div><p className="text-sm font-semibold text-navy">Have a project in mind?</p><p className="mt-1 text-xs leading-5 text-slate">Let’s discuss how a solution like this could support your business.</p></div>
                    <button type="button" onClick={switchToInquiry} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-navy px-4 py-3 text-xs font-semibold text-white transition hover:bg-teal hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal">Discuss a project <ArrowUpRight className="size-4" /></button>
                  </div>
                ) : null}
              </div>
            </div>
          </section>
        </div>
      ) : null}

      {activeDialog === "inquiry" && activeProject && inquiry ? (
        <div role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeDialog(); }} className="fixed inset-0 z-[110] flex items-center justify-center bg-navy/80 p-3 backdrop-blur-md sm:p-6">
          <section role="dialog" aria-modal="true" aria-labelledby="project-inquiry-title" className="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-[1.75rem] border border-white/20 bg-white shadow-2xl">
            <div className="relative overflow-hidden bg-navy px-5 py-6 text-white sm:px-8 sm:py-8">
              <div className="pointer-events-none absolute -right-12 -top-16 size-48 rounded-full border-[24px] border-teal/15" />
              <div className="pointer-events-none absolute -bottom-24 right-24 size-44 rounded-full bg-coral/15 blur-2xl" />
              <div className="relative flex items-start justify-between gap-4">
                <div><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-teal">Start a conversation · {activeProject.title}</p><h2 id="project-inquiry-title" className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{inquiry.title}</h2><p className="mt-2 max-w-lg text-sm leading-6 text-white/70">{inquiry.description}</p></div>
                <button type="button" onClick={closeDialog} aria-label="Close inquiry dialog" className="relative flex size-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-teal"><X className="size-5" /></button>
              </div>
              <div className="relative mt-5 h-1 w-16 rounded-full bg-coral" />
            </div>
            <div className="overflow-y-auto p-5 sm:p-8">
              <div className="grid gap-3 sm:grid-cols-2">
                <button type="button" onClick={() => setInquiryMode("meeting")} aria-expanded={inquiryMode === "meeting"} className={`group relative overflow-hidden rounded-2xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${inquiryMode === "meeting" ? "border-teal bg-teal/10 shadow-md shadow-teal/10" : "border-navy/10 bg-white hover:border-teal/60"}`}>
                  <span className="flex size-11 items-center justify-center rounded-xl bg-navy text-teal transition group-hover:bg-teal group-hover:text-navy"><CalendarDays className="size-5" /></span>
                  <span className="mt-4 flex items-center justify-between gap-2 text-sm font-semibold text-navy">Schedule a Meeting <ArrowUpRight className="size-4 text-teal" /></span>
                  <span className="mt-1 block text-xs leading-5 text-slate">Choose a preferred date and time.</span>
                  {inquiryMode === "meeting" ? <span className="absolute right-3 top-3 size-2 rounded-full bg-teal ring-4 ring-teal/15" /> : null}
                </button>
                <button type="button" onClick={() => setInquiryMode("contact")} aria-expanded={inquiryMode === "contact"} className={`group relative overflow-hidden rounded-2xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${inquiryMode === "contact" ? "border-teal bg-teal/10 shadow-md shadow-teal/10" : "border-navy/10 bg-white hover:border-teal/60"}`}>
                  <span className="flex size-11 items-center justify-center rounded-xl bg-navy text-coral transition group-hover:bg-coral group-hover:text-navy"><MessageSquareText className="size-5" /></span>
                  <span className="mt-4 flex items-center justify-between gap-2 text-sm font-semibold text-navy">Contact Us <ArrowUpRight className="size-4 text-coral" /></span>
                  <span className="mt-1 block text-xs leading-5 text-slate">Tell me about your business requirements.</span>
                  {inquiryMode === "contact" ? <span className="absolute right-3 top-3 size-2 rounded-full bg-teal ring-4 ring-teal/15" /> : null}
                </button>
              </div>
              {inquiryMode ? (
                <div className="mt-5 rounded-2xl border border-navy/10 bg-off-white/70 p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-3"><div><p className="text-[10px] font-bold uppercase tracking-[0.15em] text-teal">{inquiryMode === "meeting" ? "Meeting request" : "Project inquiry"}</p><h3 className="mt-1 text-lg font-semibold text-navy">{inquiryMode === "meeting" ? inquiry.scheduleMeeting.title : inquiry.contactUs.title}</h3><p className="mt-1 text-xs leading-5 text-slate">{inquiryMode === "meeting" ? inquiry.scheduleMeeting.description : inquiry.contactUs.description}</p></div><span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-slate">{activeProject.title}</span></div>
                  {inquiryMode === "meeting" ? <InquiryForm fields={inquiry.scheduleMeeting.fields} submitLabel={inquiry.scheduleMeeting.submitLabel} /> : <InquiryForm fields={inquiry.contactUs.fields} submitLabel={inquiry.contactUs.submitLabel} />}
                </div>
              ) : null}
            </div>
          </section>
        </div>
      ) : null}
    </>
  );
}
