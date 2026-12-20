import config from "@/config";
import { orderedDays, dayLabel } from "@/lib/hours";
import { telHref } from "@/lib/format";
import OpenBadge from "@/components/OpenBadge";
import { PhoneIcon, MailIcon, MapPinIcon } from "@/components/icons";

export default function ContactDefault() {
  const days = orderedDays();

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h2 className="text-center font-heading text-3xl font-bold text-ink">Visit us</h2>
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="overflow-hidden rounded-card">
          <iframe
            src={config.contact.mapsEmbed}
            title={`Map to ${config.business.name}`}
            className="h-80 w-full border-0 md:h-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3 text-ink">
            <a
              href={telHref(config.contact.phone)}
              className="flex items-center gap-3 hover:text-primary"
            >
              <PhoneIcon className="h-5 w-5 text-primary" /> {config.contact.phone}
            </a>
            <a
              href={`mailto:${config.contact.email}`}
              className="flex items-center gap-3 hover:text-primary"
            >
              <MailIcon className="h-5 w-5 text-primary" /> {config.contact.email}
            </a>
            <a
              href={config.contact.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 hover:text-primary"
            >
              <MapPinIcon className="h-5 w-5 text-primary" /> {config.contact.address}
            </a>
          </div>

          <div>
            <div className="mb-2 flex items-center gap-2">
              <h3 className="font-heading text-lg font-semibold text-ink">Opening hours</h3>
              <OpenBadge hours={config.hours} />
            </div>
            <table className="w-full text-sm text-ink/80">
              <tbody>
                {days.map((day) => (
                  <tr key={day} className="border-b border-black/5 last:border-0">
                    <th scope="row" className="py-1.5 pr-4 text-left font-medium text-ink">
                      {dayLabel(day)}
                    </th>
                    <td className="py-1.5 text-right">{config.hours[day]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {config.contact.bookingUrl && (
            <a
              href={config.contact.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-control bg-primary px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Book now
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
