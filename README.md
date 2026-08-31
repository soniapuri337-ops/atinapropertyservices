# ATINA Property Services

Marketing website for ATINA Property Services, a residential block-management and
property-maintenance firm in Hertford, Hertfordshire.

React + Vite + Tailwind CSS v4 + Framer Motion. Builds to static files and deploys
anywhere that serves them.

> **Before this goes live, read [`CONTENT-TO-APPROVE.md`](./CONTENT-TO-APPROVE.md).**
> Most of the copy is marked `[DRAFT]` and has not been approved by the client. That
> document lists every draft claim and every `{{PLACEHOLDER}}`, grouped by page.

---

## Getting started

```bash
npm install
```

```bash
npm run dev
```

The dev server prints its URL (default `http://localhost:5184`).

| Script | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Icons → production build → static route pages, sitemap, OG images |
| `npm run preview` | Serve the built `dist/` locally |
| `npm run lint` | ESLint over the whole project |
| `npm run format` | Prettier over `src/` |

Run `npm run build` before declaring anything done. The build **fails deliberately** if
two routes share a `<title>` or a meta description runs over 158 characters.

> The brief specified `pnpm`. This machine had npm only, so the scripts are npm. They are
> name-for-name identical — `pnpm install` / `pnpm dev` / `pnpm build` work if you prefer,
> with no file changes.

---

## Where things live

```
src/
  data/
    site.js         VERIFIED business facts. Single source of truth.
    seo.js          The route table: every path, title, description, OG slug.
    content.js      All page copy. Everything here is [DRAFT].
  styles/
    index.css       Design tokens, fonts, base styles. All colour lives here.
  components/       Shared UI. See "The Schedule Rail" below.
  pages/            One file per route.
  lib/
    motion.js       Shared animation values.
    jsonld.js       Structured-data builders.
scripts/
  generate-icons.mjs   Favicons + manifest from the monogram.
  postbuild.mjs        Static route pages, sitemap, robots.txt, OG cards.
api/
  enquiry.js      Serverless handler for the contact form (server-side validation).
public/
  fonts/          Self-hosted variable fonts.
  images/         Placeholder artwork — see IMAGE-BRIEF.md.
  brand/          Placeholder logo files.
```

### Design tokens

**All colour, type and spacing live in the `@theme` block at the top of
`src/styles/index.css`.** There is no hardcoded hex anywhere else in the project. Change
a token there and it changes everywhere.

Contrast ratios are calculated, not eyeballed, and the working is written into the token
file as a comment. Two results shape the whole system:

- **`--color-brass` measures 2.88:1 on paper — it fails as text.** It is used for
  hairlines and rules only and must never carry a word. `--color-brass-deep` (5.49:1) is
  the version that may.
- **`--color-verdigris` measures 2.86:1 on ink — it fails on dark sections.** Dark
  sections use `--color-verdigris-lift` (7.01:1).

If you add a colour, calculate it against both `--color-paper` and `--color-ink` before
using it for text.

### The Schedule Rail

The site's signature device, used in three registers:

1. **`LedgerHeading`** — the ledger row that introduces each section: `§ 02`, a mono
   label, a hairline that draws in from the left over 600ms, and a mono value on the
   right. That value is always a real datum about the section below it — a count, a
   duration, a postcode. If a section has no honest value, omit `value` and the rule runs
   to the edge. Do not invent one to fill the space.
2. **`ScheduleRail`** — the fixed schedule in the left margin at ≥1280px, listing the
   page's sections with a brass tick on the active row. Hidden below 1280px, where it
   contributes nothing to layout. The `rail-offset` utility that keeps content clear of it
   is behind the same breakpoint, so the two cannot disagree.
3. **`LedgerRow` / `ledger-card`** — mono ref column, content, brass hairline on the
   bottom edge that extends on hover.

Each page defines its own `sections` array and passes it to both `ScheduleRail` and its
`LedgerHeading`s, so the rail and the page can never list different sections.

---

## The contact form

The form validates in the browser, then posts JSON to whatever `VITE_FORM_ENDPOINT`
points at. **No key is ever hardcoded.**

Copy `.env.example` to `.env` and fill it in:

```bash
cp .env.example .env
```

**With `VITE_FORM_ENDPOINT` unset the form runs in demo mode:** it validates normally,
shows the success state, sends nothing, and says on screen that nothing was sent. That is
the state it ships in.

### Option 1 — the included serverless handler (recommended)

`api/enquiry.js` repeats every client-side check on the server, which is where validation
actually counts, and emails the enquiry on.

On Vercel it is picked up automatically. Set:

```
VITE_FORM_ENDPOINT=/api/enquiry
```

and these server-side variables in the host's dashboard (note: **no** `VITE_` prefix, so
they never reach the browser bundle):

