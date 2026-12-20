import Link from "next/link";
import config from "@/config";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-32 text-center sm:px-6">
      <p className="font-heading text-sm font-semibold uppercase tracking-wide text-primary">
        404
      </p>
      <h1 className="font-heading text-3xl font-bold text-ink">Page not found</h1>
      <p className="text-ink/70">
        Sorry, we couldn&apos;t find that page. It may have been moved or no longer exists.
      </p>
      <Link
        href="/"
        className="mt-2 rounded-control bg-primary px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
      >
        Back to {config.business.name}
      </Link>
    </div>
  );
}
