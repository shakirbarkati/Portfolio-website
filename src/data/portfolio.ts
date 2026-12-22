import {
  BarChart3,
  Code2,
  Database,
  Layers3,
  MonitorSmartphone,
  ShoppingCart,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export type InquiryField = {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "date" | "time" | "textarea" | "select";
  placeholder?: string;
  required?: boolean;
  options?: string[];
};

export type ProjectInquiry = {
  title: string;
  description: string;
  scheduleMeeting: {
    title: string;
    description: string;
    fields: InquiryField[];
    submitLabel: string;
  };
  contactUs: {
    title: string;
    description: string;
    fields: InquiryField[];
    submitLabel: string;
  };
};

export type PortfolioProject = {
  id: string;
  title: string;
  category:
    | "Custom CRM"
    | "Custom Website"
    | "E-commerce"
    | "Business Dashboard";
  description: string;
  url?: string;
  sourceUrl?: string;
  technologies?: string[];
  icon: LucideIcon;
  /** Single image URL or public path for the project preview. */
  image?: string;
  /** Optional additional screenshots; the first is used as the card preview. */
  images?: string[];
  previewNote?: string;
  /** Add this object to enable the reusable inquiry dialog for this project. */
  inquiry?: ProjectInquiry;
};

export const services = [
  {
    number: "01",
    icon: Workflow,
    title: "Custom CRM Systems",
    description:
      "Bring customer records, sales activity and team workflows into one system built around the way your business operates.",
    outcomes: [
      "Customer and lead management",
      "Role-based access",
      "Follow-ups and workflow tracking",
    ],
  },
  {
    number: "02",
    icon: BarChart3,
    title: "Business Dashboards",
    description:
      "Make important business information easier to understand with focused dashboards, reports and operational insights.",
    outcomes: [
      "Operational overviews",
      "Reports and summaries",
      "Clear performance indicators",
    ],
  },
  {
    number: "03",
    icon: MonitorSmartphone,
    title: "Custom Web Applications",
    description:
      "Replace repetitive manual work with practical web applications that help your people get things done.",
    outcomes: [
      "Purpose-built features",
      "Responsive interfaces",
      "Connected business workflows",
    ],
  },
  {
    number: "04",
    icon: Database,
    title: "Business Management Systems",
    description:
      "Organise products, stock, orders, records and everyday processes in a system that fits your requirements.",
    outcomes: [
      "Centralised records",
      "Inventory and order workflows",
      "Structured access and data",
    ],
  },
  {
    number: "05",
    icon: ShoppingCart,
    title: "E-commerce Websites",
    description:
      "Create a straightforward online shopping experience and a manageable foundation for your online store.",
    outcomes: [
      "Product catalogues",
      "Shopping and order flows",
      "Store management features",
    ],
  },
  {
    number: "06",
    icon: Layers3,
    title: "WordPress Development",
    description:
      "Build and improve WordPress websites with custom themes, plugins and business-focused functionality.",
    outcomes: [
      "Business websites",
      "Custom plugins and themes",
      "Website improvements",
    ],
  },
];

export const projects: PortfolioProject[] = [
  {
    id: "rxpilot",
    title: "RxPilot",
    category: "Custom CRM",
    description:
      "A pharmacy CRM and distribution management application covering product and stock records, customers, vendors, purchasing, sales, invoices and custom access permissions.",
    url: "https://rxpilot-ochre.vercel.app/",
    sourceUrl: "https://github.com/edeveloper313/pharmacy-nextjs",
    images: [
      "/images/rxpilot.png",
      "/images/rxpilot-vendorpage.png",
      "/images/rxpilot-masterdatapage.png",
    ],
    technologies: ["Next.js", "TypeScript", "MongoDB", "MUI"],
    icon: Workflow,
    inquiry: {
      title: "Let's discuss your project",
      description:
        "Interested in a business system like RxPilot? Choose how you would like to get started.",
      scheduleMeeting: {
        title: "Schedule a Meeting",
        description:
          "Share a suitable date and time, and your preferred contact detail.",
        submitLabel: "Request a meeting",
        fields: [
          { name: "name", label: "Your name", type: "text", placeholder: "Enter your name", required: true },
          { name: "contact", label: "Email or phone number", type: "text", placeholder: "you@example.com or +1 234 567 890", required: true },
          { name: "date", label: "Preferred date", type: "date", required: true },
          { name: "time", label: "Preferred time", type: "time", required: true },
        ],
      },
      contactUs: {
        title: "Contact Us",
        description:
          "Tell me a little about yourself, your business and what you need.",
        submitLabel: "Send inquiry",
        fields: [
          { name: "name", label: "Your name", type: "text", placeholder: "Enter your name", required: true },
          { name: "contact", label: "Email or phone number", type: "text", placeholder: "Email address or phone number", required: true },
          { name: "business", label: "Business name", type: "text", placeholder: "Your business name" },
          { name: "businessType", label: "Business type", type: "select", required: true, options: ["Pharmacy", "Retail business", "Wholesale / Distribution", "Startup", "Other"] },
          { name: "service", label: "What do you need?", type: "select", required: true, options: ["Custom CRM system", "Business dashboard", "Web application", "Business management system", "Other"] },
          { name: "details", label: "Brief project details", type: "textarea", placeholder: "What would you like to improve or build?", required: true },
        ],
      },
    },
  },
  {
    id: "flashai",
    title: "FlashAI",
    category: "Custom Website",
    description: "A custom website project.",
    url: "https://flashai-vert.vercel.app/",
    icon: MonitorSmartphone,
  },
  {
    id: "nlc-website",
    title: "NLC Website",
    category: "Custom Website",
    description: "A custom website project.",
    url: "https://nlc-website.vercel.app/",
    icon: MonitorSmartphone,
  },
  {
    id: "bin-zahra",
    title: "Bin Zahra",
    category: "E-commerce",
    description: "An e-commerce website.",
    url: "https://binzahra.pk/",
    icon: ShoppingCart,
  },
  {
    id: "getsmart",
    title: "GetSmart",
    category: "E-commerce",
    description: "An e-commerce website.",
    url: "https://getsmart.com.pk/",
    icon: ShoppingCart,
  },
  {
    id: "business-dashboards",
    title: "Business Dashboards",
    category: "Business Dashboard",
    description:
      "Selected dashboard work is represented by screenshots because the live client systems are currently in use and are not publicly accessible.",
    icon: BarChart3,
    images: [],
    previewNote: "Dashboard screenshots will be added here.",
  },
];

export const process = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Understand your business, current workflow, users and the problem that needs solving.",
  },
  {
    number: "02",
    title: "Planning",
    description:
      "Agree on scope, priorities and a practical plan before development begins.",
  },
  {
    number: "03",
    title: "UI/UX design",
    description:
      "Shape a clear, accessible interface around the people who will use the solution.",
  },
  {
    number: "04",
    title: "Development",
    description:
      "Build the agreed functionality in manageable steps and keep communication clear.",
  },
  {
    number: "05",
    title: "Testing",
    description:
      "Review workflows, fix issues and check the experience across screen sizes.",
  },
  {
    number: "06",
    title: "Launch & support",
    description:
      "Prepare the handover and discuss ongoing maintenance or future improvements if needed.",
  },
];

