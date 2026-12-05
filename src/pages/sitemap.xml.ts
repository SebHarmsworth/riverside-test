// sitemap.xml (UR-020): every public page and news post, as absolute addresses that include the
// base path, in the same form as each page's canonical link. Pages marked "Hide from search
// engines" (noindex), the 404 page and draft posts are left out.
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { absolute } from "../lib/search";

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const GET: APIRoute = async ({ site }) => {
  const pages = await getCollection("pages", (p) => p.id !== "404" && !p.data.noindex);
  const posts = await getCollection("posts", (p) => !p.data.draft);
  const paths = [
    ...pages.map((p) => (p.id === "index" ? "/" : `/${p.id}/`)),
    "/blog/",
    ...posts.map((p) => `/blog/${p.id}/`),
  ];
  const urls = [...new Set(paths)].sort().map((p) => `  <url><loc>${escape(absolute(p, site))}</loc></url>`);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
