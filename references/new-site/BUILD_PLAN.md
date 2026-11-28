# Redesign Build Plan — Governlia Structure -> Autocratic Management Services

All phases follow `.agents/rules/project-guardrails.md` (`STACK LOCK`: React 18 + Vite 6 + Tailwind 3.4 + `lucide-react`; `COMPANY_INFO` & section data in `src/data/companyData.js`; `DESIGN_ONLY` — zero third-party text, logos, or images).

---

## 1. Section-by-Section Mapping Table

| Ref # | Reference Section | Strategy | Target File(s) | `src/data/companyData.js` Fields | Notes / Gap Check |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 0 | `main-header` (Top utility bar + main nav + sticky bar + mobile drawer) | **REWORK** | `src/components/Header.jsx`, `src/components/Logo.jsx` | `COMPANY_INFO.shortName`, `COMPANY_INFO.cin`, `COMPANY_INFO.roc`, `COMPANY_INFO.contact.officialEmail`, `COMPANY_INFO.contact.workingHours` | Top bar shows verified corporate ticker (CIN, ROC, official email — **never** placeholder phones). Main nav holds Logo, anchor/hash links, Theme toggle (light/dark), and "Assign Mandate" CTA opening `CaseTriageModal`. |
| 1 | `banner-section` (Full-bleed slider + dual CTAs) | **REWORK** (Batch A) | `src/components/Hero.jsx` | `COMPANY_INFO.tagline`, `SERVICES` (slice / hero slides) | Rework existing 4-slide `Hero.jsx` to match Governlia's full-bleed dark-scrimmed `min-h-[600px..760px]` slider, `0px` square buttons (primary accent + white secondary), and left-aligned typography. Respect `prefers-reduced-motion`. |
| 2 | `about-section` (Watermarked title + 5/7 text/bullets + 3-photo collage) | **NEW** (Batch B) | `src/components/AboutSection.jsx` | `COMPANY_INFO.name`, `incorporationDate`, `yearsInOperation`, `groupExperienceYears`, `sisterConcern`, `authorizedCapital`, `paidUpCapital`, `annualRevenueScale`, `contact.officialEmail` | Feeds verified corporate heritage (`Est. Nov 15, 2018`, `ERE Management Services Pvt. Ltd. (Est. 2010)`), 4 bullet pillars, and 3 existing `public/images/` photos (`ams-about-consultation.webp`, `ams-corporate-trust.webp`, `ams-slide-command.webp`). |
| 3 | `funfacts-section` (Dark architectural band + 3/4 metric rings) | **REWORK** (Batch A / folded into Hero first-fold or standalone strip) | `src/components/Hero.jsx` or `src/components/MetricsBand.jsx` | `KEY_METRICS` | Replaces existing Hero 4-card grid with the reference dark photo-scrimmed circular-icon metrics strip (`7+` Yrs, `15+` Yrs Group Heritage, `75` UP Districts, `₹93.4L` FY25 Scale, `24-48h` TAT). Note: `120+ Vetted Investigators` in current `Hero.jsx` vs `KEY_METRICS` in `companyData.js` — standardize from `companyData.js`. |
| 4 | `city-program-section` (3 staggered notched cards) | **REWORK** (Batch B) | `src/components/Services.jsx` | `INVESTIGATION_PROCESS` (first 3 stages or lifecycle stages) | Maps directly to our 3-stage lifecycle (`Triage & Scene Response`, `Forensic Audit & Scrutiny`, `Court-Defensible Dossier`) using Governlia's staggered white notched card aesthetic + dark square `→` action button. |
| 5 | `mayor-message-section` (5/7 portrait + leadership message + signature) | **NEW** (Batch B — **Data Gap**) | `src/components/LeadershipSection.jsx` | `COMPANY_INFO.directors` (`Radhey Shyam Pandey`, `Shubhani Pandey`) | We have director names, roles, and bios in `companyData.js`, **but no portrait photos, signature graphic, or direct MD quote**. Requires client sign-off/assets or omit portrait in favour of a structured two-director institutional card layout. |
| 6 | `projects-section` (4-col full-bleed photo tiles) | **REWORK** (Batch B) | `src/components/RegionalHubs.jsx` or inside `Services.jsx` | `UP_REGIONS` (4 hubs: Central UP, Western UP, Eastern UP, Bundelkhand) + `ALL_75_DISTRICTS` | Maps cleanly to Autocratic's **4 UP Regional Hubs** (`Central UP`, `Western UP`, `Eastern UP`, `Bundelkhand & Southern UP`) with TAT & district counts and optional hash link to full 75-district view. |
| 7 | `services-section` (Watermarked title + 3x2 / 3x3 icon card grid) | **REWORK** (Batch B) | `src/components/Services.jsx` | `SERVICES` (5 verticals + MACT Tribunal / Field Dossier card for 6-card balanced 3x2 grid) | Replaces current inline `VERTICAL_SERVICES` carousel with Governlia's crisp white card grid (left muted icon well, title, excerpt, deliverables preview / modal trigger, bottom accent line). |
| 8 | `highlights-section` (Interactive 7/5 highlight showcase with thumbnails) | **REWORK** (Batch B) | `src/components/TrackRecord.jsx` | `SAMPLE_CASE_STUDIES` + `INVESTIGATION_PROCESS` | Maps Governlia's interactive thumbnail-driven showcase (`highlights-section`) to our real `SAMPLE_CASE_STUDIES` (`Motor OD`, `Theft Verification`, `Health & Hospital Audit`), reusing `ams-slide-*.webp` & `ams-service-fraud.webp`. |
| 9 | `events-section` (3 staggered photo cards with blue badge) | **OMIT OR ADAPT** (**Data Gap**) | `src/components/TrackRecord.jsx` (merged) or omitted | None | Autocratic has no "Upcoming Events" data in `companyData.js`. Do NOT invent events (Guardrail 3). Merge case-study cards into Section 8 or skip Section 9 unless client supplies real regulatory/case bulletins. |
| 10 | `video-section` (Dark CTA banner with play trigger) | **ADAPT AS MANDATE CTA** (Batch B — **Asset Gap**) | `src/components/Contact.jsx` | `COMPANY_INFO.tagline` | No corporate video exists (`Asset Gap`). Adapt the full-width dark photographic banner as an institutional **Mandate Deployment / SOP Callout** triggering `CaseTriageModal` instead of a fake YouTube link. |
| 11 | `testimonials-section` (Quote cards carousel) | **OMIT OR HOLD** (**Data Gap**) | — | None | Guardrail 3 forbids inventing client quotes, names, or IRDAI/underwriter endorsements. **Do not render** unless client supplies verified written testimonials. |
| 12 | `contact-info-section` (Overlapping dark 4-col desk bar) | **REWORK** (Batch B) | `src/components/Contact.jsx` | `COMPANY_INFO.contact` (`officialEmail`, `workingHours`, `sundayStatus`, `operationalOffice`, `registeredOffice`) | Rework `Contact.jsx` to match Governlia's dark overlapping contact desk strip + 2-column office cards (`Operational Corporate Office` & `Registered Office`) from `contact.html`. Omit placeholder phone columns (`+91 94150 XXXXX`, `+91 522 XXXXXXX`) until supplied. |
| 13 | `news-section` (3-col article carousel) | **OMIT OR ADAPT** (**Data Gap**) | — | None | No press releases or blog posts exist in `companyData.js`. Omit so zero fake dates/articles are invented. |
| 14 | `brand-logo-section` (Horizontal partner marquee above footer) | **NEW** (Phase 7) | `src/components/PartnersMarquee.jsx` | `PARTNER_INSURERS` (to be added in Phase 7) | Matches `brand-logo-section` placement & 5-column horizontal strip with vertical hairline dividers; renders plain-text insurer names under `"Our Insurance Partners"` with `prefers-reduced-motion` support and pause-on-hover. |
| 15 | `main-footer` (3-tier dark footer + back-to-top) | **REWORK** (Phase 4) | `src/components/Footer.jsx` | `COMPANY_INFO` (CIN, ROC, incorporationDate, sisterConcern, offices, email, hours), `SERVICES` | Maps Governlia's 3-tier footer: (1) Top band: `Logo` (`plate` variant on dark `#222222`) + Mandate Dispatch quick CTA/input; (2) 4 columns: About/Heritage, Practice Verticals (`SERVICES`), Navigation/Operations, Operations Desk & Offices; (3) Legal bar with CIN & ROC + dashed circular Back-to-Top button. |
| Modal | `CaseTriageModal` (existing) | **REWORK** (Phase 8) | `src/components/CaseTriageModal.jsx` | `SERVICES`, `COMPANY_INFO.contact.officialEmail` | Fix Rules of Hooks violation (move `useState` above `if (!isOpen) return null;`), add `role="dialog"`, focus trap, Escape key close, `0px`/`2px` Governlia geometry, and honest `mailto:` mandate dispatch fallback. |

