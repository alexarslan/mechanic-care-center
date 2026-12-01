const mapUrl =
  "https://www.openstreetmap.org/export/embed.html?bbox=-71.10%2C42.32%2C-71.05%2C42.36&layer=mapnik";

export default function BostonAreaMap({ className }: { className: string }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <iframe
        className="h-full w-full border-0"
        title="Map of Boston's South End and nearby Greater Boston neighborhoods"
        src={mapUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
