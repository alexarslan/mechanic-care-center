import { defaultShop, type ShopConfig } from "@/lib/site";

export default function Footer({ shop = defaultShop }: { shop?: ShopConfig }) {
  return (
    <footer className="border-t border-border bg-card/30">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-md bg-primary text-sm font-black text-white">
                {shop.shortName.charAt(0)}
              </span>
              <span className="text-sm font-semibold tracking-tight">{shop.name}</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {shop.tagline}. {shop.footerLine}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Services
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              {shop.services.map((s) => (
                <li key={s.slug}>
                  <a href="#services" className="text-muted-foreground transition-colors hover:text-foreground">
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Service Area
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#book" className="transition-colors hover:text-foreground">
                  {shop.serviceArea}
                </a>
              </li>
              <li>{shop.nearbyCommunities}</li>
              <li>Confirm service availability with your local shop.</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {shop.year} {shop.name}. All rights reserved.
          </p>
          <div className="flex gap-5 text-xs text-muted-foreground">
            <a href="#why" className="transition-colors hover:text-foreground">About</a>
            <a href="#promotions" className="transition-colors hover:text-foreground">Promotions</a>
            <a href="#top" className="transition-colors hover:text-foreground">Back to top</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
