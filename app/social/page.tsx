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
  ¶»§q«^