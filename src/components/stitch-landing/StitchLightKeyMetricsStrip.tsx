"use client";

export default function StitchLightKeyMetricsStrip() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="grid grid-cols-3 gap-space-md pt-space-sm">
<div class="flex flex-col">
<span class="font-headline-md text-headline-md text-on-surface font-extrabold">100%</span>
<span class="font-label-technical text-label-technical text-secondary uppercase">OEM Fluid &amp; Parts</span>
</div>
<div class="flex flex-col">
<span class="font-headline-md text-headline-md text-primary-container font-extrabold">3-Yr</span>
<span class="font-label-technical text-label-technical text-secondary uppercase">36k Mi Nationwide</span>
</div>
<div class="flex flex-col">
<span class="font-headline-md text-headline-md text-on-surface font-extrabold">30 Min</span>
<span class="font-label-technical text-label-technical text-secondary uppercase">Express Bay Turnaround</span>
</div>
</div>
</div>` }}
    />
  );
}
