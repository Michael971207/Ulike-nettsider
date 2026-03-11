import {
  Blocks,
  Bot,
  Gauge,
  Globe,
  Headset,
  LayoutTemplate,
  Lock,
  PencilRuler,
  Rocket,
  Search,
  ShieldCheck,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
};

export type ServiceItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type ProcessStep = {
  title: string;
  description: string;
};

export type PricingPlan = {
  title: string;
  price: string;
  subtitle: string;
  description?: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const brand = {
  name: "Aivory Studio",
  email: "hello@aivorystudio.com",
  whatsapp: "+62 000 0000 0000",
};

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Support", href: "/support" },
  { label: "Contact", href: "/contact" },
];

export const services: ServiceItem[] = [
  {
    title: "Website Design",
    description: "Premium layouts, modern visual systems, and clear user journeys crafted to make your business look instantly credible.",
    icon: PencilRuler,
  },
  {
    title: "Web Development",
    description: "Fast, responsive, production-ready builds using a scalable frontend stack that is easy to extend over time.",
    icon: LayoutTemplate,
  },
  {
    title: "SEO / SEO AI",
    description: "Solid on-page structure, metadata, content guidance, and AI-assisted SEO foundations built for discoverability.",
    icon: Search,
  },
  {
    title: "Speed Optimization",
    description: "We improve load times, technical performance, and perceived speed so your website feels premium across devices.",
    icon: Gauge,
  },
  {
    title: "CMS Setup",
    description: "Clean editing workflows, content collections, and simple maintenance systems your team can actually use.",
    icon: Blocks,
  },
  {
    title: "Security",
    description: "Practical hardening, cleaner setup, and safer website configurations to reduce issues and improve stability.",
    icon: Lock,
  },
  {
    title: "Support & Maintenance",
    description: "Ongoing updates, fixes, backups, and technical guidance so your site stays live, healthy, and current.",
    icon: Headset,
  },
  {
    title: "Growth Support",
    description: "We design for future pages, portfolio expansion, integrations, and business growth rather than short-term fixes.",
    icon: Rocket,
  },
];

export const reasons = [
  {
    title: "Premium by default",
    description: "We build polished websites with strong spacing, visual hierarchy, and a modern brand-first design language.",
    icon: ShieldCheck,
  },
  {
    title: "Performance-focused builds",
    description: "A website should look good and feel fast. We care about usability, speed, responsiveness, and technical quality.",
    icon: Gauge,
  },
  {
    title: "Long-term support",
    description: "We do not disappear after launch. We help with updates, refinements, maintenance, and practical support over time.",
    icon: Wrench,
  },
  {
    title: "Built to scale",
    description: "From small business sites to more advanced marketing pages, the structure is made to grow with your business.",
    icon: Globe,
  },
];

export const processSteps: ProcessStep[] = [
  {
    title: "Discovery",
    description: "We understand your business, your audience, and what the website needs to achieve.",
  },
  {
    title: "Strategy",
    description: "We shape the structure, content flow, priorities, and technical direction before design begins.",
  },
  {
    title: "Design",
    description: "We craft premium layouts, visual direction, and polished sections built around clarity and trust.",
  },
  {
    title: "Development",
    description: "We build the website cleanly, responsively, and with performance in mind.",
  },
  {
    title: "Launch",
    description: "After revisions and final checks, we publish the site and make sure everything is ready.",
  },
  {
    title: "Maintenance",
    description: "We continue with updates, support, monitoring, and improvements after launch.",
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    title: "Starter Website",
    price: "IDR 1,500,000 – 3,500,000",
    subtitle: "One-time payment, then monthly subscription Rp 850.000",
    description: "Best for individuals or small businesses.",
    features: [
      "1–3 pages (Landing, About, Contact)",
      "Template-based design with brand customization",
      "Mobile-responsive",
      "Contact form",
      "Basic SEO setup / SEO AI",
      "CMS access for content editing",
      "Includes 3 revision meetings",
    ],
    cta: "Choose Starter",
  },
  {
    title: "Business Website",
    price: "IDR 3,500,000 – 7,000,000",
    subtitle: "One-time payment, then monthly subscription Rp 850.000",
    description: "Ideal for growing companies.",
    features: [
      "5–10 pages",
      "Semi-custom design",
      "Blog / news section",
      "Contact forms & Google Maps",
      "Basic on-page SEO / SEO AI",
      "Speed optimization",
      "CMS training (basic)",
      "Includes 3 revision meetings",
    ],
    highlighted: true,
    cta: "Choose Business",
  },
  {
    title: "Pro Website",
    price: "IDR 7,000,000 – 10,000,000",
    subtitle: "One-time payment, then monthly subscription Rp 850.000",
    description: "For brands needing a more polished and scalable site.",
    features: [
      "Custom layout & sections",
      "Blog / portfolio",
      "Advanced performance optimization",
      "Enhanced security setup",
      "Admin training & documentation",
      "Includes 3 revision meetings",
    ],
    cta: "Choose Pro",
  },
  {
    title: "Monthly Website Maintenance",
    price: "IDR 200,000 – 800,000 / month",
    subtitle: "Flexible support for post-launch stability and improvements",
    features: [
      "System & plugin updates",
      "Security monitoring",
      "Website backups",
      "Uptime monitoring",
      "Minor content updates (1–2 hours/month)",
      "Technical support",
      "Monthly performance summary",
    ],
    cta: "Get Maintenance",
  },
];

