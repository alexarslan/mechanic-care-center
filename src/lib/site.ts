export const site = {
  name: "German Auto Care",
  year: 2026,
  shortName: "German Auto Care",
  tagline: "German Luxury & Sports Car Auto Specialists",
  phone: "(617) 240-8890",
  phoneHref: "tel:+15552408890",
  email: "service@apexgermancare.com",
  address: "2140 Performance Way, Suite B",
  city: "Boston, MA 02118",
  hours: [
    { days: "Mon – Fri", time: "7:30am – 6:00pm" },
    { days: "Saturday", time: "8:00am – 2:00pm" },
    { days: "Sunday", time: "Closed" },
  ],
  brands: ["BMW", "Mercedes-Benz", "Audi", "Porsche", "Volkswagen", "MINI"],
} as const;

export type Service = {
  slug: string;
  name: string;
  blurb: string;
  price: string;
  duration: string;
  featured?: boolean;
  includes: string[];
};

export const services: Service[] = [
  {
    slug: "oil-change",
    name: "Synthetic Oil & Filter",
    blurb:
      "Factory-spec full synthetic oil and OEM filter, topped off and reset — the single best thing you can do for a turbocharged German engine.",
    price: "from $89",
    duration: "~45 min",
    featured: true,
    includes: [
      "Full synthetic oil (up to 8qt)",
      "OEM oil filter",
      "Fluid top-off & tire pressure set",
      "Service light reset",
    ],
  },
  {
    slug: "brake-jobs",
    name: "Brake Service & Jobs",
    blurb:
      "Pads, rotors, sensors and fluid — bedded and torqued to factory spec for confident, fade-free stopping power.",
    price: "from $249 / axle",
    duration: "~2 hrs",
    includes: [
      "OEM or ceramic pads",
      "Rotor resurfacing or replacement",
      "Wear sensor reset",
      "Brake fluid check",
    ],
  },
  {
    slug: "tune-ups",
    name: "Performance Tune-Ups",
    blurb:
      "Spark plugs, coils, filters and a full diagnostic sweep to keep throttle response sharp and your engine pulling clean.",
    price: "from $199",
    duration: "~2.5 hrs",
    featured: true,
    includes: [
      "Spark plugs & ignition check",
      "Air & cabin filters",
      "Full OBD-II diagnostic scan",
      "Performance road test",
    ],
  },
  {
    slug: "diagnostics",
    name: "Advanced Diagnostics",
    blurb:
      "Dealer-level scan tools and real technicians who read the fault, not just the code — so the fix is right the first time.",
    price: "from $129",
    duration: "~1 hr",
    includes: [
      "Full module scan (all ECUs)",
      "Live data & actuator tests",
      "Written findings",
      "Waived if you approve the repair",
    ],
  },
  {
    slug: "maintenance",
    name: "Scheduled Maintenance",
    blurb:
      "Factory-interval service done to the letter — 30k, 60k, 90k and beyond — protecting your warranty and resale value.",
    price: "custom quote",
    duration: "varies",
    includes: [
      "Multi-point inspection",
      "Fluid & filter service",
      "Warranty-preserving records",
      "Digital service history",
    ],
  },
  {
    slug: "performance",
    name: "Performance & Upgrades",
    blurb:
      "ECU tuning, exhaust, intakes and suspension — measured gains, dyno-verified, never a guess.",
    price: "custom quote",
    duration: "varies",
    includes: [
      "Dyno-proven tuning",
      "Exhaust & intake",
      "Suspension & alignment",
      "Before/after data",
    ],
  },
];

export const stats = [
  { value: "18+", label: "Years in service" },
  { value: "12k+", label: "Cars fixed" },
  { value: "4.9★", label: "Customer review" },
  { value: "24mo", label: "We stand behind our work" },
];

export const process = [
  {
    step: "01",
    title: "Book in 60 seconds",
    body: "Tell us your car and what it needs. Pick a time that works — no phone tag.",
  },
  {
    step: "02",
    title: "We diagnose & quote",
    body: "A real tech inspects your car and sends a clear, upfront price before any work.",
  },
  {
    step: "03",
    title: "You approve, we deliver",
    body: "Approve from your phone. We fix it right, road-test it, and have it ready on time.",
  },
];

export const testimonials = [
  {
    quote:
      "They found a rattle two other shops missed. My 911 has never driven better — and the price was exactly the quote.",
    name: "Marcus D.",
    car: "Porsche 911 Carrera",
  },
  {
    quote:
      "Finally a shop that actually knows BMW electronics. In and out in an hour, no upsell, service light reset. I'm a lifer now.",
    name: "Priya S.",
    car: "BMW M340i",
  },
  {
    quote:
      "Booked online at 9pm, dropped the Mercedes at 7:30am, picked it up after work. This is how service should work.",
    name: "Daniel R.",
    car: "Mercedes-AMG C43",
  },
];

export const faqs = [
  {
    q: "Do you work on cars still under factory warranty?",
    a: "Yes. We service to factory spec and keep a digital record, so your warranty stays intact. We use OEM or OEM-equivalent parts.",
  },
  {
    q: "Which brands do you specialize in?",
    a: "BMW, Mercedes-Benz, Audi, Porsche, Volkswagen and MINI. Our techs are factory-trained on German platforms specifically.",
  },
  {
    q: "Can I get a quote before I commit?",
    a: "Always. We diagnose, then send a clear written quote you approve from your phone before any work begins.",
  },
  {
    q: "Do you offer a warranty on repairs?",
    a: "Yes — 24 months / unlimited miles on labor, plus the manufacturer warranty on parts.",
  },
];