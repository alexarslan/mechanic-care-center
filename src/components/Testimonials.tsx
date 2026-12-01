import { defaultShop, testimonials as shopTestimonials, type ShopConfig } from "@/lib/site";

export default function Testimonials({ shop = defaultShop }: { shop?: ShopConfig }) {
  const testimonials = shop.testimonials ?? shopTestimonials;
  const reviews = shop.reviews;
  return (
    <section id="reviews" className="scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-readable">
              Loved by owners
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              {reviews.heading}
            </h2>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2">
            <span className="text-primary-readable">★★★★★</span>
            <span className="text-sm text-muted-foreground">{reviews.rating}</span>
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="flex flex-col rounded-2xl border border-border bg-card p-6"
            >
              <div className="flex gap-0.5 text-primary-readable">
                {Array.from({ length: 5 }).map((_, index) => (
                  <svg key={index} className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3 6.5 7 .9-5 4.9 1.2 7L12 18l-6.2 3.3L7 14.3l-5-4.9 7-.9L12 2z" />
                  </svg>
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 border-t border-border pt-4">
                <div className="text-sm font-semibold">{testimonial.name}</div>
                <div className="text-xs text-muted-foreground">{testimonial.car}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
