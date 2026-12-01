import { process } from "@/lib/site";

export default function Process() {
  return (
    <section id="process" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-readable">
            A clear service process
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Know what your car needs before work begins.
          </h2>
          <p className="mt-4 text-muted-foreground">
            A straightforward way to discuss a repair, from the first symptom to an estimate.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {process.map((p, i) => (
            <div key={p.step} className="relative rounded-2xl border border-border bg-card p-7">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-primary/12 font-mono text-sm font-bold text-primary-readable">
                  {p.step}
                </span>
                {i < process.length - 1 && (
                  <span className="hidden h-px flex-1 bg-gradient-to-r from-border to-transparent md:block" />
                )}
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}