---

## 2. Existing Components -> Redesign Mapping Summary

- `src/components/Header.jsx` -> **REWORK (Phase 4)**: 2-tier Governlia header (dark `#111111` statutory bar + main nav + sticky scrolled bar + mobile drawer).
- `src/components/Hero.jsx` -> **REWORK (Phase 5, Batch A)**: Full-bleed slider + dark metric strip.
- `src/components/Services.jsx` -> **REWORK (Phase 6, Batch B)**: 3-stage lifecycle notched cards (from `INVESTIGATION_PROCESS`) + 3x2 vertical grid (from `SERVICES`).
- `src/components/TrackRecord.jsx` -> **REWORK (Phase 6, Batch B)**: Interactive split highlight showcase (`SAMPLE_CASE_STUDIES`) + 4-hub UP regional strip (`UP_REGIONS`).
- `src/components/Contact.jsx` -> **REWORK (Phase 6, Batch B)**: Dark photographic CTA & operations desk strip + 2-office address block (`operationalOffice` & `registeredOffice`) + Mandate CTA.
- `src/components/Footer.jsx` -> **REWORK (Phase 4)**: 3-tier dark `#222222` footer + floating back-to-top button.
- `src/components/CaseTriageModal.jsx` -> **REWORK (Phase 8)**: Hook fix, accessible dialog, `mailto:` submission.
- **New Components:**
  - `src/components/ui/*` (Phase 2): `Container`, `SectionHeading` (with optional faint watermark + eyebrow + `— • • • —` divider), `Button`, `Badge`, `Card`.
  - `src/components/Logo.jsx` (Phase 3): Renders `public/images/brand/autocratic-logo-*.webp` (never recoloured; white plate on dark backgrounds).
  - `src/components/AboutSection.jsx` (Phase 6, Batch B): Institutional identity + heritage + 3-photo collage.
  - `src/components/LeadershipSection.jsx` (Phase 6, Batch B): Uses `COMPANY_INFO.directors` cleanly without fabricated portraits.
  - `src/components/PartnersMarquee.jsx` (Phase 7): Plain-text partner insurers marquee above Footer.

