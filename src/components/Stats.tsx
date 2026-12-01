import { stats } from "@/lib/site";

export default function Stats() {
  return (
    <section className="border-y border-border bg-card/30">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-5 py-12 sm:px-8 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="px-2 py-4 text-center">
            <div className="text-3xl font-semibold tracking-tight sm:text-4xl">{s.value}</div>
            <div className="mt-1.5 text-xs uppercase tracking-wider text-muted-foreground">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}