import { defaultShop, stitchCopy, type ShopConfig } from "@/lib/site";
export default function DarkFooter({ shop = defaultShop }: { shop?: ShopConfig }) {
  const c = stitchCopy(shop);
  return (
<footer className={"w-full bg-surface-container-low py-space-xl"}>
      <div className={"max-w-[1440px] mx-auto px-margin grid grid-cols-1 md:grid-cols-3 gap-gutter"}>
        <div className={"flex flex-col gap-space-sm"}>
          <span className={"font-title-md text-title-md text-on-surface"}>{c.name}</span>
          <p className={"font-body-md text-body-md text-on-surface-variant"}>{c.intro}</p>
        </div>
        <div className={"flex flex-col gap-space-xs"}>
          <span className={"font-label-sm text-label-sm uppercase text-on-surface-variant"}>Local conditions</span>
          <p className={"font-body-md text-body-md text-on-surface"}>Winter road salt and cold starts</p>
          <p className={"font-body-md text-body-md text-on-surface-variant"}>Potholes and stop-and-go traffic</p>
        </div>
        <div className={"flex flex-col gap-space-xs"}>
          <span className={"font-label-sm text-label-sm uppercase text-on-surface-variant"}>Service area</span>
          <p className={"font-body-md text-body-md text-on-surface"}>{c.citiesA}</p>
          <p className={"font-body-md text-body-md text-on-surface-variant"}>© {shop.year} {c.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
