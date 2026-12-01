"use client";

export default function StitchDarkOscilloscopeIgnitionPulseSVG() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="bg-surface-container-low p-space-sm rounded mb-space-sm">
<div class="flex items-center justify-between mb-space-xs">
<span class="font-label-sm text-label-sm text-on-surface-variant uppercase">Cylinder 1-6 Primary Ignition Waveform</span>
<span class="font-label-sm text-label-sm text-tertiary">PicoScope 4425A</span>
</div>
<div class="w-full h-14 bg-surface-container-lowest rounded p-1 flex items-center justify-center">
<svg class="w-full h-full text-tertiary" fill="none" preserveaspectratio="none" viewbox="0 0 360 48">
<path d="M0,24 L40,24 L48,22 L52,6 L56,42 L60,20 L68,24 L120,24 L128,22 L132,6 L136,42 L140,20 L148,24 L200,24 L208,22 L212,6 L216,42 L220,20 L228,24 L280,24 L288,22 L292,6 L296,42 L300,20 L308,24 L360,24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"></path>
</svg>
</div>
</div>
<!-- Borescope Inspection Micro-Card -->
<div class="flex items-center justify-between bg-surface-container-high p-space-sm rounded">
<div class="flex items-center gap-space-sm">
<div class="w-7 h-7 rounded bg-primary-container/20 flex items-center justify-center text-primary-container">
<span class="material-symbols-outlined text-[16px]">videocam</span>
</div>
<div>
<span class="font-label-md text-label-md text-on-surface block leading-tight">4K Borescope Caliper Scan</span>
<span class="font-label-sm text-label-sm text-on-surface-variant">Pad Thickness: 10.4mm (96% Service Life)</span>
</div>
</div>
<span class="font-label-sm text-label-sm text-tertiary uppercase px-space-xs py-0.5 rounded bg-surface-container-lowest">Verified</span>
</div>
</div>
</div>
</div>
</section>
</div>` }}
    />
  );
}
