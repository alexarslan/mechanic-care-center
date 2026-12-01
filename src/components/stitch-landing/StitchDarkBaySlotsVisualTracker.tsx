"use client";

export default function StitchDarkBaySlotsVisualTracker() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="grid grid-cols-4 gap-space-xs mb-space-md">
<div class="bg-surface-container-low p-space-xs rounded text-center">
<span class="font-label-sm text-label-sm text-on-surface-variant block">BAY 01</span>
<span class="font-label-sm text-label-sm text-secondary font-bold">BUSY</span>
</div>
<div class="bg-surface-container-low p-space-xs rounded text-center bg-tertiary/10">
<span class="font-label-sm text-label-sm text-tertiary block">BAY 02</span>
<span class="font-label-sm text-label-sm text-tertiary font-bold">READY</span>
</div>
<div class="bg-surface-container-low p-space-xs rounded text-center">
<span class="font-label-sm text-label-sm text-on-surface-variant block">BAY 03</span>
<span class="font-label-sm text-label-sm text-secondary font-bold">BUSY</span>
</div>
<div class="bg-surface-container-low p-space-xs rounded text-center bg-tertiary/10">
<span class="font-label-sm text-label-sm text-tertiary block">BAY 04</span>
<span class="font-label-sm text-label-sm text-tertiary font-bold">READY</span>
</div>
</div>
<!-- Location Thumbnail View with data-location -->
<div class="w-full h-36 rounded overflow-hidden relative shadow-inner mb-space-sm bg-cover bg-center" data-location="ApexCare Precision Automotive, 1084 Innovation Parkway, Sector 9" style="background-image: url('https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg');">
<div class="absolute inset-0 bg-surface-container-lowest/40"></div>
<div class="absolute bottom-2 left-2 right-2 bg-surface-container/90 backdrop-blur p-space-xs rounded flex items-center justify-between">
<div class="flex items-center gap-space-xs">
<span class="material-symbols-outlined text-[16px] text-primary-container">pin_drop</span>
<span class="font-label-sm text-label-sm text-on-surface">1084 Innovation Pkwy, Sector B</span>
</div>
<span class="font-label-sm text-label-sm text-tertiary">GPS Active</span>
</div>
</div>` }}
    />
  );
}
