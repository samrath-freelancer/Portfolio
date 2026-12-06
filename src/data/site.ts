export const siteConfig = {
  name: "Santhosh K",
  title: "Freelance Web Designer",
  tagline: "I build fast, modern websites for small businesses and creators.",
  description:
    "I build fast, modern websites for small businesses and creators. Live in 7 days, fixed price. Mobile-first, free revisions, and a website that actually converts.",
  url: "https://santhoshk.dev",
  email: "hello@santhoshk.dev",
  location: "India",
  availability: "Available for new projects",
  whatsapp: "+91XXXXXXXXXX",
  calLink: "https://calendly.com/santhoshk/15min",
  resumeUrl: "/resume.pdf",
  social: {
    github: "https://github.com/santhoshk",
    linkedin: "https://linkedin.com/in/santhoshk",
    twitter: "https://x.com/santhoshk_dev",
    calendly: "https://calendly.com/santhoshk/15min",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Work", href: "/work" },
    { label: "Pricing", href: "/pricing" },
    { label: "Process", href: "/process" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
};

export const stats = [
  { value: "7 days", label: "Delivery time" },
  { value: "Fixed price", label: "No hidden costs" },
  { value: "Mobile-first", label: "Every site" },
  { value: "Free revisions", label: "Until you're happy" },
];

export const stack = [
  "Next.js",
  "Tailwind CSS",
  "TypeScript",
  "Vercel",
  "Resend",
  "Framer Motion",
];

export const packages = [
  {
    name: "Starter",
    price: "₹15,000",
    pricePeriod: "one-time",
    description: "Perfect for local businesses and creators who need a simple, professional online presence.",
    includes: [
      "1-page website",
      "Mobile-responsive design",
      "Contact form",
      "Basic SEO setup",
      "Google Business profile linking",
      "7-day delivery",
    ],
    cta: "Choose Starter",
    featured: false,
    color: "from-primary to-accent",
  },
  {
    name: "Business",
    price: "₹35,000",
    pricePeriod: "one-time",
    description: "For growing businesses that need multiple pages, a blog, and conversion-focused design.",
    includes: [
      "3–5 page website",
      "Mobile-responsive design",
      "Contact + booking forms",
      "Blog section",
      "SEO optimization",
      "Analytics setup",
      "7-day delivery",
      "2 rounds of revisions",
    ],
    cta: "Choose Business",
    featured: true,
    color: "from-accent to-primary",
  },
  {
    name: "Custom",
    price: "₹60,000+",
    pricePeriod: "one-time",
    description: "Fully custom websites with advanced features, integrations, and unique design for established brands.",
    includes: [
      "6+ page custom website",
      "Custom design (no templates)",
      "CMS for easy updates",
      "Third-party integrations",
      "Advanced SEO",
      "Performance optimization",
      "14-day delivery",
      "Unlimited revisions during build",
    ],
    cta: "Get a quote",
    featured: false,
    color: "from-primary to-accent",
  },
];

export const services = [
  {
    title: "Business Websites",
    description:
      "Clean, conversion-focused websites for local businesses — shops, clinics, consultants, and creators.",
    features: ["Home page", "About page", "Services/Menu", "Contact page", "Mobile-responsive"],
    icon: "Building2",
  },
  {
    title: "Landing Pages",
    description:
      "Single-page sites built to convert visitors into leads or customers for your product or service.",
    features: ["Hero section", "Features", "Testimonials", "Pricing table", "CTA buttons"],
    icon: "Layout",
  },
  {
    title: "Website Redesign",
    description:
      "Give your existing website a modern, mobile-first refresh with faster load times and better UX.",
    features: ["UI/UX audit", "Visual redesign", "Speed optimization", "Mobile fix", "SEO refresh"],
    icon: "RotateCcw",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Discuss",
    description: "We talk about your business, goals, and what you need from your website.",
    youProvide: "Business details, photos, content, and examples you like",
  },
  {
    step: "02",
    title: "Design",
    description: "I create a clean, mobile-first design mockup for your approval before building.",
    youProvide: "Feedback on colors, layout, and content placement",
  },
  {
    step: "03",
    title: "Build",
    description: "I build the website with Next.js — fast, secure, and ready for search engines.",
    youProvide: "Final text and any remaining media",
  },
  {
    step: "04",
    title: "Launch",
    description: "Your site goes live on your domain with analytics, SEO, and a contact form.",
    youProvide: "Domain access (I help you buy one if needed)",
  },
];

export const faq = [
  {
    q: "How long does it take to build a website?",
    a: "Standard websites are delivered in 7 days. Custom projects may take 10–14 days depending on complexity.",
  },
  {
    q: "What's included in the price?",
    a: "Design, development, mobile responsiveness, basic SEO, contact form setup, and launch on your domain. Hosting and domain are separate.",
  },
  {
    q: "Do you offer revisions?",
    a: "Yes. Starter includes 1 round, Business includes 2 rounds, and Custom includes unlimited revisions during the build phase.",
  },
  {
    q: "Do you help with domain and hosting?",
    a: "Yes. I can help you buy a domain (like santhoshk.dev) and set up hosting on Vercel or Netlify.",
  },
  {
    q: "Will I own the website?",
    a: "Yes. Once paid in full, you own everything — the design, code, and content.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Yes. I offer 30 days of free support after launch, plus optional maintenance packages.",
  },
];