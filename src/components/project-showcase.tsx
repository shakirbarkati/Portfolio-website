"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ImageCarousel } from "@/components/image-carousel";
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa6";

type Project = {
  name: string;
  description: string;
  category: string[];
  href: string;
  images: string[];
  overview: string;
  challenge: string;
  solution: string;
  features: string[];
  role: string;
  stack: string[];
  constraints?: string[];
  architecture?: string[];
  implementation?: { title: string; details: string[] }[];
  results?: string[];
  testimonial?: { quote: string; name: string };
};

const projects: Project[] = [
  {
    name: "RxPilot CRM",
    description: "Pharmacy CRM & Management System",
    category: ["CRM", "Pharmacy Management", "Inventory", "Procurement"],
    href: "https://rxpilot-ochre.vercel.app/",
    images: [
      "/projects/rxpilot1.png",
      "/projects/rxpilot2.png",
      "/projects/rxpilot3.png",
      "/projects/rxpilot4.png",
      "/projects/rxpilot5.png",
    ],
    overview:
      "RxPilot is a centralized pharmacy CRM built to digitize and coordinate product management, inventory control, vendor management, procurement, sales processing, and taxation. The goal was to bring interconnected pharmacy operations into one maintainable platform.",
    challenge:
      "Traditional pharmacy workflows can become fragmented across product records, vendor pricing, p¶»§q«^