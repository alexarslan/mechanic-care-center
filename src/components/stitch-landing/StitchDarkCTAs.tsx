"use client";

export default function StitchDarkCTAs() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-md pt-space-xs">
<a class="flex items-center justify-center gap-space-sm bg-primary-container text-on-primary-container font-label-lg text-label-lg px-space-lg py-space-md rounded shadow-lg shadow-primary-container/20 hover:bg-secondary-container hover:text-on-secondary-container transition-all" href="#bay-reservation">
<span>Book Service Online</span>
<span class="material-symbols-outlined text-[18px]">arrow_forward</span>
</a>
<a class="flex items-center justify-center gap-space-sm bg-surface-container-high text-on-surface font-label-lg text-label-lg px-space-lg py-space-md rounded shadow-sm hover:bg-surface-bright transition-all" href="tel:5558392886">
<span class="material-symbols-outlined text-primary text-[20px]">call</span>
<span>Call Master Tech: (555) 839-AUTO</span>
</a>
</div>` }}
    />
  );
}
