import { defaultShop, stitchCopy, type ShopConfig } from "@/lib/site";

export default function BostonAreaMap({
  className,
  shop = defaultShop,
}: {
  className: string;
  shop?: ShopConfig;
}) {
  const c = stitchCopy(shop);
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${c.mapBbox}&layer=mapnik`;

  return (
    <div className={`overflow-hidden ${className}`}>
      <iframe
        className="h-full w-full border-0"
        title={c.mapTitle}
        src={mapUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
