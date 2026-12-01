"use client";

export default function StitchDarkSubmitButton() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<button class="w-full bg-primary-container hover:bg-secondary-container text-on-primary-container hover:text-on-secondary-container font-label-lg text-label-lg py-space-md rounded transition-all uppercase tracking-wider shadow-lg shadow-primary-container/20 flex items-center justify-center gap-space-sm" type="submit">
<span class="material-symbols-outlined text-[20px]">calendar_month</span>
<span>Confirm Service Bay Reservation</span>
</button>` }}
    />
  );
}
