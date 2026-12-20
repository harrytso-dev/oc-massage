/**
 * `new Date()` read directly in a Server Component is flagged by Cache
 * Components as an unstable value. These are cached at build/render time
 * via "use cache" so pages that only need a rough date (copyright year,
 * "last updated") can still prerender statically.
 */
export async function getCurrentYear(): Promise<number> {
  "use cache";
  return new Date().getFullYear();
}

export async function getBuildDateString(): Promise<string> {
  "use cache";
  return new Date().toLocaleDateString("en-GB");
}
