export const site = {
  name: "NextOra",
  tagline: "Launch. Operate. Grow.",
  email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@nextora.bond",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://nextora.bond",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
};

export const states = [
  {
    slug: "montana",
    name: "Montana",
    price: 999,
    short: "Affordable entry",
    description:
      "A budget-friendly starting point for founders who want a US LLC with a lower initial formation cost.",
    accent: "Best entry price",
  },
  {
    slug: "new-mexico",
    name: "New Mexico",
    price: 1599,
    short: "Simple structure",
    description:
      "A practical option for founders looking for a straightforward LLC setup and a clean ongoing structure.",
    accent: "Popular alternative",
  },
  {
    slug: "wyoming",
    name: "Wyoming",
    price: 1999,
    short: "Premium option",
    description:
      "A well-known US LLC option for founders who prefer Wyoming for their business structure.",
    accent: "Premium choice",
  },
];

export const plans = {
  montana: [
    { name: "Basic", price: 999, note: "Company essentials", featured: false },
    { name: "Ultimate", price: 1499, note: "Setup + follow-up", featured: true },
    { name: "Launch", price: 2499, note: "Ready to operate", featured: false },
  ],
  "new-mexico": [
    { name: "Basic", price: 1599, note: "Company essentials", featured: false },
    { name: "Ultimate", price: 2099, note: "Setup + follow-up", featured: true },
    { name: "Launch", price: 3099, note: "Ready to operate", featured: false },
  ],
  wyoming: [
    { name: "Basic", price: 1999, note: "Company essentials", featured: false },
    { name: "Ultimate", price: 2499, note: "Setup + follow-up", featured: true },
    { name: "Launch", price: 3499, note: "Ready to operate", featured: false },
  ],
};

export const inclusions = {
  Basic: [
    "US LLC formation assistance",
    "EIN application assistance",
    "Registered Agent coordination",
    "Operating Agreement template",
    "Core LLC documents delivery",
    "Standard support",
  ],
  Ultimate: [
    "Everything in Basic",
    "Application follow-up",
    "Priority WhatsApp support",
    "Banking application guidance",
    "Payment-platform setup guidance",
    "Compliance calendar & reminders",
    "Business setup checklists",
  ],
  Launch: [
    "Everything in Ultimate",
    "One-page professional website",
    "Domain connection",
    "Business email setup",
    "Lead/contact form",
    "Basic CRM pipeline",
    "Email / WhatsApp lead notifications",
    "Basic analytics setup",
    "30-day technical support",
  ],
};

export const addons = [
  "Tax & compliance filing coordination",
  "Form 5472 / pro-forma 1120 coordination when applicable",
  "ITIN assistance",
  "US business address / mail solutions",
  "US phone solutions",
  "Annual compliance support",
  "Trademark coordination",
  "LLC amendment or dissolution assistance",
  "Advanced CRM & automation",
  "Custom website, e-commerce or software development",
];
