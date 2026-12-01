"use client";

export default function StitchDarkQuickMetricIndicatorsStrip() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="grid grid-cols-2 sm:grid-cols-4 gap-space-sm pt-space-md">
<div class="bg-surface-container p-space-sm rounded shadow-sm flex flex-col">
<div class="flex items-center gap-space-xs text-secondary">
<span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="font-headline-sm text-headline-sm text-on-surface">4.9 / 5.0</span>
</div>
<span class="font-label-sm text-label-sm text-on-surface-variant uppercase mt-space-xs">Verified Rating</span>
</div>
<div class="bg-surface-container p-space-sm rounded shadow-sm flex flex-col">
<div class="flex items-center gap-space-xs text-tertiary">
<span class="material-symbols-outlined text-[16px]">verified</span>
<span class="font-headline-sm text-headline-sm text-on-surface">100%</span>
</div>
<span class="font-label-sm text-label-sm text-on-surface-variant uppercase mt-space-xs">OEM Fluids & Parts</span>
</div>
<div class="bg-surface-container p-space-sm rounded shadow-sm flex flex-col">
<div class="flex items-center gap-space-xs text-primary">
<span class="material-symbols-outlined text-[16px]">shield_with_heart</span>
<span class="font-headline-sm text-headline-sm text-on-surface">3-Yr / 36k</span>
</div>
<span class="font-label-sm text-label-sm text-on-surface-variant uppercase mt-space-xs">Nationwide Warranty</span>
</div>
<div class="bg-surface-container p-space-sm rounded shadow-sm flex flex-col">
<div class="flex items-center gap-space-xs text-secondary">
<span class="material-symbols-outlined text-[16px]">timer</span>
<span class="font-headline-sm text-headline-sm text-on-surface">30-Min</span>
</div>
<span class="font-label-sm text-label-sm text-on-surface-variant uppercase mt-space-xs">Bay Diagnostics</span>
</div>
</div>
</div>` }}
    />
  );
}
