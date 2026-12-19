"use client";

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
  Layers3,
  Linkedin,
  Menu,
  MessageCircle,
  MonitorSmartphone,
  PackageCheck,
  ShoppingCart,
  Workflow,
  X,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const navigation = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
];

const services = [
  {
    number: "01",
    icon: Workflow,
    title: "Custom CRM Systems",
    description:
      "Bring customer records, sales activity and team workflows into one system built around the way your business operates.",
    outcomes: ["Customer and lead management", "Role-based access", "Follow-ups and workflow tracking"],
  },
  {
    number: "02",
    icon: BarChart3,
    title: "Business Dashboards",
    description:
      "Make important business information easier to understand with focused dashboards, reports and operational insights.",
    outcomes: ["Operational overviews", "Reports and summaries", "Clear performance indicators"],
  },
  {
    number: "03",
    icon: MonitorSmartphone,
    title: "Custom Web Applications",
    description:
      "Replace repetitive manual work with practical web applications that help your people get things done.",
    outcomes: ["Purpose-built features", "Responsive interfaces", "Connected business workflows"],
  },
  {
    number: "04",
    icon: Database,
    title: "Business Management Systems",
    description:
      "Organise products, stock, orders, records and everyday processes in a system that fits your requirements.",
    outcomes: ["Centralised records", "Inventory and order workflows", "Structured access and data"],
  },
  {
    number: "05",
    icon: ShoppingCart,
    title: "E-commerce Websites",
    description:
      "Create a straightforward online shopping experience and a manageable foundation for your online store.",
    outcomes: ["Product catalogues", "Shopping and order flows", "Store management features"],
  },
  {
    number: "06",
    icon: Layers3,
    title: "WordPress Development",
    description:
      "Build and improve WordPress websites with custom themes, plugins and business-focused functionality.",
    outcomes: ["Business websites", "Custom plugins and themes", "Website improvements"],
  },
];

const process = [
  {
    number: "01",
    title: "Discovery",
    description: "Understand your business, current workflow, users and the problem that needs solving.",
  },
  {
    number: "02",
    title: "Planning",
    description: "Agree on scope, priorities and a practical plan before development begins.",
  },
  {
    number: "03",
    title: "UI/UX design",
    description: "Shape a clear, accessible interface around the people who will use the solution.",
  },
  {
    number: "04",
    title: "Development",
    description: "Build the agreed functionality in manageable steps and keep communication clear.",
  },
  {
    number: "05",
    title: "Testing",
    description: "Review workflows, fix issues and check the experience across screen sizes.",
  },
  {
    number: "06",
    title: "Launch & support",
    description: "Prepare the handover and discuss ongoing maintenance or future improvements if needed.",
  },
];

const faqs = [
  {
    question: "What kind of businesses do you work with?",
    answer:
      "I work with small and medium businesses, startups, entrepreneurs, e-commerce businesses and agencies that need a development partner. The best starting point is the business problem and the scope of the work.",
  },
  {
    question: "Can you build a system around our existing workflow?",
    answer:
      "Yes. The discovery stage is used to understand how your team currently works. The proposed solution is then planned around the real workflow rather than forcing an unrelated process onto your business.",
  },
  {
    question: "Do you work with clients outside Pakistan?",
    answer:
      "Yes, I am open to working with local and international clients. We can agree on communication, project milestones and working arrangements before the project starts.",
  },
  {
    question: "How do you decide the project cost and timeline?",
    answer:
      "Cost and timeline depend on the requirements, complexity, integrations and agreed scope. After understanding the project, I can discuss a realistic estimate. I do not publish fixed prices for work that has not been scoped.",
  },
  {
    question: "Will I be able to request changes or support after launch?",
    answer:
      "Project feedback and revisions are agreed as part of the scope. After handover, further improvements or ongoing support can be discussed separately according to your needs.",
  },
];

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-slate">
      <span className="h-px w-8 bg-coral" />
      {children}
    </p>
  );
}

