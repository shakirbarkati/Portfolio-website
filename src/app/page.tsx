import Image from "next/image";
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa6";
import { SiteHeader } from "@/components/site-header";
import { ProjectShowcase } from "@/components/project-showcase";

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
              Your digital partner â€” understanding business workflows and
              turning them into practical digital solutions.
            </p>
            <div className="hero-divider" aria-hidden="true" />
            <div className="technology-list" aria-label="Technologies I work with">
              <p className="eyebrow">TECHNOLOGIES I WORK WI¶»§q«^