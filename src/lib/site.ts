export type Service = {
  slug: string;
  name: string;
  blurb: string;
  price: string;
  duration: string;
  featured?: boolean;
  includes: string[];
};

export type ShopConfig = {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  serviceArea: string;
  nearbyCommunities: string;
  year: number;
  colors: { primary: string; accent: string };
  brands: string[];
  brandDomains: Record<string, string>;
  hero: { lead: string; tail: string; body: string; note: string };
  stats: { ariaLabel: string };
  servicesIntro: { label: string; heading: string; body: string };
  brandsShowcase: {
    label: string;
    heading: string;
    blurb: string;
    gallery: { src: string; alt: string; label: string; span: string }[];
  };
  why: {
    label: string;
    heading: string;
    body: string;
    cardLabel: string;
    cardBody: string;
    cardAreaPrimary: string;
    cardAreaSecondary: string;
    values: { title: string; body: string }[];
    image: { src: string; alt: string };
  };
  faqHeading: string;
  seasonal: { heading: string; items: string[] };
  footerLine: string;
  formNote: string;
  reviews: { heading: string; rating: string } ;
  testimonials: { quote: string; name: string; car: string }[];
  services: Service[];
};

const estimate = "Request an estimate";

const sharedServices: Service[] = [
  {
    slug: "oil-change",
    name: "Oil & Filter Service",
    blurb:
      "Oil and filter recommendations matched to the manufacturer's specification and factory interval for your exact model.",
    price: estimate,
    duration: "Varies by vehicle",
    featured: true,
    includes: [
      "Oil specification and interval by year, engine, and model",
      "Filter selection matched to vehicle requirements",
      "Cold-start and driving-pattern considerations",
      "Service reminder reset, where applicable",
    ],
  },
  {
    slug: "brake-jobs",
    name: "Brake Pad, Rotor & Sensor Service",
    blurb:
      "Brake inspections for pad, rotor, and electronic wear-sensor condition, with attention to corrosion from New England winter road salt.",
    price: estimate,
    duration: "Varies by vehicle",
    includes: [
      "Pad thickness and rotor condition checks",
      "Electronic wear-sensor inspection, where equipped",
      "Brake-fluid condition and corrosion review",
      "OEM and OE-equivalent options identified in estimates",
    ],
  },
  {
    slug: "tune-ups",
    name: "Ignition, Intake & Engine Tune-Ups",
    blurb:
      "Investigate misfires, rough idle, and hard starts with checks of ignition components, air intake, and possible carbon buildup where relevant to the engine.",
    price: estimate,
    duration: "Varies by vehicle",
    featured: true,
    includes: [
      "Spark plug and ignition-coil condition checks",
      "Intake and carbon-deposit checks, where applicable",
      "Vehicle-specific fault scan and symptom-led testing",
      "Findings and repair priorities explained",
    ],
  },
  {
    slug: "diagnostics",
    name: "Advanced Diagnostics",
    blurb:
      "Modern scan-tool diagnostics paired with symptom-led testing; tool availability depends on the vehicle and the concern.",
    price: estimate,
    duration: "Varies by concern",
    includes: [
      "Diagnostic-tool availability checked for your exact model",
      "Fault scan paired with symptom-led testing",
      "Digital findings and recommended next steps",
      "Estimate provided before additional repair work",
    ],
  },
  {
    slug: "maintenance",
    name: "Factory-Interval Maintenance",
    blurb:
      "Review factory-interval maintenance for your year, engine, and mileage, with New England cold starts, stop-and-go traffic, and seasonal conditions in mind.",
    price: estimate,
    duration: "Varies by vehicle",
    includes: [
      "Model- and engine-specific service schedule review",
      "Oil, fluid, filter, and inspection intervals",
      "Seasonal checks based on vehicle condition",
      "Service history and recommendations documented",
    ],
  },
  {
    slug: "suspension",
    name: "Suspension, Tires & Alignment",
    blurb:
      "Inspect steering, suspension, tires, and alignment after rough pavement or a hard pothole impact on city streets.",
    price: estimate,
    duration: "Varies by vehicle",
    includes: [
      "Suspension and steering component checks",
      "Tire, wheel, and wear-pattern inspection",
      "Alignment assessment after impact or pulling",
      "Repair options based on inspection findings",
    ],
  },
];

