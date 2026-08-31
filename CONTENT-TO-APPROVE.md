# Content to approve

Everything on this site is either **[VERIFIED]** or **[DRAFT]**. This document lists
every draft claim and every `{{PLACEHOLDER}}`, grouped by page, so it can be signed off
in one pass.

**Nothing in the DRAFT column is fact.** It is plausible and industry-accurate, written
so the site could be built and shown. Each line needs one of three answers: *correct as
written*, *correct it to this*, or *delete it*.

Five answers turn most of this into fact: the real logo, opening hours, the actual trade
list, whether lettings is offered at all, and two or three buildings that can be named.

---

## What is already verified — do not change

These are confirmed from Companies House, the search index of the old site, the business
Facebook page, or a directory listing. They are reproduced exactly and should not be
paraphrased or reformatted.

| Field | Value |
|---|---|
| Trading name | ATINA Property Services |
| Registered company | ATINA PROPERTY SERVICES LTD, no. 12468639 |
| Registered office | 56 Ladywood Road, Hertford, Hertfordshire, SG14 2TE |
| Landline | 01992 93 98 99 |
| Mobile | 07831 491045 |
| Bookings email | bookings@atinapropertyservices.com |
| General email | info@atinapropertyservices.com |
| Nature of business | Residents property management (SIC 98000) |
| Positioning | "over 30 years of expertise in the property sector … low management fees" |
| Coverage | "Hertford and all surrounding areas" |

These live in `src/data/site.js` and are used everywhere else by reference, so correcting
one corrects the whole site.

---

## Things deliberately NOT on the site

Each of these was left out on purpose. Adding any of them without evidence would be worse
than the gap.

| Not shown | Why |
|---|---|
| Accreditation badges (ARMA, RICS, TPO, Propertymark) | No membership verified. The section is built and commented out in `src/pages/About.jsx`. Publish it the day certificates arrive, not before. |
| Testimonials and client names | None verified. No placeholder quotes were invented. |
| Review scores, star ratings, awards | None verified. Deliberately absent from the JSON-LD too — a fabricated `aggregateRating` is a machine-readable lie. |
| Insurance figures, staff count | None verified. |
| A headline fee or price list | Not approved. The site explains the fee *structure* instead and says fees are quoted per building. |
| `priceRange` in structured data | Omitted rather than guessed. |
| Opening hours | Not known. See Contact below. |
| Years in business other than "over 30" | Only the verified positioning line is used. |

---

## Global

| Item | Status | Needs |
|---|---|---|
| Logo lockup and monogram | `[PLACEHOLDER]` | The mark is a stand-in: an A drawn as a gable with a verdigris tie-bar. Supply the real logo, or approve this one as a concept. It is drawn inline in `src/components/Wordmark.jsx` and generates the favicons. |
| All photography | `[PLACEHOLDER]` | Every image is a correctly-sized placeholder SVG. See `IMAGE-BRIEF.md` for the slot table and art direction. A phone-photo pack from real buildings beats stock. |
| Footer description | `[DRAFT]` | "Residential block and estate management, and property maintenance, in Hertford and the towns around it." |
| Lettings in the nav | `[DRAFT]` | Remove the single `Lettings` line in `nav` in `src/data/site.js` if the service is not offered. |

---

## Home — `/`

