import Image from "next/image";
import { SiteHeader } from "@/src/components/site-header";

type SocialPlatform = "linkedin" | "github" | "instagram" | "facebook";

const socialLinks: { label: string; href: string; platform: SocialPlatform }[] = [
  { label: "LinkedIn", href: "https://linkedin.com/in/shakir-barkati-27331427b", platform: "linkedin" },
  { label: "GitHub", href: "https://github.com/shakirbarkati", platform: "github" },
  { label: "Instagram", href: "https://www.instagram.com/shakirbarkati.dev/", platform: "instagram" },
  { label: "Facebook", href: "https://www.facebook.com/shakirbarkati.dev313", platform: "facebook" },
];

function SocialIcon({ platform }: { platform: SocialPlatform }) {
  const common = {
    "aria-hidden": true as const,
    viewBox: "0 0 24 24",
    width: 18,
    height: 18,
    fill: "currentColor",
  };

  switch (platform) {
    case "linkedin":
      return <svg {...common}><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" /></svg>;
    case "github":
      return <svg {...common}><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.23-5.1 5.51.4.35.75 1.03.75 2.08V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z" /></svg>;
    case "instagram":
      return <svg {...common}><path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-3.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z" /></svg>;
    case "facebook":
      return <svg {...common}><path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.4-.1-2.6-.1-2.6 0-4.3 1.6-4.3 4.5V10H7v3h2.9v8h3.6Z" /></svg>;
  }
}

export default function Home() {
  return (
    <main className="portfolio-shell">
      <section className="content-panel" aria-label="Portfolio content">
        <SiteHeader />
        <div className="content-scroll">
          <section id="home" className="content-section">
            <p className="eyebrow">THINK. DESIGN. DEVELOP.</p>
            <h1>Muhammad Shakir Barkati</h1>
            <p className="intro-role">Independent Web Developer &amp; Business Solutions Partner</p>
            <div className="section-placeholder" aria-label="Content area reserved for future sections">
              <span>Content sections will be added here.</span>
            </div>
          </section>
          <section className="content-section content-section-next" aria-label="Future content section">
            <span className="section-index">01 / NEXT SECTION</span>
          </section>
        </div>
      </section>

      <aside className="visual-panel" aria-label="Portrait and social links">
        <Image
          src="/images/shakirbarkati.jpg"
          alt="Portrait of Muhammad Shakir Barkati"
          fill
          priority
          sizes="(max-width: 767px) 100vw, 45vw"
          className="portrait-image"
        />
        <div className="social-rail" aria-label="Social media links">
          {socialLinks.map(({ label, href, platform }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
              <SocialIcon platform={platform} />
            </a>
          ))}
        </div>
      </aside>
    </main>
  );
}
