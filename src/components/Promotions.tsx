import Image from "next/image";
import { assetPath } from "@/lib/assets";
import { promotions } from "@/lib/site";

export default function Promotions() {
  return (
    <section id="promotions" className="scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-readable">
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
              className="group relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-2xl border border-border"
            >
              <Image
                src={assetPath(promotion.image)}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/45 to-background/95" />

              <div className="relative p-6">
                <span
                  className="absolute -top-7 left-6 grid h-14 w-14 place-items-center rounded-xl shadow-lg"
                  style={{ background: promotion.tone }}
                >
                  <span
                    className="material-symbols-outlined text-3xl text-white"
                    aria-hidden="true"
                  >
                    {promotion.icon}
                  </span>
                </span>

                <h3 className="mt-8 text-balance text-2xl font-extrabold uppercase leading-tight tracking-tight text-white sm:text-3xl">
                  {promotion.title}
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-foreground/80">
                  {promotion.body}
                </p>

                <a
                  href="#book"
                  className="mt-5 inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-bold transition-transform hover:scale-[1.02]"
                  style={{ background: promotion.tone, color: promotion.foreground }}
                >
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    shield
                  </span>
                  {promotion.cta}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
