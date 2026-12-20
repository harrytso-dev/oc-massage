import config from "@/config";
import { orderedDays, dayLabel } from "@/lib/hours";
import { SITE_URL } from "@/lib/site-url";

function parseRangeForSchema(value: string): { opens: string; closes: string } | null {
  const match = value.trim().match(/^(\d{1,2}:\d{2})\s*[–-]\s*(\d{1,2}:\d{2})$/);
  if (!match) return null;
  return { opens: match[1], closes: match[2] };
}

/**
 * Minimal HealthAndBeautyBusiness structured data built entirely from
 * config.ts. Address is emitted as a single streetAddress line since the
 * config only stores one address string.
 */
export function buildLocalBusinessJsonLd() {
  const openingHoursSpecification = orderedDays()
    .map((day) => {
      const range = parseRangeForSchema(config.hours[day]);
      if (!range) return null;
      return {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: dayLabel(day),
        opens: range.opens,
        closes: range.closes,
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  return {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    name: config.business.name,
    description: config.seo.description,
    image: `${SITE_URL}${config.business.logo}`,
    url: SITE_URL,
    telephone: config.contact.phone,
    email: config.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: config.contact.address,
    },
    openingHoursSpecification,
    aggregateRating:
      config.reviews.count > 0
        ? {
            "@type": "AggregateRating",
            ratingValue: config.reviews.rating,
            reviewCount: config.reviews.count,
          }
        : undefined,
  };
}
