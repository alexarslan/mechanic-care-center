import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ShopLanding from "@/components/ShopLanding";
import { getShop, shops } from "@/lib/site";

export function generateStaticParams() {
  return shops.map((shop) => ({ preset: shop.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ preset: string }>;
}): Promise<Metadata> {
  const { preset } = await params;
  const shop = getShop(preset);
  if (!shop) return {};
  const title = `${shop.name} | ${shop.tagline}`;
  return {
    title,
    description: shop.hero.body,
    openGraph: { title, description: shop.hero.body, type: "website" },
  };
}

export default async function PresetPage({
  params,
}: {
  params: Promise<{ preset: string }>;
}) {
  const { preset } = await params;
  const shop = getShop(preset);
  if (!shop) notFound();
  return <ShopLanding shop={shop} />;
}
