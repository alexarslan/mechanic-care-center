"use client";

export default function StitchLightRatingsnippet() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="flex items-center gap-space-md p-space-sm bg-surface-container-lowest rounded-xl shadow-sm max-w-md">
<div class="flex items-center text-primary-container">
<span class="material-symbols-outlined text-[20px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[20px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[20px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[20px]" style="font-variation-settings: 'FILL' 1;">star</span>
<span class="material-symbols-outlined text-[20px]" style="font-variation-settings: 'FILL' 1;">star</span>
</div>
<div class="font-body-sm text-body-sm text-on-surface">
<span class="font-bold text-on-surface">4.9 / 5.0 Rating</span> from 1,280+ verified vehicle owners across the metroplex.
          </div>
</div>` }}
    />
  );
}
