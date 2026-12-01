"use client";

export default function StitchDarkFeature1() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="bg-surface-container rounded-xl p-space-lg shadow-md flex flex-col justify-between">
<div>
<div class="w-12 h-12 rounded bg-primary-container/20 flex items-center justify-center text-primary-container mb-space-md">
<span class="material-symbols-outlined text-[28px]">smart_display</span>
</div>
<h3 class="font-headline-md text-headline-md text-on-surface mb-space-xs">Digital 4K Video Inspections</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-space-md">
              High-definition technician video sent directly to your phone before any wrench is turned. Our techs explain wear levels with digital caliper measurements on screen.
            </p>
</div>
<div class="bg-surface-container-low p-space-sm rounded flex items-center justify-between text-on-surface">
<span class="font-label-sm text-label-sm uppercase text-secondary">SMS Link Delivered</span>
<span class="font-label-sm text-label-sm text-on-surface-variant">Avg: 22 Mins</span>
</div>
</div>` }}
    />
  );
}