const sharedFaqs = (brandLine: string) => [
  {
    q: "Which makes do you service?",
    a: `${brandLine} Confirm service availability for your exact model, year, and engine.`,
  },
  {
    q: "Can you diagnose my car with modern scan tools?",
    a: "Most late-model vehicles need current diagnostic equipment paired with symptom-led testing. Ask which tools are available for your vehicle and concern.",
  },
  {
    q: "Are the parts OEM, OE-equivalent, or aftermarket?",
    a: "Ask for the estimate to identify the part type and manufacturer. OEM and OE-equivalent options can differ in branding and price; review the choice before authorizing work.",
  },
  {
    q: "Will I see inspection findings before approving repairs?",
    a: "Ask for a digital inspection summary, photos where available, and a written estimate that separates recommended work from immediate priorities.",
  },
  {
    q: "Will the shop start extra work without my approval?",
    a: "The process shown here is designed for estimates and approval before additional repair work. Confirm how the shop records approval, including approval by phone.",
  },
  {
    q: "How do you determine oil service intervals for turbo engines?",
    a: "Use the schedule and oil specification for the exact year, engine, and model, then consider mileage and driving conditions. Avoid applying one interval to every vehicle.",
  },
  {
    q: "Does independent service automatically void my factory warranty?",
    a: "Warranty coverage depends on the vehicle, work performed, documentation, and manufacturer terms. Keep service records and ask the shop how it documents maintenance for your car.",
  },
  {
    q: "Which communities do you serve?",
    a: "This demo is tailored to the shop's service area, including the nearby communities listed on this page. Confirm current coverage with the individual shop.",
  },
];

