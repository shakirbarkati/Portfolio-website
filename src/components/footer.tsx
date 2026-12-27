import Image from "next/image";
import Link from "next/link";
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";

const footerSocials = [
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
  { label: "X", href: "https://x.com/sh69441", icon: FaXTwitter },
];

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#what-i-do" },
  { label: "Projects", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

// Keep the copyright year deterministic during static prerendering.
const COPYRIGHT_YEAR = 2026;

export function Footer() {
  return (
    <footer id="footer" className="site-footer" aria-label="Footer">
      <div className="footer-main">
        <Link
          href="#home"
          className="footer-profile"
          aria-label="Shakir Barkati — back to home"
        >
          <Image
            src="/shakirbarkati_revmoebg.png"
            alt=""
            width={64}
            height={64}
            className="footer-portrait"
          />
          <span className="footer-identity">
            <strong> Shakir Barkati</strong>
            <span>@shakirbarkati</span>
            {/* <span className="footer-tagline">Think. Design. Develop.</span> */}
          </span>
        </Link>

        <div className="footer-contact">
          <a href="mailto:shakirbarkati313@gmail.com">
            shakirbarkati313@gmail.com
          </a>
          <a
            href="https://wa.me/923213275166"
            target="_blank"
            rel="noopener noreferrer"
          >
            +92 321 3275166 · WhatsApp
          </a>
        </div>

        <nav className="footer-navigation" aria-label="Footer navigation">
          {footerLinks.map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
          <Link href="/privacy-policy">Privacy Policy</Link>
        </nav>

        <nav className="footer-socials" aria-label="Social media">
          {footerSocials.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
            >
              <Icon aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>

      <div className="footer-bottom">
        <span>© {COPYRIGHT_YEAR} Shakir Barkati. All rights reserved.</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
