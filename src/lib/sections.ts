import type { SectionType } from "@/types/site";

/** Nav label and anchor id for every section type. Gallery, vouchers and hero are left out of the nav — they're reached by scrolling. */
export const NAV_SECTIONS: { type: SectionType; label: string }[] = [
  { type: "about", label: "About" },
  { type: "treatments", label: "Treatments" },
  { type: "reviews", label: "Reviews" },
  { type: "faq", label: "FAQ" },
  { type: "contact", label: "Contact" },
];

export function sectionId(type: SectionType): string {
  return type;
}
