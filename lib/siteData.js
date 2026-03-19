export const siteConfig = {
  brand: 'Bvolae Studios',
  shortBrand: 'Bvolae',
  logoLetter: 'B',
  tagline: 'Premium business websites',
  microTagline: 'Clearer trust. Stronger digital presence.',
  footerDescription:
    'We build premium business websites, clearer inquiry flows, and practical digital structure for companies that want a sharper online presence.',
  email: 'hello@bvolae.com',
  whatsappNumber: '6281234567890',
  whatsappDisplay: '+62 812-3456-7890',
  bookingLink: '/support#booking-form',
  supportLink: '/support',
  contactLink: '/support',
  shopLink: '/kjop',
};

export const exchangeRates = {
  IDR: 1,
  NOK: 0.00067,
  USD: 0.000064,
  EUR: 0.000059,
};

export const currencyMeta = {
  IDR: {
    label: 'IDR',
    symbol: 'Rp',
    locale: 'id-ID',
    maximumFractionDigits: 0,
  },
  NOK: {
    label: 'NOK',
    symbol: 'kr',
    locale: 'nb-NO',
    maximumFractionDigits: 0,
  },
  USD: {
    label: 'USD',
    symbol: '$',
    locale: 'en-US',
    maximumFractionDigits: 0,
  },
  EUR: {
    label: 'EUR',
    symbol: '€',
    locale: 'de-DE',
    maximumFractionDigits: 0,
  },
};

export function formatMoney(value, currency = 'IDR') {
  const meta = currencyMeta[currency] || currencyMeta.IDR;
  const rate = exchangeRates[currency] || 1;
  const converted = value * rate;

  const formatted = new Intl.NumberFormat(meta.locale, {
    maximumFractionDigits: meta.maximumFractionDigits,
  }).format(converted);

  if (currency === 'NOK') {
    return `${formatted} ${meta.symbol}`;
  }

  return `${meta.symbol}${formatted}`;
}

export const packages = [
  {
    slug: 'startup-business',
    name: 'Startup Business',
    baseRange: [3500000, 7000000],
    description:
      'A stronger package for startups and growing businesses that need a more serious digital presence, more content depth, and better conversion structure from day one.',
    summary:
      'Best for startups, agencies, consultants, service brands, and companies preparing to grow faster online.',
    ctaLabel: 'Schedule a booking for this package',
    items: [
      '5–10 fully structured pages',
      'Premium semi-custom design system',
      'Better content hierarchy and page flow',
      'Contact forms, inquiry routes, maps, and CTA sections',
      'Basic on-page SEO and performance improvements',
      'Mobile-first responsive layout',
      'CMS handover with editing guidance',
      '3 revision rounds included',
      'Optional ongoing maintenance after launch',
    ],
  },
  {
    slug: 'starter-website',
    name: 'Starter Website',
    baseRange: [1500000, 3500000],
    description:
      'A clean and efficient launch package for smaller businesses that need a polished website quickly without unnecessary complexity.',
    summary:
      'Best for solo founders, local businesses, simple service companies, and lean first-version launches.',
    ctaLabel: 'Schedule a booking for this package',
    items: [
      '1–3 pages',
      'Brand-adjusted premium template setup',
      'Responsive mobile-first design',
      'Contact section and call-to-action flow',
      'Basic SEO foundation',
      'Clean and modern visual structure',
      '3 revision rounds included',
    ],
  },
  {
    slug: 'pro-website',
    name: 'Pro Website',
    baseRange: [7000000, 10000000],
    description:
      'A more advanced package for brands that want a richer structure, stronger visual positioning, and a more premium digital experience across the site.',
    summary:
      'Best for established brands, ambitious businesses, premium services, and companies that need more flexibility and polish.',
    ctaLabel: 'Schedule a booking for this package',
    items: [
      'Custom section layouts and stronger brand direction',
      'Portfolio, showcase, or case-study sections',
      'Richer service breakdowns and page strategy',
      'Advanced speed and performance improvements',
      'Enhanced security setup',
      'Admin walkthrough and support documentation',
      '3 revision rounds included',
      'Scalable foundation for future growth',
    ],
  },
];

