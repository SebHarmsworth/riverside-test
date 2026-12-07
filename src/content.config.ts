import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { youtubeId, mapEmbedUrl } from "./lib/embeds";

// Field names and shapes match .pages.yml, so what editors fill in is what the site reads.
const link = z.object({ label: z.string().optional(), link: z.string().optional() }).optional();
const colour = z.enum(["plum", "coral", "mustard", "teal"]).optional();

const section = z.discriminatedUnion("_block", [
  z.object({ _block: z.literal("hero"), eyebrow: z.string().optional(), title: z.string(), text: z.string().optional(),
    primary: link, secondary: link, image: z.string().optional(), image_alt: z.string().optional(),
    style: z.enum(["plain", "ink"]).optional() }),
  z.object({ _block: z.literal("features"), title: z.string().optional(), intro: z.string().optional(),
    columns: z.enum(["2", "3", "4"]).optional(),
    items: z.array(z.object({ title: z.string(), text: z.string().optional(), colour })).default([]) }),
  z.object({ _block: z.literal("steps"), title: z.string().optional(), intro: z.string().optional(),
    items: z.array(z.object({ title: z.string(), text: z.string().optional() })).default([]) }),
  z.object({ _block: z.literal("text"), title: z.string().optional(), body: z.string().optional(),
    width: z.enum(["narrow", "normal"]).optional() }),
  z.object({ _block: z.literal("media"), title: z.string().optional(), body: z.string().optional(),
    image: z.string().optional(), image_alt: z.string().optional(), image_side: z.enum(["left", "right"]).optional(), button: link }),
  z.object({ _block: z.literal("pricing"), title: z.string().optional(), intro: z.string().optional(),
    plans: z.array(z.object({ name: z.string(), subtitle: z.string().optional(), price: z.string(), period: z.string().optional(), description: z.string().optional(),
      features: z.array(z.string()).default([]), button: link, highlight: z.boolean().optional() })).default([]) }),
  z.object({ _block: z.literal("team"), title: z.string().optional(), intro: z.string().optional(),
    people: z.array(z.object({ name: z.string(), role: z.string().optional(), bio: z.string().optional(),
      photo: z.string().optional() })).default([]) }),
  z.object({ _block: z.literal("testimonials"), title: z.string().optional(),
    items: z.array(z.object({ quote: z.string(), name: z.string(), role: z.string().optional() })).default([]) }),
  z.object({ _block: z.literal("faq"), title: z.string().optional(),
    items: z.array(z.object({ question: z.string(), answer: z.string() })).default([]) }),
  z.object({ _block: z.literal("cta"), title: z.string(), text: z.string().optional(), button: link }),
  z.object({ _block: z.literal("stats"), title: z.string().optional(),
    items: z.array(z.object({ value: z.string(), label: z.string() })).default([]) }),
  z.object({ _block: z.literal("logos"), title: z.string().optional(),
    items: z.array(z.object({ name: z.string(), image: z.string().optional(), link: z.string().optional() })).default([]) }),
  z.object({ _block: z.literal("contact"), title: z.string().optional(), text: z.string().optional(),
    show_details: z.boolean().optional() }),
  z.object({ _block: z.literal("newsletter"), title: z.string(), text: z.string().optional(), button_label: z.string().optional() }),
  z.object({ _block: z.literal("posts"), title: z.string().optional(), count: z.number().optional() }),
  z.object({ _block: z.literal("map"), title: z.string().optional(), text: z.string().optional(), place: z.string().min(1),
    embed_url: z.string().optional().refine((v) => !v || !!mapEmbedUrl(v),
      "Map embed: paste the Google Maps embed address or code (Share, then Embed a map), or leave it empty."),
    link: z.string().optional() }),
  z.object({ _block: z.literal("video"), title: z.string().optional(),
    video: z.string().refine((v) => !!youtubeId(v), "Video: use a YouTube address, such as https://www.youtube.com/watch?v=…, or the video ID."),
    caption: z.string().optional() }),
  z.object({ _block: z.literal("html"), html: z.string().min(1), heading: z.string().optional(),
    width: z.enum(["narrow", "normal"]).optional() }),
]);

const pages = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    noindex: z.boolean().optional(),
    sections: z.array(section).default([]),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    image: z.string().optional(),
    image_alt: z.string().optional(),
    author: z.string().optional(),
    draft: z.boolean().optional(),
  }),
});

export const collections = { pages, posts };
export type Section = z.infer<typeof section>;
