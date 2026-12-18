"use client";

import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  Code2,
  Layers3,
  Mail,
  MessageCircle,
  ShoppingBag,
  Workflow,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    number: "01",
    icon: Workflow,
    title: "Custom CRM Development",
    description:
      "A central place to manage customers, sales, teams and day-to-day operations around the way your business actually works.",
    tags: ["Customer management", "Sales workflows", "Business operations"],
  },
  {
    number: "02",
    icon: BarChart3,
    title: "Business Dashboards",
    description:
      "Turn scattered business data into clear, useful views that help you understand performance and make better-informed decisions.",
    tags: ["Live business insights", "Reports & analytics", "Performance tracking"],
  },
  {
    number: "03",
    icon: Code2,
    title: "Web Applications",
    description:
      "Purpose-built web applications that make a process easier, connect your tools and give your team a better way to work.",
    tags: ["Custom functionality", "Internal tools", "Responsive interfaces"],
  },
  {
    number: "04",
    icon: ShoppingBag,
    title: "E-commerce Development",
    description:
      "Practical online stores designed to make product discovery, ordering and everyday store management straightforward.",
    tags: ["Online stores", "Store management", "Responsive shopping"],
  },
  {
    number: "05",
    icon: Layers3,
    title: "WordPress Solutions",
    description:
      "Professional WordPress websites and tailored improvements that give your business a reliable, easy-to-manage web presence.",
    tags: ["Business websites", "Custom themes", "Plugin solutions"],
  },
];