---

## 3. Reference Sections Lacking Company Data (Needs Client Input)

1. **Leadership Portraits & Signatures (`mayor-message-section` / `about.html` Team Grid):** `COMPANY_INFO.directors` has bios for Radhey Shyam Pandey and Shubhani Pandey, but no headshots or signature images.
2. **Client Testimonials (`testimonials-section`):** Zero real insurer testimonials exist; cannot fabricate quotes or star ratings.
3. **News / Press Releases (`news-section`) & Upcoming Events (`events-section`):** Zero articles or scheduled events exist; cannot invent dates or posts.
4. **Corporate Video (`video-section`):** No YouTube/MP4 walkthrough exists.
5. **Helpline & Desk Phone Numbers (`header-top`, `contact-info-section`, `footer`):** `companyData.js` only has placeholder strings (`+91 94150 XXXXX`, `+91 522 XXXXXXX`).

---

## 4. Build Batches

- **Batch A — First Fold (Phase 5):** `Hero.jsx` (full-bleed 4-slide hero with `SLIDES` sourced from `companyData.js`, dual square CTAs, dark architectural `KEY_METRICS` strip directly below/integrated in first fold).
- **Batch B — Body Sections (Phase 6):** `AboutSection.jsx` (company overview + 3-photo collage), `Services.jsx` (3-stage `INVESTIGATION_PROCESS` notched cards + `SERVICES` 6-card grid), `TrackRecord.jsx` (interactive `SAMPLE_CASE_STUDIES` highlight switcher + 4-column `UP_REGIONS` strip + 75-district expandable index), `LeadershipSection.jsx` (`COMPANY_INFO.directors`), and `Contact.jsx` (dark desk bar + 2-office cards + mandate CTA).

---

## 5. Multi-Page Hash-Based Navigation Proposal (No Router Library)

Because `STACK LOCK` prohibits installing `react-router-dom`, multi-page Governlia views (such as full Practice Vertical details like `business-taxation.html`, full 75-District Coverage, About/Leadership deep dive, and Contact) can be supported cleanly with **zero new dependencies** using native `window.location.hash` + React state:
- **Primary Landing Page (`#/` or empty hash or section anchors `#services`, `#track-record`, `#contact`):** Renders the full single-page corporate scroll flow (maintaining all existing anchor links cleanly).
- **Optional Hash Detail Views (if requested in Phase 4/6):** Listen to `hashchange` in `App.jsx` for structured routes like `#/vertical/<id>` (e.g. `#/vertical/motor-claims`, modeled on Governlia's `business-taxation.html` sidebar + detail template) or `#/districts` (all `ALL_75_DISTRICTS` searchable matrix). Smoothly falls back to the main landing page and scrolls to `#id` when a plain section hash is clicked.

---

## 6. Batch A & Batch B Implementation Checklist

- [x] **Header (`Header.jsx`)** — Phase 4
- [x] **Footer (`Footer.jsx`)** — Phase 4
- [x] **Hero & Metrics Strip (`Hero.jsx`, Batch A)** — Phase 5
- [x] **About & Heritage (`AboutSection.jsx`, Batch B, Ref #2)** — Phase 6
- [x] **Lifecycle SOP & Practice Verticals (`Services.jsx`, Batch B, Ref #4 + #7)** — Phase 6
- [x] **Executive Leadership (`LeadershipSection.jsx`, Batch B, Ref #5)** — Phase 6
- [x] **Regional Hubs & 75 Districts (`CoverageSection.jsx`, Batch B, Ref #6)** — Phase 6
- [x] **Proven Track Record (`TrackRecord.jsx`, Batch B, Ref #8)** — Phase 6
- [x] **Mandate Banner, Operations Desk & Offices (`Contact.jsx`, Batch B, Ref #10 + #12)** — Phase 6
- [x] **Hash Practice Detail View (`useHashRoute.js` + `VerticalDetailView.jsx`, Batch B)** — Phase 6
- [x] **Case Triage Modal Tokens (`CaseTriageModal.jsx`)** — Phase 6 (hooks/a11y in Phase 8)
- [x] **Partners Marquee (`PartnersMarquee.jsx`, Ref #14)** — Phase 7