| Variable | Purpose |
|---|---|
| `ENQUIRY_TO` | Address the enquiry is delivered to |
| `ENQUIRY_FROM` | Verified sender address |
| `RESEND_API_KEY` | Mail provider key |

On Netlify, move the file to `netlify/functions/enquiry.js` and set
`VITE_FORM_ENDPOINT=/.netlify/functions/enquiry`.

To use a different mail provider, replace the body of `sendEmail()` in `api/enquiry.js`.
Nothing else changes.

### Option 2 — a third-party form service

```
VITE_FORM_ENDPOINT=https://formspree.io/f/xxxxxxxx
```

The form posts JSON with `Accept: application/json` and treats any 2xx as success. If you
take this route, `api/enquiry.js` is unused and can be deleted — but you lose the
server-side validation with it.

---

## Deploying

```bash
npm run build
```

Everything to serve is in `dist/`.

`VITE_SITE_URL` must be set at build time to the real origin, with no trailing slash. It
is baked into canonical URLs, Open Graph tags, JSON-LD and `sitemap.xml`.

```
VITE_SITE_URL=https://www.atinapropertyservices.com
```

**No SPA rewrite rule is needed.** The build writes a real `dist/<route>/index.html` for
every route, so deep links resolve to a file. A `404.html` is included for hosts that use
one.

| Host | Setting |
|---|---|
| Vercel | Framework "Vite", build `npm run build`, output `dist`. `api/` is picked up automatically. |
| Netlify | Build `npm run build`, publish `dist`. Move `api/enquiry.js` to `netlify/functions/`. |
| Any static host | Upload `dist/`. Serverless form endpoint not available — use Option 2. |

### What the build produces

```
dist/index.html            + 18 more static route pages
dist/404.html
dist/sitemap.xml           every route, generated
dist/robots.txt
dist/og/<slug>.png         one 1200×630 share card per route, rendered at build time
dist/assets/               hashed JS and CSS
```

Each route's HTML carries its own title, description, canonical, Open Graph tags and
`LocalBusiness` JSON-LD **in the served file**, so crawlers and social scrapers get real
metadata without running JavaScript. Both the static head and the client-side head read
`src/data/seo.js`, so they cannot drift.

---

## Swapping the placeholder assets

**Images.** Every image is a placeholder SVG at the exact final pixel dimensions. See
[`IMAGE-BRIEF.md`](./IMAGE-BRIEF.md) for the slot table, art direction and stock search
terms. Keep the filename and the aspect ratio, change `.svg` to `.webp`, and update the
extension in the component. Do not stretch a placeholder to a different ratio.

**Logo.** The wordmark is drawn inline in `src/components/Wordmark.jsx` so it inherits
`currentColor` and works on both the light and dark grounds. The same monogram generates
the favicons via `scripts/generate-icons.mjs` — re-run it after changing the mark:

```bash
node scripts/generate-icons.mjs
```

**Fonts.** Newsreader, Archivo and IBM Plex Mono are self-hosted in `public/fonts/` at
unhashed paths, so they can be genuinely preloaded from `index.html`. Nothing is fetched
from Google at runtime, which is also why the cookie notice can honestly say the site
makes no third-party requests.

---

## Accessibility

Built to WCAG 2.2 AA. What that means concretely is listed on the site's own
`/accessibility` page, which also states the two places it currently falls short:
placeholder photography means the alt text describes an intended image, and no
screen-reader user has tested it yet.

The floor to maintain when editing:

- Calculate contrast before using a colour for text. Brass fails on light; verdigris
  fails on dark.
- Never remove the focus ring. It is a 2px `--color-verdigris` outline at 2px offset.
- Disclosures are `<button aria-expanded>` controlling a region, not clickable divs.
- Form inputs get a real `<label for>`. Errors are tied via `aria-describedby` and say
  what to do about the problem — never "Something went wrong".
- Wide content scrolls inside its own `overflow-x: auto` container. The page body never
  scrolls horizontally.
- Every animation is inside `prefers-reduced-motion` handling. `src/lib/motion.js`
  collapses durations to zero rather than shortening them.

---

## Notes for whoever picks this up next

- **`src/data/site.js` is verified fact.** Phone numbers, the address and the company
  number are reproduced exactly and must not be reformatted.
- **`src/data/content.js` is entirely draft.** Every export is flagged, and every claim is
  itemised in `CONTENT-TO-APPROVE.md`.
- **Nothing invents a trust signal.** No testimonials, client names, review scores,
  awards, accreditation badges, insurance figures or staff counts appear anywhere,
  including in the structured data. If you are asked to add one, get the evidence first.
- **Removing lettings** is a five-line change: delete the page and its route, its entry in
  `routes`, and the `Lettings` lines in `nav` and `footerServices`.
