export default function EditorialTestimonialsSection() {
  return (
<section className={"w-full bg-surface py-24 lg:py-32"} id={"reviews"}>
      <div className={"max-w-7xl mx-auto px-6 lg:px-12"}>
        <div className={"flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"}>
          <div>
            <span className={"font-label text-xs uppercase tracking-[0.2em] text-primary font-semibold block mb-3"}>03 / Client Voices</span>
            <h2 className={"font-headline text-3xl sm:text-4xl font-bold text-on-surface leading-tight"}>Trusted by Discerning Collectors.</h2>
          </div>
          <p className={"font-body text-sm text-on-surface-variant max-w-sm"}>4.9 out of 5.0 average rating across 320+ verified owners of Porsche, BMW M, Mercedes-AMG, and Audi RS vehicles.</p>
        </div>
        <div className={"grid grid-cols-1 md:grid-cols-3 gap-8"}>
          <article className={"bg-surface-container-lowest p-8 rounded-xl shadow-sm flex flex-col justify-between"}>
            <div>
              <div className={"flex items-center gap-1 text-tertiary mb-6"}> <span className={"material-symbols-outlined text-[18px]"} style={{"fontVariationSettings": "'FILL' 1"}}>star</span> <span className={"material-symbols-outlined text-[18px]"} style={{"fontVariationSettings": "'FILL' 1"}}>star</span> <span className={"material-symbols-outlined text-[18px]"} style={{"fontVariationSettings": "'FILL' 1"}}>star</span> <span className={"material-symbols-outlined text-[18px]"} style={{"fontVariationSettings": "'FILL' 1"}}>star</span> <span className={"material-symbols-outlined text-[18px]"} style={{"fontVariationSettings": "'FILL' 1"}}>star</span> </div>
              <blockquote className={"font-headline text-lg text-on-surface leading-relaxed mb-8"}>“Kraftwerk diagnosed a subtle PDK hesitation on my 991.2 GT3 that two dealerships missed. Their transparency and photo documentation are unmatched.”</blockquote>
            </div>
            <div>
              <p className={"font-body text-sm font-semibold text-on-surface"}>Marcus Vance</p>
              <p className={"font-label text-xs uppercase tracking-wider text-on-surface-variant"}>2018 Porsche 911 GT3</p>
            </div>
          </article>
          <article className={"bg-surface-container-low p-8 rounded-xl shadow-sm flex flex-col justify-between"}>
            <div>
              <div className={"flex items-center gap-1 text-tertiary mb-6"}> <span className={"material-symbols-outlined text-[18px]"} style={{"fontVariationSettings": "'FILL' 1"}}>star</span> <span className={"material-symbols-outlined text-[18px]"} style={{"fontVariationSettings": "'FILL' 1"}}>star</span> <span className={"material-symbols-outlined text-[18px]"} style={{"fontVariationSettings": "'FILL' 1"}}>star</span> <span className={"material-symbols-outlined text-[18px]"} style={{"fontVariationSettings": "'FILL' 1"}}>star</span> <span className={"material-symbols-outlined text-[18px]"} style={{"fontVariationSettings": "'FILL' 1"}}>star</span> </div>
              <blockquote className={"font-headline text-lg text-on-surface leading-relaxed mb-8"}>“I bring my E92 M3 and daily RS6 Avant exclusively here. Rod bearing service, corner-balancing, and routine oil changes are always delivered on schedule.”</blockquote>
            </div>
            <div>
              <p className={"font-body text-sm font-semibold text-on-surface"}>Elena Rostova</p>
              <p className={"font-label text-xs uppercase tracking-wider text-on-surface-variant"}>BMW E92 M3 &amp; Audi RS6</p>
            </div>
          </article>
          <article className={"bg-surface-container-lowest p-8 rounded-xl shadow-sm flex flex-col justify-between"}>
            <div>
              <div className={"flex items-center gap-1 text-tertiary mb-6"}> <span className={"material-symbols-outlined text-[18px]"} style={{"fontVariationSettings": "'FILL' 1"}}>star</span> <span className={"material-symbols-outlined text-[18px]"} style={{"fontVariationSettings": "'FILL' 1"}}>star</span> <span className={"material-symbols-outlined text-[18px]"} style={{"fontVariationSettings": "'FILL' 1"}}>star</span> <span className={"material-symbols-outlined text-[18px]"} style={{"fontVariationSettings": "'FILL' 1"}}>star</span> <span className={"material-symbols-outlined text-[18px]"} style={{"fontVariationSettings": "'FILL' 1"}}>star</span> </div>
              <blockquote className={"font-headline text-lg text-on-surface leading-relaxed mb-8"}>“The workshop feels more like a Swiss watchmaker’s studio than a garage. My AMG GT R’s carbon-ceramic brake service was handled with surgical care.”</blockquote>
            </div>
            <div>
              <p className={"font-body text-sm font-semibold text-on-surface"}>Julian Thorne</p>
              <p className={"font-label text-xs uppercase tracking-wider text-on-surface-variant"}>2020 Mercedes-AMG GT R</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
