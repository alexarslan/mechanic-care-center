"use client";

export default function StitchDarkCard1() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="bg-surface-container rounded-xl p-space-md flex flex-col justify-between shadow-md hover:shadow-xl transition-all">
<div>
<div class="flex items-center justify-between mb-space-md">
<span class="font-label-sm text-label-sm uppercase text-on-surface-variant">Tier 1 Routine</span>
<span class="material-symbols-outlined text-primary text-[24px]">oil_barrel</span>
</div>
<h3 class="font-headline-md text-headline-md text-on-surface mb-space-xs">Full Synthetic Oil & Filter</h3>
<div class="flex items-baseline gap-space-xs mb-space-md">
<span class="font-headline-lg text-headline-lg text-on-surface">$49</span>
<span class="font-label-lg text-label-lg text-on-surface-variant">.99</span>
<span class="font-label-sm text-label-sm text-on-surface-variant ml-space-xs">Up to 5 qts</span>
</div>
<ul class="flex flex-col gap-space-sm mb-space-lg font-body-sm text-body-sm text-on-surface-variant">
<li class="flex items-center gap-space-xs">
<span class="material-symbols-outlined text-[16px] text-tertiary">check_circle</span>
<span>High-shear OEM synthetic oil</span>
</li>
<li class="flex items-center gap-space-xs">
<span class="material-symbols-outlined text-[16px] text-tertiary">check_circle</span>
<span>Micro-pleated spin-on filter</span>
</li>
<li class="flex items-center gap-space-xs">
<span class="material-symbols-outlined text-[16px] text-tertiary">check_circle</span>
<span>32-Point chassis & fluid scan</span>
</li>
<li class="flex items-center gap-space-xs">
<span class="material-symbols-outlined text-[16px] text-tertiary">check_circle</span>
<span>Electronic maintenance counter reset</span>
</li>
</ul>
</div>
<a class="w-full bg-surface-container-high hover:bg-primary-container text-on-surface hover:text-on-primary-container font-label-md text-label-md py-space-sm rounded transition-all text-center uppercase tracking-wider shadow-sm" href="#bay-reservation">
          Book Service
        </a>
</div>` }}
    />
  );
}
