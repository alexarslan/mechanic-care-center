"use client";

export default function StitchLightFacilityStatusCard() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="p-space-lg bg-surface-container-lowest rounded-xl shadow-md flex flex-col gap-space-md">
<div class="flex items-center justify-between">
<span class="font-title-lg text-title-lg text-on-surface">Center Status</span>
<span class="inline-flex items-center gap-1.5 px-space-xs py-0.5 rounded-full bg-surface-container text-on-surface font-label-technical text-label-technical font-bold uppercase">
<span class="w-2 h-2 rounded-full bg-primary-container animate-pulse"></span>
                Open Now
              </span>
</div>
<div class="flex flex-col gap-space-xs font-body-sm text-body-sm">
<div class="flex justify-between py-1 border-b-0">
<span class="font-medium text-on-surface">Mon – Fri</span>
<span class="text-secondary font-mono">7:00 AM – 7:00 PM</span>
</div>
<div class="flex justify-between py-1 border-b-0">
<span class="font-medium text-on-surface">Saturday</span>
<span class="text-secondary font-mono">7:00 AM – 5:00 PM</span>
</div>
<div class="flex justify-between py-1 border-b-0">
<span class="font-medium text-on-surface">Sunday</span>
<span class="text-primary font-bold">Closed (Emergency Only)</span>
</div>
</div>
<div class="p-space-sm bg-surface-container rounded-lg flex items-start gap-space-sm">
<span class="material-symbols-outlined text-primary text-[22px]">pin_drop</span>
<div class="font-body-sm text-body-sm">
<p class="font-bold text-on-surface">ApexCare Main Diagnostic Center</p>
<p class="text-secondary">1084 Innovation Parkway, Sector B</p>
<p class="text-secondary">North Metro Auto Corridor</p>
</div>
</div>
<!-- Static Map Element using data-location -->
<div class="w-full h-44 rounded-lg bg-surface-container-high relative overflow-hidden shadow-inner flex items-center justify-center" data-location="1084 Innovation Parkway, Sector B" style="">
<div class="absolute inset-0 bg-cover bg-center" data-alt="A clean top-down aerial digital map rendering showing vehicle navigation grid, clear road outlines, and a distinct crimson red pin marking the automotive service repair facility location." style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuD4_4nhIDewPRcUBbmPrhtU2W9sn-72U4HKALPH6_CG1BnqfkL9NiydOwprJLHc8DKzeMGQ-BX56RDBSeMC7FAwNU6JsQRKpr9cgX5wXYvsJMA65KB6LTlMos8UvoDQ-aJTu_z6tMENvtPDdS_JOTMUwEwGFrcwhC8RnkpR9Eiv0bNVmwjZVRW_E5KryrY-loX-Tr_L8Pcf8QdMr6UfXw2_q3IAkR6yGq89i8EwipAvwyJ0Ju0c0jdRaX9bVCcHYw')"></div>
<div class="relative z-10 px-space-sm py-1 bg-inverse-surface/90 text-inverse-on-surface rounded font-label-technical text-label-technical uppercase flex items-center gap-1">
<span class="material-symbols-outlined text-[14px] text-primary-fixed-dim">near_me</span>
<span>Get Instant GPS Route</span>
</div>
</div>
<div class="flex flex-col gap-space-xs pt-space-xs">
<a class="w-full py-space-sm bg-surface-container hover:bg-surface-container-high text-on-surface font-label-lg text-label-lg rounded text-center transition-colors flex items-center justify-center gap-space-xs" href="tel:5558392886">
<span class="material-symbols-outlined text-[18px] text-primary">phone_in_talk</span>
<span>Call Front Counter: (555) 839-2886</span>
</a>
</div>
</div>` }}
    />
  );
}