export const services = [
  {
    title: 'Website Design',
    text: 'We create premium business websites that improve first impressions, strengthen credibility, and present services in a cleaner and more modern way.',
  },
  {
    title: 'Booking & Contact Systems',
    text: 'We build smoother inquiry flows with forms, booking routes, WhatsApp actions, and stronger call-to-action placement so visitors can reach out faster.',
  },
  {
    title: 'Maintenance & Ongoing Updates',
    text: 'After launch, we can continue improving, updating, and maintaining the website so it stays current, professional, and easy to manage.',
  },
  {
    title: 'Structure & Conversion Direction',
    text: 'We help shape the layout, hierarchy, and content flow of the site so the business feels clearer, more trustworthy, and easier to understand.',
  },
];

export const team = [
  {
    name: 'Michael Moulay',
    role: 'Co-Founder & Tech Commander',
    subtitle:
      'Focused on frontend, product structure, implementation, and technical execution across the Bvolae experience.',
    image: null,
    initials: 'MM',
    imagePosition: 'center center',
  },
  {
    name: 'Izlam Bvolkoyevyn',
    role: 'Co-Founder Wolf in the North',
    subtitle: 'IT Consultant · Product Development Manager',
    image: '/images/team/izlam.jpg',
    initials: 'IB',
    imagePosition: 'center 10%',
  },
  {
    name: 'Oleg Kashalaba',
    role: ' Co-Founder · IT Consultant',
    subtitle: 'Head of Marketing',
    image: '/images/team/oleg.jpg',
    initials: 'OK',
    imagePosition: 'center 9%',
  },
  {
    name: 'Adistya Puspita',
    role: 'Secretary',
    subtitle: 'Employees Advisor · Head of Foreign Affairs',
    image: null,
    initials: 'AP',
    imagePosition: 'center center',
  },
];

export const testimonials = [
  {
    name: 'Daniel Hartono',
    company: 'Atlas Growth',
    quote:
      'The site felt more premium immediately. The structure was cleaner, the business looked stronger, and it became much easier for clients to take us seriously online.',
  },
  {
    name: 'Mina Solberg',
    company: 'Studio Nord',
    quote:
      'What stood out most was the balance between design and clarity. The final result looked modern, but it also explained our services much better than before.',
  },
  {
    name: 'Rafi Wibowo',
    company: 'Nexa Works',
    quote:
      'The process felt practical and smooth. We launched faster than expected and still ended up with a website that looked far more polished and professional.',
  },
];

export const portfolioItems = [
  {
    title: 'Bvolae Studios',
    badge: 'Agency Website',
    text: 'The main Bvolae Studios website with dark premium styling, structured service packages, booking flows, and a stronger digital brand presentation.',
    src: '/images/portfolio/c1004e73-2d93-4115-82b3-e1ee0fb4162b.png',
    href: 'https://bvolae.com/',
    displayUrl: 'bvolae.com',
    review:
      'Sharper structure, cleaner presentation, and a more premium first impression.',
  },
  {
    title: 'Kakehuset',
    badge: 'E-commerce / Bakery',
    text: 'A bakery-focused website direction with product presentation, ordering logic, visual merchandising, and a warmer customer-facing experience.',
    src: '/images/portfolio/aea01c77-0387-4726-aeb9-48e48c96e691.png',
    href: 'https://kakehuset.com/',
    displayUrl: 'kakehuset.com',
    review:
      'More product-focused, more inviting, and easier for customers to browse.',
  },
  {
    title: 'Sample Startup Site',
    badge: 'Startup Website',
    text: 'A startup-oriented structure showing how we build modern landing pages with clearer offers, stronger call-to-actions, and more serious business presentation.',
    src: '/images/portfolio-builder.svg',
    href: '',
    displayUrl: 'Concept showcase',
    review:
      'Cleaner first screen, stronger messaging, and better conversion direction.',
  },
];