export const europeanShop: ShopConfig = {
  id: "european",
  name: "Apex German Auto Care",
  shortName: "Apex",
  tagline: "German & European Auto Care for Boston's South End & Greater Boston",
  serviceArea: "Boston's South End & Greater Boston",
  nearbyCommunities:
    "South End · Cambridge · Somerville · Brookline · Newton · Quincy",
  year: 2026,
  colors: { primary: "#e2001a", accent: "#c9a24b" },
  brands: ["BMW", "Mercedes-Benz", "Audi", "Porsche", "Volkswagen", "MINI"],
  brandDomains: {
    BMW: "bmw.com",
    "Mercedes-Benz": "mercedes-benz.com",
    Audi: "audi.com",
    Porsche: "porsche.com",
    Volkswagen: "volkswagen.com",
    MINI: "mini.com",
  },
  hero: {
    lead: "German & European auto care,",
    tail: "for Boston's South End.",
    body: "Service for BMW, Mercedes-Benz, Audi, Porsche, Volkswagen, and MINI across Boston and Greater Boston, with model-specific diagnostics, factory-interval maintenance, and clear estimates before repair work.",
    note: "South End & Greater Boston · Review findings and estimates before repair work",
  },
  stats: { ariaLabel: "German and European auto services" },
  servicesIntro: {
    label: "Boston South End & Greater Boston",
    heading:
      "German & European auto care for Boston roads and New England seasons.",
    body: "From turbo engine oil intervals and brake wear to ignition, intake, and factory-level diagnostics, recommendations start with your exact model and inspection findings.",
  },
  brandsShowcase: {
    label: "German marques",
    heading:
      "German marques for Boston's South End roads and Greater Boston commutes.",
    blurb:
      "Vehicle-specific service for BMW, Mercedes-Benz, Audi, Porsche, Volkswagen, and MINI. Ask the shop about support for your exact model.",
    gallery: [
      { src: "/images/bmw.webp", alt: "BMW on the lift", label: "BMW", span: "sm:col-span-2 sm:row-span-2" },
      { src: "/images/mercedes.webp", alt: "Mercedes-Benz detail", label: "Mercedes-Benz", span: "" },
      { src: "/images/audi.webp", alt: "Audi performance", label: "Audi", span: "" },
      { src: "/images/engine.webp", alt: "Engine bay service", label: "Engine Care", span: "" },
      { src: "/images/mercedes-amg-detailing.webp", alt: "Green Mercedes-AMG GT in a showroom", label: "Detailing", span: "sm:col-span-2" },
    ],
  },
  why: {
    label: "Local perspective",
    heading: "Independent German & European auto care for Boston's South End.",
    body: "City traffic, rough pavement, and winter road salt shape local driving. Start with the vehicle's factory schedule and inspection findings, then compare parts and estimates before authorizing repair work.",
    cardLabel: "Greater Boston",
    cardBody:
      "Model-specific service, clear parts options, and approval before repair work.",
    cardAreaPrimary: "South End · Boston · Cambridge · Somerville",
    cardAreaSecondary: "Brookline · Newton · Quincy · nearby communities",
    values: [
      {
        title: "Boston & South End roads",
        body: "Road salt, potholes, stop-and-go traffic, and cold starts can affect wear. Ask for checks based on your vehicle and driving pattern.",
      },
      {
        title: "German & European makes",
        body: "BMW, Mercedes-Benz, Audi, Porsche, Volkswagen, and MINI service information. Confirm support for your exact year, engine, and model.",
      },
      {
        title: "Factory-level diagnostics",
        body: "Ask about BMW ISTA, Mercedes-Benz XENTRY, VW/Audi ODIS, or Porsche PIWIS availability for your exact vehicle and concern.",
      },
      {
        title: "OEM & OE parts clarity",
        body: "Compare clearly identified OEM and OE-equivalent options where available, with parts and repair recommendations shown before approval.",
      },
      {
        title: "Digital inspection",
        body: "Review diagnostic findings and inspection photos where available, along with recommended priorities for your vehicle.",
      },
      {
        title: "Phone approval before repairs",
        body: "Review the written estimate and approve additional work by phone before repair work proceeds.",
      },
    ],
    image: { src: "/images/bmw.webp", alt: "BMW performance sedan on a city street" },
  },
  faqHeading: "Common questions from Boston's South End and Greater Boston drivers.",
  seasonal: {
    heading: "Boston-area driving",
    items: [
      "Winter road salt and corrosion",
      "Pothole-related tire and suspension checks",
      "Cold starts and seasonal maintenance",
    ],
  },
  footerLine:
    "Seasonal service considerations for winter road salt, potholes, and New England driving are built into the process.",
  formNote:
    "Your details were not sent or stored. This form previews how a Boston-area shop could collect vehicle and service information.",
  reviews: { heading: "4.9 stars from people who are picky about their cars.", rating: "4.9 · 400+ reviews" },
  testimonials: [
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
  ],
  services: sharedServices,
};

