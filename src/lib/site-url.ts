/**
 * Production domain, used to build absolute URLs for Open Graph images and
 * structured data. Set NEXT_PUBLIC_SITE_URL in the Vercel project (or
 * .env.local) once the client's domain is known; until then this falls
 * back to localhost so the app still builds.
 */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
