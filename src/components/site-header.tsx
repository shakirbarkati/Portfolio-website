"use client";

import Link from "next/link";

const navigation = [
  { label: "Services", href: "#what-i-do" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "mailto:shakirbarkati313@gmail.com?subject=Project%20Enquiry" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="#home" className="brand-mark" aria-label="Shakir Barkati home">
        <span className="brand-name">Shakir Barkati</span>
        <span className="brand-handle">@shakirbarkati</span>
      </Link>
      <nav aria-label="Main navigation" className="main-navigation">
        {navigation.map((item) => (
          <Link key={item.href} href={item.href}>{item.label}</Link>
        ))}
      </nav>
      <span className="header-signature">Think. Design. Develop.</span>
    </header>
  );
}
