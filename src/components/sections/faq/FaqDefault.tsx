import config from "@/config";
import { ChevronDownIcon } from "@/components/icons";

export default function FaqDefault() {
  const faqs = config.faq;
  if (!faqs || faqs.length === 0) return null;

  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h2 className="text-center font-heading text-3xl font-bold text-ink">
        Frequently asked questions
      </h2>
      <div className="mt-10 flex flex-col gap-3">
        {faqs.map((item) => (
          <details
            key={item.q}
            className="group rounded-card border border-black/5 bg-primary/5 p-5 open:bg-primary/10"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-ink marker:content-none">
              {item.q}
              <ChevronDownIcon className="h-5 w-5 shrink-0 text-ink/60 transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-3 text-ink/70">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
