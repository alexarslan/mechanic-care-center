import { defaultShop, stitchCopy, type ShopConfig } from "@/lib/site";
export default function LightTrustStrip({ shop = defaultShop }: { shop?: ShopConfig }) {
  const c = stitchCopy(shop);
  return (
<section className={"w-full bg-surface-container-low py-space-lg"}>
      <div className={"max-w-7xl mx-auto px-margin"}>
        <div className={"flex flex-col md:flex-row flex-wrap items-center justify-between gap-space-lg"}>
          <div className={"flex items-center gap-space-sm min-w-0"}> <span className={"material-symbols-outlined text-primary"}>location_on</span> <span className={"font-label-lg text-label-lg text-on-surface"}>{c.areaLabel}</span> </div>
          <div className={"flex items-center gap-space-sm min-w-0"}> <span className={"material-symbols-outlined text-primary"}>directions_car</span> <span className={"font-label-lg text-label-lg text-on-surface"}>{c.brandLineMore}</span> </div>
          <div className={"flex items-center gap-space-sm min-w-0"}> <span className={"material-symbols-outlined text-primary"}>ac_unit</span> <span className={"font-label-lg text-label-lg text-on-surface"}>Road salt &amp; seasonal maintenance</span> </div>
          <div className={"flex items-center gap-space-sm min-w-0"}> <span className={"material-symbols-outlined text-primary"}>request_quote</span> <span className={"font-label-lg text-label-lg text-on-surface"}>Review estimates before repairs</span> </div>
        </div>
      </div>
    </section>
  );
}
