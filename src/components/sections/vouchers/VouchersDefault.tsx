import config from "@/config";

export default function VouchersDefault() {
  const vouchers = config.vouchers;
  if (!vouchers) return null;

  return (
    <section id="vouchers" className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <div className="flex flex-col items-center gap-4 rounded-card bg-accent/10 p-10 text-center">
        <h2 className="font-heading text-2xl font-bold text-ink">Gift Vouchers</h2>
        <p className="max-w-xl text-ink/80">{vouchers.text}</p>
        <a
          href={vouchers.url}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-control bg-accent px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          Buy a voucher
        </a>
      </div>
    </section>
  );
}
