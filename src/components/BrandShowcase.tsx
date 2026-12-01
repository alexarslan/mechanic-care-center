import Image from "next/image";
import { assetPath } from "@/lib/assets";

const gallery = [
  { src: "/images/bmw.jpg", alt: "BMW on the lift", label: "BMW", span: "sm:col-span-2 sm:row-span-2" },
  { src: "/images/mercedes.jpg", alt: "Mercedes-Benz detail", label: "Mercedes-Benz", span: "" },
  { src: "/images/audi.jpg", alt: "Audi performance", label: "Audi", span: "" },
  { src: "/images/engine.jpg", alt: "Engine bay service", label: "Engine Care", span: "" },
  { src: "/images/mercedes-amg-detailing.jpg", alt: "Green Mercedes-AMG GT in a showroom", label: "Detailing", span: "sm:col-span-2" },
];

export default function BrandShowcase() {
  return (
    <section className="border-t border-border bg-card/20 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              German marques
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              German marques for Boston&apos;s South End roads and Greater Boston commutes.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            Vehicle-specific service for BMW, Mercedes-Benz, Audi, Porsche, Volkswagen, and MINI.
            Ask the shop about support for your exact model.
          </p>
        </div>

        <div className="mt-10 grid auto-rows-[180px] grid-cols-2 gap-4 sm:grid-cols-4">
          {gallery.map((g) => (
            <figure
              key={g.src}
              className={`group relative overflow-hidden rounded-2xl border border-border ${g.span}`}
            >
              <Image
                src={assetPath(g.src)}
                alt={g.alt}
                fill
                sizes="(max-width: 640px) 100vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <figcaption className="absolute bottom-3 left-4 text-sm font-semibold text-white">
                {g.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}