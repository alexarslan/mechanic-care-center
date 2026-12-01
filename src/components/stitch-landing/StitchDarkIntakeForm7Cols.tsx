"use client";

export default function StitchDarkIntakeForm7Cols() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="lg:col-span-7 bg-surface-container rounded-xl p-space-lg shadow-xl">
<form class="flex flex-col gap-space-md" id="intake-form" onsubmit="event.preventDefault(); document.getElementById('booking-success').classList.remove('hidden'); this.classList.add('opacity-50');">` }}
    />
  );
}
