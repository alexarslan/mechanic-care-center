"use client";

export default function StitchDarkReview2() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="bg-surface-container rounded-xl p-space-lg shadow-md flex flex-col justify-between">
<div>
<div class="flex items-center justify-between mb-space-sm">
<div class="flex text-secondary">
<span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">star</span>
</div>
<span class="font-label-sm text-label-sm text-on-surface-variant">1 week ago</span>
</div>
<p class="font-body-md text-body-md text-on-surface mb-space-md italic">
            "Two other repair shops told me I needed an entire turbocharger assembly for $4,200. ApexCare ran a PicoScope waveform test and discovered a $140 cracked boost solenoid. Zero upselling, true master mechanics."
          </p>
</div>
<div class="flex items-center gap-space-sm pt-space-sm bg-surface-container-low -mx-space-lg -mb-space-lg p-space-md rounded-b-xl">
<div class="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-secondary font-bold">
            MS
          </div>
<div class="flex flex-col">
<span class="font-label-md text-label-md text-on-surface font-semibold">Marcus Sterling</span>
<span class="font-label-sm text-label-sm text-tertiary">2020 Ford F-150 EcoBoost 3.5L</span>
</div>
</div>
</div>` }}
    />
  );
}
