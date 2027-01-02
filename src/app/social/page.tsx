import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaFacebookF, FaGithub, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";

const profiles = [
  {
    name: "LinkedIn",
    handle: "shakir-barkati-27331427b",
    detail: "Professional network",
    href: "https://linkedin.com/in/shakir-barkati-27331427b",
    icon: FaLinkedinIn,
    accent: "bg-[#0A66C2]/10 text-[#0A66C2]",
  },
  {
    name: "GitHub",
    handle: "@shakirbarkati",
    detail: "Code & projects",
    href: "https://github.com/shakirbarkati",
    icon: FaGithub,
    accent: "bg-navy/5 text-navy",
  },
  {
    name: "Instagram",
    handle: "@shakirbarkati.dev",
    detail: "Social updates",
    href: "https://www.instagram.com/shakirbarkati.dev/",
    icon: FaInstagram,
    accent: "bg-[#C13584]/10 text-[#C13584]",
  },
  {
    name: "Facebook",
    handle: "shakirbarkati.dev313",
    detail: "Community",
    href: "https://www.facebook.com/shakirbarkati.dev313",
    icon: FaFacebookF,
    accent: "bg-[#1877F2]/10 text-[#1877F2]",
  },
  {
    name: "X",
    handle: "@sh69441",
    detail: "Thoughts & conversations",
    href: "https://x.com/sh69441",
    icon: FaXTwitter,
    accent: "bg-navy/5 text-navy",
  },
];

export const metadata: Metadata = {
  title: "Social Media | Shakir Barkati",
  description:
    "Connect with Shakir Barkati across LinkedIn, GitHub, Instagram, Facebook and X.",
  alternates: { canonical: "/social" },
  openGraph: {
    title: "Connect with Shakir Barkati",
    description: "All official social profiles of Shakir Barkati in one place.",
    url: "/social",
    type: "profile",
    images: [{ url: "/shakirbarkati.jpg", alt: "Shakir Barkati" }],
  },
};

export default function SocialPage() {
  return (
    <main className="flex h-[100dvh] min-h-[560px] flex-col overflow-hidden bg-off-white text-navy">
      <header className="relative z-10 shrink-0 border-b border-navy/10 bg-off-white/95">
        <div className="mx-auto flex min-h-[68px] w-full max-w-7xl items-center justify-between gap-5 px-5 sm:px-8 lg:px-10">
          <Link href="/" className="group flex shrink-0 items-center gap-3" aria-label="Shakir Barkati home">
            <span className="relative size-10 overflow-hidden rounded-xl bg-white ring-1 ring-navy/10">
              <Image src="/shakirbarkati.jpg" alt="Shakir Barkati" fill priority sizes="40px" className="object-cover" />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-bold tracking-tight">Shakir Barkati</span>
              <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.16em] text-slate">Software Developer</span>
            </span>
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
            <Link className="text-sm text-slate transition-colors hover:text-navy" href="/#what-i-do">Services</Link>
            <Link className="text-sm text-slate transition-colors hover:text-navy" href="/#experience">How I work</Link>
            <Link className="text-sm text-slate transition-colors hover:text-navy" href="/#about">About</Link>
          </nav>
          <Link
            href="mailto:shakirbarkati313@gmail.com?subject=Project%20Enquiry"
            className="inline-flex h-7 items-center justify-center gap-1 rounded-full bg-primary px-5 text-[0.8rem] font-medium text-primary-foreground transition-colors hover:bg-primary/80"
          >
            Let&apos;s talk <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </header>

      <section className="relative flex min-h-0 flex-1 items-center">
        <div className="pointer-events-none absolute -right-40 top-0 size-[420px] rounded-full bg-teal/10 blur-3xl" />
        <div className="relative mx-auto grid h-full w-full max-w-7xl items-center gap-8 overflow-hidden px-5 py-5 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14 lg:px-10 lg:py-8">
          <div className="relative z-10 flex min-h-0 flex-col justify-center">
            <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-teal/40 bg-white/70 px-4 py-2 text-xs font-semibold text-navy shadow-sm shadow-navy/5">
              <span className="size-2 rounded-full bg-teal" />
              Find me online
            </div>
            <div className="flex items-center gap-5 sm:gap-6">
              <div className="relative size-24 shrink-0 overflow-hidden rounded-2xl border-4 border-white shadow-lg shadow-navy/10 sm:size-32 lg:size-36">
                <Image src="/shakirbarkati.jpg" alt="Shakir Barkati" fill priority sizes="(max-width: 640px) 96px, 144px" className="object-cover" />
              </div>
              <div className="min-w-0">
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-teal sm:text-xs">Think. Design. Develop.</p>
                <h1 className="text-3xl font-semibold leading-[1.05] tracking-[-0.05em] sm:text-4xl lg:text-[clamp(2.3rem,4vw,3.5rem)]">Shakir Barkati</h1>
                <p className="mt-2 text-xs leading-5 text-slate sm:text-sm">Software Developer <span className="text-coral">·</span> Business Technology Partner</p>
              </div>
            </div>
            <p className="mt-6 max-w-md text-sm leading-7 text-slate sm:mt-8 sm:text-base">
              Follow my work, explore the things I build, and connect with me on your preferred platform.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-navy/10 pt-5 text-xs font-medium text-slate sm:mt-8">
              <span>Software & business solutions</span>
              <span className="text-coral">#ShakirBarkati</span>
            </div>
          </div>

          <div className="relative min-w-0 rounded-3xl border border-navy/10 bg-white p-3 shadow-[0_30px_90px_-55px_rgba(20,33,61,0.4)] sm:p-5">
            <div className="flex items-center justify-between border-b border-navy/10 px-2 pb-3 sm:px-3 sm:pb-4">
              <div>
                <p className="text-sm font-semibold">Let&apos;s connect</p>
                <p className="mt-1 text-[10px] text-slate sm:text-xs">My official social profiles</p>
              </div>
              <span className="rounded-full bg-teal/10 px-3 py-1.5 text-[10px] font-semibold text-teal">Social links</span>
            </div>
            <div className="pt-1">
              {profiles.map(({ name, handle, detail, href, icon: Icon, accent }) => (
                <Link
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[66px] items-center gap-3 border-b border-navy/8 px-2 py-2 transition-colors last:border-b-0 hover:bg-teal/5 sm:min-h-[75px] sm:gap-4 sm:px-3"
                >
                  <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${accent}`}>
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold">{name}</span>
                    <span className="mt-1 block truncate text-[10px] text-slate sm:text-xs">{handle}</span>
                  </span>
                  <span className="hidden text-xs text-slate sm:block">{detail}</span>
                  <ArrowUpRight className="size-4 shrink-0 text-slate/60 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal" />
                </Link>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between rounded-2xl bg-navy px-4 py-3 text-white sm:px-5">
              <div>
                <p className="text-xs font-semibold">Have a project in mind?</p>
                <p className="mt-1 text-[10px] text-white/60">Let&apos;s discuss what you need.</p>
              </div>
              <Link href="mailto:shakirbarkati313@gmail.com?subject=Project%20Enquiry" className="inline-flex items-center gap-2 text-xs font-semibold text-teal hover:text-white">
                Let&apos;s talk <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="shrink-0 border-t border-navy/10 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-3 text-[10px] text-slate sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <span className="font-medium text-navy">Shakir Barkati <span className="px-1 text-coral">·</span> Think. Design. Develop.</span>
          <span>© 2027 Shakir Barkati. All rights reserved.</span>
        </div>
      </footer>
    </main>
  );
}
