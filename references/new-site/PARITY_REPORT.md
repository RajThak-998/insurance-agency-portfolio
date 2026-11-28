# Phase 9 — Reference Parity & Acceptance Report

- **Target:** Autocratic Management Services Pvt. Ltd. (`http://localhost:4173/` preview build)
- **Reference:** Governlia (`https://html.tonatheme.com/2021/Governlia/?storefront=envato-elements`, `REFERENCE_TYPE = DESIGN_ONLY`)
- **Breakpoints Verified:** `1440x900`, `1024x768`, `768x1024`, `390x844` (Light & Dark modes; reference has Light mode only)
- **Browser Engines:** Playwright Chromium (pass; Firefox and WebKit not installed on host)

---

## 1. Homepage & Detail Section Parity Matrix

| # | Section / Component | Breakpoints (`1440`, `1024`, `768`, `390`) | Status | Parity Assessment & Differences vs Reference |
| :- | :--- | :--- | :--- | :--- |
| 0 | **Header & Mobile Drawer** (`Header.jsx`, Ref #0) | `1440` (desktop inline), `1024`–`390` (drawer toggle) | **PASS** | Matches 2-tier utility bar (`#111111`) + sticky nav collapsing below `xl:` (`1280px` vs reference `1199px`). Dropdown menu works via hover + keyboard (`ArrowDown`/`ArrowUp`/`Escape`). Drawer locks body scroll, traps focus, and restores focus. **Intentional diff:** Includes theme toggle (`Sun`/`Moon`), active `IntersectionObserver` underline, `CIN`/`ROC`/`email` instead of placeholder ticker/social icons/phone. |
| 1 | **Hero Slider** (`Hero.jsx`, Ref #1) | All 4 viewports | **PASS** | Matches full-bleed dark-scrimmed photography slider, `Arimo` left-aligned display scale (`70px` desktop), single eyebrow bar, dual `0px` buttons (`Assign Mandate` + `Explore Services`). **Intentional enhancement:** Explicit prev/pause/next + slide bars inside `<Container>` bottom strip so mobile/tablet text never overlaps slider arrows; respects `prefers-reduced-motion`. |
| 2 | **Dark Metrics Strip** (`Hero.jsx`, Ref #3) | All 4 viewports | **PASS** | Matches dark architectural texture backdrop (`#111111` scrim), circular outlined icon rings (`lucide-react`), horizontal dash labels, and tabular numeric KPIs (`120+`, `24-48h`, `₹93.4L`, `15+` plus `KEY_METRICS` trust strip). Stacks cleanly `4 -> 2 -> 1` cols without overflow. |
| 3 | **About & Heritage** (`AboutSection.jsx`, Ref #2) | All 4 viewports | **PASS** | Matches watermarked `SectionHeading` + `5/7` split: corporate overview, 4 arrowed pillars, 3 circular quick-contact icons, and right 3-photo asymmetric collage (`2 + 1`). Stacks cleanly below `lg:`. **Intentional enhancement:** Displays statutory capital cards (`Authorized`/`Paid-Up`) and uses email/office/mandate actions instead of placeholder phone links. |
| 4 | **Lifecycle SOP / Programs** (`Services.jsx`, Ref #4) | All 4 viewports | **PASS** | Matches `#F4F4F4` band, staggered 3-card grid (center elevated `-translate-y-5` at `lg:`), `STAGE` underlined label + blue dot, bottom-right dark `→` square trigger, plus clean continuation row for Stages `04–05`. Flattens cleanly at `<= 1023px`. |
| 5 | **Executive Leadership** (`LeadershipSection.jsx`, Ref #5) | All 4 viewports | **PASS (Intentional Asset Gap)** | Matches `5/7` layout with left portrait column, left-aligned `SectionHeading`, narrative bio column, and vertical stats rail (`15+`, `7+`, `75`). **Intentional diff:** Uses verified director switcher tabs (`Radhey Shyam Pandey`, `Shubhani Pandey`) and explicit placeholder frame instead of fabricating portrait photos or handwritten signatures. |
| 6 | **UP Regional Hubs & 75 Districts** (`CoverageSection.jsx`, Ref #6) | All 4 viewports | **PASS** | Matches full-width edge-to-edge 4-column dark-scrimmed photo strip (`sm:grid-cols-2 xl:grid-cols-4`) with white square action button revealing searchable all-75 UP districts index. |
| 7 | **Practice Verticals Grid** (`Services.jsx`, Ref #7) | All 4 viewports | **PASS** | Matches `3x2` white card grid on `#FFFFFF` with soft `governlia-card` shadow, inset `#F4F4F4` icon box hover highlight, bullet deliverables, bottom blue hover hairline, and `#/vertical/<id>` links. Balanced 6th dark MACT & Custom Mandate card completes `3x2` grid symmetry. |
| 8 | **Track Record Showcase** (`TrackRecord.jsx`, Ref #8) | All 4 viewports | **PASS** | Matches `#F4F4F4` `7/5` split with left-aligned `SectionHeading`, active case breakdown, `0px` CTA button, 3 thumbnail selector tiles, prev/pause/next square buttons, and large right feature photo. Stacks vertically cleanly on tablet/mobile. |
| 9 | **Omitted Reference Sections** (Ref #9 Events, #11 Testimonials, #13 News) | — | **INTENTIONAL** | Omitted per Project Guardrail #3 because no verified event bulletins, client quotes, or news articles exist in `companyData.js`. |
| 10 | **Mandate Banner + Desk + Offices** (`Contact.jsx`, Ref #10 + #12) | All 4 viewports | **PASS** | Adapts full-width dark photo banner (`video-section`) as Mandate Deployment CTA banner bridging directly into overlapping negative-margin dark operations desk card (`Official Mandate Email`, `Corporate Hours`, `Emergency Response`) and 2-column Lucknow offices grid (`Operational Corporate Office` & `Registered Office`). Omits unverified placeholder phone column. |
| 11 | **Partners Marquee** (`PartnersMarquee.jsx`, Ref #14) | All 4 viewports + `2560px` | **PASS** | Positioned on white/canvas-dark directly above `Footer`. Adapted from discrete logo carousel to pure-CSS `-50%` continuous text-only marquee (`Our Insurance Partners`) with `◆` separators, edge fades, hover/focus pause, `2x` half-width padding for `2560px`, and `prefers-reduced-motion` static wrapped fallback. |
| 12 | **Footer** (`Footer.jsx`, Ref #15) | All 4 viewports | **PASS** | Matches `#222222` 3-tier footer: (1) Top bar with white-plated `<Logo variant="footer" onDark />` + desk CTAs, (2) 4-column body (`About Us`, `Practice Verticals`, `Quick Links`, `Contact Us`), (3) Bottom legal bar with dynamic year, `CIN`/`ROC`, and dashed circular Back-to-Top button. |
| 13 | **Hash Vertical Detail View** (`VerticalDetailView.jsx`, Ref #6 subpage) | All 4 viewports | **PASS** | Matches Governlia `business-taxation.html` pattern: dark banner H1 + breadcrumb, sticky-sidebar all-verticals navigation + dark Mandate Desk card, and 2/3 protocol deliverables detail + Prev/Next links without adding a router library. |
| 14 | **Triage Modal Dialog** (`CaseTriageModal.jsx`) | `1440`, `768`, `390` | **PASS** | Full ARIA dialog (`role="dialog"`, `aria-modal`, `aria-labelledby`, focus trap, Escape/backdrop close, body scroll lock, focus restoration) and honest interim `mailto:` dispatch workflow. |

---

## 2. Issues Found During Phase 9 & Fixed

1. **MINOR — Sticky-header anchor clearance (`scroll-mt-24` vs ~115px sticky header):**
   - Scrolling directly to `#about`, `#services`, `#leadership`, `#coverage`, `#track-record`, or `#contact` left ~20–25px of section top margin underneath the fixed/sticky two-tier header (`hdrBottom ≈ 114–120px`).
   - **Fix applied:** Updated anchor sections from `scroll-mt-24` (`96px`) to `scroll-mt-36` (`144px`).
   - **Re-test result (`1440x900` preview):** Verified via Playwright that clicking all 5 primary anchor links (`About`, `Services`, `Coverage`, `Track Record`, `Contact`) kept every section top strictly below the sticky header bottom (`hdrBottom: 118`, all `cleared: true`).
2. **Dark Mode Coverage (`Light` + `Dark` parity):**
   - Governlia lacks dark mode; ours provides full `dark:` parity (`#111111` canvas, `#1A1D22` subtle sections, `#181B20` cards, `#5AA3F8` `primary-on-dark` WCAG AA typography, automatic `<Logo />` white plate).

---

## 3. Functional, Keyboard & Cross-Browser Verification Summary

- **Overflow checks (`scrollWidth <= innerWidth`):** `PASS` across `1440x900` (`1434<=1440`), `1024x768` (`1018<=1024`), `768x1024` (`762<=768`), and `390x844` (`384<=390`) in both Light and Dark mode.
- **Navigation, Hash Routes & Theme Persistence:** All section anchors work; `Services` dropdown routes to `#/vertical/<slug>` and returns to homepage via `Home` breadcrumb; Light/Dark theme persists cleanly across `page.reload()` via `ams_theme`.
- **CTAs & Modal Flow:** Header, Hero, Services, TrackRecord, Contact, and Footer CTAs all open `CaseTriageModal`; empty form submission is blocked by HTML5 `required` validation; valid submit opens prefilled `mailto:` draft containing claim reference; Footer `Back to top` smoothly returns `window.scrollY` to `0`.
- **Carousels, Marquee & Mobile Drawer:** Hero & TrackRecord carousels advance/reverse via arrows, tabs, and keyboard `Enter` and toggle `aria-pressed` pause; PartnersMarquee pauses on hover/focus and switches to static wrapped row under `prefers-reduced-motion: reduce`; Mobile drawer opens, expands `Services` accordion, and closes cleanly on `Escape`.
- **Keyboard-only Tab Sweep:** Verified `28` consecutive `Tab` stops across header, skip link, controls, and hero CTAs with **0** invisible focus outlines (`invisibleFocusCount: 0`) and **0** traps.
- **Console Health:** **0** console errors, **0** console warnings, and **0** page errors on the final preview build (`npm run build` -> `npm run preview -- --port 4173`).
