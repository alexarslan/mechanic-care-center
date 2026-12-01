"use client";

export default function StitchDarkVehicleVisualScrim() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="relative w-full h-44 rounded overflow-hidden mb-space-md bg-surface-container-lowest">
<img class="w-full h-full object-cover" data-alt="A pristine 2023 Porsche 911 GT3 parked inside a clinical motorsport dark garage telemetry bay with dramatic redline LED backlighting, carbon-fiber lift surfaces, and diagnostic screens glowing with telemetry data." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBin7D-VLr5dlSyCyJDgfj9Robax-WvOGKWBdL-8N_hFI_FFeWosJkOPmt-YNkRMbKGos2OlJ9Qw0TGuw-oVMzmGjMNIkIk6TxuC5UaKHj0EJl3DqoQUtQ4WIoeE1LXEavrD6gXwS5i8NB9xPylA2QqUaTxZoFFlplBZZDIy3XiVEdFUDlc-QSK895sI4NI8sMmA3sBe32hv_X0m2fGRuQHXEY5vct200xinUh5o0_cFQfpTrMdHv4fNHceylvatQ"/>
<div class="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent"></div>
<div class="absolute bottom-2 left-2 flex items-center gap-space-xs bg-surface-container-lowest/80 backdrop-blur px-space-sm py-0.5 rounded">
<span class="material-symbols-outlined text-[14px] text-tertiary">sensors</span>
<span class="font-label-sm text-label-sm text-on-surface">Laser Stance: Nominal 0.04°</span>
</div>
</div>
<!-- Telemetry Spec Key-Values -->
<div class="grid grid-cols-2 gap-space-xs mb-space-sm">
<div class="bg-surface-container-low p-space-sm rounded flex flex-col">
<span class="font-label-sm text-label-sm text-on-surface-variant uppercase">Battery Circuit</span>
<div class="flex items-baseline gap-space-xs mt-space-xs">
<span class="font-headline-sm text-headline-sm text-tertiary">12.8</span>
<span class="font-label-sm text-label-sm text-on-surface-variant">VDC (Nominal)</span>
</div>
</div>
<div class="bg-surface-container-low p-space-sm rounded flex flex-col">
<span class="font-label-sm text-label-sm text-on-surface-variant uppercase">DTC Fault Codes</span>
<div class="flex items-baseline gap-space-xs mt-space-xs">
<span class="font-headline-sm text-headline-sm text-secondary">0 Active</span>
<span class="font-label-sm text-label-sm text-on-surface-variant">Cleared</span>
</div>
</div>
</div>` }}
    />
  );
}
