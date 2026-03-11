export type IconName =
  | "shield"
  | "sparkles"
  | "badge"
  | "heart"
  | "stars"
  | "scan"
  | "laser"
  | "droplets"
  | "sun"
  | "flower"
  | "user";

export type NavLink = { label: string; href: string };
export type Feature = { title: string; description: string; icon: IconName };
export type Treatment = {
  title: string;
  category: string;
  description: string;
  image: string;
  duration: string;
};
export type Product = {
  name: string;
  category: string;
  description: string;
  price: string;
  image: string;
  badge?: string;
};
export type Doctor = {
  name: string;
  title: string;
  bio: string;
  image: string;
};
export type Testimonial = {
  name: string;
  treatment: string;
  quote: string;
  image: string;
};
export type FAQ = { question: string; answer: string };

export const brand = {
  name: "Lumina Aesthetic Clinic",
  tagline: "Advanced Skin, Laser & Beauty Treatments",
  email: "hello@luminaaesthetic.com",
  phone: "+62 000 0000 0000",
  whatsapp: "+62 000 0000 1111",
  address: "123 Lumina Avenue, Central District",
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Treatments", href: "/treatments" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const trustFeatures: Feature[] = [
  {
    title: "Certified Experts",
    description: "A highly trained team focused on skin confidence, treatment quality, and patient comfort.",
    icon: "badge",
  },
  {
    title: "Modern Technology",
    description: "Advanced devices, updated protocols, and clinically informed treatment planning.",
    icon: "scan",
  },
  {
    title: "Personalized Care",
    description: "Every treatment plan is tailored to your skin goals, lifestyle, and treatment history.",
    icon: "heart",
  },
  {
    title: "Premium Experience",
    description: "Luxury interiors, seamless booking, and a refined experience from consultation to aftercare.",
    icon: "stars",
  },
  {
    title: "Safe Treatments",
    description: "Client wellbeing comes first with careful assessments, clear guidance, and monitored protocols.",
    icon: "shield",
  },
  {
    title: "Trusted Results",
    description: "We focus on visible progress, realistic outcomes, and supportive long-term skincare journeys.",
    icon: "sparkles",
  },
];

export const treatments: Treatment[] = [
  {
    title: "Laser Hair Removal",
    category: "Laser",
    description: "Precision laser sessions designed for smoother skin, reduced regrowth, and long-term convenience.",
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80",
    duration: "30–60 min",
  },
  {
    title: "Hydra Facial Therapy",
    category: "Facials",
    description: "Deep hydration, brightening infusion, and skin-refreshing exfoliation for a healthy glow.",
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=900&q=80",
    duration: "50 min",
  },
  {
    title: "Acne Recovery Program",
    category: "Acne",
    description: "Structured acne care combining treatment planning, calming protocols, and home-care support.",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
    duration: "45 min",
  },
  {
    title: "Brightening Peel",
    category: "Brightening",
    description: "An even-toned complexion approach focused on dullness, texture, and post-acne marks.",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80",
    duration: "40 min",
  },
  {
    title: "Skin Rejuvenation",
    category: "Rejuvenation",
    description: "Refine texture, improve radiance, and support smoother, healthier-looking skin over time.",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80",
    duration: "60 min",
  },
  {
    title: "Lift & Firm Therapy",
    category: "Anti-Aging",
    description: "A premium anti-aging treatment plan for firmness, elasticity, and refined contours.",
    image: "https://images.unsplash.com/photo-1509785307050-d4066910ec1e?auto=format&fit=crop&w=900&q=80",
    duration: "60 min",
  },
  {
    title: "Contour Body Care",
    category: "Body",
    description: "Targeted body treatments focused on skin smoothness, contour support, and visible confidence.",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
    duration: "60–75 min",
  },
  {
    title: "Wellness IV Drip",
    category: "Wellness",
    description: "Clinic-led wellness support designed to complement recovery, hydration, and overall vitality.",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80",
    duration: "45 min",
  },
];