export const faqs = [
  {
    question: "What kind of businesses do you work with?",
    answer:
      "I work with small and medium businesses, startups, entrepreneurs, e-commerce businesses and agencies that need a development partner. The best starting point is the business problem and the scope of the work.",
  },
  {
    question: "Can you build a system around our existing workflow?",
    answer:
      "Yes. The discovery stage is used to understand how your team currently works. The proposed solution is then planned around the real workflow rather than forcing an unrelated process onto your business.",
  },
  {
    question: "Do you work with clients outside Pakistan?",
    answer:
      "Yes, I am open to working with local and international clients. We can agree on communication, project milestones and working arrangements before the project starts.",
  },
  {
    question: "How do you decide the project cost and timeline?",
    answer:
      "Cost and timeline depend on the requirements, complexity, integrations and agreed scope. After understanding the project, I can discuss a realistic estimate. I do not publish fixed prices for work that has not been scoped.",
  },
  {
    question: "Will I be able to request changes or support after launch?",
    answer:
      "Project feedback and revisions are agreed as part of the scope. After handover, further improvements or ongoing support can be discussed separately according to your needs.",
  },
];

export const technologies = [
  "Next.js",
  "React",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "MUI",
  "Node.js",
  "MongoDB",
  "WordPress",
];

export const workingPrinciples = [
  {
    title: "Understand before building",
    description:
      "Start with your business process and the problem you want to solve.",
  },
  {
    title: "Solutions shaped to fit",
    description:
      "Choose features and workflows around your actual requirements.",
  },
  {
    title: "Communication that is clear",
    description:
      "Discuss scope, progress and decisions without unnecessary complexity.",
  },
  {
    title: "A focus on handover",
    description: "Build with maintainability and a clear handover in mind.",
  },
];

export const serviceHighlights = [
  "Custom CRM",
  "Business Dashboards",
  "Web Applications",
  "Business Management",
  "WordPress",
];

export const projectFilters = [
  "All",
  "Custom CRM",
  "Custom Website",
  "E-commerce",
  "Business Dashboard",
] as const;
