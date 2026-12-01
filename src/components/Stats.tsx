import { serviceHighlights, type ShopConfig } from "@/lib/site";

export default function Stats({ shop }: { shop?: ShopConfig }) {
  const aria = shop?.stats.ariaLabel ?? "Auto repair services";
  return (
    <section
      aria-label={aria}
      className="border-y border-border bg-card/30"
    >
      <div className="mx-auto grid max-w-7xl auto-rows-fr grid-cols-2 gap-px px-5 py-12 sm:px-8 lg:grid-cols-4">
        {serviceHighlights.map((service) => (
          <div key={service.title} className="flex flex-col items-center px-2 py-4 text-center">
            <h2 className="flex min-h-[2.4em] items-center justify-center text-xl font-semibold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
              {service.title}
            </h2>
            <p className="mt-1.5 min-h-[4.125em] text-xs leading-snug tracking-wider text-muted-foreground">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}