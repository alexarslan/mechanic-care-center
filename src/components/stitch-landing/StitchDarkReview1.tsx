"use client";

export default function StitchDarkReview1() {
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
<span class="font-label-sm text-label-sm text-on-surface-variant">3 days ago</span>
</div>
<p class="font-body-md text-body-md text-on-surface mb-space-md italic">
            "The 4K video inspection text blew me away. The technician showed the exact rotor runout on a digital dial indicator before asking for approval. Honest pricing, and their loaner BMW was spotless."
          </p>
</div>
<div class="flex items-center gap-space-sm pt-space-sm bg-surface-container-low -mx-space-lg -mb-space-lg p-space-md rounded-b-xl">
<div class="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-primary font-bold">
            DR
          </div>
<div class="flex flex-col">
<span class="font-label-md text-label-md text-on-surface font-semibold">David Ross</span>
<span class="font-label-sm text-label-sm text-tertiary">2022 BMW X5 xDrive40i</span>
</div>
</div>
</div>` }}
    />
  );
}
