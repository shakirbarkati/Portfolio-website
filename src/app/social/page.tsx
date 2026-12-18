import Image from "next/image";
import Link from "next/link";
import {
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
    detail: "Professional network",
    href: "https://linkedin.com/in/shakir-barkati-27331427b",
    icon: Linkedin,
    color: "text-[#0A66C2]",
  },
  {
    name: "GitHub",
    handle: "@shakirbarkati",
    detail: "Code & projects",
    href: "https://github.com/shakirbarkati",
    icon: Github,
    color: "text-navy",
  },
  {
    name: "Instagram",
    handle: "@shakirbarkati.dev",
    detail: "Social updates",
    href: "https://www.instagram.com/shakirbarkati.dev/",
    icon: Instagram,
    color: "text-[#C13584]",
  },
  {
    name: "Facebook",
    handle: "shakirbarkati.dev313",
    detail: "Community",
    href: "https://www.facebook.com/shakirbarkati.dev313",
    icon: Facebook,
    color: "text-[#1877F2]",
  },
  {
    name: "X",
    handle: "@sh69441",
    detail: "Thoughts & conversations",
    href: "https://x.com/sh69441",
    icon: Twitter,
    color: "text-navy",
  },
];

export const metadata = {
  title: "Social Media | Shakir Barkati",
  description:
    "Connect with Shakir Barkati across LinkedIn, GitHub, Instagram, Facebook and X.",
  alternates: { canonical: "/social" },
  openGraph: {
    title: "Connect with Shakir Barkati",
    description: "All official social profiles of Shakir Barkati in one place.",
    url: "/social",
    type: "profile",
    images: [{ url: "/images/shakirbarkati.jpg", alt: "Shakir Barkati" }],
  },
};

