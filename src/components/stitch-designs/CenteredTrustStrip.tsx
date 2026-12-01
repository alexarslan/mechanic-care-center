import { defaultShop, stitchCopy, type ShopConfig } from "@/lib/site";
export default function CenteredTrustStrip({ shop = defaultShop }: { shop?: ShopConfig }) {
  const c = stitchCopy(shop);
  return (
<section className={"w-full bg-surface-container-low py-12"}>
      <div className={"max-w-7xl mx-auto px-6 lg:px-12"}>
        <div className={"grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 text-center"}>
          <div className={"flex flex-col items-center"}> <span className={"font-headline text-3xl sm:text-4xl font-bold text-on-surface mb-1"}>{c.city}</span> <span className={"font-label text-xs uppercase tracking-widest text-on-surface-variant"}>{c.areaShort} service area</span> </div>
          <div className={"flex flex-col items-center"}> <span className={"font-headline text-3xl sm:text-4xl font-bold text-on-surface mb-1"}>4 seasons</span> <span className={"font-label text-xs uppercase tracking-widest text-on-surface-variant"}>Salt, cold &amp; summer heat</span> </div>
          <div className={"flex flex-col items-center"}> <span className={"font-headline text-3xl sm:text-4xl font-bold text-primary mb-1"}>{c.brandWord}</span> <span className={"font-label text-xs uppercase tracking-widest text-on-surface-variant"}>{c.brandLineDots}</span> </div>
          <div className={"flex flex-col items-center"}> <span className={"font-headline text-3xl sm:text-4xl font-bold text-on-surface mb-1"}>Estimate first</span> <span className={"font-label text-xs uppercase tracking-widest text-on-surface-variant"}>Before repairs are approved</span> </div>
        </div>
      </div>
    </section>
  );
}
