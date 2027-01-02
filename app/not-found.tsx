import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Compass, Home } from "lucide-react";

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
                src="/shakirbarkati.jpg"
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
     ¶»§q«^