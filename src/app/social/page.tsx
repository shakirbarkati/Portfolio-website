import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Twitter,
} from "lucide-react";

const profiles = [
  {
    name: "LinkedIn",
    handle: "shakir-barkati-27331427b",
    description: "Professional updates, business conversations and work experience.",
    href: "https://linkedin.com/in/shakir-barkati-27331427b",
    icon: Linkedin,
    label: "Professional network",
    accent: "bg-[#0A66C2]/10 text-[#0A66C2]",
  },
  {
    name: "GitHub",
    handle: "@shakirbarkati",
    description: "Explore repositories, development work and code experiments.",
    href: "https://github.com/shakirbarkati",
    icon: Github,
    label: "Code & projects",
    accent: "bg-navy/10 text-navy",
  },
  {
    name: "Instagram",
    handle: "@shakirbarkati.dev",
    description: "Personal brand, development content and updates.",
    href: "https://www.instagram.com/shakirbarkati.dev/",
    icon: Instagram,
    label: "Social updates",
    accent: "bg-[#D9468D]/10 text-[#C13584]",
  },
  {
    name: "Facebook",
    handle: "shakirbarkati.dev313",
    description: "Connect and follow updates on Facebook.",
    href: "https://www.facebook.com/shakirbarkati.dev313",
    icon: Facebook,
    label: "Community",
    accent: "bg-[#1877F2]/10 text-[#1877F2]",
  },
  {
    name: "X",
    handle: "@sh69441",
    description: "Short thoughts, conversations and industry discussions.",
    href: "https://x.com/sh69441",
    icon: Twitter,
    label: "Thoughts & conversations",
    accent: "bg-navy/10 text-navy",
  },
];

export const metadata = {
  title: "Social Media | Shakir Barkati",
  description:
    "Connect with Shakir Barkati across LinkedIn, GitHub, Instagram, Facebook and X.",
  alternates: {
    canonical: "/social",
  },
  openGraph: {
    title: "Connect with Shakir Barkati",
    description:
      "Find all official social profiles of Shakir Barkati in one place.",
    url: "/social",
    type: "profile",
  },
};

export default function SocialPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-off-white px-5 py-10 text-navy sm:px-8 sm:py-16">
      <div className="pointer-events-none absolute -right-40 -top-40 size-[460px] rounded-full bg-teal/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-48 -left-40 size-[420px] rounded-full bg-coral/10 blur-3xl" />

      <div className="relative mx-auto max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate transition-colors hover:text-navy"
        >
          <ArrowLeft className="size-4" />
          Back to portfolio
        </Link>

        <header className="mt-12 text-center sm:mt-16">
          <div className="mx-auto flex size-20 items-center justify-center rounded-[1.7rem] bg-navy text-2xl font-semibold tracking-tight text-white shadow-xl shadow-navy/15">
            SB
          </div>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-teal">
            Think. Design. Develop.
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
            Find me around the web.
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-slate sm:text-base">
            I&apos;m Shakir Barkati — Software Developer &amp; Business Technology
            Partner. These are the places where you can connect with me and
            follow my work.
          </p>
          <p className="mt-5 text-sm font-semibold text-navy">
            #ShakirBarkatiSocialMedia
          </p>
        </header>

        <section aria-label="Social media profiles" className="mt-12 space-y-3">
          {profiles.map((profile) => {
            const Icon = profile.icon;
            return (
              <Link
                key={profile.name}
                href={profile.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-navy/10 bg-white/90 p-4 shadow-sm shadow-navy/[0.02] transition-all duration-200 hover:-translate-y-0.5 hover:border-teal/50 hover:shadow-lg hover:shadow-navy/5 sm:p-5"
              >
                <span
                  className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${profile.accent}`}
                >
                  <Icon className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold">{profile.name}</span>
                    <span className="rounded-full bg-off-white px-2.5 py-1 text-[10px] font-medium text-slate">
                      {profile.label}
                    </span>
                  </span>
                  <span className="mt-1 block text-xs font-medium text-slate">
                    {profile.handle}
                  </span>
                  <span className="mt-2 block text-xs leading-5 text-slate sm:text-sm">
                    {profile.description}
                  </span>
                </span>
                <ArrowUpRight className="size-5 shrink-0 text-slate/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal" />
              </Link>
            );
          })}
        </section>

        <footer className="mt-12 border-t border-navy/10 pt-6 text-center">
          <p className="text-xs text-slate">
            Have a project in mind?{" "}
            <Link
              href="/#contact"
              className="font-semibold text-navy underline decoration-teal decoration-2 underline-offset-4 hover:text-teal"
            >
              Let&apos;s talk
            </Link>
          </p>
          <p className="mt-5 text-[11px] text-slate/70">
            © {new Date().getFullYear()} Shakir Barkati. Think. Design. Develop.
          </p>
        </footer>
      </div>
    </main>
  );
}
