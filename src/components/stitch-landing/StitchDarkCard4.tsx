"use client";

export default function StitchDarkCard4() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="bg-surface-container rounded-xl p-space-md flex flex-col justify-between shadow-md hover:shadow-xl transition-all">
<div>
<div class="flex items-center justify-between mb-space-md">
<span class="font-label-sm text-label-sm uppercase text-on-surface-variant">Hunter Elite</span>
<span class="material-symbols-outlined text-secondary text-[24px]">tire_repair</span>
</div>
<h3 class="font-headline-md text-headline-md text-on-surface mb-space-xs">Road-Force Wheel Balancing</h3>
<div class="flex items-baseline gap-space-xs mb-space-md">
<span class="font-headline-lg text-headline-lg text-on-surface">$39</span>
<span class="font-label-lg text-label-lg text-on-surface-variant">.99</span>
<span class="font-label-sm text-label-sm text-on-surface-variant ml-space-xs">/ Corner</span>
</div>
<ul class="flex flex-col gap-space-sm mb-space-lg font-body-sm text-body-sm text-on-surface-variant">
<li class="flex items-center gap-space-xs">
<span class="material-symbols-outlined text-[16px] text-tertiary">check_circle</span>
<span>Hunter Road-Force roller simulation</span>
</li>
<li class="flex items-center gap-space-xs">
<span class="material-symbols-outlined text-[16px] text-tertiary">check_circle</span>
<span>Laser-guided radial runout scan</span>
</li>
<li class="flex items-center gap-space-xs">
<span class="material-symbols-outlined text-[16px] text-tertiary">check_circle</span>
<span>Direct TPMS sensor pairing</span>
</li>
<li class="flex items-center gap-space-xs">
<span class="material-symbols-outlined text-[16px] text-tertiary">check_circle</span>
<span>Precision adhesive clip-weight trim</span>
</li>
</ul>
</div>
<a class="w-full bg-surface-container-high hover:bg-primary-container text-on-surface hover:text-on-primary-container font-label-md text-label-md py-space-sm rounded transition-all text-center uppercase tracking-wider shadow-sm" href="#bay-reservation">
          Book Service
        </a>
</div>
</div>
</section>` }}
    />
  );
}
