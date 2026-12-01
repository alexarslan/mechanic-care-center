"use client";

export default function StitchLightDualCTAGroup() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-md pt-space-xs">
<a class="inline-flex items-center justify-center gap-space-xs px-space-xl py-space-md bg-primary-container hover:bg-primary text-on-primary rounded font-label-lg text-label-lg transition-all shadow-md group" href="#booking">
<span>Book Service Online</span>
<span class="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">calendar_month</span>
</a>
<a class="inline-flex items-center justify-center gap-space-xs px-space-lg py-space-md bg-inverse-surface hover:bg-on-surface text-inverse-on-surface rounded font-label-lg text-label-lg transition-all shadow-sm" href="tel:5558392886">
<span class="material-symbols-outlined text-[18px] text-primary-fixed-dim">call</span>
<span>Emergency Roadside / Call Shop</span>
</a>
</div>` }}
    />
  );
}