export const trustShop: ShopConfig = {
  id: "trust",
  name: "Beacon Corner Auto",
  shortName: "Beacon",
  tagline: "Honest auto care for Riverside families",
  serviceArea: "Riverside & the Maple Valley",
  nearbyCommunities: "Riverside · Maple Valley · Cedar Hill · Lakeview · Fairmont",
  year: 2026,
  colors: { primary: "#1265d1", accent: "#e8a13a" },
  brands: ["Toyota", "Honda", "Subaru", "Ford", "Chevrolet", "Jeep"],
  brandDomains: {
    Toyota: "toyota.com",
    Honda: "honda.com",
    Subaru: "subaru.com",
    Ford: "ford.com",
    Chevrolet: "chevrolet.com",
    Jeep: "jeep.com",
  },
  hero: {
    lead: "Honest, dependable auto care",
    tail: "for your whole family.",
    body: "Full-service repair and maintenance for Toyota, Honda, Subaru, Ford, Chevrolet, and Jeep across Riverside, with clear explanations, fair pricing, and your approval before any work begins.",
    note: "Riverside & Maple Valley · Free multi-point inspection with every visit",
  },
  stats: { ariaLabel: "Family auto repair services" },
  servicesIntro: {
    label: "Riverside & Maple Valley",
    heading: "Auto care your neighbors already trust.",
    body: "From oil changes and brakes to diagnostics and alignment, recommendations start with an inspection we walk you through — photos included — before you spend a dollar.",
  },
  brandsShowcase: {
    label: "Everyday makes",
    heading: "The makes your family drives, serviced right the first time.",
    blurb:
      "Complete service for Toyota, Honda, Subaru, Ford, Chevrolet, and Jeep. Ask the shop about support for your exact model.",
    gallery: [
      { src: "/images/engine.webp", alt: "Engine bay service", label: "Engine Care", span: "sm:col-span-2 sm:row-span-2" },
      { src: "/images/mercedes.webp", alt: "Vehicle detail", label: "Detailing", span: "" },
      { src: "/images/audi.webp", alt: "Wheels and tires", label: "Tires", span: "" },
      { src: "/images/bmw.webp", alt: "Vehicle on the lift", label: "Repairs", span: "" },
      { src: "/images/bmw-open-road-poster.webp", alt: "Family car on the road", label: "Road-Trip Ready", span: "sm:col-span-2" },
    ],
  },
  why: {
    label: "Our promise",
    heading: "No jargon. No surprises. No work you didn't approve.",
    body: "You see what your mechanic sees: inspection photos, plain-language findings, and options priced out before anything is touched. If you don't understand it, we explain it again.",
    cardLabel: "Local & family-run",
    cardBody:
      "Text-message updates, photos with every estimate, and your approval before repairs start.",
    cardAreaPrimary: "Riverside · Maple Valley · Cedar Hill",
    cardAreaSecondary: "Lakeview · Fairmont · nearby communities",
    values: [
      {
        title: "Photos with every inspection",
        body: "You see exactly what we see. Worn parts, leaks, and wear items are photographed and explained in plain language.",
      },
      {
        title: "Approval before any repair",
        body: "Nothing is repaired, replaced, or upsold before you approve a written estimate by text, phone, or email.",
      },
      {
        title: "Fair, itemized pricing",
        body: "Every estimate separates parts from labor, with choices explained so you decide what fits your budget.",
      },
      {
        title: "We service what you drive",
        body: "Toyota, Honda, Subaru, Ford, Chevrolet, and Jeep service for your exact year, engine, and model.",
      },
      {
        title: "Flexible drop-off",
        body: "Early drop-off, after-hours key drop, and text updates as work progresses through the day.",
      },
      {
        title: "Service history kept for you",
        body: "Digital records of every visit, so you always know what was done, when, and what's coming due.",
      },
    ],
    image: { src: "/images/workshop.webp", alt: "Technician at work in the shop" },
  },
  faqHeading: "Common questions from Riverside and Maple Valley drivers.",
  seasonal: {
    heading: "New England driving",
    items: [
      "Winter road salt and corrosion checks",
      "Pothole-related tire and alignment inspections",
      "Seasonal battery, coolant, and wiper checks",
    ],
  },
  footerLine:
    "Seasonal care for New England winters, road salt, and pothole season is built into every visit.",
  formNote:
    "Your details were not sent or stored. This form previews how a family shop could collect vehicle and service information.",
  reviews: { heading: "4.9 stars from people who hate surprise invoices.", rating: "4.9 · 500+ reviews" },
  testimonials: [
    {
      quote:
        "They texted me photos of the worn brake pads before touching anything. Quote matched the bill to the penny.",
      name: "Sarah M.",
      car: "Honda CR-V",
    },
    {
      quote:
        "Three shops said I needed a new transmission. Beacon found a $90 sensor. That's the whole review.",
      name: "Tom W.",
      car: "Subaru Outback",
    },
    {
      quote:
        "They track my service history and remind me when things are due. It's like having a mechanic in the family.",
      name: "Angela P.",
      car: "Toyota RAV4",
    },
  ],
  services: sharedServices,
};

