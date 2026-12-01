"use client";

export default function StitchLight4CardsGrid() {
  return (
    <div
      dangerouslySetInnerHTML={{ __html: `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">` }}
    />
  );
}
