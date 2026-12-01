"use client";

import { defaultShop, stitchCopy, type ShopConfig } from "@/lib/site";

export default function CenteredServicesSection({ shop = defaultShop }: { shop?: ShopConfig }) {
  const c = stitchCopy(shop);
  return (
<section className={"w-full scroll-mt-24 bg-surface py-24 lg:py-32"} id={"services"}>
      <div className={"max-w-7xl mx-auto px-6 lg:px-12"}>
        <div className={"max-w-2xl mx-auto text-center mb-16"}>
          <span className={"font-label text-xs uppercase tracking-[0.2em] text-tertiary font-semibold block mb-3"}>01 / {c.areaAdj} Service</span>
          <h2 className={"font-headline text-3xl sm:text-4xl font-bold text-on-surface tracking-tight mb-4"}>{c.headline}</h2>
          <p className={"font-body text-on-surface-variant leading-relaxed"}>Recommendations start with your exact model and its condition, with local road salt, potholes, and cold starts in mind.</p>
        </div>
        <div className={"grid grid-cols-1 md:grid-cols-3 gap-8"}>
          <div className={"bg-surface-container-lowest rounded-xl p-8 lg:p-10 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"}>
            <div>
              <div className={"w-12 h-12 rounded-lg bg-surface-container-low flex items-center justify-center text-primary mb-6"}> <span className={"material-symbols-outlined"}>oil_barrel</span> </div>
              <div className={"flex items-baseline justify-between gap-4 mb-3"}>
                <h3 className={"font-headline text-2xl font-bold text-on-surface"}>Oil &amp; Filter Service</h3>
                <span className={"font-label text-sm font-semibold text-primary"}>Request estimate</span>
              </div>
              <p className={"font-body text-sm text-on-surface-variant leading-relaxed mb-6"}>Oil and filters that meet the requirements for your vehicle, with service intervals based on its model and driving conditions.</p>
            </div>
            <a className={"inline-flex items-center gap-2 font-label text-xs uppercase tracking-widest font-semibold text-primary hover:underline"} data-scroll-target={"contact-quote"} data-service-select={"Oil & Filter Service"} onClick={() => { const serviceSelect = document.querySelector<HTMLSelectElement>("#service-type"); if (serviceSelect) serviceSelect.value = "Oil & Filter Service"; }} href={"#contact-quote"}> <span>Ask about service</span> <span className={"material-symbols-outlined text-base"}>arrow_forward</span> </a>
          </div>
          <div className={"bg-surface-container-lowest rounded-xl p-8 lg:p-10 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"}>
            <div>
              <div className={"w-12 h-12 rounded-lg bg-surface-container-low flex items-center justify-center text-primary mb-6"}> <span className={"material-symbols-outlined"}>tire_repair</span> </div>
              <div className={"flex items-baseline justify-between gap-4 mb-3"}>
                <h3 className={"font-headline text-2xl font-bold text-on-surface"}>Brake Inspection</h3>
                <span className={"font-label text-sm font-semibold text-primary"}>Request estimate</span>
              </div>
              <p className={"font-body text-sm text-on-surface-variant leading-relaxed mb-6"}>Check pad and rotor wear, brake-fluid condition, and signs of corrosion after a winter of road salt.</p>
            </div>
            <a className={"inline-flex items-center gap-2 font-label text-xs uppercase tracking-widest font-semibold text-primary hover:underline"} data-scroll-target={"contact-quote"} data-service-select={"Brake Inspection"} onClick={() => { const serviceSelect = document.querySelector<HTMLSelectElement>("#service-type"); if (serviceSelect) serviceSelect.value = "Brake Inspection"; }} href={"#contact-quote"}> <span>Ask about service</span> <span className={"material-symbols-outlined text-base"}>arrow_forward</span> </a>
          </div>
          <div className={"bg-surface-container-lowest rounded-xl p-8 lg:p-10 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"}>
            <div>
              <div className={"w-12 h-12 rounded-lg bg-surface-container-low flex items-center justify-center text-primary mb-6"}> <span className={"material-symbols-outlined"}>tune</span> </div>
              <div className={"flex items-baseline justify-between gap-4 mb-3"}>
                <h3 className={"font-headline text-2xl font-bold text-on-surface"}>Diagnostics</h3>
                <span className={"font-label text-sm font-semibold text-primary"}>Request estimate</span>
              </div>
              <p className={"font-body text-sm text-on-surface-variant leading-relaxed mb-6"}>Investigate warning lights, hard cold starts, and drivability concerns with tests selected for your vehicle.</p>
            </div>
            <a className={"inline-flex items-center gap-2 font-label text-xs uppercase tracking-widest font-semibold text-primary hover:underline"} data-scroll-target={"contact-quote"} data-service-select={"Diagnostics"} onClick={() => { const serviceSelect = document.querySelector<HTMLSelectElement>("#service-type"); if (serviceSelect) serviceSelect.value = "Diagnostics"; }} href={"#contact-quote"}> <span>Ask about service</span> <span className={"material-symbols-outlined text-base"}>arrow_forward</span> </a>
          </div>
        </div>
      </div>
    </section>
  );
}
