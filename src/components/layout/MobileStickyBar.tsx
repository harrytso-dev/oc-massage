import config from "@/config";
import { PhoneIcon } from "@/components/icons";
import { telHref } from "@/lib/format";

export default function MobileStickyBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-black/10 bg-background/95 backdrop-blur md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a
        href={telHref(config.contact.phone)}
        className="flex flex-1 items-center justify-center gap-2 py-4 text-sm font-semibold text-primary"
      >
        <PhoneIcon className="h-4 w-4" /> Call
      </a>
      {config.contact.bookingUrl && (
        <a
          href={config.contact.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 bg-primary py-4 text-sm font-semibold text-white"
        >
          Book now
        </a>
      )}
    </div>
  );
}
