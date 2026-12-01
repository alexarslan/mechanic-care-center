import { notFound } from "next/navigation";
import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import CenteredLanding from "@/components/stitch-designs/CenteredLanding";
import DarkLanding from "@/components/stitch-designs/DarkLanding";
import EditorialLanding from "@/components/stitch-designs/EditorialLanding";
import LightLanding from "@/components/stitch-designs/LightLanding";

const variants = {
  light: LightLanding,
  dark: DarkLanding,
  editorial: EditorialLanding,
  centered: CenteredLanding,
} as const;

type Variant = keyof typeof variants;

export function generateStaticParams() {
  return Object.keys(variants).map((variant) => ({ variant }));
}

async function StitchVariantContent({
  params,
}: {
  params: Promise<{ variant: string }>;
}) {
  const { variant } = await params;

  if (!(variant in variants)) {
    notFound();
  }

  const LandingPage = variants[variant as Variant];
  const typography =
    variant === "light" || variant === "dark"
      ? "font-body-md text-body-md"
      : "font-body";

  return (
    <>
      <Navbar demo />
      <div
        className={`stitch-design ${typography} pt-16`}
        data-variant={variant}
      >
        <LandingPage />
      </div>
    </>
  );
}

export default function StitchVariantPage({
  params,
}: {
  params: Promise<{ variant: string }>;
}) {
  return (
    <Suspense
      fallback={
        <main className="h-screen w-screen bg-black" aria-label="Loading landing page" />
      }
    >
      <StitchVariantContent params={params} />
    </Suspense>
  );
}