| Item | Status | Draft text / needs |
|---|---|---|
| H1 | `[DRAFT]` | "Blocks, estates and homes across Hertfordshire — looked after properly." |
| Hero sub-paragraph | Mixed | "Thirty years in the sector, low management fees" is **[VERIFIED]**. "one person who picks up the phone" is `[DRAFT]` — confirm a single named contact is accurate. |
| Hero ledger strip | `[DRAFT]` | `30+ YEARS IN PROPERTY` · `RMC / RTM` · `FIXED` fees · phone. |
| § 01 service card bullets | `[DRAFT]` | Three proofs per service, nine in total. Confirm each is something the business actually does. |
| § 02 prose, "Most people find us after a bad year…" | `[DRAFT]` | Positions the business against large agents. Confirm the framing is one Nick is happy with. |
| § 02 `FEES` — "Fixed, per unit, quoted in writing before you commit" | `[DRAFT]` | **Commercial commitment.** Confirm. |
| § 02 `CONTACT` — "One named manager. Direct line and email, not a ticket queue" | `[DRAFT]` | **Service commitment.** Confirm. |
| § 02 `REPORTING` — "Budget, expenditure and works status, issued quarterly" | `[DRAFT]` | **Service commitment.** Confirm the frequency. |
| § 02 `NOTICE` — "Leave on one month notice. No exit fee, no handover charge" | `[DRAFT]` | **Contractual commitment.** This one binds. Confirm carefully. |
| § 03 four onboarding steps | `[DRAFT]` | Includes "Free, and it is yours to keep" for the site visit and survey — confirm the survey really is free. |
| § 04 compliance table | `[DRAFT]` | Seven checks with codes, frequencies and explanatory notes. Frequencies are the standard position; confirm they match how the business actually works. |
| § 04 footnote | `[DRAFT]` | "Frequencies are the usual position and depend on the building." |
| § 05 intro line | `[VERIFIED]` basis | Derived from "Hertford and all surrounding areas". |
| § 06 case study teasers | `[PLACEHOLDER]` | Pulled from `/work`. Empty until real examples are supplied. |
| § 07 four FAQs | `[DRAFT]` | See FAQs below. |
| CTA — "written fee proposal within a week" | `[DRAFT]` | **Service commitment with a deadline in it.** Confirm one week is deliverable. |

---

## Block & Estate Management — `/block-management`

| Item | Status | Needs |
|---|---|---|
| H1 and intro | `[DRAFT]` | "Fixed fees per unit, quoted before you commit." |
| § 01 `M-01 Money` — 5 bullets | `[DRAFT]` | Includes "year-end accounts passed to an independent accountant". Confirm this happens. |
| § 01 `M-02 Compliance` — 5 bullets | `[DRAFT]` | Confirm all listed checks are actually managed. |
| § 01 `M-03 Contractors` — 5 bullets | `[DRAFT]` | Includes **"No commission retained on contractor invoices"**. Confirm — this is a hard commercial claim. |
| § 01 `M-04 The building` — 4 bullets | `[DRAFT]` | Inspection frequency is left as "agreed" rather than stated. Confirm. |
| § 01 `M-05 Insurance` — 4 bullets | `[DRAFT]` | Includes "any commission on placement disclosed in writing before it is placed". Confirm. |
| § 01 `M-06 People` — 4 bullets | `[DRAFT]` | Includes "a written response standard". Confirm one exists, or delete the line. |
| § 02 compliance table | `[DRAFT]` | Same seven checks as Home, with detail. |
| § 03 Section 20 explainer | `[DRAFT]` | The £250 and £100 thresholds and the 30-day consultation periods are the statutory position and are correct as written. The description of what ATINA does at each stage is draft. |
| § 04 Fees — four structure points | `[DRAFT]` | Fixed annual fee per unit; no contractor commission; no charge for routine correspondence. **All three are commercial commitments.** |
| § 05 Switching — four steps | `[DRAFT]` | Includes "typically inside a quarter". Confirm. |
| § 06 six FAQs | `[DRAFT]` | Includes the client-account answer citing s.42 Landlord and Tenant Act 1987 — legally correct, but confirm the business does hold client money this way. |

---

## Property Maintenance — `/property-maintenance`

