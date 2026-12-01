"use client";

export default function StitchLightBottomFloatingInspectionCard() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="absolute bottom-4 left-4 right-4 bg-surface-container-lowest/95 backdrop-blur-md p-space-md rounded-lg shadow-md flex items-center justify-between">
<div class="flex items-center gap-space-sm">
<div class="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary-container">
<span class="material-symbols-outlined text-[22px]">videocam</span>
</div>
<div>
<p class="font-label-lg text-label-lg text-on-surface leading-tight">Digital Inspection Stream</p>
<p class="font-body-sm text-body-sm text-secondary">HD technician walk-around via SMS</p>
</div>
</div>
<span class="px-space-sm py-1 bg-surface-container-high rounded text-on-surface font-label-technical text-label-technical font-bold uppercase">Included</span>
</div>
</div>
</div>
</div>
</section>` }}
    />
  );
}
