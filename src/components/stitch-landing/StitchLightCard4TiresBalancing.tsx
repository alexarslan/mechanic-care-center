"use client";

export default function StitchLightCard4TiresBalancing() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group">
<div>
<div class="flex items-center justify-between mb-space-md">
<div class="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary-container group-hover:bg-primary-container group-hover:text-on-primary transition-colors">
<span class="material-symbols-outlined text-[26px]">tire_repair</span>
</div>
<span class="font-label-technical text-label-technical font-bold uppercase px-space-xs py-1 rounded bg-surface-container-high text-on-surface">Laser Aligned</span>
</div>
<div class="mb-space-md">
<span class="font-label-technical text-label-technical text-secondary uppercase font-semibold">Traction &amp; Handling</span>
<h3 class="font-title-lg text-title-lg text-on-surface mt-1">Road-Force Balancing &amp; Rotation</h3>
</div>
<div class="flex items-baseline gap-1 my-space-md p-space-sm bg-surface-container-low rounded-lg">
<span class="font-label-technical text-label-technical uppercase text-secondary">Starting at</span>
<span class="font-headline-md text-headline-md font-bold text-on-surface">$39.99</span>
</div>
<ul class="flex flex-col gap-space-xs font-body-sm text-body-sm text-secondary mb-space-lg">
<li class="flex items-center gap-space-xs">
<span class="material-symbols-outlined text-[16px] text-primary">check_circle</span>
<span>Dynamic Hunter road-force balancer scan</span>
</li>
<li class="flex items-center gap-space-xs">
<span class="material-symbols-outlined text-[16px] text-primary">check_circle</span>
<span>Laser tread depth &amp; wear pattern analysis</span>
</li>
<li class="flex items-center gap-space-xs">
<span class="material-symbols-outlined text-[16px] text-primary">check_circle</span>
<span>4-wheel crossover tire position swap</span>
</li>
<li class="flex items-center gap-space-xs">
<span class="material-symbols-outlined text-[16px] text-primary">check_circle</span>
<span>TPMS sensor check &amp; reset calibration</span>
</li>
</ul>
</div>
<a class="w-full py-space-sm px-space-md bg-surface-container hover:bg-primary-container hover:text-on-primary text-on-surface font-label-lg text-label-lg rounded text-center transition-colors" href="#booking">
            Book Tire Service
          </a>
</div>
</div>
</div>
</section>` }}
    />
  );
}
