# Unremarkable site kit

A starter for small-business brochure websites. Astro builds static pages from Markdown and JSON, the Unremarkable framework (our Bulma theme) styles them, the customer's chosen host handles publishing (a GitHub Pages workflow is included), and clients edit content in Unremarkable CMS (our renamed Pages CMS, run locally).

There are no logins, databases or servers on the site itself.

## What's in it

| Path                           | What it is                                                                                                                                                |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/content/pages/*.md`       | One file per page. `index.md` is the home page; `about.md` is `/about`. Pages are built from a list of `sections`, followed by optional Markdown text.    |
| `src/content/posts/*.md`       | News posts, listed at `/blog`.                                                                                                                            |
| `starters/`                    | Sample content for a bike shop, café, salon and plumber. `npm run starter` swaps one into `src/` (see [Starter content](#starter-content)).               |
| `src/data/site.json`           | Site settings: name, menu, banner, contact details, business details for search, sharing image, footer, social links, form addresses, visitor statistics. |
| `src/components/sections/`     | One component per section type (18 of them).                                                                                                              |
| `src/content.config.ts`        | The content rules. Astro stops the build if a file breaks them.                                                                                           |
| `.pages.yml`                   | The Pages CMS editing forms. Field names match `content.config.ts`.                                                                                       |
| `public/unremarkable/`         | The framework CSS and JS and the icon sprite (`icons/`, Tabler Icons, MIT), copied from `Design System/Code/framework/dist`.                              |
| `src/components/Icon.astro`    | An icon from the sprite: `<Icon name="phone" />`. Hidden from screen readers unless given a `label`.                                                      |
| `public/images/`               | Uploaded images. Pages CMS saves them here and writes `/images/name.jpg` into content.                                                                    |
| `src/styles/site.css`          | Page frame and section layout, using framework tokens only.                                                                                               |
| `.github/workflows/deploy.yml` | Builds and publishes to GitHub Pages on every push to `main`.                                                                                             |

### Section types

hero, features, steps, text, media (text and image), pricing, team, testimonials, faq, cta, stats, logos, contact, newsletter, posts, map, video, HTML.

To add one: write `src/components/sections/Name.astro`, register it in `src/components/Section.astro`, add its schema to `src/content.config.ts` and its fields under `components` in `.pages.yml`.

### Maps and videos

The **map** (Google Maps) and **video** (YouTube) sections load nothing from Google or YouTube until the visitor asks. Until then the visitor sees a plain box with a notice naming the provider, a link to Google's privacy policy, a **Load map** or **Load video** button, and a plain **Open Google Maps** or **Watch on YouTube** link that works without JavaScript. The button needs JavaScript and is hidden without it. This is why the sites need no cookie banner (see UR-004 in the design-system vault).

- **Map:** fill in **Address or place**. For an exact pin, paste the code from Google Maps (**Share → Embed a map → Copy HTML**) into **Google Maps embed code**; only Google Maps addresses are accepted. **Google Maps link** overrides where the plain link goes.
- **Video:** paste the YouTube address (watch, share, Shorts or embed) or the 11-character video ID. The player comes from `youtube-nocookie.com` and doesn't autoplay: the button loads it, the visitor then presses play.

The build stops with a message if a video address or map embed code isn't recognised. If a site uses either section, its privacy notice should say so.

### Visitor statistics

Off by default, and with the setting empty the site outputs nothing for it. To turn on [GoatCounter](https://www.goatcounter.com/), the client creates and owns a free account, then put the site code (`riversidecycles` for `riversidecycles.goatcounter.com`) or the full `https://…/count` address in **Site settings → Visitor statistics** (`analytics.goatcounter` in `site.json`). Every page then loads GoatCounter's standard `count.js` script, which sets no cookies.

Before turning it on, check UR-004's conditions: statistics used only to improve the site, a line in the privacy notice saying what's collected and by whom, and a simple, free way to object. If those aren't in place, leave it off.

### Search settings

What the kit does for search engines (UR-014, UR-020):

- **Titles.** Each page is `Page title | Business name`. The home page (whose title is the business name) is `Tagline | Business name`, so set **Site settings → Home page title** to what the business does and where, such as `Bike repairs in Market Harborough`.
- **Descriptions.** Each page uses its own **Search engine description**. The home page falls back to **Home page search description**; other pages without one get no description, and Google takes text from the page instead of repeating the same sentence everywhere. Google sets no length limit; around 150 characters fits most results.
- **Business details** (`business` in `site.json`, **Site settings → Business details for search engines**). Type of business, address in parts, optional latitude and longitude (at least 5 decimal places), regular opening hours (24-hour times; one row per set of days) and an optional price range. The home page gets `LocalBusiness` structured data (JSON-LD) built from these, plus the business name, home page address, phone (turned into `+44…`), email, logo, sharing image and the social links that point at a real profile (`https://site/name`, not just `https://instagram.com/`). Empty fields are left out. With no street, town or postcode, no structured data is output: Google needs an address, and a service-area business shouldn't publish a home address. The build stops with a message if a time, coordinate or country code is in the wrong form. Check the built home page in Google's [Rich Results Test](https://search.google.com/test/rich-results) after launch. Never add review or rating markup for the business itself.
- **Keep it consistent.** The visible **Contact details** (address, phone, hours) are separate free text. Keep them, the business details and the client's Google Business Profile saying the same thing.
- **Sharing image.** Pages share their own image (news posts) or the **Sharing image** from site settings: 1200 × 630 pixels, JPG or PNG, with a description. With neither, no `og:image` is output and each site picks its own preview.
- **`sitemap.xml`** lists every page and news post as full addresses including the base path (`https://name.github.io/repo/about/`). Pages with **Hide from search engines** on, the 404 page and drafts are left out. Submit it in Google Search Console: `https://…/sitemap.xml`, or `https://name.github.io/repo/sitemap.xml` for a project site.
- **`robots.txt`** lets every crawler in and names the sitemap. Crawlers only read it at the root of a host, so it works on a custom domain or `name.github.io`, and is ignored at `name.github.io/repo/robots.txt`; that's harmless, but submit the sitemap in Search Console instead. To keep a page out of search results use **Hide from search engines** (`noindex`), not `robots.txt`.

## Working on it locally

Needs Node 22.23.4 or later (see `.nvmrc`).

```bash
nvm use
```

```bash
npm install
```

```bash
npm run dev
```

After changing the framework, copy the new build in:

```bash
npm run sync-framework
```

## Starting a client site

1. Create a new GitHub repository from this one (or copy the folder and push it). Make it public: on free GitHub plans, [GitHub Pages only works with public repositories](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages). A private repository needs a paid plan (Pro for a personal account, Team for an organisation). The published site is public either way, so never put secrets or private data in the repository.
2. Replace the sample content: `src/data/site.json`, the files in `src/content/pages` and `src/content/posts`, and `public/favicon.svg`. To start from text closer to the client's business, load a starter first (see [Starter content](#starter-content)).
3. In the repository on GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.
4. Push to `main`. The workflow builds the site and publishes it. A project site lives at `https://name.github.io/repo/`; the workflow sets the base path so links and images work there. For a custom domain, add it in **Settings → Pages**, and the next build uses `/`.
5. Set up the forms. Until an address is set, the contact page shows the phone and email instead of a form, and the newsletter section is hidden. Both forms are plain HTML and work with JavaScript turned off.
   - **Contact form (Formspark).** The client creates the account at [formspark.io](https://formspark.io/) so they own the submissions, then invites you to the workspace if needed. Create a form; its **How-to** tab shows the address, `https://submit-form.com/` followed by the form ID. Paste it into **Site settings → Form addresses → Contact form address** (`forms.contact_action` in `site.json`). Turn on email notifications to the client's address in the form's settings. The form already sends `_redirect` (the site's `/thanks` page, built from the live address), `_append=false` (so the message isn't added to that address) and the `_gotcha` honeypot, so nothing else needs setting. The free workspace has **250 submissions in total, not per month**; spam doesn't count. When they run out, Formspark holds new submissions under **Overflow** in the form's submissions until you buy a bundle (one-off, 50,000 submissions; bundles don't expire), and past a further limit it discards them. [Formspark's limits page](https://documentation.formspark.io/troubleshooting/limits-and-plans.html) doesn't say where the dashboard shows the count or whether it warns by email, so check the workspace in the dashboard at handover, show the client where the count is, and ask them to look every few months.
   - **Newsletter (Buttondown).** The client creates the newsletter in their own [Buttondown](https://buttondown.com/) account. Paste `https://buttondown.com/api/emails/embed-subscribe/USERNAME` (their Buttondown username) into **Site settings → Form addresses → Newsletter sign-up address** (`forms.newsletter_action`); the embed snippet under **Settings → Embedding** in Buttondown shows the same address. Leave double opt-in on. After signing up, visitors see Buttondown's own page and get an email to confirm. If you want them sent back to the site instead, look for redirect options in Buttondown's subscribing settings; we haven't confirmed these in Buttondown's docs, so test them. Turn off open and click tracking unless the client needs it.
   - **Thank-you page.** `src/content/pages/thanks.md` is where the contact form lands. It's hidden from search engines and isn't in the menu. Keep it, and edit the text for the client.
   - **Test.** Send one real message from the live site and check it arrives in Formspark and the visitor lands on `/thanks`. Sign up to the newsletter with your own address and confirm it. Each test uses one of the 250 Formspark submissions.

## Starter content

`starters/` holds sample content for four kinds of business. Each folder has a `content/` folder (pages and posts) and a `site.json`.

| Starter     | Business                                                                    | Pages besides home, about, contact, prices, privacy, terms, accessibility, thanks and 404 |
| ----------- | --------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `bike-shop` | Riverside Cycles, the default sample                                        | `repairs`                                                                  |
| `cafe`      | A café in a market town: menu, opening hours, private hire                  | `services` (menu and private hire)                                         |
| `salon`     | A hair salon: services and prices, stylists, booking                        | `services`                                                                 |
| `plumber`   | A plumbing and heating firm: services, areas, emergency call-outs, Gas Safe | `services`                                                                 |

```bash
npm run starter
```

lists the starters and says which one is in use.

```bash
npm run starter -- cafe
```

replaces `src/content` and `src/data/site.json` with the café starter. It doesn't touch images, styles or code. If the current content doesn't exactly match a starter, it may hold real work, so the script changes nothing and asks for `--force` (`npm run starter -- cafe --force`).

When preparing a customer's website, use `npm run starter -- cafe --remove-starters` (replace `cafe` with the chosen starter). The script loads the starter and then removes the whole `starters/` folder; the customer site should be left without this folder. The same removal happens if that starter is already loaded. If the content safety check fails, nothing is changed or removed unless you explicitly add `--force`.

The café, salon and plumber starters are full of placeholders in three forms: `[fill in: …]`, `[delete …]` and `[keep one …]`. They cover names, addresses, prices, hours, team members, registrations and the legal pages (all four starters' privacy, terms and accessibility pages have them). Search for `[fill in`, `[delete` and `[keep one` and deal with every one before the site goes live. Never publish a Gas Safe number, qualification, review or price the client hasn't given you. Image fields are empty; a `# image:` comment above each one describes the photo it needs.

Edit a starter's files in `starters/` when the sample itself should change, then run `npm run build` and the Pages CMS check with that starter loaded. Keep `starters/` in the site-kit repository; remove it only from a customer's prepared website with `--remove-starters`.

## Choosing a host

Where the site is published is the customer's choice, in their own account. We do not recommend a default host. Unremarkable CMS commits edits to the GitHub repository; the chosen host controls builds and publishing.

- **Netlify:** its Free plan allows commercial use, but has 300 credits each month. Each published production deploy costs 15 credits, so 20 separate saves can use the full allowance before traffic. If choosing Netlify, consider locking publishing during an editing session and publishing once at the end (test this on a Netlify project first), or Netlify Personal at **$9/month** for 1,000 credits. Neither option is preferred. [Netlify prices and credits](https://www.netlify.com/pricing/) · [Credit use](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/)
- **Cloudflare Pages:** Free includes 500 builds/month and free, unlimited static asset requests. Cloudflare describes Free as for personal or hobby projects that are not business-critical; ask Cloudflare whether a small-business brochure site fits. A `www` subdomain can use a CNAME; a bare domain requires moving nameservers to Cloudflare. Pro is **$25/month**, or **$20/month billed annually**, but static Pages assets do not require Pro. [Pages limits](https://developers.cloudflare.com/pages/platform/limits/) · [Plan descriptions and prices](https://www.cloudflare.com/plans/) · [Custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/)
- **GitHub Pages:** included workflow: `.github/workflows/deploy.yml` builds on pushes to `main`. Free GitHub plans require a public repository. GitHub's terms restrict free Pages for running an online business; they do not clearly settle whether an informational local-business brochure site is allowed, so the customer should confirm. [Pages limits and terms](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- **Vercel:** Hobby is limited to personal or non-commercial use, so it is not a free business-site option. Pro starts at **$20/month** with one deploying seat included, plus usage. [Vercel terms](https://vercel.com/legal/terms) · [Pricing](https://vercel.com/pricing)

For Netlify and Cloudflare Pages, use build command `npm run build` and output folder `dist`. Set `SITE_URL` to the final public address and leave `BASE_PATH` unset. `SITE_URL` is read at build time for canonical links and the contact form's thank-you address; redeploy after changing it. Before connecting Netlify or Cloudflare Pages, delete `.github/workflows/deploy.yml` so GitHub does not also build or publish. For GitHub Pages, keep the workflow: it reads the site URL and base path from GitHub Pages settings. After setting a custom domain there, run the workflow once (**Actions → Deploy to GitHub Pages → Run workflow**) so the site uses the new address.

Check each host's current setup and terms before publishing.

## Client editing with Unremarkable CMS

Clients edit with Unremarkable CMS, our renamed copy of Pages CMS that runs on their own computer (see `../unremarkable-cms/README.md`). The CMS is a separate download; the customer uses it to edit an existing website repository.

1. Install Node.js 24 and download and unzip Unremarkable CMS.
2. In the unzipped CMS folder, run `node start.mjs` once. It opens the setup wizard in the browser. The customer registers their own GitHub App and installs it on the website repository.
3. Sign in with a GitHub account that has write access, select the repository and edit the content described by `.pages.yml`.
4. Each save commits to the repository. Whether and when the website is rebuilt or published depends on the customer's separate hosting and deployment setup.

Content rules are checked when the site builds. If an edit breaks a rule, the build fails, the live site stays as it was, and the error is in the host's build log (the repository's **Actions** tab on GitHub Pages).

## Images

Clients upload photos and logos through the editor into `public/images`, and content stores the path (`/images/shop.jpg`). Astro doesn't optimise files in `public/`, so `npm run build` first runs `scripts/build-images.mjs`. It writes AVIF, WebP and JPEG copies at 240, 480, 768 and 1280 pixels wide (never larger than the upload; PNG instead of JPEG when a logo has a see-through background) to `public/generated-images`, with `manifest.json` holding each image's width and height. That folder isn't committed. Unchanged images are skipped on the next local build; the host rebuilds them all each time (about 1 second per photo).

Every content image is drawn by `src/components/Img.astro`: a `<picture>` with `srcset`, `sizes` (from `src/lib/images.ts`), `width` and `height`, lazy loading, and the base path. The first section's hero or text-and-image photo and a news post's own image load first (`fetchpriority="high"`). SVGs, GIFs, files the script can't read, and everything in `npm run dev` until you run `npm run images` are shown as uploaded, still with a width and height so the page doesn't jump. Sizes and alt-text guidance for clients are in the field descriptions in `.pages.yml` (from UR-017). If you change a section's layout, re-measure its `sizes` value.

Pictures added inside rich text (the page or post text) are shown as uploaded.

## Checking the editor configuration

After changing `.pages.yml`, `src/content.config.ts` or the content, run Pages CMS's own checks from the design-system vault:

```bash
cd "../Design System/Code/pagescms-check" && npm run check -- ../../../site-kit
```

## Writing content

Follow the Unremarkable voice: plain and specific, say what happens, sentence-case headings, buttons that are verbs, no exclamation marks, emoji or superlatives. Every image needs a description unless it's decoration.
