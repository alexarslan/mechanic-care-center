"use client";

export default function StitchLightSubmitButtonDisclaimer() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="flex flex-col sm:flex-row items-center justify-between gap-space-md pt-space-xs">
<div class="flex items-center gap-space-xs text-secondary font-body-sm text-body-sm">
<span class="material-symbols-outlined text-[18px] text-primary">lock</span>
<span>Your vehicle details are encrypted &amp; never shared.</span>
</div>
<button class="w-full sm:w-auto px-space-xl py-space-md bg-primary-container hover:bg-primary text-on-primary rounded font-label-lg text-label-lg transition-all shadow-md" type="submit">
                Confirm Service Reservation
              </button>
</div>` }}
    />
  );
}
