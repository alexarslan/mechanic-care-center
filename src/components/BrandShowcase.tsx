import Image from "next/image";
import { assetPath } from "@/lib/assets";
import { defaultShop, type ShopConfig } from "@/lib/site";

export default function BrandShowcase({ shop = defaultShop }: { shop?: ShopConfig }) {
  const gallery = shop.brandsShowcase.gallery;
  return (
    <section className="border-t border-border bg-card/20 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-readable">
              {shop.brandsShowcase.label}
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              {shop.brandsShowcase.heading}
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            {shop.brandsShowcase.blurb}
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