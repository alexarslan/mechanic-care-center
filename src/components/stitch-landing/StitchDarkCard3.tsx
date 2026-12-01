"use client";

export default function StitchDarkCard3() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="bg-surface-container rounded-xl p-space-md flex flex-col justify-between shadow-md hover:shadow-xl transition-all">
<div>
<div class="flex items-center justify-between mb-space-md">
<span class="font-label-sm text-label-sm uppercase text-tertiary">Waived w/ Repair</span>
<span class="material-symbols-outlined text-tertiary text-[24px]">terminal</span>
</div>
<h3 class="font-headline-md text-headline-md text-on-surface mb-space-xs">Advanced ECU Diagnostics</h3>
<div class="flex items-baseline gap-space-xs mb-space-md">
<span class="font-headline-lg text-headline-lg text-on-surface">$89</span>
<span class="font-label-lg text-label-lg text-on-surface-variant">.00</span>
<span class="font-label-sm text-label-sm text-tertiary ml-space-xs">$0 with repair</span>
</div>
<ul class="flex flex-col gap-space-sm mb-space-lg font-body-sm text-body-sm text-on-surface-variant">
<li class="flex items-center gap-space-xs">
<span class="material-symbols-outlined text-[16px] text-tertiary">check_circle</span>
<span>Full CAN-bus telemetry scan</span>
</li>
<li class="flex items-center gap-space-xs">
<span class="material-symbols-outlined text-[16px] text-tertiary">check_circle</span>
<span>PicoScope 4-channel waveform</span>
</li>
<li class="flex items-center gap-space-xs">
<span class="material-symbols-outlined text-[16px] text-tertiary">check_circle</span>
<span>Live OBD-II sensor log & trim analysis</span>
</li>
<li class="flex items-center gap-space-xs">
<span class="material-symbols-outlined text-[16px] text-tertiary">check_circle</span>
<span>Master tech root-cause debrief</span>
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
