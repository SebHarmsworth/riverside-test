// Links and media paths that work both at a domain root and under a GitHub Pages project path.

const base = import.meta.env.BASE_URL.replace(/\/$/, "");

/** An internal link ("/about", "/blog/") or an external one ("https://…", "mailto:…", "#top"). */
export function url(path: string | undefined | null): string {
  if (!path) return base + "/";
  if (/^([a-z]+:|#|\/\/)/i.test(path)) return path;
  const p = path.startsWith("/") ? path : "/" + path;
  return base + p;
}

/** True for a link that leaves the site ("https://…", "//…"); not for mailto:, tel: or #anchors. */
export function isExternal(path: string | undefined | null): boolean {
  return !!path && /^(https?:)?\/\//i.test(path);
}

/** A media path written by Pages CMS ("/images/shop.jpg"). */
export const asset = url;

/** Rich text saved as HTML by Pages CMS: point root-relative src and href at the base path. */
export function html(content: string | undefined | null): string {
  if (!content) return "";
  if (!base) return content;
  return content.replace(/(src|href)="\/(?!\/)/g, `$1="${base}/`);
}

/** True when `path` is the page being built (for aria-current). */
export function isCurrent(path: string, current: string): boolean {
  const clean = (s: string) => s.replace(base, "").replace(/\/$/, "") || "/";
  const a = clean(url(path)), b = clean(current);
  return a === "/" ? b === "/" : b === a || b.startsWith(a + "/");
}