| Item | Status | Needs |
|---|---|---|
| H1 and intro | `[DRAFT]` | |
| § 01 trade list — 10 trades | `[DRAFT]` | **Confirm the real trade list.** Which of these are done directly, which are subcontracted, and which are not offered at all. |
| § 02 planned vs reactive | `[DRAFT]` | Including the pull quote about a gutter being a fifty pound job and the wall a five thousand pound one. Illustrative figures — confirm or replace. |
| § 03 how a job runs — 5 steps | `[DRAFT]` | Includes "nothing starts before you have said yes to the cost". Confirm. |
| § 04 response times | `[DRAFT — HIGHEST RISK]` | `EMERGENCY` same day · `URGENT` within 48 hours · `ROUTINE` within 5 working days · `PLANNED` scheduled. **This is a published service level. Publishing one the business cannot meet is a contractual risk, not a marketing one.** The page carries a visible warning until these are confirmed. |
| § 05 five FAQs | `[DRAFT]` | |

---

## Landlord & Lettings Management — `/lettings-management`

**The entire page is `[DRAFT — confirm ATINA offers lettings at all]`.** Only property
management and maintenance are verified services.

To remove the page cleanly: delete `src/pages/LettingsManagement.jsx`, its route in
`src/App.jsx`, its entry in `routes` in `src/data/seo.js`, the `Lettings` line in `nav`
and the lettings line in `footerServices` in `src/data/site.js`.

| Item | Status | Needs |
|---|---|---|
| Whether lettings is offered | `[DRAFT]` | **Answer this first.** Everything below depends on it. |
| Three service tiers | `[DRAFT]` | Tenant find · Rent collection · Full management, with inclusion lists. |
| "Fee quoted per property" | `[DRAFT]` | Confirm no published percentage. |
| Landlord obligations table | Mixed | The six legal duties are correctly stated law. The "on full management" column — what ATINA handles — is `[DRAFT]`. |
| Five FAQs | `[DRAFT]` | Includes "tenant find is normally a one-off fee, managed services a percentage of rent". Confirm the model. |

---

## About — `/about`

| Item | Status | Needs |
|---|---|---|
| H1 "Thirty years in property. One building at a time." | `[DRAFT]` | Built on the verified 30-year positioning. |
| Lead paragraph | `[VERIFIED]` basis | Uses the verified positioning line directly. |
| `{{FOUNDER_STORY}}` | `[PLACEHOLDER]` | **Client to supply. Nothing invented in its place.** Two or three paragraphs: how the business started, what Nick did before, why he went out on his own. This is the part readers remember. |
| `{{DIRECTOR_NAME}}` | `[PLACEHOLDER]` | Deliberately not filled from Companies House. A name scraped off a filing is not the same as a person agreeing to be the face of the business. |
| `{{DIRECTOR_BIO}}` | `[PLACEHOLDER]` | Client to supply, in their own words. |
| § 01 three values | `[DRAFT]` | *Small on purpose* · *Fees you can predict* · *Records you can audit*. "We take on the number of buildings we can actually attend" is a positioning claim — confirm. |
| § 02 "one named manager holds it" | `[DRAFT]` | Confirm. |
| § 03 company block | `[VERIFIED]` | Registered name, number, office, SIC. All checkable against the public register. |
| § 04 Accreditations | `[DRAFT — withheld]` | Not rendered. No membership verified. The page says so plainly rather than leaving an empty space. |
| Director portrait IMG-13 | `[PLACEHOLDER]` | **Client photo required.** |

---

## Service Areas — `/areas` and `/areas/[town]`

| Item | Status | Needs |
|---|---|---|
| The six towns | `[DRAFT]` | Hertford, Ware, Hoddesdon, Welwyn Garden City, Hatfield, Bishop's Stortford. **Confirm the real coverage radius.** Only "Hertford and all surrounding areas" is verified. |
| "Sixteen miles is the practical edge" | `[DRAFT]` | A coverage commitment. Confirm, or give the real radius. |
| Road distances (3, 7, 9, 11, 16 miles) | `[DRAFT]` | Approximate. They drive the map scale, so correcting one moves its dot. |
| Per-town housing stock paragraphs | `[DRAFT]` | Written to be genuinely town-specific — housing stock, typical block types, what it changes for a managing agent. Factually reasonable but not locally verified. **If a town cannot carry two real paragraphs, drop the page rather than publish a generic one.** |
| Per-town notes | `[DRAFT]` | e.g. Hoddesdon "more lifts here", WGC "communal grounds are a bigger share of the budget". Confirm these match experience. |
| Coverage map | Drawn, not photographed | Simplified county silhouette, towns to scale by road mile. Not a Google Maps screenshot, so no licensing issue. |

