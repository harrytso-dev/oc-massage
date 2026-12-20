import type { ComponentType } from "react";
import type { SectionType } from "@/types/site";
import Hero from "./hero";
import About from "./about";
import Treatments from "./treatments";
import Reviews from "./reviews";
import Gallery from "./gallery";
import Vouchers from "./vouchers";
import Faq from "./faq";
import Contact from "./contact";

const SECTION_COMPONENTS: Record<SectionType, ComponentType<{ variant: string }>> = {
  hero: Hero,
  about: About,
  treatments: Treatments,
  reviews: Reviews,
  gallery: Gallery,
  vouchers: Vouchers,
  faq: Faq,
  contact: Contact,
};

export default function SectionRenderer({
  type,
  variant,
}: {
  type: SectionType;
  variant: string;
}) {
  const Component = SECTION_COMPONENTS[type];
  return <Component variant={variant} />;
}
