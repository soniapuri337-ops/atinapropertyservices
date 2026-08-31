# ATINA Property Services — Image Brief & Asset Scaffold

## Read this first

The original `atinapropertyservices.com` site is **gone**. It ran on Squarespace and the
subscription lapsed — the domain now returns a "Squarespace – Website Expired" 404 page.
The Wayback Machine holds **one homepage capture only** (17 March 2025); no interior page
and no original image file is recoverable.

So **none of the images in this zip are the client's real photos.** Every file is a
correctly-sized placeholder SVG so the build compiles, renders at the right aspect ratio,
and shows no layout shift. Each one carries its slot reference (IMG-01 …) and pixel size.

Replace them in one of three ways, in order of preference:

1. **Client photography.** Ask Nick Cope for a phone-photo pack — blocks he manages,
   communal areas, a van, a portrait. Real beats stock every time for a local firm.
2. **Licensed stock**, using the search terms listed per slot below.
   Unsplash / Pexels for free-to-use; keep the licence note in `CREDITS.md`.
3. **Leave the placeholder** for the pitch. The scaffold is deliberately handsome enough
   to present as-is — it reads as "art direction pending", not "broken".

Swap rule: keep the **filename and aspect ratio**, change only the extension
(`.svg` → `.webp`). Update the import path in the component if the extension changes.

## Art direction (applies to every slot)

- **Season and light.** Overcast British daylight, late morning. No golden hour, no lens
  flare, no HDR. The brand is calm; the photography must be calm.
- **Colour.** Cool and desaturated — slate greys, lime render, wet brick, muted greens.
  Nothing warm-orange. If a shot is too warm, pull the temperature down before use.
- **Framing.** Architectural and square-on. Verticals genuinely vertical. Generous
  negative space at the top of wide shots so overlaid text has somewhere to sit.
- **People.** Rare and incidental. When present, working — clipboard, ladder, keys — never
  posed smiling at camera, never a stock-photo handshake, never a headset call centre.
- **Never use.** Skyscraper glass towers, American suburbs, generic "luxury interior",
  model houses on a desk, tiny wooden family figurines, magnifying glass over a contract.
- **Export.** WebP, quality 78–82. Wide shots ≤ 320 KB, portraits ≤ 220 KB.
  Provide `@1x` and `@2x` only where a slot is above the fold.

## Slots

| Ref | File | Size | Subject | Stock search terms |
|---|---|---|---|---|
| IMG-01 | `images/hero/hero-terrace-wide.svg` | 2400×1350 | Georgian / Victorian residential terrace or a small mansion block, square-on, overcast | `english terrace houses overcast`, `hertfordshire town houses`, `uk apartment block exterior` |
| IMG-02 | `images/hero/hero-terrace-portrait.svg` | 1200×1600 | Same subject, portrait crop for mobile hero | as above |
| IMG-03 | `images/home/home-doorway.svg` | 1200×1500 | Communal entrance door, intercom panel, brass numerals | `apartment building entrance door uk`, `intercom panel` |
| IMG-04 | `images/home/home-inspection.svg` | 1600×1067 | Someone with a clipboard or tablet inspecting a communal area | `property inspection clipboard`, `building survey` |
| IMG-05 | `images/services/service-block-management.svg` | 1600×1200 | Mansion block or estate frontage with communal grounds | `residential block uk`, `communal garden flats` |
| IMG-06 | `images/services/service-property-maintenance.svg` | 1600×1200 | Tools, ladder against a wall, or a tradesperson mid-task | `handyman ladder exterior wall`, `property maintenance uk` |
| IMG-07 | `images/services/service-lettings-management.svg` | 1600×1200 | Empty, freshly cleaned rental flat interior | `empty rental flat uk`, `unfurnished apartment interior` |
| IMG-08 | `images/services/block-communal-stairwell.svg` | 1600×1067 | Communal stairwell, handrail, emergency lighting | `communal stairwell apartment`, `stairwell handrail building` |
| IMG-09 | `images/services/block-compliance-file.svg` | 1200×1500 | Compliance folder, certificates, fire door sign | `fire safety certificate folder`, `fire door keep shut sign` |
| IMG-10 | `images/services/maintenance-roofline.svg` | 1600×1067 | Guttering, downpipe, roofline works | `gutter cleaning roofline`, `downpipe brick wall` |
| IMG-11 | `images/services/maintenance-decorating.svg` | 1200×1500 | Communal hallway being repainted, dust sheets | `painting hallway decorating`, `dust sheet paint roller` |
| IMG-12 | `images/services/lettings-keys.svg` | 1600×1067 | Keys on a worktop or in a door, shallow depth | `house keys door lock`, `keys handover` |
| IMG-13 | `images/about/about-portrait.svg` | 1200×1500 | **Client photo required** — director portrait, plain wall, natural light | — |
| IMG-14 | `images/about/about-hertford-street.svg` | 1600×1067 | Hertford town centre — Parliament Square, the Castle, or Fore Street | `hertford hertfordshire town`, `english market town street` |
| IMG-15–18 | `images/work/work-0{1..4}.svg` | 1400×1050 | One building per case study. **Client photo strongly preferred** — these are the credibility shots | `uk residential block exterior` |
| IMG-19 | `images/areas/areas-map.svg` | 1200×900 | Hertfordshire coverage map. Build this as real SVG, not a photo — see note below | — |
| IMG-20 | `images/texture/render-texture.svg` | 1600×1600 | Tileable lime-render / plaster texture for section backgrounds at 4–6% opacity | `lime render texture`, `plaster wall texture seamless` |
| IMG-21 | `images/og/og-default.svg` | 1200×630 | Social share card — generate in code, don't photograph | — |

### Note on IMG-19 (the map)

Do not use a screenshot of Google Maps — it is a licensing problem and it looks generic.
Draw it as an inline SVG: a simplified Hertfordshire outline in `--mist`, service towns as
small `--verdigris` dots with monospace labels, Hertford marked larger in `--brass`.
It becomes a signature graphic rather than a stock asset, and it stays crisp at any size.

## Brand assets

`brand/atina-logo-lockup.svg` and `brand/atina-monogram.svg` are **placeholders**, not the
client's real logo — the original was never recovered. Treat the wordmark as a working
stand-in: correct name, correct proportions, safe to present. If the client supplies the
real mark, drop it in at the same dimensions. If they don't, the monogram (an A drawn as a
gable with a verdigris tie-bar) is a defensible identity concept in its own right and can
be offered as part of the pitch.

Still needed and not in this zip: `favicon.ico`, `apple-touch-icon.png` (180×180),
`icon-192.png`, `icon-512.png`. Generate these from the monogram during the build.
