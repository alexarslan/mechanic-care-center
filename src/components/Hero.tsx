import Image from "next/image";
import { assetPath } from "@/lib/assets";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-8 pt-28 sm:pt-32">
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={assetPath("/images/bmw-open-road-poster.jpg")}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40 motion-safe:hidden"
        />
        <video
          aria-hidden="true"
          autoPlay
          className="absolute inset-0 h-full w-full object-cover opacity-40 motion-reduce:hidden"
          loop
          muted
          playsInline
          poster={assetPath("/images/bmw-open-road-poster.jpg")}
          preload="metadata"
          tabIndex={-1}
        >
          <source src={assetPath("/videos/bmw-open-road.mp4")} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-background/35 via-background/50 to-background" />
      </div>
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-60" />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full opacity-40 blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(226,0,26,0.6), transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3.5 py-1.5 text-xs text-muted-foreground backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {site.tagline}
          </span>

          <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            German engineering,
            <br />
            <span className="text-primary">serviced</span> like it deserves.
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-balance text-base text-muted-foreground sm:text-lg">
            Oil changes, brake jobs, tune-ups and full diagnostics for BMW, Mercedes-Benz,
            Audi, Porsche, VW &amp; MINI — by factory-trained techs, at upfront prices.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#book"
              className="w-full rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03] glow-primary sm:w-auto"
            >
              Book a Service — 60 sec
            </a>
            <a
              href={site.phoneHref}
              className="w-full rounded-full border border-border bg-card/50 px-7 py-3.5 text-sm font-medium backdrop-blur transition-colors hover:border-foreground/30 sm:w-auto"
            >
              Call {site.phone}
            </a>
          </div>

          <p className="mt-5 text-xs text-muted-foreground">
            No upsell · Upfront quote · 24-month warranty on labor
          </p>
        </div>
      </div>

      <BrandStrip />
    </section>
  );
}

function BrandStrip() {
  return (
    <div className="relative mt-16 border-y border-border bg-card/30 py-5">
      <div className="relative mx-auto max-w-7xl overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
        <div className="flex w-max animate-marquee items-center whitespace-nowrap">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="flex w-max min-w-[min(100vw,80rem)] shrink-0 items-center gap-14 px-8 lg:justify-evenly lg:gap-0"
            >
              {site.brands.map((brand) => (
                <span
                  key={brand}
                  className="shrink-0 text-lg font-semibold uppercase tracking-[0.2em] text-muted-foreground/70"
                >
                  {brand}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}