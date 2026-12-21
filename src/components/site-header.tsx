"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const navigation = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
];

export function SiteHeader() {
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
