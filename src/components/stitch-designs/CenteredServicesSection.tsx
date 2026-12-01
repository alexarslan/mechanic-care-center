"use client";

export default function CenteredServicesSection() {
  return (
<section className={"w-full bg-surface py-24 lg:py-32"} id={"services"}>
      <div className={"max-w-7xl mx-auto px-6 lg:px-12"}>
        <div className={"max-w-2xl mx-auto text-center mb-16"}>
          <span className={"font-label text-xs uppercase tracking-[0.2em] text-tertiary font-semibold block mb-3"}>01 / Atelier Services</span>
          <h2 className={"font-headline text-3xl sm:text-4xl font-bold text-on-surface tracking-tight mb-4"}>Precision Maintenance &amp; Calibration</h2>
          <p className={"font-body text-on-surface-variant leading-relaxed"}>Every procedure follows factory-specified torque tolerances, digital telemetry diagnostics, and archival service documentation.</p>
        </div>
        <div className={"grid grid-cols-1 md:grid-cols-3 gap-8"}>
          <div className={"bg-surface-container-lowest rounded-xl p-8 lg:p-10 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"}>
            <div>
              <div className={"w-12 h-12 rounded-lg bg-surface-container-low flex items-center justify-center text-primary mb-6"}> <span className={"material-symbols-outlined"}>oil_barrel</span> </div>
              <div className={"flex items-baseline justify-between gap-4 mb-3"}>
                <h3 className={"font-headline text-2xl font-bold text-on-surface"}>Oil Changes</h3>
                <span className={"font-label text-sm font-semibold text-primary"}>From $295</span>
              </div>
              <p className={"font-body text-sm text-on-surface-variant leading-relaxed mb-6"}>Liqui Moly &amp; Mobil 1 factory-approved synthetic formulations, OEM fleece filter replacement, magnetic drain plug inspection, and full fluid-level telemetry.</p>
            </div>
            <a className={"inline-flex items-center gap-2 font-label text-xs uppercase tracking-widest font-semibold text-primary hover:underline"} data-scroll-target={"contact-section"} data-service-select={"Oil Change"} onClick={() => { const serviceSelect = document.querySelector<HTMLSelectElement>("#service-type"); if (serviceSelect) serviceSelect.value = "Oil Change"; }} href={"#contact-section"}> <span>Book Service</span> <span className={"material-symbols-outlined text-base"}>arrow_forward</span> </a>
          </div>
          <div className={"bg-surface-container-lowest rounded-xl p-8 lg:p-10 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"}>
            <div>
              <div className={"w-12 h-12 rounded-lg bg-surface-container-low flex items-center justify-center text-primary mb-6"}> <span className={"material-symbols-outlined"}>tire_repair</span> </div>
              <div className={"flex items-baseline justify-between gap-4 mb-3"}>
                <h3 className={"font-headline text-2xl font-bold text-on-surface"}>Brake Jobs</h3>
                <span className={"font-label text-sm font-semibold text-primary"}>From $850</span>
              </div>
              <p className={"font-body text-sm text-on-surface-variant leading-relaxed mb-6"}>Steel and Carbon Ceramic (PCCB) rotor resurfacing or replacement, high-temp motorsport fluid flush, caliper piston inspection, and pad bedding.</p>
            </div>
            <a className={"inline-flex items-center gap-2 font-label text-xs uppercase tracking-widest font-semibold text-primary hover:underline"} data-scroll-target={"contact-section"} data-service-select={"Brake Job"} onClick={() => { const serviceSelect = document.querySelector<HTMLSelectElement>("#service-type"); if (serviceSelect) serviceSelect.value = "Brake Job"; }} href={"#contact-section"}> <span>Book Service</span> <span className={"material-symbols-outlined text-base"}>arrow_forward</span> </a>
          </div>
          <div className={"bg-surface-container-lowest rounded-xl p-8 lg:p-10 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"}>
            <div>
              <div className={"w-12 h-12 rounded-lg bg-surface-container-low flex items-center justify-center text-primary mb-6"}> <span className={"material-symbols-outlined"}>tune</span> </div>
              <div className={"flex items-baseline justify-between gap-4 mb-3"}>
                <h3 className={"font-headline text-2xl font-bold text-on-surface"}>Tune-Ups</h3>
                <span className={"font-label text-sm font-semibold text-primary"}>From $640</span>
              </div>
              <p className={"font-body text-sm text-on-surface-variant leading-relaxed mb-6"}>Factory PIWIS, ISTA, and XENTRY diagnostics, spark plug &amp; ignition coil renewal, intake carbon cleaning, and corner-balance suspension alignment.</p>
            </div>
            <a className={"inline-flex items-center gap-2 font-label text-xs uppercase tracking-widest font-semibold text-primary hover:underline"} data-scroll-target={"contact-section"} data-service-select={"Tune-Up"} onClick={() => { const serviceSelect = document.querySelector<HTMLSelectElement>("#service-type"); if (serviceSelect) serviceSelect.value = "Tune-Up"; }} href={"#contact-section"}> <span>Book Service</span> <span className={"material-symbols-outlined text-base"}>arrow_forward</span> </a>
          </div>
        </div>
      </div>
    </section>
  );
}
