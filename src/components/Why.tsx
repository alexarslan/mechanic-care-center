import Image from "next/image";
import { assetPath } from "@/lib/assets";

const values = [
  {
    title: "Boston & South End roads",
    body: "Road salt, potholes, stop-and-go traffic, and cold starts can affect wear. Ask for checks based on your vehicle and driving pattern.",
    icon: (
      <path d="M12 2l7 4v6c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6l7-4z" />
    ),
  },
  {
    title: "German & European makes",
    body: "BMW, Mercedes-Benz, Audi, Porsche, Volkswagen, and MINI service information. Confirm support for your exact year, engine, and model.",
    icon: <path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />,
  },
  {
    title: "Factory-level diagnostics",
    body: "Ask about BMW ISTA, Mercedes-Benz XENTRY, VW/Audi ODIS, or Porsche PIWIS availability for your exact vehicle and concern.",
    icon: <path d="M20 6L9 17l-5-5" />,
  },
  {
    title: "OEM & OE parts clarity",
    body: "Compare clearly identified OEM and OE-equivalent options where available, with parts and repair recommendations shown before approval.",
    icon: <path d="M12 8v4l3 3M12 2a10 10 0 100 20 10 10 0 000-20z" />,
  },
  {
    title: "Digital inspection",
    body: "Review diagnostic findings and inspection photos where available, along with recommended priorities for your vehicle.",
    icon: <path d="M4 5h16v14H4zM8 9h8M8 13h5" />,
  },
  {
    title: "Phone approval before repairs",
    body: "Review the written estimate and approve additional work by phone before repair work proceeds.",
    icon: <path d="M6.6 3.5l2.2-.5 2 4.7-1.6 1.3a14 14 0 006 6l1.3-1.6 4.7 2-.5 2.2a2 2 0 01-2 1.6A16 16 0 014.9 5.5a2 2 0 011.7-2z" />,
  },
];

export default function Why() {
  return (
    <section id="why" className="relative overflow-hidden border-y border-border bg-card/20 py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Local perspective
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Independent German &amp; European auto care for Boston&apos;s South End.
            </h2>
            <p className="mt-4 max-w-lg text-muted-foreground">
              City traffic, rough pavement, and winter road salt shape local driving. Start with
              the vehicle&apos;s factory schedule and inspection findings, then compare parts and
              estimates before authorizing repair work.
            </p>

            <dl className="mt-10 grid gap-6 sm:grid-cols-2">
              {values.map((v) => (
                <div key={v.title} className="flex gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-border bg-background">
                    <svg
                      className="h-5 w-5 text-primary"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {v.icon}
                    </svg>
                  </span>
                  <div>
                    <dt className="text-sm font-semibold">{v.title}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{v.body}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl border border-border bg-card">
              <div className="relative h-56 w-full">
                <Image
                  src={assetPath("/images/bmw.jpg")}
                  alt="BMW performance sedan on a city street"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
              </div>
              <div className="relative p-8 pt-2">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Greater Boston
                </p>
                <p className="mt-3 text-lg font-medium leading-relaxed">
                  Model-specific service, clear parts options, and approval before repair work.
                </p>
                <div className="mt-6 border-t border-border pt-5">
                  <p className="text-sm font-semibold">South End · Boston · Cambridge · Somerville</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Brookline · Newton · Quincy · nearby communities
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}