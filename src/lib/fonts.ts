import {
  Cormorant_Garamond,
  Jost,
  Inter,
  Playfair_Display,
  Source_Serif_4,
} from "next/font/google";

// "sans" pairing — clean, modern, works for most businesses
const sansHeading = Inter({
  variable: "--font-sans-heading",
  subsets: ["latin"],
  weight: ["600", "700"],
});
const sansBody = Inter({
  variable: "--font-sans-body",
  subsets: ["latin"],
  weight: ["400", "500"],
});

// "serif" pairing — classic, established, trustworthy
const serifHeading = Playfair_Display({
  variable: "--font-serif-heading",
  subsets: ["latin"],
  weight: ["600", "700"],
});
const serifBody = Source_Serif_4({
  variable: "--font-serif-body",
  subsets: ["latin"],
  weight: ["400", "500"],
});

// "elegant" pairing — spa / wellness feel
const elegantHeading = Cormorant_Garamond({
  variable: "--font-elegant-heading",
  subsets: ["latin"],
  weight: ["600", "700"],
});
const elegantBody = Jost({
  variable: "--font-elegant-body",
  subsets: ["latin"],
  weight: ["400", "500"],
});

/** Variable classes for every font pairing. Always loaded; only one pairing is active per deployment (see globals.css). */
export const fontVariables = [
  sansHeading.variable,
  sansBody.variable,
  serifHeading.variable,
  serifBody.variable,
  elegantHeading.variable,
  elegantBody.variable,
].join(" ");