---

## Our Work — `/work`

**Every field on this page is a `{{PLACEHOLDER}}`.** The layout is finished; the data is
deliberately empty, and the page carries both a visible notice and an HTML source comment
saying so.

| Item | Status | Needs |
|---|---|---|
| `{{BUILDING_TYPE}}` × 4 | `[PLACEHOLDER]` | e.g. "Victorian terrace conversion", "1970s low-rise block". |
| `{{TOWN}}` × 4 | `[PLACEHOLDER]` | |
| `{{UNITS}}` × 4 | `[PLACEHOLDER]` | |
| `{{YEAR_TAKEN_ON}}` × 4 | `[PLACEHOLDER]` | |
| `{{WHAT_WE_DID}}` × 4 | `[PLACEHOLDER]` | One honest sentence. |
| `{{OUTCOME}}` × 4 | `[PLACEHOLDER]` | What is different now. |
| Case study photographs IMG-15–18 | `[PLACEHOLDER]` | **Client photos strongly preferred.** These are the credibility shots. |

Two or three buildings Nick can be named against would fill this page, and this page is
the one that converts a sceptical director.

---

## FAQs — `/faqs`

All twelve answers are `[DRAFT]`. The law in them is stated correctly; what ATINA does
about it is not confirmed.

| Group | Questions | Note |
|---|---|---|
| Block management | What does a managing agent do · Who decides the service charge · What is a Section 20 notice · Out-of-hours emergencies · Inspection frequency | The Section 20 thresholds and consultation periods are correct law. |
| Maintenance | What counts as an emergency · Price before work starts · Own trades or subcontract · Leak between two flats | The lease-responsibility answer is a general position, correctly caveated. |
| Fees and switching | Contractor commission · Reserve fund and client account · Notice period · Changing agent mid-year | **All four are commercial commitments.** The commission answer and the one-month notice answer bind hardest. |

Marked up with `FAQPage` structured data, so these answers may appear directly in Google
results. That raises the cost of an inaccurate one.

---

## Contact — `/contact`

| Item | Status | Needs |
|---|---|---|
| All contact details | `[VERIFIED]` | Address, both numbers, both emails. Real `tel:` and `mailto:` links. |
| `{{OPENING_HOURS}}` | `[PLACEHOLDER]` | **Client to confirm. Not guessed** — guessing office hours is a quick way to have someone turn up to a locked door. |
| "We will come back to you within one working day" | `[DRAFT]` | A response commitment, shown on the success state. Confirm. |
| Form destination | Config | The enquiry needs to arrive somewhere. See `README.md` — set `VITE_FORM_ENDPOINT`. Until then the form validates and confirms but sends nothing, and says so. |

---

## Legal pages — `/privacy`, `/terms`, `/cookies`, `/accessibility`

All four are `[DRAFT — not legal advice]` and each carries that notice at the top of the
page. They are readable, UK GDPR-appropriate starting drafts, not a substitute for a
solicitor.

| Page | Confirm |
|---|---|
| Privacy | The retention periods (12 months for unconverted enquiries, 6 years for clients) are proposals. The lawful basis stated is legitimate interests. Confirm both, and confirm the list of processors once the form endpoint is chosen. |
| Terms | Standard website terms. Confirm the business is content with the liability wording. |
| Cookies | States that the site sets **no cookies and no third-party tracking**. This is true as built. It stops being true the moment analytics are added. |
| Accessibility | States a WCAG 2.2 AA target and openly lists two shortfalls: placeholder photography, and no screen-reader testing by a daily user. Both are honest as written. |

---

## Sign-off

| | |
|---|---|
| Reviewed by | |
| Date | |
| Items corrected | |
| Items deleted | |
