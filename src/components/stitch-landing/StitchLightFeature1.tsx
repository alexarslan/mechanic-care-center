"use client";

export default function StitchLightFeature1() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="p-space-lg bg-surface-container-lowest rounded-xl shadow-sm flex flex-col gap-space-md relative overflow-hidden">
<div class="w-14 h-14 rounded-lg bg-surface-container flex items-center justify-center text-primary-container">
<span class="material-symbols-outlined text-[32px]">smartphone</span>
</div>
<div>
<h3 class="font-headline-sm text-headline-sm text-on-surface mb-2">Digital Video Inspections</h3>
<p class="font-body-sm text-body-sm text-secondary">
              We never ask you to take our word for it. Your technician sends an annotated HD video directly to your phone showing worn parts, test meter readings, and clear recommendations.
            </p>
</div>
<div class="mt-auto pt-space-md border-t-0 flex items-center gap-space-xs text-primary font-label-technical text-label-technical font-bold uppercase">
<span class="material-symbols-outlined text-[16px]">visibility</span>
<span>Zero Sales Pressure • 1-Tap Authorization</span>
</div>
</div>` }}
    />
  );
}
