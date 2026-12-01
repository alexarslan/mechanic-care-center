import { site } from "@/lib/site";
import LeadForm from "./LeadForm";

export default function Booking() {
  return (
    <section id="book" className="relative overflow-hidden border-t border-border py-24 sm:py-28">
      <div
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-30 blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(226,0,26,0.6), transparent 70%)" }}
      />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-start">
        <div className="lg:sticky lg:top-28">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Book now
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Get on the schedule in under a minute.
          </h2>
          <p className="mt-4 max-w-md text-muted-foreground">
            Tell us about your car and what it needs. A real service advisor — not a bot — will
            confirm your appointment shortly.
          </p>

          <div className="mt-8 space-y-4">
            <a
              href={site.phoneHref}
              className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-foreground/20"
            >
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary/12 text-primary">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3.1-8.7A2 2 0 016.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L10.1 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.5c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z" />
                </svg>
              </span>
              <div>
                <div className="text-xs text-muted-foreground">Call us</div>
                <div className="text-sm font-semibold">{site.phone}</div>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-4">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary/12 text-primary">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <div>
                <div className="text-xs text-muted-foreground">Visit</div>
                <div className="text-sm font-semibold">
                  {site.address}, {site.city}
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-4">
              <div className="text-xs text-muted-foreground">Hours</div>
              <ul className="mt-2 space-y-1">
                {site.hours.map((h) => (
                  <li key={h.days} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{h.days}</span>
                    <span className="font-medium">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <LeadForm />
      </div>
    </section>
  );
}