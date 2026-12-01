export default function CenteredTestimonialsSection() {
  return (
<section className={"w-full bg-surface py-24 lg:py-32"} id={"reviews"}>
      <div className={"max-w-7xl mx-auto px-6 lg:px-12"}>
        <div className={"max-w-2xl mx-auto text-center mb-16"}>
          <span className={"font-label text-xs uppercase tracking-[0.2em] text-tertiary font-semibold block mb-3"}>03 / Client Provenance</span>
          <h2 className={"font-headline text-3xl sm:text-4xl font-bold text-on-surface tracking-tight"}>Trusted by Discerning Drivers</h2>
        </div>
        <div className={"bg-surface-container-high rounded-xl p-8 sm:p-12 lg:p-16 mb-8 text-center max-w-4xl mx-auto shadow-sm"}>
          <div className={"flex items-center justify-center gap-1 text-tertiary mb-6"}> <span className={"material-symbols-outlined text-xl"} style={{"fontVariationSettings": "'FILL' 1"}}>star</span> <span className={"material-symbols-outlined text-xl"} style={{"fontVariationSettings": "'FILL' 1"}}>star</span> <span className={"material-symbols-outlined text-xl"} style={{"fontVariationSettings": "'FILL' 1"}}>star</span> <span className={"material-symbols-outlined text-xl"} style={{"fontVariationSettings": "'FILL' 1"}}>star</span> <span className={"material-symbols-outlined text-xl"} style={{"fontVariationSettings": "'FILL' 1"}}>star</span> </div>
          <blockquote className={"font-headline text-xl sm:text-2xl lg:text-3xl text-on-surface leading-relaxed mb-8 italic"}>“Kraftwerk Motorsport is the only atelier I trust with my 992 GT3 Touring. Their direct technician consults and surgical attention to suspension geometry transformed how the car feels on canyon roads.”</blockquote>
          <div className={"font-label text-xs uppercase tracking-widest text-on-surface-variant"}> <span className={"font-semibold text-on-surface"}>Henrik Lindqvist</span> • 2023 Porsche 911 GT3 Touring </div>
        </div>
        <div className={"grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"}>
          <div className={"bg-surface-container-lowest rounded-xl p-8 shadow-sm flex flex-col justify-between"}>
            <p className={"font-body text-sm text-on-surface-variant leading-relaxed mb-6"}>“After two dealerships failed to diagnose an intermittent VANOS rattle on my E46 M3, Kraftwerk pinpointed it in twenty minutes. Immaculate shop, transparent pricing, and zero guesswork.”</p>
            <div className={"font-label text-xs uppercase tracking-widest text-on-surface-variant"}> <span className={"font-semibold text-on-surface"}>Marcus Vance</span> • BMW M3 CSL </div>
          </div>
          <div className={"bg-surface-container-lowest rounded-xl p-8 shadow-sm flex flex-col justify-between"}>
            <p className={"font-body text-sm text-on-surface-variant leading-relaxed mb-6"}>“From carbon-ceramic brake service on my AMG GT Black Series to annual fluid telemetry, every visit feels like a private gallery appointment rather than a repair shop.”</p>
            <div className={"font-label text-xs uppercase tracking-widest text-on-surface-variant"}> <span className={"font-semibold text-on-surface"}>Elena Rostova</span> • Mercedes-AMG GT </div>
          </div>
        </div>
      </div>
    </section>
  );
}
