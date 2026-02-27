// config/site.ts
export const siteConfig = {
  name: "TransitOps",
  tagline: "Command Your Layout",
  description: "The all-in-one management platform for model train enthusiasts. Track locomotives, rolling stock, layouts, and operating sessions in one place.",
  
  hero: {
    badge: "Now in Public Beta",
    title: "Every Engine.\nEvery Track.\nUnder Control.",
    subtitle: "Stop juggling spreadsheets. TransitOps gives you a unified command center for your locomotive database, DCC addresses, maintenance schedules, and operating sessions.",
    cta: { text: "Start Free Trial", href: "#signup" },
    secondaryCta: { text: "See Features", href: "#features" },
  },
  
  features: [
    {
      icon: "Locomotive",
      title: "Locomotive Database",
      description: "Catalog every engine with road number, era, scale, and DCC address. Search and filter instantly."
    },
    {
      icon: "Boxes",
      title: "Rolling Stock Inventory",
      description: "Track your entire freight and passenger car collection. Know what you have and where it runs."
    },
    {
      icon: "Map",
      title: "Layout Planning",
      description: "Map your track plans digitally. Prototype new layouts before committing to wood and steel."
    },
    {
      icon: "Calendar",
      title: "Session Logging",
      description: "Record operating sessions with crews, routes, and traffic. Build a history of your railroad's operations."
    },
    {
      icon: "Wrench",
      title: "Maintenance Schedules",
      description: "Never miss a cleaning or repair. Set reminders for oiling, cleaning wheels, and decoder updates."
    },
    {
      icon: "Zap",
      title: "DCC Address Manager",
      description: "Keep track of every decoder address. Avoid conflicts and manage programming history."
    }
  ],
  
  pricing: [
    {
      name: "Hobbyist",
      price: 15,
      description: "For casual builders with one layout",
      features: [
        "Up to 50 locomotives",
        "100 rolling stock items",
        "1 layout plan",
        "Basic maintenance reminders",
        "Email support"
      ],
      cta: "Start Free"
    },
    {
      name: "Enthusiast",
      price: 29,
      description: "For serious collectors and operators",
      popular: true,
      features: [
        "Unlimited locomotives",
        "Unlimited rolling stock",
        "5 layout plans",
        "Advanced maintenance scheduling",
        "Session logging & reports",
        "Priority support"
      ],
      cta: "Start Free Trial"
    }
  ],
  
  faq: [
    {
      q: "What scales do you support?",
      a: "TransitOps supports all popular scales: HO, N, O, S, and Z. Add custom scales anytime."
    },
    {
      q: "Can I import my existing data?",
      a: "Yes! Import from CSV or Excel spreadsheets. We also support JMRI roster exports."
    },
    {
      q: "Is my data secure?",
      a: "Absolutely. We use bank-level encryption and never share your data. Your collection details stay private."
    },
    {
      q: "Can I use TransitOps offline?",
      a: "Our web app works offline with local caching. Full offline mode coming soon to our mobile apps."
    }
  ],
  
  footer: {
    tagline: "Your railroad, organized.",
    links: [
      { text: "Features", href: "#features" },
      { text: "Pricing", href: "#pricing" },
      { text: "FAQ", href: "#faq" }
    ],
    social: [
      { text: "Twitter", href: "#" },
      { text: "GitHub", href: "#" }
    ],
    copyright: "© 2026 TransitOps. All rights reserved."
  }
}
