import { site } from "@/lib/site";
import LeadForm from "./LeadForm";

export default function Booking() {
  return (
    <section id="book" className="relative scroll-mt-24 overflow-hidden border-t border-border py-24 sm:py-28">
      <div
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-30 blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(226,0,26,0.6), transparent 70%)" }}
      />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-start">
        <div className="lg:sticky lg:top-28">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Request an estimate
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Start with your vehicle and what it needs.
          </h2>
          <p className="mt-4 max-w-md text-muted-foreground">
            Share your year, make, model, and symptoms. This demo form does not submit a real
            appointment request; the service flow highlights inspection findings, parts options,
            and approval before repair work.
          </p>

          <div className="mt-8 space-y-4">
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="flex items-center gap-4">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary/12 text-primary">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 7-8 12-8 12S4 17 4 10a8 8 0 1116 0z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </span>
              <div>
                <div className="text-xs text-muted-foreground">Service area</div>
                <div className="text-sm font-semibold">{site.serviceArea}</div>
              </div>
              </div>
              <p className="ml-14 mt-2 text-xs leading-relaxed text-muted-foreground">
                {site.nearbyCommunities}
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-4">
              <div className="text-xs text-muted-foreground">Boston-area driving</div>
              <ul className="mt-2 space-y-1 text-sm">
                <li className="text-muted-foreground">Winter road salt and corrosion</li>
                <li className="text-muted-foreground">Pothole-related tire and suspension checks</li>
                <li className="text-muted-foreground">Cold starts and seasonal maintenance</li>
              </ul>
            </div>
          </div>
        </div>

        <LeadForm />
      </div>
    </section>
  );
}