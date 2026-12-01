import { defaultShop, stitchCopy, type ShopConfig } from "@/lib/site";
export default function DarkTrustStrip({ shop = defaultShop }: { shop?: ShopConfig }) {
  const c = stitchCopy(shop);
  return (
<section className={"w-full bg-surface-container-low py-space-lg shadow-sm"}>
      <div className={"max-w-[1440px] mx-auto px-margin"}>
        <div className={"flex flex-col md:flex-row flex-wrap items-start md:items-center justify-between gap-space-lg"}>
          <div className={"flex items-center gap-space-md min-w-0"}>
            <div className={"w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center shrink-0"}> <span className={"material-symbols-outlined text-primary text-[20px]"}>location_on</span> </div>
            <div className={"flex flex-col"}> <span className={"font-title-md text-title-md text-on-surface"}>{c.areaLabel}</span> <span className={"font-body-md text-body-md text-secondary"}>Regional service area</span> </div>
          </div>
          <div className={"flex items-center gap-space-md min-w-0"}>
            <div className={"w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center shrink-0"}> <span className={"material-symbols-outlined text-primary text-[20px]"}>verified</span> </div>
            <div className={"flex flex-col"}> <span className={"font-title-md text-title-md text-on-surface"}>{c.brandWord} Marques</span> <span className={"font-body-md text-body-md text-secondary"}>{c.brandLineMore}</span> </div>
          </div>
          <div className={"flex items-center gap-space-md min-w-0"}>
            <div className={"w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center shrink-0"}> <span className={"material-symbols-outlined text-primary text-[20px]"}>ac_unit</span> </div>
            <div className={"flex flex-col"}> <span className={"font-title-md text-title-md text-on-surface"}>{c.areaShort} Seasons</span> <span className={"font-body-md text-body-md text-secondary"}>Salt, freeze-thaw &amp; cold starts</span> </div>
          </div>
          <div className={"flex items-center gap-space-md min-w-0"}>
            <div className={"w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center shrink-0"}> <span className={"material-symbols-outlined text-primary text-[20px]"}>request_quote</span> </div>
            <div className={"flex flex-col"}> <span className={"font-title-md text-title-md text-on-surface"}>Estimates First</span> <span className={"font-body-md text-body-md text-secondary"}>Review repairs before approval</span> </div>
          </div>
        </div>
      </div>
    </section>
  );
}
