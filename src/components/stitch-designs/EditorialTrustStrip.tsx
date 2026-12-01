import { defaultShop, stitchCopy, type ShopConfig } from "@/lib/site";
export default function EditorialTrustStrip({ shop = defaultShop }: { shop?: ShopConfig }) {
  const c = stitchCopy(shop);
  return (
<section className={"w-full bg-surface-container-low py-10"}>
      <div className={"max-w-7xl mx-auto px-6 lg:px-12"}>
        <div className={"grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-12"}>
          <div className={"flex items-center gap-4"}>
            <div className={"w-11 h-11 rounded-lg bg-surface-container-lowest shadow-sm flex items-center justify-center text-tertiary shrink-0"}> <span className={"material-symbols-outlined text-[22px]"}>location_on</span> </div>
              <div className={"min-w-0 break-words"}>
                <p className={"font-headline text-base font-bold text-on-surface sm:text-xl"}>{c.areaLabel}</p>
                <p className={"font-label text-[10px] uppercase tracking-[0.08em] text-on-surface-variant sm:text-xs sm:tracking-wider"}>Regional service area</p>
            </div>
          </div>
          <div className={"flex items-center gap-4"}>
            <div className={"w-11 h-11 rounded-lg bg-surface-container-lowest shadow-sm flex items-center justify-center text-primary shrink-0"}> <span className={"material-symbols-outlined text-[22px]"}>directions_car</span> </div>
              <div className={"min-w-0 break-words"}>
                <p className={"font-headline text-base font-bold text-on-surface sm:text-xl"}>{c.brandWord} Marques</p>
                <p className={"font-label text-[10px] uppercase tracking-[0.08em] text-on-surface-variant sm:text-xs sm:tracking-wider"}>{c.brandLineMore}</p>
            </div>
          </div>
          <div className={"flex items-center gap-4"}>
            <div className={"w-11 h-11 rounded-lg bg-surface-container-lowest shadow-sm flex items-center justify-center text-primary shrink-0"}> <span className={"material-symbols-outlined text-[22px]"}>ac_unit</span> </div>
              <div className={"min-w-0 break-words"}>
                <p className={"font-headline text-base font-bold text-on-surface sm:text-xl"}>Four Seasons</p>
                <p className={"font-label text-[10px] uppercase tracking-[0.08em] text-on-surface-variant sm:text-xs sm:tracking-wider"}>Salt, potholes &amp; cold starts</p>
            </div>
          </div>
          <div className={"flex items-center gap-4"}>
            <div className={"w-11 h-11 rounded-lg bg-surface-container-lowest shadow-sm flex items-center justify-center text-tertiary shrink-0"}> <span className={"material-symbols-outlined text-[22px]"}>request_quote</span> </div>
              <div className={"min-w-0 break-words"}>
                <p className={"font-headline text-base font-bold text-on-surface sm:text-xl"}>Estimate First</p>
                <p className={"font-label text-[10px] uppercase tracking-[0.08em] text-on-surface-variant sm:text-xs sm:tracking-wider"}>Review repairs before approval</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
