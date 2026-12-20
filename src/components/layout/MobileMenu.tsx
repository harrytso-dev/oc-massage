"use client";

import { useState } from "react";
import Link from "next/link";
import { MenuIcon, CloseIcon, PhoneIcon } from "@/components/icons";
import { telHref } from "@/lib/format";

type NavItem = { href: string; label: string };

export default function MobileMenu({
  navItems,
  bookHref,
  bookExternal,
  phone,
}: {
  navItems: NavItem[];
  bookHref: string;
  bookExternal: boolean;
  phone: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 w-10 items-center justify-center rounded-control text-ink"
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>

      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full border-b border-black/5 bg-background px-4 pb-6 pt-2 shadow-lg"
        >
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-control px-3 py-3 text-base font-medium text-ink hover:bg-primary/5"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex gap-3">
            <a
              href={telHref(phone)}
              className="flex flex-1 items-center justify-center gap-2 rounded-control border border-primary/20 px-4 py-3 text-sm font-semibold text-primary"
            >
              <PhoneIcon className="h-4 w-4" /> Call
            </a>
            <a
              href={bookHref}
              {...(bookExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              onClick={() => setOpen(false)}
              className="flex flex-1 items-center justify-center rounded-control bg-primary px-4 py-3 text-sm font-semibold text-white"
            >
              Book now
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
