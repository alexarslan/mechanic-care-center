"use client";

export default function StitchDarkTopAmbientGlowField() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="relative w-full overflow-hidden">
<div class="absolute -top-40 right-1/4 w-[600px] h-[600px] bg-primary-container/10 rounded-full blur-[140px] pointer-events-none"></div>
<div class="absolute top-80 left-0 w-[480px] h-[480px] bg-tertiary-container/10 rounded-full blur-[160px] pointer-events-none"></div>` }}
    />
  );
}
