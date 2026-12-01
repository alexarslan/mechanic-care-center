"use client";

export default function StitchDarkFeature2() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="bg-surface-container rounded-xl p-space-lg shadow-md flex flex-col justify-between">
<div>
<div class="w-12 h-12 rounded bg-tertiary/10 flex items-center justify-center text-tertiary mb-space-md">
<span class="material-symbols-outlined text-[28px]">directions_car</span>
</div>
<h3 class="font-headline-md text-headline-md text-on-surface mb-space-xs">Zero-Downtime Loaners & Shuttle</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-space-md">
              Never let vehicle service interrupt your workday. Reserve complimentary late-model sanitized loaner vehicles or enjoy direct Uber door-to-door transit vouchers.
            </p>
</div>
<div class="bg-surface-container-low p-space-sm rounded flex items-center justify-between text-on-surface">
<span class="font-label-sm text-label-sm uppercase text-tertiary">Fleet In Stock</span>
<span class="font-label-sm text-label-sm text-on-surface-variant">14 Active Units</span>
</div>
</div>` }}
    />
  );
}
