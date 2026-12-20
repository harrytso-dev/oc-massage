import { existsSync } from "node:fs";
import { join } from "node:path";

/** Keeps only filenames listed in config that actually exist in public/images. */
export function existingGalleryImages(filenames: string[] = []): string[] {
  return filenames.filter((name) =>
    existsSync(join(process.cwd(), "public", "images", name))
  );
}
