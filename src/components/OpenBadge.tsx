"use client";

import { useEffect, useState } from "react";
import type { SiteConfig } from "@/types/site";
import { isOpenNow } from "@/lib/hours";

export default function OpenBadge({ hours }: { hours: SiteConfig["hours"] }) {
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const update = () => setOpen(isOpenNow(hours));
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, [hours]);

  // Server render (and the moment before hydration settles) shows nothing,
  // rather than a value baked in at build time that could be stale.
  if (open === null) return null;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
        open ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${open ? "bg-green-600" : "bg-red-600"}`} />
      {open ? "Open now" : "Closed"}
    </span>
  );
}
