import { defaultShop, stitchCopy, type ShopConfig } from "@/lib/site";
export default function LightServicesSection({ shop = defaultShop }: { shop?: ShopConfig }) {
  const c = stitchCopy(shop);
  return (
<section className={"w-full bg-surface py-space-xl"} id={"services"}>
      <div className={"max-w-7xl mx-auto px-margin"}>
        <div className={"flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl"}>
          <div>
            <p className={"font-label-sm text-label-sm uppercase tracking-wider text-primary mb-space-xs"}>01 / Local Service</p>
            <h2 className={"font-headline-lg text-headline-lg text-on-surface"}>{c.headline}</h2>
          </div>
          <p className={"font-body-md text-body-md text-on-surface-variant max-w-md"}>Start with your vehicle&apos;s maintenance schedule, the work it needs, and how Boston-area driving affects it.</p>
        </div>
        <div className={"grid grid-cols-1 md:grid-cols-3 gap-gutter"}>
          <div className={"bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"}>
            <div>
              <div className={"w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center mb-space-lg"}> <span className={"material-symbols-outlined text-primary"}>oil_barrel</span> </div>
              <p className={"font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant mb-space-xs"}>Oil Changes</p>
              <h3 className={"font-headline-sm text-headline-sm text-on-surface mb-space-md"}>Synthetic Performance Oil &amp; Filter</h3>
              <p className={"font-body-sm text-body-sm text-on-surface-variant mb-space-lg"}>Oil and filter matched to your model, with a check of fluids and seasonal maintenance needs.</p>
            </div>
            <div className={"bg-surface-container-low rounded-lg p-space-md flex items-center justify-between"}> <span className={"font-label-md text-label-md text-on-surface-variant"}>Interval</span> <span className={"font-label-lg text-label-lg text-on-surface"}>Follow model schedule</span> </div>
          </div>
          <div className={"bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"}>
            <div>
              <div className={"w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center mb-space-lg"}> <span className={"material-symbols-outlined text-secondary"}>tire_repair</span> </div>
              <p className={"font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant mb-space-xs"}>Brake Jobs</p>
              <h3 className={"font-headline-sm text-headline-sm text-on-surface mb-space-md"}>Carbon-Ceramic &amp; Steel Rotor Service</h3>
              <p className={"font-body-sm text-body-sm text-on-surface-variant mb-space-lg"}>Inspect pads, rotors, and brake fluid, including wear or corrosion after winter road salt.</p>
            </div>
            <div className={"bg-surface-container-low rounded-lg p-space-md flex items-center justify-between"}> <span className={"font-label-md text-label-md text-on-surface-variant"}>Estimate</span> <span className={"font-label-lg text-label-lg text-on-surface"}>Based on inspection</span> </div>
          </div>
          <div className={"bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"}>
            <div>
              <div className={"w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center mb-space-lg"}> <span className={"material-symbols-outlined text-primary"}>tune</span> </div>
              <p className={"font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant mb-space-xs"}>Tune-Ups</p>
              <h3 className={"font-headline-sm text-headline-sm text-on-surface mb-space-md"}>Warning Lights &amp; Diagnostics</h3>
              <p className={"font-body-sm text-body-sm text-on-surface-variant mb-space-lg"}>Investigate warning lights, hard cold starts, and drivability concerns with vehicle-specific testing.</p>
            </div>
            <div className={"bg-surface-container-low rounded-lg p-space-md flex items-center justify-between"}> <span className={"font-label-md text-label-md text-on-surface-variant"}>Next step</span> <span className={"font-label-lg text-label-lg text-on-surface"}>Review findings</span> </div>
          </div>
        </div>
      </div>
    </section>
  );
}
