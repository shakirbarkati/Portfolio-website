import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Compass, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-off-white text-navy">
      <div className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full bg-teal/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-48 -left-40 size-[480px] rounded-full bg-coral/10 blur-3xl" />

      <header className="relative z-10 border-b border-navy/10 bg-white/70">
        <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <Link href="/" aria-label="Shakir Barkati home" className="flex items-center gap-3">
            <span className="relative size-11 overflow-hidden rounded-xl bg-white ring-1 ring-navy/10">
              <Image
                src="/images/shakirbarkati.jpg"
                alt="Shakir Barkati"
                fill
                sizes="44px"
                className="object-cover"
              />
            </span>
            <span>
              <span className="block text-sm font-bold tracking-tight">Shakir Barkati</span>
              <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.16em] text-slate">
                Think. Design. Develop.
              </span>
            </span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-navy/10 bg-white px-4 py-2.5 text-xs font-semibold text-navy transition-colors hover:border-teal/50 hover:bg-teal/10"
          >
            <Home className="size-3.5" />
            Back to home
          </Link>
        </div>
      </header>

      <section className="relative z-10 flex flex-1 items-center py-16 sm:py-24">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_0.9fr] lg:gap-16 lg:px-10">
          <div className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-coral/25 bg-coral/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-navy">
              <Compass className="size-4 text-coral" />
              Page not found
            </div>
            <p className="text-[clamp(5rem,15vw,9rem)] font-semibold leading-[0.82] tracking-[-0.09em] text-navy">
              404<span className="text-teal">.</span>
            </p>
            <h1 className="mt-8 max-w-xl text-3xl font-semibold leading-tight tracking-[-0.05em] sm:text-5xl">
              Looks like this page took a different route.
            </h1>
            <p className="mt-5 max-w-lg text-sm leading-7 text-slate sm:text-base sm:leading-8">
              The page you are looking for may have moved, the link may be incorrect, or the page may no longer be available.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-12 rounded-full px-6">
                <Link href="/">
                  <Home className="size-4" />
                  Return to homepage
                  <ArrowUpRight className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-full border-navy/15 bg-white px-6"
              >
                <Link href="/#projects">
                  <ArrowLeft className="size-4" />
                  Explore projects
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[460px]">
            <div className="absolute -right-5 top-2 size-24 rounded-full border border-coral/35" />
            <div className="absolute -bottom-6 -left-5 size-32 rounded-full bg-teal/15 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-navy/10 bg-white p-6 shadow-[0_35px_100px_-48px_rgba(20,33,61,0.3)] sm:p-9">
              <div className="flex items-center justify-between border-b border-navy/10 pb-5">
                <div>
                  <p className="text-xs font-bold">Navigation check</p>
                  <p className="mt-1 text-[10px] text-slate">Let&apos;s get you back on track</p>
                </div>
                <span className="rounded-full bg-teal/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wide text-teal">
                  Route unavailable
                </span>
              </div>
              <div className="py-9">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-teal/15 text-teal">
                    <Home className="size-5" />
                  </span>
                  <div className="h-px flex-1 border-t border-dashed border-navy/20" />
                  <span className="flex size-11 items-center justify-center rounded-xl bg-coral/10 text-coral">
                    <Compass className="size-5" />
                  </span>
                </div>
                <div className="mt-6 rounded-2xl bg-off-white p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate">
                    Suggested next step
                  </p>
                  <p className="mt-2 text-lg font-semibold">Start from the homepage.</p>
                  <p className="mt-2 text-xs leading-6 text-slate">
                    Browse services, explore selected work, or learn more about how I approach projects.
                  </p>
                </div>
              </div>
              <p className="border-t border-navy/10 pt-4 text-center text-[10px] font-medium tracking-wide text-slate">
                Independent Web Developer &amp; Business Solutions Partner
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-navy/10 bg-white/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-[10px] text-slate sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <span>© {new Date().getFullYear()} Muhammad Shakir Barkati. All rights reserved.</span>
          <span>Think. Design. Develop. · @shakirbarkati</span>
        </div>
      </footer>
    </main>
  );
}
