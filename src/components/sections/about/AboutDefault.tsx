import Image from "next/image";
import config from "@/config";

export default function AboutDefault() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="grid gap-10 md:grid-cols-2 md:items-center">
        <div className="relative aspect-[4/3] overflow-hidden rounded-card">
          <Image
            src="/images/about.jpg"
            alt={`Inside ${config.business.name}`}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="font-heading text-3xl font-bold text-ink">About us</h2>
          {config.business.established && (
            <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-primary">
              Established {config.business.established}
            </p>
          )}
          <p className="mt-4 text-lg text-ink/80">{config.business.usp}</p>
        </div>
      </div>
    </section>
  );
}
