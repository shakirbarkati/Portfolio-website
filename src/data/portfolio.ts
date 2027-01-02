import {
  BarChart3,
  Database,
  Layers3,
  MonitorSmartphone,
  ShoppingCart,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export type PortfolioProject = {
  id: string;
  title: string;
  category: "Custom CRM" | "Custom Website" | "E-commerce" | "Business Dashboard";
  description: string;
  url?: string;
  sourceUrl?: string;
  technologies?: string[];
  icon: LucideIcon;
  /** Add public paths such as /images/projects/dashboard-name.webp when screenshots are ready. */
  images?: string[];
  previewNote?: string;
};

export const services = [
  {
    number: "01",
    icon: Workflow,
    title: "Custom CRM Systems",
    description:
      "Bring customer records, sales activity and team workflows into one system built around the way your business operates.",
    outcomes: ["Customer and lead management", "Role-based access", "Follow-ups and workflow tracking"],
  },
  {
    number: "02",
    icon: BarChart3,
    title: "Business Dashboards",
    description:
      "Make important business information easier to understand with focused dashboards, reports and operational insights.",
    outcomes: ["Operational overviews", "Reports and summaries", "Clear performance indicators"],
  },
  {
    number: "03",
    icon: MonitorSmartphone,
    title: "Custom Web Applications",
    description:
      "Replace repetitive manual work with practical web applications that help your people get things done.",
    outcomes: ["Purpose-built features", "Responsive interfaces",¶»§q«^