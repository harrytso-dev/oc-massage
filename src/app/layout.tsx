import type { Metadata } from "next";
import config from "@/config";
import { fontVariables } from "@/lib/fonts";
import { themeStyle, fontAttr } from "@/lib/theme";
import { buildLocalBusinessJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/site-url";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileStickyBar from "@/components/layout/MobileStickyBar";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: config.seo.title,
  description: config.seo.description,
  robots: config.noindex
    ? { index: false, follow: false }
    : { index: true, follow: true },
  openGraph: {
    title: config.seo.title,
    description: config.seo.description,
    siteName: config.business.name,
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = buildLocalBusinessJsonLd();

  return (
    <html
      lang="en-GB"
      data-font={fontAttr(config.theme)}
      style={themeStyle(config.theme)}
      className={`${fontVariables} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col pb-16 md:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileStickyBar />
      </body>
    </html>
  );
}