export const performanceShop: ShopConfig = {
  id: "performance",
  name: "Torque District",
  shortName: "Torque",
  tagline: "Performance service & tuning for Boston drivers",
  serviceArea: "Greater Boston",
  nearbyCommunities: "Boston · Somerville · Watertown · Medford · Waltham",
  year: 2026,
  colors: { primary: "#ff6a00", accent: "#7c5cff" },
  brands: ["BMW", "Mercedes-AMG", "Audi", "Porsche", "Ford", "Subaru"],
  brandDomains: {
    BMW: "bmw.com",
    "Mercedes-AMG": "mercedes-amg.com",
    Audi: "audi.com",
    Porsche: "porsche.com",
    Ford: "ford.com",
    Subaru: "subaru.com",
  },
  hero: {
    lead: "Performance service & tuning,",
    tail: "built for the street.",
    body: "Track-informed maintenance and repair for performance builds and daily drivers alike — BMW, Mercedes-AMG, Audi, Porsche, Ford, and Subaru — with documented specs and dyno-verified results.",
    note: "Greater Boston · Dyno on site · Results documented before and after",
  },
  stats: { ariaLabel: "Performance auto services" },
  servicesIntro: {
    label: "Greater Boston",
    heading: "Stock maintenance to full builds, one accountable shop.",
    body: "Every job starts with a baseline: measurements, photos, and documented specs. You see the before, the plan, and the after — whether it's a brake service or a stage build.",
  },
  brandsShowcase: {
    label: "Performance hardware",
    heading: "The platforms we know down to the torque spec.",
    blurb:
      "BMW, Mercedes-AMG, Audi, Porsche, Ford, and Subaru performance service, maintenance, and upgrades. Ask the shop about support for your exact model and build.",
    gallery: [
      { src: "/images/audi.webp", alt: "Audi performance", label: "Quattro", span: "sm:col-span-2 sm:row-span-2" },
      { src: "/images/mercedes-amg-detailing.webp", alt: "Mercedes-AMG GT", label: "AMG GT", span: "" },
      { src: "/images/bmw.webp", alt: "BMW build", label: "M Cars", span: "" },
      { src: "/images/engine.webp", alt: "Engine bay build", label: "Builds", span: "" },
      { src: "/images/mercedes.webp", alt: "Detail shot", label: "Detailing", span: "sm:col-span-2" },
    ],
  },
  why: {
    label: "How we build trust",
    heading: "Documented work. Measured results. No hand-waving.",
    body: "Performance work lives or dies on data. Baselines, measurements, and before/after evidence for every stage of the job — you know exactly what changed and why it matters.",
    cardLabel: "Spec-driven",
    cardBody:
      "Torque specs, alignment sheets, and dyno pulls documented for every build stage.",
    cardAreaPrimary: "Boston · Somerville · Watertown",
    cardAreaSecondary: "Medford · Waltham · nearby communities",
    values: [
      {
        title: "Baseline before build",
        body: "Every project starts with documented measurements — dyno numbers, alignment, corner balance, and inspection photos.",
      },
      {
        title: "Parts sourced to spec",
        body: "OEM, OE-equivalent, or track-rated upgrade parts, identified with manufacturer and intended use on every estimate.",
      },
      {
        title: "Dyno-verified results",
        body: "Before-and-after pulls show real gains. If a part didn't do what the vendor promised, you'll see it on the graph.",
      },
      {
        title: "Street-legal awareness",
        body: "Ask how each modification may affect emissions compliance, inspection, and your warranty — reviewed before you commit.",
      },
      {
        title: "Track-day prep",
        body: "Brakes, fluids, tires, and alignment checks tailored to the track and the lap plan, not a generic checklist.",
      },
      {
        title: "One team, both worlds",
        body: "The same crew that builds the track car also services your daily driver, with the same documentation habits.",
      },
    ],
    image: { src: "/images/audi.webp", alt: "Performance build in the shop" },
  },
  faqHeading: "Common questions from Greater Boston drivers.",
  seasonal: {
    heading: "Driving in Boston",
    items: [
      "Pothole season: wheel, tire, and alignment inspections",
      "Winter storage prep and spring recommissioning",
      "Brake and fluid checks for spirited driving",
    ],
  },
  footerLine:
    "Every job is documented from baseline to handback, so you always know what changed and why.",
  formNote:
    "Your details were not sent or stored. This form previews how a performance shop could collect vehicle and service information.",
  reviews: { heading: "4.9 stars from drivers who read the dyno chart.", rating: "4.9 · 300+ reviews" },
  testimonials: [
    {
      quote:
        "Baseline dyno, plan, result — all documented. My 911 gained 38hp and they showed me exactly where every point came from.",
      name: "Chris V.",
      car: "Porsche 992 Carrera S",
    },
    {
      quote:
        "They turned down a mod I wanted and explained the trade-off. Trust like that is rare in this world.",
      name: "Jess L.",
      car: "Audi RS5",
    },
    {
      quote:
        "Alignment sheet, corner weights, tire temps — I've never had a shop hand me paperwork like this.",
      name: "Miguel R.",
      car: "BMW M4 CS",
    },
  ],
  services: sharedServices,
};

