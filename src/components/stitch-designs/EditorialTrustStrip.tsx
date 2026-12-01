export default function EditorialTrustStrip() {
  return (
<section className={"w-full bg-surface-container-low py-10"}>
      <div className={"max-w-7xl mx-auto px-6 lg:px-12"}>
        <div className={"grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12"}>
          <div className={"flex items-center gap-4"}>
            <div className={"w-11 h-11 rounded-lg bg-surface-container-lowest shadow-sm flex items-center justify-center text-tertiary shrink-0"}> <span className={"material-symbols-outlined text-[22px]"} style={{"fontVariationSettings": "'FILL' 1"}}>star</span> </div>
            <div>
              <p className={"font-headline text-xl font-bold text-on-surface"}>4.9★ Rating</p>
              <p className={"font-label text-xs uppercase tracking-wider text-on-surface-variant"}>Verified Google Reviews</p>
            </div>
          </div>
          <div className={"flex items-center gap-4"}>
            <div className={"w-11 h-11 rounded-lg bg-surface-container-lowest shadow-sm flex items-center justify-center text-primary shrink-0"}> <span className={"material-symbols-outlined text-[22px]"}>workspace_premium</span> </div>
            <div>
              <p className={"font-headline text-xl font-bold text-on-surface"}>Marque Specialists</p>
              <p className={"font-label text-xs uppercase tracking-wider text-on-surface-variant"}>Porsche, M, AMG &amp; RS</p>
            </div>
          </div>
          <div className={"flex items-center gap-4"}>
            <div className={"w-11 h-11 rounded-lg bg-surface-container-lowest shadow-sm flex items-center justify-center text-primary shrink-0"}> <span className={"material-symbols-outlined text-[22px]"}>schedule</span> </div>
            <div>
              <p className={"font-headline text-xl font-bold text-on-surface"}>15+ Years</p>
              <p className={"font-label text-xs uppercase tracking-wider text-on-surface-variant"}>Motorsport Heritage</p>
            </div>
          </div>
          <div className={"flex items-center gap-4"}>
            <div className={"w-11 h-11 rounded-lg bg-surface-container-lowest shadow-sm flex items-center justify-center text-tertiary shrink-0"}> <span className={"material-symbols-outlined text-[22px]"}>shield</span> </div>
            <div>
              <p className={"font-headline text-xl font-bold text-on-surface"}>2-Year / 24k-Mile</p>
              <p className={"font-label text-xs uppercase tracking-wider text-on-surface-variant"}>Comprehensive Warranty</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
