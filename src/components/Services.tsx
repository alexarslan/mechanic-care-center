import { services } from "@/lib/site";

export default function Services() {
  return (
    <section id="services" className="relative scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Boston South End &amp; Greater Boston
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            German &amp; European auto care for Boston roads and New England seasons.
          </h2>
          <p className="mt-4 text-muted-foreground">
            From turbo engine oil intervals and brake wear to ignition, intake, and factory-level
            diagnostics, recommendations start with your exact model and inspection findings.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.slug}
              className={`group relative flex flex-col rounded-2xl border bg-card p-6 transition-colors hover:border-foreground/20 ${
                s.featured ? "border-primary/40" : "border-border"
              }`}
            >
              {s.featured && (
                <span className="absolute right-5 top-5 rounded-full bg-primary/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary">
                  Popular
                </span>
              )}
              <h3 className="pr-16 text-lg font-semibold tracking-tight">{s.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.blurb}</p>

              <ul className="mt-5 space-y-2">
                {s.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <svg
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
                <div>
                  <div className="text-sm font-semibold">{s.price}</div>
                  <div className="text-xs text-muted-foreground">{s.duration}</div>
                </div>
                <a
                  href="#book"
                  className="rounded-full border border-border px-4 py-2 text-xs font-semibold transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-white"
                >
                  Book
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}