import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import CenteredLanding from "@/components/stitch-designs/CenteredLanding";
import DarkLanding from "@/components/stitch-designs/DarkLanding";
import EditorialLanding from "@/components/stitch-designs/EditorialLanding";
import LightLanding from "@/components/stitch-designs/LightLanding";
import PresetSwitcher from "@/components/PresetSwitcher";
import { getShop, shops } from "@/lib/site";

const variants = {
  light: LightLanding,
  dark: DarkLanding,
  editorial: EditorialLanding,
  centered: CenteredLanding,
} as const;

type Variant = keyof typeof variants;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ variant: string; preset?: string[] }>;
}): Promise<Metadata> {
  const { variant, preset } = await params;
  const shop = getShop(preset?.[0]) ?? shops[0];
  const title = `${shop.name} — ${variant} design | ${shop.tagline}`;
  return { title, description: shop.hero.body, openGraph: { title, description: shop.hero.body } };
}

export function generateStaticParams() {
  return Object.keys(variants).flatMap((variant) => [
    { variant, preset: [] },
    ...shops.map((shop) => ({ variant, preset: [shop.id] })),
  ]);
}

async function StitchVariantContent({
  variant,
  preset,
}: {
  variant: string;
  preset?: string[];
}) {
  const [presetId] = preset ?? [];
  const shop = getShop(presetId);

  if (!(variant in variants)) {
    notFound();
  }
  if (presetId && !shop) {
    notFound();
  }

  const activeShop = shop ?? shops[0];
  const LandingPage = variants[variant as Variant];
  const typography =
    variant === "light" || variant === "dark"
      ? "font-body-md text-body-md"
      : "font-body";

  return (
    <>
      <Navbar demo shop={activeShop} />
      <div
        className={`stitch-design ${typography} pt-16`}
        data-variant={variant}
        data-shop={activeShop.id}
        style={{ "--primary": activeShop.colors.primary, "--accent": activeShop.colors.accent } as React.CSSProperties}
      >
        <LandingPage shop={activeShop} />
      </div>
      <PresetSwitcher shop={activeShop} shops={shops} variant={variant as Variant} />
    </>
  );
}

export default async function StitchVariantPage({
  params,
}: {
  params: Promise<{ variant: string; preset?: string[] }>;
}) {
  const { variant, preset } = await params;
  return (
    <Suspense
      fallback={
        <main className="h-screen w-screen bg-black" aria-label="Loading landing page" />
      }
    >
      <StitchVariantContent variant={variant} preset={preset} />
    </Suspense>
  );
}
