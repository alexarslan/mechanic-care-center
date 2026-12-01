"use client";

import { useState } from "react";
import Link from "next/link";
import type { ShopConfig } from "@/lib/site";

export default function PresetSwitcher({
  shop,
  shops,
  variant,
}: {
  shop: ShopConfig;
  shops: ShopConfig[];
  variant?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-20 right-4 z-50 lg:bottom-6">
      {open && (
        <div className="mb-2 w-64 overflow-hidden rounded-2xl border border-border bg-card/95 shadow-xl backdrop-blur-xl">
          <p className="border-b border-border px-4 py-2.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Demo presets — one codebase
          </p>
          {shops.map((option) => (
            <Link
              key={option.id}
              href={
                variant
                  ? `/stitch/${variant}/${option.id}/`
                  : `/shop/${option.id}/`
              }
              className={`flex items-center gap-3 px-4 py-3 text-sm transition-colors hover:bg-muted ${
                option.id === shop.id ? "bg-muted/60 font-semibold" : ""
              }`}
              onClick={() => setOpen(false)}
            >
              <span
                className="h-3.5 w-3.5 shrink-0 rounded-full border border-border"
                style={{ background: option.colors.primary }}
              />
              <span className="flex-1">
                {option.name}
                <span className="block text-[10px] font-normal text-muted-foreground">
                  {option.brands.slice(0, 3).join(" · ")} …
                </span>
              </span>
            </Link>
          ))}
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="ml-auto flex items-center gap-2 rounded-full border border-border bg-card/95 px-4 py-2.5 text-xs font-semibold shadow-xl backdrop-blur-xl transition-colors hover:bg-muted"
        aria-expanded={open}
      >
        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{ background: shop.colors.primary }}
        />
        Switch preset
      </button>
    </div>
  );
}
