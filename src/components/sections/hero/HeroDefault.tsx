import Image from "next/image";
import config from "@/config";
import { telHref } from "@/lib/format";
import { PhoneIcon } from "@/components/icons";

export default function HeroDefault() {
  const bookExternal = Boolean(config.contact.bookingUrl);
  const bookHref = config.contact.bookingUrl ?? "/#contact";

  return (
    <section id="hero" className="relative">
      <div className="relative h-[70vh] min-h-[480px] w-full">
        <Image
          src="/images/hero.jpg"
          alt={`${config.business.name} — ${config.business.tagline}`}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative mx-auto flex h-full max-w-6xl flex-col items-start justify-center gap-5 px-4 sm:px-6">
          <h1 className="max-w-2xl font-heading text-4xl font-bold text-white sm:text-5xl">
            {config.business.name}
          </h1>
          <p className="max-w-xl text-lg text-white/90">{config.business.tagline}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={bookHref}
              {...(bookExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="rounded-control bg-primary px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Book now
            </a>
            <a
              href={telHref(config.contact.phone)}
              className="flex items-center gap-2 rounded-control border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
            >
              <PhoneIcon className="h-4 w-4" /> Call {config.contact.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