export const shops: ShopConfig[] = [europeanShop, trustShop, performanceShop];
export const defaultShop: ShopConfig = europeanShop;

const shopIndex = new Map(shops.map((shop) => [shop.id, shop]));

export function getShop(id: string | undefined): ShopConfig | undefined {
  return id ? shopIndex.get(id) : undefined;
}

export const site = defaultShop;
export const services = defaultShop.services;

export const serviceHighlights = [
  {
    title: "Auto Repair",
    description:
      "Independent service for the makes listed on this page at your selected shop.",
  },
  {
    title: "Oil Changes",
    description:
      "Oil and filter service based on your engine's specification and factory interval.",
  },
  {
    title: "Brake Jobs",
    description:
      "Check pad, rotor, fluid, and sensor wear before recommending repair.",
  },
  {
    title: "Tune-Ups",
    description:
      "Check ignition, spark plugs, intake, and drivability concerns for your model.",
  },
];

export const process = [
  {
    step: "01",
    title: "Share your vehicle and concern",
    body: "Provide the year, make, model, engine if known, symptoms, and where you are in the shop's service area.",
  },
  {
    step: "02",
    title: "Review a digital inspection",
    body: "Go over diagnostic findings, inspection photos where available, recommended priorities, and OEM/OE parts options.",
  },
  {
    step: "03",
    title: "Approve before repair work",
    body: "Review the estimate and authorize any additional repairs by phone before the work proceeds.",
  },
];

export const promotions = [
  {
    icon: "oil_barrel",
    title: "Cold Starts Are Coming",
    body: "The right oil helps protect your engine as temperatures change. Don't push off your oil change.",
    cta: "Don't Push It Off",
    image: "/images/engine.webp",
    tone: "#0b6fd1",
    foreground: "#ffffff",
  },
  {
    icon: "troubleshoot",
    title: "Check Engine Light",
    body: "Indicates an engine or emission issue. Don't delay diagnostics — find it before it grows.",
    cta: "Drive With Caution",
    image: "/images/bmw.webp",
    tone: "#f5a623",
    foreground: "#08080a",
  },
  {
    icon: "warning",
    title: "Brake System Warning",
    body: "Low brake fluid or brake issue after salt season. Immediate attention required.",
    cta: "Safety Critical",
    image: "/images/workshop.webp",
    tone: "#e23b2e",
    foreground: "#08080a",
  },
];

export const testimonials = defaultShop.testimonials;

export const faqs = sharedFaqs(defaultShop.brands.join(", "));

export function faqsFor(shop: ShopConfig) {
  return sharedFaqs(shop.brands.join(", "));
}

export type StitchCopy = {
  name: string;
  headline: string;
  heroSub: string;
  intro: string;
  areaLabel: string;
  areaShort: string;
  areaAdj: string;
  citiesA: string;
  citiesB: string;
  cityState: string;
  city: string;
  brandWord: string;
  brandLineFull: string;
  brandLineMore: string;
  brandLineDots: string;
  vehiclePlaceholder: string;
  localDriving: string;
  mapBbox: string;
  mapTitle: string;
};

