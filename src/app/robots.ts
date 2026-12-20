import type { MetadataRoute } from "next";
import config from "@/config";
import { SITE_URL } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  if (config.noindex) {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
