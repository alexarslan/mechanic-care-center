import { promotions } from "@/lib/site";

export default function Promotions() {
  return (
    <section id="promotions" className="scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Promotions
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Offers for the service your car needs.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            Ask about current offers for your vehicle. Pricing and eligibility depend on the
            model, engine, and service scope.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {promotions.map((promotion) => (
            <article
              key={promotion.title}
              className="flex flex-col rounded-2xl border border-border bg-card p-6"
            >
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/12 text-primary">
                <span className="material-symbols-outlined" aria-hidden="true">
                  {promotion.icon}
                </span>
              </div>
              <h3 className="mt-4 text-base font-semibold">{promotion.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {promotion.body}
              </p>
              <a
                href="#book"
                className="mt-6 inline-flex items-center gap-2 border-t border-border pt-4 text-xs font-semibold uppercase tracking-wider text-primary transition-colors hover:text-foreground"
              >
                Ask about this offer
                <span aria-hidden="true">&rarr;</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