const stitchRegions: Record<string, StitchCopy> = {
  european: {
    name: "Apex German Auto Care",
    headline: "German Auto Care for Boston Roads.",
    heroSub: "Maintenance and diagnostics for BMW, Mercedes-Benz, Porsche, Audi, VW, and MINI—with seasonal attention to road salt, potholes, and cold starts.",
    intro: "German auto service for Boston and Greater Boston, with seasonal considerations for road salt, potholes, and cold starts.",
    areaLabel: "Boston & Greater Boston",
    areaShort: "Greater Boston",
    areaAdj: "Boston-area",
    citiesA: "Boston · Cambridge · Somerville",
    citiesB: "Brookline · Newton · Quincy",
    cityState: "Boston, Massachusetts",
    city: "Boston",
    brandWord: "German",
    brandLineFull: "BMW, Mercedes-Benz, Porsche, Audi, VW, and MINI",
    brandLineMore: "BMW, Mercedes-Benz, Audi & more",
    brandLineDots: "BMW · Mercedes · Audi · Porsche",
    vehiclePlaceholder: "e.g., 2020 BMW 330i",
    localDriving: "Boston winter driving",
    mapBbox: "-71.10%2C42.32%2C-71.05%2C42.36",
    mapTitle: "Map of Boston's South End and nearby Greater Boston neighborhoods",
  },
  trust: {
    name: "Beacon Corner Auto",
    headline: "Honest Auto Care for Riverside Families.",
    heroSub: "Full-service repair and maintenance for Toyota, Honda, Subaru, Ford, Chevrolet, and Jeep—with photo-documented estimates before any work begins.",
    intro: "Family-run service for Riverside and the Maple Valley, with photos and your approval before every repair.",
    areaLabel: "Riverside & Maple Valley",
    areaShort: "Riverside",
    areaAdj: "Riverside-area",
    citiesA: "Riverside · Maple Valley · Cedar Hill",
    citiesB: "Lakeview · Fairmont",
    cityState: "Riverside, Massachusetts",
    city: "Riverside",
    brandWord: "Everyday",
    brandLineFull: "Toyota, Honda, Subaru, Ford, Chevrolet, and Jeep",
    brandLineMore: "Toyota, Honda, Subaru & more",
    brandLineDots: "Toyota · Honda · Subaru · Jeep",
    vehiclePlaceholder: "e.g., 2021 Toyota RAV4",
    localDriving: "Riverside winter driving",
    mapBbox: "-71.27%2C42.29%2C-71.20%2C42.36",
    mapTitle: "Map of the Riverside service area and nearby communities",
  },
  performance: {
    name: "Torque District",
    headline: "Performance Service for Boston Roads.",
    heroSub: "Track-informed maintenance and repair for BMW, Mercedes-AMG, Audi, Porsche, Ford, and Subaru—with documented specs and dyno-verified results.",
    intro: "Performance service and tuning for Greater Boston, with documented specs on every job from baseline to handback.",
    areaLabel: "Boston & Greater Boston",
    areaShort: "Greater Boston",
    areaAdj: "Boston-area",
    citiesA: "Boston · Somerville · Watertown",
    citiesB: "Medford · Waltham",
    cityState: "Boston, Massachusetts",
    city: "Boston",
    brandWord: "Performance",
    brandLineFull: "BMW, Mercedes-AMG, Audi, Porsche, Ford, and Subaru",
    brandLineMore: "BMW, Mercedes-AMG, Audi & more",
    brandLineDots: "BMW · AMG · Audi · Porsche",
    vehiclePlaceholder: "e.g., 2022 Audi S4",
    localDriving: "Boston performance driving",
    mapBbox: "-71.12%2C42.37%2C-71.02%2C42.41",
    mapTitle: "Map of Boston and nearby Greater Boston performance service area",
  },
};

export function stitchCopy(shop: ShopConfig): StitchCopy {
  return stitchRegions[shop.id] ?? stitchRegions.european;
}
