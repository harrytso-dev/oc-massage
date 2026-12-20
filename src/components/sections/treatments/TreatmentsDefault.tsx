import config from "@/config";
import { formatPrice, formatDuration } from "@/lib/format";

export default function TreatmentsDefault() {
  return (
    <section id="treatments" className="bg-primary/5 py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <h2 className="text-center font-heading text-3xl font-bold text-ink">Treatments</h2>
        <div className="mt-10 flex flex-col gap-6">
          {config.treatments.map((t) => (
            <div key={t.name} className="rounded-card bg-background p-6 shadow-sm">
              <h3 className="font-heading text-xl font-semibold text-ink">{t.name}</h3>
              <p className="mt-2 text-ink/70">{t.description}</p>
              <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
                {t.options.map((o) => (
                  <li key={o.duration} className="flex items-baseline gap-2 text-ink">
                    <span className="font-medium">{formatDuration(o.duration)}</span>
                    <span className="text-ink/40">—</span>
                    <span className="font-heading text-lg font-semibold text-primary">
                      {formatPrice(o.price)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
