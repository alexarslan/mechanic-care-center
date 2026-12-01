import Image from "next/image";
import { assetPath } from "@/lib/assets";

const values = [
  {
    title: "Factory-trained, brand-obsessed",
    body: "Our techs live and breathe German platforms. They read the fault, not just the code — so the fix is right the first time.",
    icon: (
      <path d="M12 2l7 4v6c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6l7-4z" />
    ),
  },
  {
    title: "Upfront, honest pricing",
    body: "You get a clear written quote you approve from your phone before any wrench turns. No surprise line items, ever.",
    icon: <path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />,
  },
  {
    title: "OEM parts, warranty-backed",
    body: "OEM or OEM-equivalent parts and a 24-month / unlimited-mile labor warranty. We stand behind every job.",
    icon: <path d="M20 6L9 17l-5-5" />,
  },
  {
    title: "Speed that respects your day",
    body: "Book online in 60 seconds, drop off early, pick up after work. Most jobs done same day.",
    icon: <path d="M12 8v4l3 3M12 2a10 10 0 100 20 10 10 0 000-20z" />,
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
              Why Apex
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              The independent shop that treats your car like it&apos;s ours.
            </h2>
            <p className="mt-4 max-w-lg text-muted-foreground">
              We&apos;re not a dealership and we&apos;re not a chain. We&apos;re a focused team of
              German-car specialists who&apos;d rather earn your trust than upsell you.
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
                  src={assetPath("/images/workshop.jpg")}
                  alt="Inside the Apex service workshop"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
              </div>
              <div className="relative p-8 pt-2">
                <div className="flex items-center gap-1 text-primary">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l3 6.5 7 .9-5 4.9 1.2 7L12 18l-6.2 3.3L7 14.3l-5-4.9 7-.9L12 2z" />
                    </svg>
                  ))}
                </div>
                <p className="mt-4 text-lg font-medium leading-relaxed">
                  &ldquo;The kind of shop you drive across town for and then never leave.&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-primary text-sm font-bold text-white">
                    AM
                  </span>
                  <div>
                    <div className="text-sm font-semibold">Andreas M.</div>
                    <div className="text-xs text-muted-foreground">Audi RS 6 owner · 3 yrs</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}