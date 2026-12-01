export const site = {
  name: "Apex German Auto Care",
  year: 2026,
  shortName: "Apex",
  tagline: "German & European Auto Care for Boston's South End & Greater Boston",
  serviceArea: "Boston's South End & Greater Boston",
  nearbyCommunities: "South End · Cambridge · Somerville · Brookline · Newton · Quincy",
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
    name: "Turbo Engine Oil & Filter Service",
    blurb:
      "Oil and filter recommendations for turbocharged German and European engines, matched to the manufacturer's specification and factory interval for your exact model.",
    price: "Request an estimate",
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
      "Brake inspections for pad, rotor, and electronic wear-sensor condition, with attention to corrosion after Boston-area winter road salt.",
    price: "Request an estimate",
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
    price: "Request an estimate",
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
    name: "Factory-Level Diagnostics",
    blurb:
      "Ask about platform-specific factory systems such as BMW ISTA, Mercedes-Benz XENTRY, VW/Audi ODIS, and Porsche PIWIS; tool availability depends on the vehicle and service needed.",
    price: "Request an estimate",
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
      "Review factory-interval maintenance for your year, engine, and mileage, with Boston-area cold starts, stop-and-go traffic, and seasonal conditions in mind.",
    price: "Request an estimate",
    duration: "Varies by vehicle",
    includes: [
      "Model- and engine-specific service schedule review",
      "Oil, fluid, filter, and inspection intervals",
      "Seasonal checks based on vehicle condition",
      "Service history and recommendations documented",
    ],
  },
  {
    slug: "performance",
    name: "Suspension & Alignment",
    blurb:
      "Inspect steering, suspension, tires, and alignment after rough pavement or a hard pothole impact on Boston and South End streets.",
    price: "Request an estimate",
    duration: "Varies by vehicle",
    includes: [
      "Suspension and steering component checks",
      "Tire, wheel, and wear-pattern inspection",
      "Alignment assessment after impact or pulling",
      "Repair options based on inspection findings",
    ],
  },
];

export const serviceHighlights = [
  {
    title: "Auto Repair",
    description:
      "Independent service for BMW, Mercedes-Benz, Audi, Porsche, Volkswagen, and MINI in Boston.",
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
    body: "Provide the year, make, model, engine if known, symptoms, and where you are in Boston or Greater Boston.",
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
    title: "Oil change offers",
    body: "Ask about current oil and filter service offers matched to your engine specification and factory interval.",
  },
  {
    icon: "troubleshoot",
    title: "Diagnostic offers",
    body: "Ask about diagnostic offers for warning lights or drivability concerns. Testing scope depends on your vehicle and symptoms.",
  },
  {
    icon: "build",
    title: "Tune-up offers",
    body: "Ask about tune-up offers for ignition, spark plug, and intake concerns. Recommendations depend on your model and inspection.",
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
    q: "Which German and European makes do you service?",
    a: "This Boston-focused example covers BMW, Mercedes-Benz, Audi, Porsche, Volkswagen, and MINI. Confirm service availability for your exact model, year, and engine.",
  },
  {
    q: "Can you diagnose my car with factory-level scan tools?",
    a: "Many late-model vehicles need platform-specific diagnostics, such as BMW ISTA, Mercedes-Benz XENTRY, VW/Audi ODIS, or Porsche PIWIS. Ask which tools are available for your vehicle and concern.",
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
    q: "Do you serve Boston's South End and nearby communities?",
    a: "This demo is tailored to the South End and Greater Boston, including nearby communities such as Cambridge, Somerville, Brookline, Newton, and Quincy. Confirm current coverage with the individual shop.",
  },
];