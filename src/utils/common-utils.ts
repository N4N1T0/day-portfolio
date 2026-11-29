export function slugify(input?: string) {
  if (!input) return "";

  // make lower case and trim
  let slug = input.toLowerCase().trim();

  // remove accents from charaters
  slug = slug.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // replace invalid chars with spaces
  slug = slug.replace(/[^a-z0-9\s-]/g, " ").trim();

  // replace multiple spaces or hyphens with a single hyphen
  slug = slug.replace(/[\s-]+/g, "-");

  return slug;
}

/**
 * Clean URL slug for a content entry (id is the file name, extension included).
 */
export function entrySlug(entry: { id: string }) {
  return slugify(entry.id.replace(/\.(mdx?|mdoc)$/i, ""));
}
