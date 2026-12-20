import Link from "next/link";
import config from "@/config";
import { AGENCY_NAME, AGENCY_URL } from "@/lib/agency";
import { getCurrentYear } from "@/lib/build-time";
import { InstagramIcon, FacebookIcon, MapPinIcon } from "@/components/icons";

export default async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="mt-16 border-t border-black/5 bg-background">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-heading text-lg font-semibold text-ink">
              {config.business.name}
            </p>
            <a
              href={config.contact.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 flex items-center gap-2 text-sm text-ink/70 hover:text-primary"
            >
              <MapPinIcon className="h-4 w-4 shrink-0" />
              {config.contact.address}
            </a>
          </div>

          {(config.contact.instagram || config.contact.facebook) && (
            <div className="flex items-center gap-3">
              {config.contact.instagram && (
                <a
                  href={config.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-ink hover:border-primary hover:text-primary"
                >
                  <InstagramIcon className="h-5 w-5" />
                </a>
              )}
              {config.contact.facebook && (
                <a
                  href={config.contact.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-ink hover:border-primary hover:text-primary"
                >
                  <FacebookIcon className="h-5 w-5" />
                </a>
              )}
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-black/5 pt-6 text-sm text-ink/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {config.business.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-primary">
              Privacy Policy
            </Link>
            {AGENCY_URL ? (
              <a
                href={AGENCY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary"
              >
                Website by {AGENCY_NAME}
              </a>
            ) : (
              <span>Website by {AGENCY_NAME}</span>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
