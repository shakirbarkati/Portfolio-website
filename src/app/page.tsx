import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  Code2,
  Database,
  Github,
  Linkedin,
  MessageCircle,
  PackageCheck,
  Workflow,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site-header";
import {
  faqs,
  process,
  projects,
  serviceHighlights,
  services,
  technologies,
  workingPrinciples,
} from "@/data/portfolio";

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-slate">
      <span className="h-px w-8 bg-coral" />
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <main id="home" className="overflow-hidden bg-off-white text-navy">
      <SiteHeader />

      <section className="relative isolate">
        <div className="pointer-events-none absolute -right-40 top-0 -z-10 size-[560px] rounded-full bg-teal/10 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-10 lg:py-28">
          <div className="relative z-10">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-teal/40 bg-white/80 px-4 py-2 text-[11px] font-semibold text-navy shadow-sm shadow-navy/5">
              <span className="size-2 rounded-full bg-teal" />
              Independent Web Developer & Business Solutions Partner
            </div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-teal">
              Think. Design. Develop.
            </p>
            <h1 className="max-w-3xl text-[clamp(2.8rem,6.2vw,5.5rem)] font-semibold leading-[1.04] tracking-[-0.06em]">
              Better systems for{" "}
              <span className="text-slate">better business.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-slate sm:text-lg">
              I help businesses simplify daily operations and solve practical
              problems through custom CRM systems, business dashboards and web
              applications.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-12 rounded-full px-6">
                <Link href="#contact">
                  Let&apos;s discuss your project{" "}
                  <ArrowUpRight className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-full border-navy/15 bg-white/70 px-6"
              >
                <Link href="#projects">
                  Explore my work <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
            <div className="mt-11 flex flex-wrap gap-x-7 gap-y-3 border-t border-navy/10 pt-6 text-xs font-medium text-slate">
              <span className="flex items-center gap-2">
                <Check className="size-4 text-teal" /> Business-first thinking
              </span>
              <span className="flex items-center gap-2">
                <Check className="size-4 text-teal" /> Clear communication
              </span>
              <span className="flex items-center gap-2">
                <Check className="size-4 text-teal" /> Practical solutions
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
            <div className="absolute -left-7 top-12 size-24 rounded-full border border-coral/35" />
            <div className="absolute -bottom-8 -right-5 size-40 rounded-full bg-teal/15 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-navy/10 bg-white p-3 shadow-[0_35px_100px_-48px_rgba(20,33,61,0.38)] sm:p-5">
              <div className="flex items-center justify-between border-b border-navy/10 px-3 pb-4 pt-2">
                <div>
                  <p className="text-xs font-bold">A clearer way to work</p>
                  <p className="mt-1 text-[10px] text-slate">
                    Digital tools shaped around your business
                  </p>
                </div>
                <span className="rounded-full bg-teal/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wide text-teal">
                  Workflow preview
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 p-2 pt-5 sm:gap-4 sm:p-3">
                <div className="rounded-2xl bg-off-white p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-slate">
                      Customers
                    </span>
                    <span className="flex size-8 items-center justify-center rounded-xl bg-teal/15 text-teal">
                      <Database className="size-4" />
                    </span>
                  </div>
                  <div className="mt-5 h-2 w-3/4 rounded-full bg-navy/15" />
                  <div className="mt-2 h-2 w-1/2 rounded-full bg-navy/8" />
                </div>
                <div className="rounded-2xl bg-off-white p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-slate">
                      Operations
                    </span>
                    <span className="flex size-8 items-center justify-center rounded-xl bg-coral/15 text-coral">
                      <Workflow className="size-4" />
                    </span>
                  </div>
                  <div className="mt-5 h-2 w-2/3 rounded-full bg-navy/15" />
                  <div className="mt-2 h-2 w-1/2 rounded-full bg-navy/8" />
                </div>
                <div className="col-span-2 rounded-2xl border border-navy/10 p-4 sm:p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold">Business overview</p>
                      <p className="mt-1 text-[10px] text-slate">
                        Information organised for useful decisions
                      </p>
                    </div>
                    <BarChart3 className="size-5 text-teal" />
                  </div>
                  <div className="mt-7 flex h-28 items-end gap-2 sm:gap-3">
                    {[34, 52, 43, 68, 56, 82, 65, 92, 73, 100, 78, 88].map(
                      (height, index) => (
                        <div
                          key={index}
                          className="flex h-full flex-1 items-end"
                        >
                          <div
                            className={`w-full rounded-t-md ${index === 9 ? "bg-coral" : index % 3 === 0 ? "bg-teal" : "bg-navy/15"}`}
                            style={{ height: `${height}%` }}
                          />
                        </div>
                      ),
                    )}
                  </div>
                  <div className="mt-3 flex justify-between text-[9px] text-slate">
                    <span>Connected workflows</span>
                    <span>Clearer insights</span>
                  </div>
                </div>
                <div className="col-span-2 flex items-center gap-3 rounded-2xl bg-navy p-4 text-white sm:p-5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-teal text-navy">
                    <PackageCheck className="size-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold">
                      Built for the way you work
                    </p>
                    <p className="mt-1 text-[10px] leading-5 text-white/60">
                      Less friction in everyday business operations.
                    </p>
                  </div>
                  <ArrowUpRight className="size-5 shrink-0 text-teal" />
                </div>
              </div>
              <p className="px-3 pb-2 pt-1 text-center text-[9px] tracking-wide text-slate/75">
                Illustrative interface · not a live product dashboard
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-navy/8 bg-white py-7">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-5 text-center sm:px-8 lg:justify-between lg:px-10">
          {serviceHighlights.map((item) => (
            <span
              key={item}
              className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      <section id="services" className="scroll-mt-24 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <SectionEyebrow>Services</SectionEyebrow>
              <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">
                Technology that solves real business problems.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate lg:justify-self-end">
              You do not need software for the sake of software. You need a
              reliable solution that makes work clearer, simpler or more
              manageable. We start with that outcome.
            </p>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.number}
                  className={`group rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/5 sm:p-7 ${index === 0 || index === 1 ? "border-teal/30 bg-[#F4FCFA]" : "border-navy/10 bg-off-white"}`}
                >
                  <div className="flex items-start justify-between">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-white text-navy shadow-sm shadow-navy/5">
                      <Icon className="size-5" />
                    </span>
                    <span className="text-[10px] font-bold tracking-[0.18em] text-slate/60">
                      {service.number}
                    </span>
                  </div>
                  <h3 className="mt-7 text-xl font-semibold tracking-tight">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate">
                    {service.description}
                  </p>
                  <ul className="mt-6 space-y-2.5 border-t border-navy/10 pt-5">
                    {service.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2 text-xs leading-5 text-slate"
                      >
                        <Check className="mt-0.5 size-3.5 shrink-0 text-teal" />
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="projects"
        className="scroll-mt-24 bg-off-white py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <SectionEyebrow>Featured work</SectionEyebrow>
              <h2 className="text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">
                Selected work across business systems and websites.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-slate">
              A selection of websites and business software projects. Some
              client dashboards are shown through screenshots because their live
              systems are private.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => {
              const Icon = project.icon;
              return (
                <article
                  key={project.id}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-navy/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/5"
                >
                  <div className="relative flex min-h-52 items-center justify-center overflow-hidden bg-navy p-6 text-white">
                    {project.images?.length ? (
                      <div className="grid w-full grid-cols-2 gap-2">
                        {project.images.slice(0, 2).map((imagePath) => (
                          <div
                            key={imagePath}
                            className="relative aspect-[4/3] overflow-hidden rounded-xl bg-white/10"
                          >
                            <Image
                              src={imagePath}
                              alt={`${project.title} dashboard screenshot`}
                              fill
                              sizes="(max-width: 768px) 90vw, 30vw"
                              className="object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-4 text-center">
                        <span className="flex size-16 items-center justify-center rounded-2xl bg-teal text-navy">
                          <Icon className="size-8" />
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70">
                          {project.category}
                        </span>
                        {project.previewNote ? (
                          <span className="max-w-xs text-xs leading-5 text-white/55">
                            {project.previewNote}
                          </span>
                        ) : null}
                      </div>
                    )}
                    <span className="absolute right-4 top-4 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-semibold text-white/80">
                      {project.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-semibold tracking-tight">
                      {project.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-7 text-slate">
                      {project.description}
                    </p>
                    {project.technologies?.length ? (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="rounded-full bg-off-white px-3 py-1.5 text-[10px] font-medium text-slate"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    ) : null}
                    <div className="mt-6 flex flex-wrap gap-3 border-t border-navy/10 pt-5">
                      {project.url ? (
                        <Link
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy transition-colors hover:text-teal"
                        >
                          Visit project <ArrowUpRight className="size-3.5" />
                        </Link>
                      ) : null}
                      {project.sourceUrl ? (
                        <Link
                          href={project.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate transition-colors hover:text-teal"
                        >
                          <Github className="size-3.5" /> Source code
                        </Link>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mt-6 text-xs leading-6 text-slate">
            Dashboard screenshots can be added in{" "}
            <code>public/images/projects/</code>, then their paths can be
            entered in <code>src/data/portfolio.ts</code>. Do not add
            confidential client information to public screenshots.
          </p>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20 lg:px-10">
          <div>
            <SectionEyebrow>About Shakir</SectionEyebrow>
            <h2 className="max-w-md text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">
              Your technology partner, not just a developer.
            </h2>
            <div className="mt-8 flex items-center gap-4">
              <div className="relative size-16 overflow-hidden rounded-2xl ring-2 ring-teal/20">
                <Image
                  src="/images/shakirbarkati.jpg"
                  alt="Portrait of Shakir Barkati"
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-sm font-bold"> Shakir Barkati</p>
                <p className="mt-1 text-xs text-slate">
                  Independent Web Developer
                </p>
              </div>
            </div>
          </div>
          <div className="max-w-3xl">
            <p className="text-lg leading-9 text-navy/85">
              I help business owners turn operational challenges into useful
              digital tools. My focus is to understand the work behind the
              request, then build a solution that is practical for the people
              who will use it.
            </p>
            <p className="mt-5 text-sm leading-8 text-slate">
              Whether the need is a customer management system, an internal
              dashboard, a business website or a custom workflow, I believe good
              development begins with listening, clear planning and honest
              communication. I aim to be a dependable partner throughout the
              project — from understanding the requirement to testing and
              handover.
            </p>
            <div className="mt-9">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate">
                Technologies I work with
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  "Next.js",
                  "React",
                  "TypeScript",
                  "JavaScript",
                  "Tailwind CSS",
                  "MUI",
                  "Node.js",
                  "MongoDB",
                  "WordPress",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-navy/10 bg-off-white px-4 py-2 text-xs font-medium text-slate"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-off-white p-5">
                <Code2 className="size-5 text-teal" />
                <p className="mt-4 text-sm font-semibold">
                  Practical development
                </p>
                <p className="mt-2 text-xs leading-6 text-slate">
                  Build around the actual requirement, not unnecessary
                  complexity.
                </p>
              </div>
              <div className="rounded-2xl bg-off-white p-5">
                <MessageCircle className="size-5 text-coral" />
                <p className="mt-4 text-sm font-semibold">
                  Clear collaboration
                </p>
                <p className="mt-2 text-xs leading-6 text-slate">
                  Keep expectations, progress and decisions understandable.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy py-20 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <SectionEyebrow>Why work with me</SectionEyebrow>
            <h2 className="text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">
              A thoughtful approach to your business needs.
            </h2>
            <p className="mt-5 text-sm leading-7 text-white/60">
              The goal is not to add more technology. It is to make the right
              work easier to manage.
            </p>
          </div>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {workingPrinciples.map((principle, index) => (
              <div
                key={principle.title}
                className="border-t border-white/20 pt-6"
              >
                <span className="text-xs font-bold tracking-[0.18em] text-teal">
                  0{index + 1}
                </span>
                <h3 className="mt-6 text-lg font-semibold">
                  {principle.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/60">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="process"
        className="scroll-mt-24 bg-off-white py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <SectionEyebrow>Development process</SectionEyebrow>
            <h2 className="text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">
              From first conversation to a useful solution.
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate">
              A structured process helps keep the project clear, collaborative
              and focused on the agreed outcome.
            </p>
          </div>
          <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {process.map((step) => (
              <div
                key={step.number}
                className="relative border-t border-navy/15 pt-6"
              >
                <span className="text-xs font-bold tracking-[0.18em] text-teal">
                  {step.number}
                </span>
                <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20 lg:px-10">
          <div>
            <SectionEyebrow>FAQs</SectionEyebrow>
            <h2 className="text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl">
              A few things you may want to know.
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate">
              Still have a question? Get in touch and tell me a little about
              your project.
            </p>
          </div>
          <div className="divide-y divide-navy/10 border-y border-navy/10">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-sm font-semibold marker:hidden [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-off-white text-teal transition-transform group-open:rotate-45">
                    <span className="text-lg leading-none">+</span>
                  </span>
                </summary>
                <p className="max-w-2xl pt-4 pr-10 text-sm leading-7 text-slate">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="scroll-mt-24 px-5 pb-20 sm:px-8 sm:pb-28 lg:px-10"
      >
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-teal px-6 py-14 text-navy sm:px-12 sm:py-16 lg:px-16">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-2xl">
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-navy/65">
                Have a business challenge?
              </p>
              <h2 className="text-3xl font-semibold leading-tight tracking-[-0.05em] sm:text-5xl">
                Let&apos;s make your next idea useful.
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-navy/75">
                Tell me what you are trying to improve, what is getting in the
                way and what a better outcome would look like. We can start with
                a conversation.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Button
                asChild
                size="lg"
                className="h-12 rounded-full bg-navy px-6 text-white hover:bg-navy/90"
              >
                <Link
                  href="https://linkedin.com/in/shakir-barkati-27331427b"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Connect on LinkedIn <ArrowUpRight className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-full border-navy/25 bg-white/40 px-6"
              >
                <Link
                  href="https://github.com/shakirbarkati"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Explore GitHub <Github className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-navy/10 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-9 sm:px-8 lg:px-10">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
            <div>
              <Link href="#home" className="inline-flex items-center gap-3">
                <span className="relative size-10 overflow-hidden rounded-xl">
                  <Image
                    src="/images/shakirbarkati.jpg"
                    alt=""
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </span>
                <span className="text-sm font-bold">Shakir Barkati</span>
              </Link>
              <p className="mt-4 text-xs font-semibold text-teal">
                Think. Design. Develop.
              </p>
              <p className="mt-2 max-w-xs text-xs leading-6 text-slate">
                Custom CRM | Business Dashboards | Web Applications
              </p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-navy">
                Explore
              </p>
              <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3 text-xs text-slate">
                <Link href="#services" className="hover:text-teal">
                  Services
                </Link>
                <Link href="#projects" className="hover:text-teal">
                  Projects
                </Link>
                <Link href="#about" className="hover:text-teal">
                  About
                </Link>
                <Link href="#process" className="hover:text-teal">
                  Process
                </Link>
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-navy">
                Connect
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  aria-label="LinkedIn"
                  href="https://linkedin.com/in/shakir-barkati-27331427b"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex size-9 items-center justify-center rounded-full bg-off-white text-slate transition-colors hover:bg-teal/15 hover:text-navy"
                >
                  <Linkedin className="size-4" />
                </Link>
                <Link
                  aria-label="GitHub"
                  href="https://github.com/shakirbarkati"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex size-9 items-center justify-center rounded-full bg-off-white text-slate transition-colors hover:bg-teal/15 hover:text-navy"
                >
                  <Github className="size-4" />
                </Link>
              </div>
            </div>
          </div>
          <div className="mt-8 flex flex-col gap-2 border-t border-navy/10 pt-5 text-[10px] text-slate sm:flex-row sm:items-center sm:justify-between">
            <span>
              © {new Date().getFullYear()} Shakir Barkati. All rights reserved.
            </span>
            <span>Independent Web Developer & Business Solutions Partner</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
