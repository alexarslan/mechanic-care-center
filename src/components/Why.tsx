import Image from "next/image";
import { assetPath } from "@/lib/assets";
import { defaultShop, type ShopConfig } from "@/lib/site";

const valueIcons = [
  <path key="shield" d="M12 2l7 4v6c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6l7-4z" />,
  <path key="brands" d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />,
  <path key="check" d="M20 6L9 17l-5-5" />,
  <path key="clock" d="M12 8v4l3 3M12 2a10 10 0 100 20 10 10 0 000-20z" />,
  <path key="report" d="M4 5h16v14H4zM8 9h8M8 13h5" />,
  <path key="phone" d="M6.6 3.5l2.2-.5 2 4.7-1.6 1.3a14 14 0 006 6l1.3-1.6 4.7 2-.5 2.2a2 2 0 01-2 1.6A16 16 0 014.9 5.5a2 2 0 011.7-2z" />,
];

export default function Why({ shop = defaultShop }: { shop?: ShopConfig }) {
  const values = shop.why.values.map((value, index) => ({
    ...value,
    icon: valueIcons[index % valueIcons.length],
  }));

  return (
    <section id="why" className="relative overflow-hidden border-y border-border bg-card/20 py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-readable">
              {shop.why.label}
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              {shop.why.heading}
            </h2>
            <p className="mt-4 max-w-lg text-muted-foreground">{shop.why.body}</p>

            <dl className="mt-10 grid gap-6 sm:grid-cols-2">
              {values.map((v) => (
                <div key={v.title}>
                  <dt className="flex items-center gap-4 text-sm font-semibold">
                    <span
                      aria-hidden="true"
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-border bg-background"
                    >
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
                    {v.title}
                  </dt>
                  <dd className="ml-14 mt-1 text-sm leading-relaxed text-muted-foreground">{v.body}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl border border-border bg-card">
              <div className="relative h-56 w-full">
                <Image
                  src={assetPath(shop.why.image.src)}
                  alt={shop.why.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
              </div>
              <div className="relative p-8 pt-2">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-readable">
                  {shop.why.cardLabel}
                </p>
                <p className="mt-3 text-lg font-medium leading-relaxed">
                  {shop.why.cardBody}
                </p>
                <div className="mt-6 border-t border-border pt-5">
                  <p className="text-sm font-semibold">{shop.why.cardAreaPrimary}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {shop.why.cardAreaSecondary}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