export default function SocialPage() {
  return (
    <main className="social-screen">
      <div className="social-shell">
        <header className="social-intro">
          <Link href="/" className="social-back">
            <span aria-hidden="true">←</span> Portfolio
          </Link>

          <div className="social-identity">
            <div className="social-photo">
              <Image
                src="/images/shakirbarkati.jpg"
                alt="Shakir Barkati"
                fill
                priority
                sizes="(max-width: 640px) 88px, 120px"
                className="object-cover"
              />
            </div>
            <div className="social-copy">
              <p className="social-tagline">Think. Design. Develop.</p>
              <h1>Shakir Barkati</h1>
              <p className="social-role">
                Software Developer <span>·</span> Business Technology Partner
              </p>
            </div>
          </div>

          <p className="social-description">
            Find me on these platforms. Follow my work, explore what I build,
            or get in touch.
          </p>
          <p className="social-hashtag">#ShakirBarkatiSocialMedia</p>
        </header>

        <section className="social-links" aria-label="Social media profiles">
          {profiles.map(({ name, handle, detail, href, icon: Icon, color }) => (
            <Link
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <span className={`social-icon ${color}`}>
                <Icon size={21} strokeWidth={1.8} />
              </span>
              <span className="social-link-copy">
                <span className="social-name">{name}</span>
                <span className="social-handle">{handle}</span>
              </span>
              <span className="social-detail">{detail}</span>
              <ArrowUpRight className="social-arrow" size={19} />
            </Link>
          ))}
        </section>

        <footer className="social-footer">
          <span>Have a project in mind?</span>
          <Link href="/#contact">Let’s talk <span aria-hidden="true">↗</span></Link>
          <span className="social-copyright">
            © {new Date().getFullYear()} Shakir Barkati
          </span>
        </footer>
      </div>

      <style>{`
        .social-screen {
          min-height: 100svh;
          height: 100dvh;
          overflow: hidden;
          background: #f5f7fa;
          color: #14213d;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 28px 36px;
        }
        .social-shell {
          width: min(100%, 1040px);
          display: grid;
          grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr);
          grid-template-rows: 1fr auto;
          column-gap: clamp(36px, 7vw, 88px);
          align-items: center;
        }
        .social-intro { min-width: 0; }
        .social-back {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: #64748b;
          font-size: 13px;
          font-weight: 500;
          text-decoration: none;
          transition: color .18s ease;
        }
        .social-back:hover { color: #14213d; }
        .social-back span { font-size: 18px; line-height: 1; }
        .social-identity {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-top: 38px;
        }
        .social-photo {
          position: relative;
          width: 116px;
          height: 116px;
          flex: 0 0 116px;
          overflow: hidden;
          border: 3px solid #fff;
          outline: 1px solid rgba(20,33,61,.12);
          background: #e2e8f0;
        }
        .social-copy { min-width: 0; }
        .social-tagline {
          margin: 0 0 8px;
          color: #119d91;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: .16em;
          text-transform: uppercase;
        }
        .social-copy h1 {
          margin: 0;
          font-size: clamp(27px, 3.2vw, 39px);
          line-height: 1.08;
          letter-spacing: -.055em;
          font-weight: 650;
        }
        .social-role {
          margin: 9px 0 0;
          color: #64748b;
          font-size: 12px;
          line-height: 1.6;
        }
        .social-role span { color: #ff6b4a; padding: 0 3px; }
        .social-description {
          max-width: 390px;
          margin: 28px 0 0;
          color: #64748b;
          font-size: 14px;
          line-height: 1.8;
        }
        .social-hashtag {
          margin: 17px 0 0;
          color: #14213d;
          font-size: 12px;
          font-weight: 650;
          letter-spacing: .01em;
        }
        .social-links {
          display: flex;
          flex-direction: column;
          border-top: 1px solid rgba(20,33,61,.13);
        }
        .social-link {
          min-height: 72px;
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 10px 3px;
          border-bottom: 1px solid rgba(20,33,61,.13);
          color: inherit;
          text-decoration: none;
          transition: background .18s ease, padding .18s ease;
        }
        .social-link:hover {
          padding-left: 10px;
          background: rgba(32,199,183,.055);
        }
        .social-icon {
          width: 38px;
          height: 38px;
          display: grid;
          place-items: center;
          flex: 0 0 38px;
          background: #fff;
          border: 1px solid rgba(20,33,61,.09);
        }
        .social-link-copy {
          display: flex;
          flex: 1;
          min-width: 0;
          flex-direction: column;
          gap: 4px;
        }
        .social-name { font-size: 14px; font-weight: 650; }
        .social-handle {
          overflow: hidden;
          color: #64748b;
          font-size: 11px;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .social-detail {
          color: #64748b;
          font-size: 11px;
          text-align: right;
        }
        .social-arrow { flex: 0 0 auto; color: #94a3b8; }
        .social-link:hover .social-arrow { color: #119d91; }
        .social-footer {
          grid-column: 1 / -1;
          display: flex;
          align-items: center;
          gap: 7px;
          margin-top: 34px;
          padding-top: 16px;
          border-top: 1px solid rgba(20,33,61,.13);
          color: #64748b;
          font-size: 12px;
        }
        .social-footer a {
          color: #14213d;
          font-weight: 650;
          text-decoration-color: #20c7b7;
          text-underline-offset: 4px;
        }
        .social-copyright { margin-left: auto; font-size: 11px; }
        @media (max-width: 700px) {
          .social-screen {
            padding: 18px 22px 16px;
            align-items: center;
          }
          .social-shell {
            width: min(100%, 440px);
            display: flex;
            flex-direction: column;
            align-items: stretch;
            gap: 20px;
          }
          .social-identity { gap: 15px; margin-top: 20px; }
          .social-photo { width: 82px; height: 82px; flex-basis: 82px; }
          .social-tagline { font-size: 9px; margin-bottom: 6px; }
          .social-copy h1 { font-size: clamp(25px, 7vw, 32px); }
          .social-role { font-size: 10px; margin-top: 6px; }
          .social-description { margin-top: 15px; font-size: 12px; line-height: 1.55; }
          .social-hashtag { margin-top: 8px; font-size: 11px; }
          .social-links { margin-top: 0; }
          .social-link { min-height: 61px; gap: 12px; padding: 7px 2px; }
          .social-icon { width: 34px; height: 34px; flex-basis: 34px; }
          .social-icon svg { width: 19px; height: 19px; }
          .social-name { font-size: 13px; }
          .social-handle { font-size: 10px; }
          .social-detail { display: none; }
          .social-footer { margin-top: 0; padding-top: 12px; font-size: 11px; }
          .social-copyright { font-size: 10px; }
        }
        @media (max-height: 720px) and (min-width: 701px) {
          .social-screen { padding-top: 16px; padding-bottom: 16px; }
          .social-identity { margin-top: 22px; }
          .social-photo { width: 94px; height: 94px; flex-basis: 94px; }
          .social-description { margin-top: 18px; }
          .social-link { min-height: 62px; }
          .social-footer { margin-top: 18px; }
        }
        @media (max-width: 380px) {
          .social-screen { padding-left: 16px; padding-right: 16px; }
          .social-identity { gap: 12px; }
          .social-photo { width: 72px; height: 72px; flex-basis: 72px; }
          .social-role { max-width: 220px; }
          .social-footer { flex-wrap: wrap; }
        }
      `}</style>
    </main>
  );
}