function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-navy/10 bg-off-white/95 backdrop-blur-xl">
      <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between gap-5 px-5 sm:px-8 lg:px-10">
        <Link href="#home" onClick={() => setOpen(false)} className="group flex shrink-0 items-center gap-3" aria-label="Shakir Barkati home">
          <span className="relative size-11 overflow-hidden rounded-xl bg-white ring-1 ring-navy/10 transition-transform group-hover:-rotate-2">
            <Image src="/images/shakirbarkati.jpg" alt="Shakir Barkati" fill priority sizes="44px" className="object-cover" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold tracking-tight">Shakir Barkati</span>
            <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.16em] text-slate">Business Technology Partner</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <Link key={item.href} className="text-[13px] font-medium text-slate transition-colors hover:text-teal" href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="https://github.com/shakirbarkati" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="rounded-full p-2 text-slate transition-colors hover:bg-navy/5 hover:text-navy">
            <Github className="size-[18px]" />
          </Link>
          <Button asChild size="sm" className="rounded-full px-5">
            <Link href="#contact">Discuss a project <ArrowUpRight className="size-4" /></Link>
          </Button>
        </div>

        <button
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex size-10 items-center justify-center rounded-xl border border-navy/10 bg-white text-navy transition-colors hover:bg-teal/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-navy/10 bg-white px-5 py-4 shadow-lg shadow-navy/5 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-sm font-medium text-navy transition-colors hover:bg-teal/10">
                {item.label}
              </Link>
            ))}
            <Link href="#contact" onClick={() => setOpen(false)} className="mt-2 flex items-center justify-between rounded-xl bg-navy px-4 py-3 text-sm font-semibold text-white">
              Discuss a project <ArrowUpRight className="size-4 text-teal" />
            </Link>
          </div>
        </nav>
      )}
    </header>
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
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-teal">Think. Design. Develop.</p>
            <h1 className="max-w-3xl text-[clamp(2.8rem,6.2vw,5.5rem)] font-semibold leading-[1.04] tracking-[-0.06em]">
              Better systems for <span className="text-slate">better business.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-slate sm:text-lg">
              I help businesses simplify daily operations and solve practical problems through custom CRM systems, business dashboards and web applications.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-12 rounded-full px-6">
                <Link href="#contact">Let&apos;s discuss your project <ArrowUpRight className="size-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 rounded-full border-navy/15 bg-white/70 px-6">
                <Link href="#projects">Explore my work <ArrowRight className="size-4" /></Link>
              </Button>
            </div>
            <div className="mt-11 flex flex-wrap gap-x-7 gap-y-3 border-t border-navy/10 pt-6 text-xs font-medium text-slate">
              <span className="flex items-center gap-2"><Check className="size-4 text-teal" /> Business-first thinking</span>
              <span className="flex items-center gap-2"><Check className="size-4 text-teal" /> Clear communication</span>
              <span className="flex items-center gap-2"><Check className="size-4 text-teal" /> Practical solutions</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
            <div className="absolute -left-7 top-12 size-24 rounded-full border border-coral/35" />
            <div className="absolute -bottom-8 -right-5 size-40 rounded-full bg-teal/15 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-navy/10 bg-white p-3 shadow-[0_35px_100px_-48px_rgba(20,33,61,0.38)] sm:p-5">
              <div className="flex items-center justify-between border-b border-navy/10 px-3 pb-4 pt-2">
                <div>
                  <p className="text-xs font-bold">A clearer way to work</p>
                  <p className="mt-1 text-[10px] text-slate">Digital tools shaped around your business</p>
                </div>
                <span className="rounded-full bg-teal/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wide text-teal">Workflow preview</span>
              </div>
              <div className="grid grid-cols-2 gap-3 p-2 pt-5 sm:gap-4 sm:p-3">
                <div className="rounded-2xl bg-off-white p-4">
                  <div className="flex items-center justify-between"><span className="text-[11px] font-medium text-slate">Customers</span><span className="flex size-8 items-center justify-center rounded-xl bg-teal/15 text-teal"><Database className="size-4" /></span></div>
                  <div className="mt-5 h-2 w-3/4 rounded-full bg-navy/15" /><div className="mt-2 h-2 w-1/2 rounded-full bg-navy/8" />
                </div>
                <div className="rounded-2xl bg-off-white p-4">
                  <div className="flex items-center justify-between"><span className="text-[11px] font-medium text-slate">Operations</span><span className="flex size-8 items-center justify-center rounded-xl bg-coral/15 text-coral"><Workflow className="size-4" /></span></div>
                  <div className="mt-5 h-2 w-2/3 rounded-full bg-navy/15" /><div className="mt-2 h-2 w-1/2 rounded-full bg-navy/8" />
                </div>
                <div className="col-span-2 rounded-2xl border border-navy/10 p-4 sm:p-5">
                  <div className="flex items-center justify-between">
                    <div><p className="text-xs font-bold">Business overview</p><p className="mt-1 text-[10px] text-slate">Information organised for useful decisions</p></div>
                    <BarChart3 className="size-5 text-teal" />
                  </div>
                  <div className="mt-7 flex h-28 items-end gap-2 sm:gap-3">
                    {[34, 52, 43, 68, 56, 82, 65, 92, 73, 100, 78, 88].map((height, index) => (
                      <div key={index} className="flex h-full flex-1 items-end"><div className={`w-full rounded-t-md ${index === 9 ? "bg-coral" : index % 3 === 0 ? "bg-teal" : "bg-navy/15"}`} style={{ height: `${height}%` }} /></div>
                    ))}
                  </div>
                  <div className="mt-3 flex justify-between text-[9px] text-slate"><span>Connected workflows</span><span>Clearer insights</span></div>
                </div>
                <div className="col-span-2 flex items-center gap-3 rounded-2xl bg-navy p-4 text-white sm:p-5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-teal text-navy"><PackageCheck className="size-5" /></span>
                  <div className="min-w-0 flex-1"><p className="text-xs font-bold">Built for the way you work</p><p className="mt-1 text-[10px] leading-5 text-white/60">Less friction in everyday business operations.</p></div>
                  <ArrowUpRight className="size-5 shrink-0 text-teal" />
                </div>
              </div>
              <p className="px-3 pb-2 pt-1 text-center text-[9px] tracking-wide text-slate/75">Illustrative interface · not a live product dashboard</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-navy/8 bg-white py-7">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-5 text-center sm:px-8 lg:justify-between lg:px-10">
          {["Custom CRM", "Business Dashboards", "Web Applications", "Business Management", "WordPress"].map((item) => (
            <span key={item} className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate">{item}</span>
          ))}
        </div>
      </section>

      <section id="services" className="scroll-mt-24 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div><SectionEyebrow>Services</SectionEyebrow><h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">Technology that solves real business problems.</h2></div>
            <p className="max-w-xl text-sm leading-7 text-slate lg:justify-self-end">You do not need software for the sake of software. You need a reliable solution that makes work clearer, simpler or more manageable. We start with that outcome.</p>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <article key={service.number} className={`group rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/5 sm:p-7 ${index === 0 || index === 1 ? "border-teal/30 bg-[#F4FCFA]" : "border-navy/10 bg-off-white"}`}>
                  <div className="flex items-start justify-between"><span className="flex size-12 items-center justify-center rounded-2xl bg-white text-navy shadow-sm shadow-navy/5"><Icon className="size-5" /></span><span className="text-[10px] font-bold tracking-[0.18em] text-slate/60">{service.number}</span></div>
                  <h3 className="mt-7 text-xl font-semibold tracking-tight">{service.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate">{service.description}</p>
                  <ul className="mt-6 space-y-2.5 border-t border-navy/10 pt-5">
                    {service.outcomes.map((outcome) => <li key={outcome} className="flex items-start gap-2 text-xs leading-5 text-slate"><Check className="mt-0.5 size-3.5 shrink-0 text-teal" />{outcome}</li>)}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="projects" className="scroll-mt-24 bg-off-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl"><SectionEyebrow>Featured work</SectionEyebrow><h2 className="text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">A practical solution, built around a real workflow.</h2></div>
            <p className="max-w-sm text-sm leading-7 text-slate">A selected project that demonstrates how I approach business software and operational challenges.</p>
          </div>
          <article className="mt-12 overflow-hidden rounded-[2rem] border border-navy/10 bg-white shadow-[0_25px_80px_-55px_rgba(20,33,61,0.35)]">
            <div className="grid lg:grid-cols-[1.02fr_0.98fr]">
              <div className="relative flex min-h-[300px] flex-col justify-between overflow-hidden bg-navy p-7 text-white sm:min-h-[390px] sm:p-10">
                <div className="absolute -right-16 -top-20 size-72 rounded-full border border-teal/20" />
                <div className="absolute -bottom-28 -left-20 size-80 rounded-full bg-teal/10 blur-2xl" />
                <div className="relative flex items-center justify-between"><span className="rounded-full border border-teal/30 bg-teal/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-teal">Featured project</span><span className="text-xs text-white/50">01 / 01</span></div>
                <div className="relative mt-12">
                  <div className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-teal text-navy"><Workflow className="size-7" /></div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal">Pharmacy operations platform</p>
                  <h3 className="mt-3 text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">RxPilot</h3>
                  <p className="mt-4 max-w-md text-sm leading-7 text-white/65">A pharmacy CRM and distribution management application focused on bringing key operational workflows into one place.</p>
                </div>
                <div className="relative mt-10 flex flex-wrap gap-2">
                  {["Next.js", "TypeScript", "MongoDB", "MUI"].map((tag) => <span key={tag} className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[10px] text-white/75">{tag}</span>)}
                </div>
              </div>
              <div className="p-7 sm:p-10">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal">The business challenge</p>
                <h4 className="mt-3 text-2xl font-semibold leading-tight tracking-tight">Keep pharmacy records and daily operations organised.</h4>
                <p className="mt-4 text-sm leading-7 text-slate">Pharmacy and distribution workflows involve connected information about products, customers, vendors, purchasing, sales and stock. RxPilot brings these areas into a single application.</p>
                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  {[
                    ["Product & stock", "Product records, inventory visibility and stock workflows."],
                    ["Customers & vendors", "Centralised business records and customer-specific pricing."],
                    ["Orders & invoices", "Purchase and sale order workflows with invoice tracking."],
                    ["Access control", "Custom roles and permission-based access for team members."],
                  ].map(([title, description]) => <div key={title} className="border-l-2 border-teal pl-4"><p className="text-sm font-semibold">{title}</p><p className="mt-1 text-xs leading-6 text-slate">{description}</p></div>)}
                </div>
                <div className="mt-8 flex flex-wrap gap-3 border-t border-navy/10 pt-7">
                  <Button asChild className="rounded-full px-5"><Link href="https://rxpilot-ochre.vercel.app/authentication/sign-in" target="_blank" rel="noopener noreferrer">View live application <ArrowUpRight className="size-4" /></Link></Button>
                  <Button asChild variant="outline" className="rounded-full px-5"><Link href="https://github.com/edeveloper313/pharmacy-nextjs" target="_blank" rel="noopener noreferrer">Source repository <Github className="size-4" /></Link></Button>
                </div>
                <p className="mt-4 text-[10px] leading-5 text-slate">Project overview describes implemented application areas; no performance or business-result claims are implied.</p>
              </div>
            </div>
          </article>
          <p className="mt-5 text-xs text-slate">More project case studies can be added as their details, screenshots and public links are verified.</p>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20 lg:px-10">
          <div>
            <SectionEyebrow>About Shakir</SectionEyebrow>
            <h2 className="max-w-md text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">Your technology partner, not just a developer.</h2>
            <div className="mt-8 flex items-center gap-4">
              <div className="relative size-16 overflow-hidden rounded-2xl ring-2 ring-teal/20"><Image src="/images/shakirbarkati.jpg" alt="Portrait of Shakir Barkati" fill sizes="64px" className="object-cover" /></div>
              <div><p className="text-sm font-bold">Muhammad Shakir Barkati</p><p className="mt-1 text-xs text-slate">Independent Web Developer</p></div>
            </div>
          </div>
          <div className="max-w-3xl">
            <p className="text-lg leading-9 text-navy/85">I help business owners turn operational challenges into useful digital tools. My focus is to understand the work behind the request, then build a solution that is practical for the people who will use it.</p>
            <p className="mt-5 text-sm leading-8 text-slate">Whether the need is a customer management system, an internal dashboard, a business website or a custom workflow, I believe good development begins with listening, clear planning and honest communication. I aim to be a dependable partner throughout the project — from understanding the requirement to testing and handover.</p>
            <div className="mt-9">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate">Technologies I work with</p>
              <div className="mt-4 flex flex-wrap gap-2">{["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "MUI", "Node.js", "MongoDB", "WordPress"].map((tech) => <span key={tech} className="rounded-full border border-navy/10 bg-off-white px-4 py-2 text-xs font-medium text-slate">{tech}</span>)}</div>
            </div>
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-off-white p-5"><Code2 className="size-5 text-teal" /><p className="mt-4 text-sm font-semibold">Practical development</p><p className="mt-2 text-xs leading-6 text-slate">Build around the actual requirement, not unnecessary complexity.</p></div>
              <div className="rounded-2xl bg-off-white p-5"><MessageCircle className="size-5 text-coral" /><p className="mt-4 text-sm font-semibold">Clear collaboration</p><p className="mt-2 text-xs leading-6 text-slate">Keep expectations, progress and decisions understandable.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy py-20 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl"><SectionEyebrow>Why work with me</SectionEyebrow><h2 className="text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">A thoughtful approach to your business needs.</h2><p className="mt-5 text-sm leading-7 text-white/60">The goal is not to add more technology. It is to make the right work easier to manage.</p></div>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Understand before building", "Start with your business process and the problem you want to solve."],
              ["Solutions shaped to fit", "Choose features and workflows around your actual requirements."],
              ["Communication that is clear", "Discuss scope, progress and decisions without unnecessary complexity."],
              ["A focus on handover", "Build with maintainability and a clear handover in mind."],
            ].map(([title, description], index) => <div key={title} className="border-t border-white/20 pt-6"><span className="text-xs font-bold tracking-[0.18em] text-teal">0{index + 1}</span><h3 className="mt-6 text-lg font-semibold">{title}</h3><p className="mt-3 text-sm leading-7 text-white/60">{description}</p></div>)}
          </div>
        </div>
      </section>

      <section id="process" className="scroll-mt-24 bg-off-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl"><SectionEyebrow>Development process</SectionEyebrow><h2 className="text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">From first conversation to a useful solution.</h2><p className="mt-5 text-sm leading-7 text-slate">A structured process helps keep the project clear, collaborative and focused on the agreed outcome.</p></div>
          <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {process.map((step) => <div key={step.number} className="relative border-t border-navy/15 pt-6"><span className="text-xs font-bold tracking-[0.18em] text-teal">{step.number}</span><h3 className="mt-5 text-lg font-semibold">{step.title}</h3><p className="mt-2 text-sm leading-7 text-slate">{step.description}</p></div>)}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20 lg:px-10">
          <div><SectionEyebrow>FAQs</SectionEyebrow><h2 className="text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl">A few things you may want to know.</h2><p className="mt-5 text-sm leading-7 text-slate">Still have a question? Get in touch and tell me a little about your project.</p></div>
          <div className="divide-y divide-navy/10 border-y border-navy/10">
            {faqs.map((faq) => <details key={faq.question} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-sm font-semibold marker:hidden [&::-webkit-details-marker]:hidden">{faq.question}<span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-off-white text-teal transition-transform group-open:rotate-45"><span className="text-lg leading-none">+</span></span></summary><p className="max-w-2xl pt-4 pr-10 text-sm leading-7 text-slate">{faq.answer}</p></details>)}
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 px-5 pb-20 sm:px-8 sm:pb-28 lg:px-10">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-teal px-6 py-14 text-navy sm:px-12 sm:py-16 lg:px-16">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-2xl"><p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-navy/65">Have a business challenge?</p><h2 className="text-3xl font-semibold leading-tight tracking-[-0.05em] sm:text-5xl">Let&apos;s make your next idea useful.</h2><p className="mt-5 max-w-xl text-sm leading-7 text-navy/75">Tell me what you are trying to improve, what is getting in the way and what a better outcome would look like. We can start with a conversation.</p></div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Button asChild size="lg" className="h-12 rounded-full bg-navy px-6 text-white hover:bg-navy/90"><Link href="https://linkedin.com/in/shakir-barkati-27331427b" target="_blank" rel="noopener noreferrer">Connect on LinkedIn <ArrowUpRight className="size-4" /></Link></Button>
              <Button asChild size="lg" variant="outline" className="h-12 rounded-full border-navy/25 bg-white/40 px-6"><Link href="https://github.com/shakirbarkati" target="_blank" rel="noopener noreferrer">Explore GitHub <Github className="size-4" /></Link></Button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-navy/10 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-9 sm:px-8 lg:px-10">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
            <div><Link href="#home" className="inline-flex items-center gap-3"><span className="relative size-10 overflow-hidden rounded-xl"><Image src="/images/shakirbarkati.jpg" alt="" fill sizes="40px" className="object-cover" /></span><span className="text-sm font-bold">Shakir Barkati</span></Link><p className="mt-4 text-xs font-semibold text-teal">Think. Design. Develop.</p><p className="mt-2 max-w-xs text-xs leading-6 text-slate">Custom CRM | Business Dashboards | Web Applications</p></div>
            <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-navy">Explore</p><div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3 text-xs text-slate"><Link href="#services" className="hover:text-teal">Services</Link><Link href="#projects" className="hover:text-teal">Projects</Link><Link href="#about" className="hover:text-teal">About</Link><Link href="#process" className="hover:text-teal">Process</Link></div></div>
            <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-navy">Connect</p><div className="mt-4 flex flex-wrap gap-3"><Link aria-label="LinkedIn" href="https://linkedin.com/in/shakir-barkati-27331427b" target="_blank" rel="noopener noreferrer" className="flex size-9 items-center justify-center rounded-full bg-off-white text-slate transition-colors hover:bg-teal/15 hover:text-navy"><Linkedin className="size-4" /></Link><Link aria-label="GitHub" href="https://github.com/shakirbarkati" target="_blank" rel="noopener noreferrer" className="flex size-9 items-center justify-center rounded-full bg-off-white text-slate transition-colors hover:bg-teal/15 hover:text-navy"><Github className="size-4" /></Link></div><Link href="https://www.instagram.com/shakirbarkati.dev/" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-xs text-slate hover:text-teal">@shakirbarkati</Link></div>
          </div>
          <div className="mt-8 flex flex-col gap-2 border-t border-navy/10 pt-5 text-[10px] text-slate sm:flex-row sm:items-center sm:justify-between"><span>© {new Date().getFullYear()} Muhammad Shakir Barkati. All rights reserved.</span><span>Independent Web Developer & Business Solutions Partner</span></div>
        </div>
      </footer>
    </main>
  );
}
