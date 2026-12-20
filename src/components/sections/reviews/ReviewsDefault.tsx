import config from "@/config";
import { StarIcon } from "@/components/icons";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5 text-accent" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon key={i} className="h-4 w-4" filled={i < Math.round(rating)} />
      ))}
    </div>
  );
}

export default function ReviewsDefault() {
  const { rating, count, source, items } = config.reviews;

  return (
    <section id="reviews" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="text-center">
        <h2 className="font-heading text-3xl font-bold text-ink">Reviews</h2>
        <div className="mt-3 flex items-center justify-center gap-2">
          <Stars rating={rating} />
          <span className="font-semibold text-ink">{rating.toFixed(1)}</span>
          <span className="text-ink/60">
            ({count} reviews on {source})
          </span>
        </div>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <figure key={item.name} className="flex flex-col rounded-card bg-primary/5 p-6">
            <Stars rating={item.rating} />
            <blockquote className="mt-3 flex-1 text-sm text-ink/80">&ldquo;{item.text}&rdquo;</blockquote>
            <figcaption className="mt-4 text-sm font-semibold text-ink">{item.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