const steps = [
  {
    number: "01",
    title: "Understand",
    description:
      "We start with your business, the people involved and the problem you want to solve.",
  },
  {
    number: "02",
    title: "Plan & design",
    description:
      "I map out a practical solution and shape an interface around the way your team works.",
  },
  {
    number: "03",
    title: "Build & refine",
    description:
      "The solution is developed, reviewed and refined with your feedback along the way.",
  },
  {
    number: "04",
    title: "Handover or grow",
    description:
      "Take ownership at handover, or continue working together when ongoing support is useful.",
  },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate">
      <span className="h-px w-7 bg-coral" />
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <main className="overflow-hidden bg-off-white text-navy">
      <header className="relative z-10 border-b border-navy/10 bg-off-white/95">
        <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
          <Link href="#home" className="group flex shrink-0 items-center gap-3" aria-label="Shakir Barkati home">
            <span className="flex size-10 items-center justify-center rounded-xl bg-navy text-sm font-bold tracking-tight text-white transition-transform group-hover:-rotate-3">
              SB
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-bold tracking-tight">Shakir Barkati</span>
              <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.16em] text-slate">
                Software Developer
              </span>
            </span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
            <Link className="text-sm text-slate transition-colors hover:text-navy" href="#services">Services</Link>
            <Link className="text-sm text-slate transition-colors hover:text-navy" href="#approach">How I work</Link>
            <Link className="text-sm text-slate transition-colors hover:text-navy" href="#about">About</Link>
          </nav>

          <Button asChild size="sm" className="rounded-full px-5">
            <Link href="#contact">
              Let&apos;s talk <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        </div>
      </header>

      <section id="home" className="relative">
        <div className="pointer-events-none absolute -right-40 top-0 size-[520px] rounded-full bg-teal/10 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:px-10 lg:py-32">
          <div className="relative z-10">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-teal/40 bg-white/70 px-4 py-2 text-xs font-semibold text-navy shadow-sm shadow-navy/5">
              <span className="size-2 rounded-full bg-teal" />
              Your business. Better connected.
            </div>

            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-teal">
              Think. Design. Develop.
            </p>
            <h1 className="max-w-3xl text-[clamp(2.8rem,6vw,5.6rem)] font-semibold leading-[1.04] tracking-[-0.055em]">
              Technology that works the way <span className="text-slate">your business does.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-slate sm:text-lg">
              I&apos;m Shakir Barkati, a software developer and business technology partner. I help startups and growing businesses simplify operations with practical, purpose-built digital solutions.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-12 rounded-full px-6">
                <Link href="#contact">
                  Discuss your project <ArrowUpRight className="size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 rounded-full border-navy/15 bg-white/60 px-6">
                <Link href="#services">
                  Explore services <ArrowDown className="size-4" />
                </Link>
              </Button>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-navy/10 pt-6 text-xs font-medium text-slate">
              <span className="flex items-center gap-2"><Check className="size-4 text-teal" /> Built around your workflow</span>
              <span className="flex items-center gap-2"><Check className="size-4 text-teal" /> Clear project communication</span>
              <span className="flex items-center gap-2"><Check className="size-4 text-teal" /> Flexible handover & support</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[570px] lg:ml-auto">
            <div className="absolute -left-8 top-12 size-24 rounded-full border border-coral/30" />
            <div className="absolute -bottom-8 -right-5 size-36 rounded-full bg-teal/15 blur-2xl" />
            <div className="relative rounded-[2rem] border border-navy/10 bg-white p-3 shadow-[0_30px_90px_-45px_rgba(20,33,61,0.35)] sm:p-5">
              <div className="flex items-center justify-between border-b border-navy/10 px-3 pb-4 pt-2">
                <div>
                  <p className="text-xs font-semibold text-navy">Business overview</p>
                  <p className="mt-1 text-[10px] text-slate">A workspace shaped around your process</p>
                </div>
                <span className="rounded-full bg-teal/10 px-3 py-1.5 text-[10px] font-semibold text-teal">Workspace preview</span>
              </div>

              <div className="grid grid-cols-2 gap-3 p-2 pt-5 sm:gap-4 sm:p-3">
                <div className="rounded-2xl bg-off-white p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-slate">Customers</span>
                    <span className="size-8 rounded-xl bg-teal/15" />
                  </div>
                  <div className="mt-5 h-2 w-3/4 rounded-full bg-navy/15" />
                  <div className="mt-2 h-2 w-1/2 rounded-full bg-navy/8" />
                </div>
                <div className="rounded-2xl bg-off-white p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-slate">Orders</span>
                    <span className="size-8 rounded-xl bg-coral/15" />
                  </div>
                  <div className="mt-5 h-2 w-2/3 rounded-full bg-navy/15" />
                  <div className="mt-2 h-2 w-1/2 rounded-full bg-navy/8" />
                </div>
                <div className="col-span-2 rounded-2xl border border-navy/8 p-4 sm:p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold">Operations at a glance</p>
                      <p className="mt-1 text-[10px] text-slate">Connected information, clearer decisions</p>
                    </div>
                    <BarChart3 className="size-5 text-teal" />
                  </div>
                  <div className="mt-7 flex h-28 items-end gap-2 sm:gap-3">
                    {[34, 52, 43, 68, 56, 82, 65, 92, 73, 100, 78, 88].map((height, index) => (
                      <div key={index} className="flex h-full flex-1 items-end">
                        <div
                          className={`w-full rounded-t-md ${index === 9 ? "bg-coral" : index % 3 === 0 ? "bg-teal" : "bg-navy/12"}`}
                          style={{ height: `${height}%` }}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 flex justify-between text-[9px] text-slate">
                    <span>Organised data</span>
                    <span>Useful insights</span>
                  </div>
                </div>
                <div className="col-span-2 flex items-center gap-3 rounded-2xl bg-navy p-4 text-white sm:p-5">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-teal text-navy">
                    <Workflow className="size-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold">One connected workflow</p>
                    <p className="mt-1 text-[10px] leading-5 text-white/60">From everyday tasks to a clearer picture of your business.</p>
                  </div>
                  <ArrowUpRight className="size-5 shrink-0 text-teal" />
                </div>
              </div>
              <p className="px-3 pb-2 pt-1 text-center text-[9px] tracking-wide text-slate/75">
                Illustrative interface · tailored to each business
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <SectionLabel>What I can help with</SectionLabel>
              <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
                Practical solutions for the work behind your business.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate lg:justify-self-end">
              The right technology should remove friction, not add another layer of complexity. We start with what your business needs and build from there.
            </p>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              const primary = index === 0 || index === 1;
              return (
                <article
                  key={service.number}
                  className={`group rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/5 sm:p-8 ${primary ? "border-teal/35 bg-[#F4FCFA] lg:col-span-3" : "border-navy/10 bg-off-white lg:col-span-2"}`}
                >
                  <div className="flex items-start justify-between">
                    <span className={`flex size-12 items-center justify-center rounded-2xl ${primary ? "bg-teal/15 text-navy" : "bg-white text-navy"}`}>
                      <Icon className="size-5" />
                    </span>
                    <span className="text-xs font-semibold tracking-[0.16em] text-slate/65">{service.number}</span>
                  </div>
                  <h3 className="mt-8 text-xl font-semibold tracking-tight sm:text-2xl">{service.title}</h3>
                  <p className="mt-3 max-w-lg text-sm leading-7 text-slate">{service.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-navy/10 bg-white/80 px-3 py-1.5 text-[10px] font-medium text-slate">{tag}</span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="approach" className="bg-navy py-20 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <SectionLabel>How I work</SectionLabel>
            <h2 className="text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
              A clear process. No unnecessary complexity.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/60">
              Good software starts with understanding the people and process behind it. You stay involved, know what is happening and keep control of the outcome.
            </p>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.number} className="border-t border-white/20 pt-6">
                <span className="text-xs font-semibold tracking-[0.18em] text-teal">{step.number}</span>
                <h3 className="mt-7 text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/60">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 flex flex-col gap-5 rounded-3xl border border-white/15 bg-white/5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="text-lg font-semibold">Your project. Your decision.</p>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-white/60">
                Every project can be handed over when complete. If you need ongoing improvements or support, we can continue working together.
              </p>
            </div>
            <Link href="#contact" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-teal transition-colors hover:text-white">
              Start a conversation <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20 lg:px-10">
          <div>
            <SectionLabel>A little about me</SectionLabel>
            <h2 className="max-w-sm text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">
              More than code. A partner in solving business problems.
            </h2>
          </div>
          <div className="max-w-3xl">
            <p className="text-lg leading-9 text-navy/85">
              I&apos;m Shakir Barkati. I work at the intersection of software development and business operations, helping turn everyday challenges into useful digital tools.
            </p>
            <p className="mt-5 text-sm leading-8 text-slate">
              My approach is straightforward: understand the problem before choosing the technology. Whether you need a system to organise operations, a dashboard to make information easier to understand, or a website that supports your next step, the solution should fit your business — not the other way around.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Next.js", "TypeScript", "Tailwind CSS", "React", "WordPress"].map((item) => (
                <span key={item} className="rounded-full border border-navy/10 bg-white px-4 py-2 text-xs font-medium text-slate">{item}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="px-5 pb-20 sm:px-8 sm:pb-28 lg:px-10">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-teal px-6 py-14 text-navy sm:px-12 sm:py-16 lg:px-16">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-2xl">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-navy/65">Have a business challenge?</p>
              <h2 className="text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">
                Let&apos;s make your next idea useful.
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-navy/75">
                Tell me what you&apos;re working on, what feels difficult today and what you would like to improve. We can start with a conversation.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Button asChild size="lg" className="h-12 rounded-full bg-navy px-6 text-white hover:bg-navy/90">
                <Link href="https://linkedin.com/in/shakir-barkati-27331427b" target="_blank" rel="noreferrer">
                  Connect on LinkedIn <ArrowUpRight className="size-4" />
                </Link>
              </Button>
              <span className="flex items-center justify-center gap-2 px-3 text-xs font-medium text-navy/65">
                <Mail className="size-4" /> Email & WhatsApp details coming soon
              </span>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-navy/10 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-7 text-xs text-slate sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <div>
            <p className="font-semibold text-navy">Shakir Barkati</p>
            <p className="mt-1">Think. Design. Develop.</p>
          </div>
          <p>Building practical digital solutions for growing businesses.</p>
          <Link href="https://linkedin.com/in/shakir-barkati-27331427b" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-medium transition-colors hover:text-navy">
            LinkedIn <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </footer>
    </main>
  );
}
