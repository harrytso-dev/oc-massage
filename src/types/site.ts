export type SectionType =
  | "hero"
  | "about"
  | "treatments"
  | "reviews"
  | "gallery"
  | "vouchers"
  | "faq"
  | "contact";

export interface SiteConfig {
  business: {
    name: string;
    tagline: string;
    usp: string;
    established?: number;
    /** Path under /public, e.g. "/images/logo.png" */
    logo: string;
  };

  theme: {
    /** Hex colour, e.g. "#0f5c56" */
    primary: string;
    /** Hex colour, e.g. "#b5693f" */
    accent: string;
    /** Hex colour, e.g. "#faf7f2" */
    bg: string;
    font: "serif" | "sans" | "elegant";
  };

  sections: {
    type: SectionType;
    variant: string;
    enabled?: boolean;
  }[];

  treatments: {
    name: string;
    description: string;
    options: {
      /** Minutes */
      duration: number;
      /** GBP */
      price: number;
    }[];
  }[];

  reviews: {
    rating: number;
    count: number;
    source: string;
    items: {
      name: string;
      text: string;
      rating: number;
    }[];
  };

  contact: {
    phone: string;
    email: string;
    address: string;
    mapsEmbed: string;
    mapsLink: string;
    bookingUrl?: string;
    instagram?: string;
    facebook?: string;
  };

  hours: {
    mon: string;
    tue: string;
    wed: string;
    thu: string;
    fri: string;
    sat: string;
    sun: string;
  };

  seo: {
    title: string;
    description: string;
  };

  noindex: boolean;

  faq?: {
    q: string;
    a: string;
  }[];

  vouchers?: {
    text: string;
    url: string;
  };

  /** Filenames under /public/images, e.g. "gallery-1.jpg". Only existing files are shown. */
  gallery?: string[];
}