export const products: Product[] = [
  {
    name: "Radiance Cleanser",
    category: "Cleansers",
    description: "A gentle daily cleanser that removes buildup while preserving softness and hydration.",
    price: "$26",
    image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=80",
    badge: "Best Seller",
  },
  {
    name: "Glow Repair Serum",
    category: "Serums",
    description: "A lightweight serum designed to support brightness, smoothness, and healthy-looking skin tone.",
    price: "$48",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Barrier Moisture Cream",
    category: "Moisturizers",
    description: "Nourishing hydration for skin comfort, barrier support, and post-treatment recovery routines.",
    price: "$38",
    image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Daily Defense SPF 50",
    category: "Sunscreen",
    description: "A lightweight broad-spectrum sunscreen for daily protection and a clean finish.",
    price: "$34",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80",
    badge: "Clinic Favorite",
  },
  {
    name: "Clarifying Acne Gel",
    category: "Acne Care",
    description: "A focused acne-support product to help calm congestion and improve clarity over time.",
    price: "$32",
    image: "https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Luminous Tone Essence",
    category: "Brightening",
    description: "A glow-focused formula for clients who want radiance and refined texture in one step.",
    price: "$44",
    image: "https://images.unsplash.com/photo-1626784215021-2e39ccf971cd?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Recovery Mist",
    category: "Post-Treatment Care",
    description: "A calming mist created to support post-procedure comfort and skin hydration.",
    price: "$24",
    image: "https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Night Renewal Oil",
    category: "Serums",
    description: "A silky evening formula that supports softness, glow, and overnight nourishment.",
    price: "$52",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=80",
  },
];

export const doctors: Doctor[] = [
  {
    name: "Dr. Maya Hartono",
    title: "Medical Director",
    bio: "Focused on advanced skin rejuvenation, laser planning, and refined treatment programs built around patient safety.",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Dr. Elena Ward",
    title: "Aesthetic Physician",
    bio: "Specializes in brightening, acne-focused protocols, and natural-looking skin confidence treatments.",
    image: "https://images.unsplash.com/photo-1594824475317-82c0e361e1d8?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Sophia Bennett",
    title: "Senior Skin Therapist",
    bio: "Guides clients through facial treatment journeys, aftercare routines, and clinic skincare product matching.",
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80",
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Nadia F.",
    treatment: "Laser Hair Removal",
    quote: "The clinic felt calm, premium, and very professional. My consultation was detailed and the results have been incredibly worth it.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Rachel M.",
    treatment: "Hydra Facial Therapy",
    quote: "Everything from the booking flow to the treatment room felt polished. My skin looked brighter after the first session.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Celine A.",
    treatment: "Acne Recovery Program",
    quote: "I appreciated how personal the approach was. They explained the plan clearly and recommended products that actually made sense.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80",
  },
];

export const treatmentFaqs: FAQ[] = [
  {
    question: "Which treatment is right for me?",
    answer: "The best place to start is a consultation. We review your skin goals, current routine, and treatment history before recommending a plan.",
  },
  {
    question: "Are consultations available?",
    answer: "Yes. We offer consultation-first booking so clients can understand the best fit before committing to a treatment package.",
  },
  {
    question: "How many sessions do I need?",
    answer: "That depends on the treatment type, your skin condition, and the result you want. We outline this clearly in your treatment plan.",
  },
  {
    question: "Is there downtime?",
    answer: "Some treatments have little to no downtime, while others may involve temporary redness or sensitivity. We explain aftercare in advance.",
  },
  {
    question: "Which products should I use after treatment?",
    answer: "We recommend post-treatment care based on the procedure and your skin needs, including calming, barrier-supporting, and SPF products.",
  },
  {
    question: "Can I buy skincare online?",
    answer: "Yes. Our products page is designed like a premium clinic e-store so clients can browse featured skincare and aftercare essentials.",
  },
];

export const productCategories = [
  "All",
  "Cleansers",
  "Serums",
  "Moisturizers",
  "Sunscreen",
  "Acne Care",
  "Brightening",
  "Post-Treatment Care",
];