export const addons = [
  "Additional page / section",
  "Custom form (advanced logic)",
  "Blog / news module",
  "Multi-language (2 languages)",
  "Basic SEO setup",
  "Advanced speed optimization",
  "WhatsApp chat button",
  "WhatsApp API integration",
  "Booking / appointment system",
  "E-commerce (basic store)",
  "Payment gateway integration",
  "Shipping / courier integration",
  "Membership / login system",
  "CRM / third-party API integration",
  "Custom dashboard / reporting",
];

export const supportCategories = [
  {
    title: "Content Updates",
    description: "Text changes, media swaps, page edits, and small layout refinements.",
    icon: PencilRuler,
  },
  {
    title: "System & Plugin Updates",
    description: "Routine updates that keep your website more stable, modern, and secure.",
    icon: Wrench,
  },
  {
    title: "Backups & Recovery",
    description: "Backup checks, rollback planning, and practical support if something breaks.",
    icon: ShieldCheck,
  },
  {
    title: "Speed Improvements",
    description: "Fixing bottlenecks, media issues, and technical setup that hurts performance.",
    icon: Gauge,
  },
  {
    title: "Security Checks",
    description: "Ongoing monitoring, practical hardening, and issue prevention.",
    icon: Lock,
  },
  {
    title: "Technical Troubleshooting",
    description: "Support for broken forms, layout issues, integrations, and website errors.",
    icon: Bot,
  },
];

export const supportFaqs: FaqItem[] = [
  {
    question: "Do you offer maintenance even if you did not build the website?",
    answer:
      "Yes. We can review your current setup first and then recommend the right maintenance scope based on the website platform, condition, and goals.",
  },
  {
    question: "How quickly do you respond to support requests?",
    answer:
      "That depends on the support plan and the issue type, but we aim to keep communication clear and practical. We can define response expectations during onboarding.",
  },
  {
    question: "Can you help with speed or SEO without a full redesign?",
    answer:
      "Yes. Many projects start with targeted improvements such as page speed tuning, content structure cleanup, or technical SEO adjustments.",
  },
  {
    question: "Do you also help with CMS training?",
    answer:
      "Yes. We can guide your team on how to update content, maintain pages, and use your website system with confidence.",
  },
];

export const contactFaqs: FaqItem[] = [
  {
    question: "What happens after I contact you?",
    answer:
      "We review your request, reply with the next step, and usually suggest a short discovery conversation if the project looks like a good fit.",
  },
  {
    question: "Can I start with a smaller project first?",
    answer:
      "Absolutely. Many clients begin with a landing page, redesign phase, or maintenance package before expanding further.",
  },
  {
    question: "Do you work with ongoing monthly support?",
    answer:
      "Yes. We offer maintenance and support plans for clients who want their website to stay updated and professionally managed over time.",
  },
];
