import Image from "next/image";
import Link from "next/link";
import config from "@/config";
import { NAV_SECTIONS, sectionId } from "@/lib/sections";
import MobileMenu from "./MobileMenu";
import HeaderVisibility from "./HeaderVisibility";

export default function Header() {
  const enabledTypes = new Set(
    config.sections.filter((s) => s.enabled !== false).map((s) => s.type)
  );
  const navItems = NAV_SECTIONS.filter((n) => enabledTypes.has(n.type)).map((n) => ({
    href: `/#${sectionId(n.type)}`,
    label: n.label,
  }));
  const bookExternal = Boolean(config.contact.bookingUrl);
  const bookHref = config.contact.bookingUrl ?? "/#contact";

  return (
    <HeaderVisibility>
      <header className="border-b border-black/5 bg-background/90 backdrop-blur">
        <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-2 font-heading text-lg font-semibold text-ink"
          >
            <Image
              src={config.business.logo}
              alt={`${config.business.name} logo`}
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-cover"
            />
            <span>{config.business.name}</span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-ink/80 transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <a
              href={bookHref}
              {...(bookExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex items-center gap-2 rounded-control bg-primary px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Book now
            </a>
          </div>

          <MobileMenu
            navItems={navItems}
            bookHref={bookHref}
            bookExternal={bookExternal}
            phone={config.contact.phone}
          />
        </div>
      </header>
    </HeaderVisibility>
  );
}
