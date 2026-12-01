"use client";

export default function StitchLightFeature2() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="p-space-lg bg-surface-container-lowest rounded-xl shadow-sm flex flex-col gap-space-md relative overflow-hidden">
<div class="w-14 h-14 rounded-lg bg-surface-container flex items-center justify-center text-primary-container">
<span class="material-symbols-outlined text-[32px]">commute</span>
</div>
<div>
<h3 class="font-headline-sm text-headline-sm text-on-surface mb-2">Free Loaner Cars &amp; Shuttle</h3>
<p class="font-body-sm text-body-sm text-secondary">
              Don’t put your workday on hold. Book any repair exceeding 3 hours and receive complimentary access to our fleet of clean loaner sedans or on-demand local rideshare vouchers.
            </p>
</div>
<div class="mt-auto pt-space-md border-t-0 flex items-center gap-space-xs text-primary font-label-technical text-label-technical font-bold uppercase">
<span class="material-symbols-outlined text-[16px]">key</span>
<span>Seamless Key Drop &amp; Pickup</span>
</div>
</div>` }}
    />
  );
}
