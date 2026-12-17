import Link from "next/link";
import { ArrowDown, ArrowUpRight, CheckCircle2, Code2, LayoutDashboard, Workflow } from "lucide-react";

const services = [
  "Custom CRM Development",
  "Business Dashboards",
  "Web Applications",
  "E-commerce Development",
  "WordPress Solutions",
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-off-white">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <Link href="#home" className="text-lg font-bold tracking-tight text-navy">
          SB<span className="text-teal">.</span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate md:flex">
          <Link className="transition hover:text-navy" href="#services">Services</Link>
          <Link className="transition hover:text-navy" href="#work">Selected work</Link>
          <Link className="transition hover:text-navy" href="#about">About</Link>
        </nav>

        <Link
          href="#contact"
          className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal hover:text-navy"
        >
          Let&apos;s talk <ArrowUpRight size={16} />
        </Link>
      </header>

      <section id="home" className="mx-auto grid min-h-[680px] w-full max-w-7xl items-center gap-14 px-6 pb-20 pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:pb-28 lg:pt-16">
        <div className="relative z-10">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal/30 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-navy">
            <span className="h-2 w-2 rounded-full bg-teal" />
            Software Developer &amp; Business Technology Partner
          </p>

          <h1 className="max-w-3xl text-5xl font-bold leading-[1.08] tracking-[-0.045em] text-navy sm:text-6xl lg:text-7xl">
            I turn business challenges into{" "}
            <span className="text-teal">digital solutions.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-slate sm:text-lg">
            I design and develop practical software that simplifies operations,
            improves visibility, and helps businesses work smarter.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="#work"
              className="inline-flex items-center gap-3 rounded-full bg-coral px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              Explore my work <ArrowUpRight size={18} />
            </Link>
            <Link
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-navy/15 px-7 py-4 text-sm font-bold text-navy transition hover:border-teal hover:bg-white"
            >
              What I do <ArrowDown size={16} />
            </Link>
          </div>

          <p className="mt-12 text-xs font-bold uppercase tracking-[0.22em] text-slate">
            Think. Design. Develop.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-teal/20 blur-3xl" />
          <div className="absolute -bottom-10 -left-8 h-44 w-44 rounded-full bg-coral/15 blur-3xl" />
          <div className="relative rounded-[2rem] border border-white bg-white p-5 shadow-[0_30px_90px_-35px_rgba(20,33,61,0.3)] sm:p-7">
            <div className="flex items-center justify-between border-b border-slate/10 pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate">The approach</p>
                <p className="mt-1 text-lg font-bold text-navy">From problem to product</p>
              </div>
              <div className="rounded-2xl bg-teal/10 p-3 text-teal">
                <Workflow size={25} />
              </div>
            </div>

            <div className="space-y-4 py-6">
              <div className="flex items-center gap-4 rounded-2xl bg-off-white p-4">
                <div className="rounded-xl bg-navy p-3 text-white"><Code2 size={21} /></div>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-navy">Understand the workflow</p>
                  <p className="mt-1 text-sm text-slate">Identify friction and real needs.</p>
                </div>
                <CheckCircle2 className="shrink-0 text-teal" size={20} />
              </div>
              <div className="flex items-center gap-4 rounded-2xl bg-off-white p-4">
                <div className="rounded-xl bg-teal/15 p-3 text-teal"><LayoutDashboard size={21} /></div>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-navy">Design a clear solution</p>
                  <p className="mt-1 text-sm text-slate">Keep the experience simple.</p>
                </div>
                <CheckCircle2 className="shrink-0 text-teal" size={20} />
              </div>
              <div className="flex items-center gap-4 rounded-2xl bg-navy p-4 text-white">
                <div className="rounded-xl bg-white/10 p-3 text-teal"><Workflow size={21} /></div>
                <div className="min-w-0 flex-1">
                  <p className="font-bold">Build for everyday use</p>
                  <p className="mt-1 text-sm text-white/65">Deliver useful, maintainable software.</p>
                </div>
                <ArrowUpRight className="shrink-0 text-teal" size={20} />
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-slate/10 pt-5">
              <span className="text-xs font-semibold text-slate">SHAKIR BARKATI</span>
              <span className="text-xs font-bold tracking-[0.16em] text-teal">THINK. DESIGN. DEVELOP.</span>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="border-y border-navy/5 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-14 lg:grid-cols-[0.8fr_1.2fr] lg:px-10 lg:py-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal">How I can help</p>
            <h2 className="mt-3 max-w-sm text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Technology that works for your business.
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {services.map((service, index) => (
              <div key={service} className="flex items-center gap-3 rounded-xl bg-off-white px-5 py-4">
                <span className="text-xs font-bold text-coral">0{index + 1}</span>
                <span className="text-sm font-semibold text-navy">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal">Selected work</p>
        <div className="mt-4 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <h2 className="max-w-xl text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Practical solutions, built around real workflows.
          </h2>
          <p className="max-w-sm text-sm leading-7 text-slate">
            Explore a project that demonstrates my approach to business software and workflow management.
          </p>
        </div>
        <div className="mt-9 rounded-[2rem] bg-navy p-7 text-white sm:p-10">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span className="rounded-full bg-teal/15 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-teal">Featured project</span>
              <h3 className="mt-5 text-3xl font-bold">RxPilot</h3>
              <p className="mt-3 max-w-xl leading-7 text-white/70">
                A pharmacy management and CRM application focused on organizing products,
                customers, purchasing, sales, and day-to-day operations.
              </p>
              <p className="mt-5 text-sm font-semibold text-teal">Next.js · TypeScript · MongoDB</p>
            </div>
            <div className="flex h-40 w-full max-w-xs items-center justify-center rounded-2xl border border-white/10 bg-white/5">
              <div className="text-center">
                <LayoutDashboard className="mx-auto text-teal" size={42} />
                <p className="mt-3 text-sm font-semibold tracking-wide text-white/80">Business management</p>
                <p className="mt-1 text-xs text-white/45">Workflow-focused application</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-16 lg:grid-cols-2 lg:px-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal">A practical partner</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">Good software starts with understanding the problem.</h2>
          </div>
          <p className="max-w-2xl self-end text-base leading-8 text-slate">
            My focus is not just writing code. It is understanding how a business
            operates, finding opportunities to simplify its processes, and building
            digital tools that are useful, clear, and reliable.
          </p>
        </div>
      </section>

      <footer id="contact" className="bg-off-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-16 lg:px-10">
          <div className="rounded-[2rem] bg-navy px-7 py-10 text-white sm:px-12 sm:py-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal">Have a project in mind?</p>
            <div className="mt-4 flex flex-col justify-between gap-7 md:flex-row md:items-end">
              <h2 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-5xl">Let&apos;s make your business work smarter.</h2>
              <a href="https://www.linkedin.com/in/shakir-barkati-27331427b" target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-coral px-6 py-4 text-sm font-bold text-white transition hover:bg-teal hover:text-navy">
                Start a conversation <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-3 text-xs font-medium text-slate sm:flex-row">
            <p>© {new Date().getFullYear()} Shakir Barkati. All rights reserved.</p>
            <p className="font-bold tracking-[0.16em] text-navy">THINK. DESIGN. DEVELOP. <span className="text-teal">· @shakirbarkati</span></p>
          </div>
        </div>
      </footer>
    </main>
  );
}
