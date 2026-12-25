import Image from "next/image";
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa6";
import { SiteHeader } from "@/src/components/site-header";

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/shakir-barkati-27331427b",
    icon: FaLinkedinIn,
  },
  { label: "GitHub", href: "https://github.com/shakirbarkati", icon: FaGithub },
  {
    label: "Instagram",
    href: "https://www.instagram.com/shakirbarkati.dev/",
    icon: FaInstagram,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/shakirbarkati.dev313",
    icon: FaFacebookF,
  },
];

export default function Home() {
  return (
    <main className="portfolio-shell">
      <section className="content-panel" aria-label="Portfolio content">
        <SiteHeader />
        <div className="content-scroll">
          <section id="home" className="content-section">
            <p className="eyebrow hero-eyebrow">THINK. DESIGN. DEVELOP.</p>
            <h1>Muhammad Shakir Barkati</h1>
            <p className="hero-tagline">
              Your digital partner — understanding business workflows and
              turning them into practical digital solutions.
            </p>
            <div className="hero-divider" aria-hidden="true" />
            <div className="technology-list" aria-label="Technologies I work with">
              <p className="eyebrow">TECHNOLOGIES I WORK WITH</p>
              <p className="technology-names">
                HTML · CSS · JavaScript · TypeScript · React · Next.js · Tailwind CSS · PHP · WordPress · MongoDB
              </p>
            </div>
          </section>
          <section
            className="content-section content-section-next"
            aria-label="Future content section"
          >
            <span className="section-index">01 / NEXT SECTION</span>
          </section>
        </div>
      </section>

      <aside className="visual-panel" aria-label="Portrait and social links">
        <Image
          src="/Professional LinkedIn Headshot.png"
          alt="Portrait of Muhammad Shakir Barkati"
          fill
          priority
          sizes="(max-width: 767px) 100vw, 45vw"
          className="portrait-image"
        />
        <div className="social-rail" aria-label="Social media links">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
            >
              <Icon aria-hidden="true" size={18} />
            </a>
          ))}
        </div>
      </aside>
    </main>
  );
}
