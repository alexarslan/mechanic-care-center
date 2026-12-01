"use client";

export default function StitchLightLeft8ColsComprehensiveIntakeForm() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="lg:col-span-8 bg-surface-container-lowest rounded-xl p-space-lg lg:p-space-xl shadow-md">
<div class="flex flex-col gap-space-xs mb-space-lg">
<span class="font-label-technical text-label-technical uppercase text-primary font-bold tracking-widest">
              Online Appointment System
            </span>
<h2 class="font-headline-md text-headline-md text-on-surface">
              Schedule Your Precision Service
            </h2>
<p class="font-body-sm text-body-sm text-secondary">
              Lock in your bay reservation in 60 seconds. Our service advisors confirm all appointments via text within 15 minutes during operating hours.
            </p>
</div>
<form class="flex flex-col gap-space-lg" id="serviceBookingForm" onsubmit="event.preventDefault(); document.getElementById('bookingSuccess').classList.remove('hidden'); this.reset();">` }}
    />
  );
}
