export default function LightServicesSection() {
  return (
<section className={"w-full bg-surface py-space-xl"} id={"services"}>
      <div className={"max-w-7xl mx-auto px-margin"}>
        <div className={"flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl"}>
          <div>
            <p className={"font-label-sm text-label-sm uppercase tracking-wider text-primary mb-space-xs"}>01 / Core Disciplines</p>
            <h2 className={"font-headline-lg text-headline-lg text-on-surface"}>Engineered Maintenance</h2>
          </div>
          <p className={"font-body-md text-body-md text-on-surface-variant max-w-md"}>Every service follows strict factory torque specifications, OEM fluid standards, and digital telemetry logging.</p>
        </div>
        <div className={"grid grid-cols-1 md:grid-cols-3 gap-gutter"}>
          <div className={"bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"}>
            <div>
              <div className={"w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center mb-space-lg"}> <span className={"material-symbols-outlined text-primary"}>oil_barrel</span> </div>
              <p className={"font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant mb-space-xs"}>Oil Changes</p>
              <h3 className={"font-headline-sm text-headline-sm text-on-surface mb-space-md"}>Synthetic Performance Oil &amp; Filter</h3>
              <p className={"font-body-sm text-body-sm text-on-surface-variant mb-space-lg"}>OEM-spec Liqui Moly / Mobil 1, multi-point inspection, digital service record.</p>
            </div>
            <div className={"bg-surface-container-low rounded-lg p-space-md flex items-center justify-between"}> <span className={"font-label-md text-label-md text-on-surface-variant"}>Interval</span> <span className={"font-label-lg text-label-lg text-on-surface"}>5,000 mi / Annual</span> </div>
          </div>
          <div className={"bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"}>
            <div>
              <div className={"w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center mb-space-lg"}> <span className={"material-symbols-outlined text-secondary"}>tire_repair</span> </div>
              <p className={"font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant mb-space-xs"}>Brake Jobs</p>
              <h3 className={"font-headline-sm text-headline-sm text-on-surface mb-space-md"}>Carbon-Ceramic &amp; Steel Rotor Service</h3>
              <p className={"font-body-sm text-body-sm text-on-surface-variant mb-space-lg"}>Brembo/OEM pads, fluid flush, caliper calibration.</p>
            </div>
            <div className={"bg-surface-container-low rounded-lg p-space-md flex items-center justify-between"}> <span className={"font-label-md text-label-md text-on-surface-variant"}>Fluid Spec</span> <span className={"font-label-lg text-label-lg text-on-surface"}>Castrol SRF / DOT 4 LV</span> </div>
          </div>
          <div className={"bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"}>
            <div>
              <div className={"w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center mb-space-lg"}> <span className={"material-symbols-outlined text-primary"}>tune</span> </div>
              <p className={"font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant mb-space-xs"}>Tune-Ups</p>
              <h3 className={"font-headline-sm text-headline-sm text-on-surface mb-space-md"}>Factory Diagnostics &amp; Performance Calibration</h3>
              <p className={"font-body-sm text-body-sm text-on-surface-variant mb-space-lg"}>PIWIS/ISTA diagnostics, spark plugs, ignition &amp; belt service.</p>
            </div>
            <div className={"bg-surface-container-low rounded-lg p-space-md flex items-center justify-between"}> <span className={"font-label-md text-label-md text-on-surface-variant"}>Telemetry</span> <span className={"font-label-lg text-label-lg text-on-surface"}>Factory-Level ECU</span> </div>
          </div>
        </div>
      </div>
    </section>
  );
}
