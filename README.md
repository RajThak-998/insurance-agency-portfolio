# Autocratic Management Services Private Limited - Corporate Website

Institutional B2B Portfolio Website for **Autocratic Management Services Private Limited**, premier insurance investigation, claims verification, and anti-fraud risk management firm based in Aliganj, Lucknow, Uttar Pradesh.

## Quick Start

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Build production bundle
npm run build

# Preview production build
npm run preview
```

## Structure

```text
.
├── .agents/
│   ├── mcp_config.json                 # MCP servers: playwright, shadcn (do NOT install shadcn components)
│   ├── rules/
│   │   ├── frontend-anti-slop.md       # Auto-applies to UI files; forces DESIGN.md read + Playwright check
│   │   └── project-guardrails.md       # Permanent project guardrails (always_on)
│   └── skills/
│       └── frontend-design/
│           └── SKILL.md                # Frontend design & verification SOP
├── public/
│   ├── apple-touch-icon.png            # 180x180 iOS touch icon (copied from brand/)
│   ├── favicon-192.png                 # 192x192 PNG favicon (copied from brand/)
│   ├── favicon-32.png                  # 32x32 PNG favicon (copied from brand/)
│   ├── favicon.ico                     # Multi-size ICO favicon (copied from brand/)
│   ├── robots.txt                      # Search crawler directives + placeholder sitemap URL
│   ├── sitemap.xml                     # Placeholder domain sitemap covering home + 5 vertical hash routes
│   └── images/
│       ├── brand/                      # Source logo master/web PNG+WEBP and favicon set (12 files)
│       └── ams-*.webp                  # 18 photography WebP files (all 18 actively referenced in src/)
├── references/
│   ├── new-site/
│   │   ├── screens/                    # Viewport (1440/1024/768/390) & per-section screenshots (162 files)
│   │   ├── ANALYSIS.md                 # Reference computed tokens, section inventory & marquee specs
│   │   ├── ASSETS.md                   # Reference media inventory & local substitution map
│   │   ├── BUILD_PLAN.md               # Section-to-component mapping, Batch A/B split & hash nav plan
│   │   ├── PARITY_REPORT.md            # Phase 9 section-by-section parity & QA sign-off report
│   │   ├── SOURCE.md                   # Reference website URL and REFERENCE_TYPE (DESIGN_ONLY)
│   │   └── inspected-data.json         # Computed style extraction matching references/inspected-data.json
│   ├── screens/
│   │   ├── phase-2/                    # Phase 2 light/dark verification screenshots (6 files)
│   │   ├── phase-3/                    # Phase 3 logo/header/footer verification screenshots (22 files)
│   │   ├── phase-4/                    # Phase 4 header/footer/dropdown/drawer screenshots (14 files)
│   │   ├── phase-5/                    # Phase 5 hero & first-fold verification screenshots (16 files)
│   │   ├── phase-6/                    # Phase 6 full-page, section, modal & hash-route screenshots (14 files)
│   │   ├── phase-7/                    # Phase 7 marquee verification screenshots (9 files)
│   │   ├── phase-8/                    # Phase 8 a11y, modal dialog & viewport screenshots (8 files)
│   │   └── phase-9/                    # Phase 9 final parity, anchor & cross-viewport screenshots (17 files)
│   ├── charterhouse-hero.png           # Baseline / early research screenshots (kept as reference archive)
│   ├── controlrisks-hero-1440.png
│   ├── hero-desktop-dark.png
│   ├── hero-desktop-light.png
│   ├── hero-mobile-dark.png
│   ├── hero-mobile-drawer.png
│   ├── hero-mobile-light.png
│   ├── hero-sector-interactive.png
│   ├── inspected-data.json             # Computed styles of earlier references (Kroll, Control Risks)
│   ├── kroll-controlrisks-hero.md      # Notes from earlier hero research
│   └── kroll-hero-1440.png
├── src/
│   ├── components/
│   │   ├── ui/                         # Shared primitives (Badge, Button, Container, SectionHeading, index)
│   │   ├── AboutSection.jsx            # Rebuilt About & Heritage section + 3-photo collage
│   │   ├── Contact.jsx                 # Dark mandate banner, 3-col operations desk & 2 Lucknow offices
│   │   ├── CoverageSection.jsx         # 4-col UP regional hubs strip + searchable 75-district index
│   │   ├── Footer.jsx                  # Rebuilt 3-tier dark footer, offices, statutory bar & back-to-top
│   │   ├── Header.jsx                  # Rebuilt 2-tier utility/sticky nav, dropdown, drawer & theme toggle
│   │   ├── Hero.jsx                    # Rebuilt full-bleed slider + dark metrics & statutory trust strip
│   │   ├── LeadershipSection.jsx       # Executive leadership profile switcher + placeholder portrait slot
│   │   ├── Logo.jsx                    # Responsive WebP/PNG logo with automatic dark-mode white plate
│   │   ├── PartnersMarquee.jsx         # Continuous CSS partner-names marquee above Footer (pause & reduced-motion)
│   │   ├── Services.jsx                # 5-stage SOP lifecycle cards + 3x2 practice verticals grid
│   │   ├── TrackRecord.jsx             # Interactive 7/5 case-study highlight switcher
│   │   └── VerticalDetailView.jsx      # Hash-routed practice vertical protocol detail view
│   ├── context/
│   │   └── ThemeContext.jsx            # light/dark state, localStorage key "ams_theme", "dark" class on <html>
│   ├── data/
│   │   └── companyData.js              # Single source of truth for company facts, nav, footer & section content
│   ├── hooks/
│   │   └── useHashRoute.js             # Minimal hash-route hook (#/vertical/<id>) without external router
│   ├── App.jsx                         # Root layout, skip-link & hash router (#/vertical/<id>)
│   ├── index.css                       # Tailwind layers, base tokens, .container-page, scrollbar, glass header
│   └── main.jsx                        # React 18 root mount
├── .gitignore
├── DESIGN.md                           # Governlia-derived institutional visual design specification
├── README.md                           # Project guide, structure, phase tracker, changelog, known issues, roadmap
├── REVIEW_AND_NEXT_STEPS.md            # Historical document, superseded by README.md
├── index.html                          # Fonts, SEO/OG/JSON-LD meta tags, zero-FOUC theme script
├── package-lock.json
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```



PART B — New sections (paste at the bottom of README.md)
AI Agent Guide (read this first)

If you are an AI coding agent working in this repository, read this whole section before changing anything.

What this project is. Corporate website for Autocratic Management Services Pvt. Ltd., an insurance claims-investigation, verification and anti-fraud firm in Aliganj, Lucknow (Uttar Pradesh, India). Audience: insurers, TPAs and corporate underwriters. Tone: institutional, precise, trustworthy. No startup or SaaS tone.

Locked stack (do not change). React 18.3, Vite 6, Tailwind CSS 3.4 with darkMode: 'class', lucide-react, PostCSS + autoprefixer. Plain .jsx, function components and hooks. Do not add runtime dependencies: no router, no UI kit, no animation library, no CSS-in-JS, no TypeScript. If something looks impossible without a new package, stop and ask the owner.

Authority order when documents disagree

The owner's latest instruction in chat.
.agents/rules/project-guardrails.md
DESIGN.md (the design system; rewritten in Phase 2)
references/new-site/ANALYSIS.md and BUILD_PLAN.md (the reference website for the redesign)
This README
REVIEW_AND_NEXT_STEPS.md is historical. Ignore it.

Where things live

Need	Location
Company facts, addresses, CIN, email, hours	src/data/companyData.js (COMPANY_INFO)
Section copy and lists	src/data/companyData.js (during the redesign all hard-coded arrays move here)
Partner insurer names (marquee)	src/data/companyData.js (PARTNER_INSURERS, added in Phase 7)
Theme logic	src/context/ThemeContext.jsx
Design tokens	tailwind.config.js + DESIGN.md
Logo files	public/images/brand/, rendered only through src/components/Logo.jsx
Reference website analysis	references/new-site/

Commands

bash
npm install        # once
npm run dev        # http://localhost:5173
npm run build      # must pass before any task is "done"
npm run preview

Non-negotiable conventions

Never invent facts: numbers, certifications, partners, phone numbers, addresses. Unknown values stay as TODO(client) comments and are not rendered.
The reference website is a source of structure and visual language. If references/new-site/SOURCE.md says DESIGN_ONLY, never copy its text, logos or images, and never hotlink its assets.
Never recolour, invert, filter or crop the company logo. On dark surfaces it sits on a white plate (handled inside Logo.jsx).
Existing files use CRLF line endings. Preserve them and make focused edits instead of reformatting files.
Every interactive element needs hover, focus-visible and keyboard behaviour. Respect prefers-reduced-motion for all carousels and the marquee.
Verify visually with the Playwright MCP at 1440x900, 768x1024 and 390x844 in light and dark mode. Screenshots go to references/screens/phase-<N>/.
The ams_theme localStorage key and the dark class on <html> are used by an inline script in index.html to prevent a theme flash. Do not rename them.

How to finish any task

npm run build passes, no new console errors.
Tick the phase in the Phase Tracker (below) and add a dated Changelog entry: what changed, files touched, decisions, open issues.
Update Known Issues and Open Questions if they changed.
Report to the owner and stop. Do not start the next phase on your own.
Project Status

Last updated: 2026-11-28

What exists today (baseline, before the redesign)

A working single-page site: Header, Hero (slider + metrics), Services (carousel + lifecycle stepper), TrackRecord (carousel), Contact (CTA strip), Footer, and a triage-form modal.
Light and dark mode with a persisted toggle.
Visual style: deep emerald #0F3D30 with orange #EA580C accents, loosely modelled on charterhouse.com. Fonts: Plus Jakarta Sans + JetBrains Mono.
Company data is complete except phone numbers. Six content exports in companyData.js (plus COMPANY_INFO.directors) are written but not yet used by any component.

What has been prepared for the redesign

Company logo upscaled from 1102x123 px to a 3372x528 px master (white and transparent), with 640/1280 px web versions and a favicon set cut from the swoosh mark. Delivered as autocratic-logo-pack.zip. To be added to public/images/brand/ before Phase 3.
A 10-phase prompt playbook (ANTIGRAVITY_PROMPTS.md) for rebuilding the site to match a new reference website, in the same stack.
Partner insurers for the end-of-page marquee decided: ICICI Lombard, Acko, Magma HDI, Reliance General, TATA AIG, Universal Sompo (names to be confirmed, see Open Questions).

What is NOT done yet

Global chrome (Phase 4), Hero/First Fold (Phase 5, Batch A), all remaining homepage sections + hash detail view (Phase 6, Batch B), Partners Marquee (Phase 7), Cleanup/A11y/SEO (Phase 8), and Final Parity/QA Acceptance (Phase 9) are complete. Only client-supplied pre-launch inputs remain (see `Open Questions / Needs From Client` and `Roadmap / Next Steps`).
Redesign Plan & Phase Tracker

Goal: rebuild the site to match the structure, look and behaviour of the reference website (references/new-site/SOURCE.md), in the existing stack, with Autocratic's own data and logo, and add a partner-names marquee at the end of the page.

#	Phase	Output	Status
0	Onboarding, audit, guardrails	project-guardrails.md, corrected README structure, Known Issues	[x]
1	Reference website deep analysis	references/new-site/* (ANALYSIS, BUILD_PLAN, ASSETS, screenshots)	[x]
2	Design system foundation	Tailwind tokens, fonts, base CSS, ui/ primitives, new DESIGN.md and rule	[x]
3	Logo and brand assets	Logo.jsx, favicons, meta tags, logo palette	[x]
4	Header, navigation, footer	Rebuilt global chrome, accessible menus	[x]
5	Hero and first fold	Hero rebuilt, stats/trust bar	[x]
6	Remaining sections	Services, TrackRecord, Contact and any new sections	[x]
7	Partners marquee	PartnersMarquee.jsx, PARTNER_INSURERS data	[x]
8	Cleanup, a11y, SEO, performance	Data layer cleanup, tokens only, accessible modal, SEO files	[x]
9	Final QA and handoff	PARITY_REPORT, final README, roadmap	[x]

Legend: [ ] not started, [~] in progress, [x] done and verified.

Changelog

Newest first. Agents: add one entry per phase or per meaningful change, using this template.

### YYYY-MM-DD — Phase N: <title>
- Changed: <what>
- Files: <paths>
- Decisions: <why, trade-offs>
- Open issues: <anything left>

### 2026-11-28 — Post-Phase 9: Remove Assign Mandate & Case Triage UI
- Changed: Removed all "Assign Mandate" buttons, modal triggers (`onOpenTriageModal`), and `CaseTriageModal.jsx` across `App.jsx`, `Header.jsx`, `Hero.jsx`, `AboutSection.jsx`, `Services.jsx`, `CoverageSection.jsx`, `TrackRecord.jsx`, `Contact.jsx`, `Footer.jsx`, `VerticalDetailView.jsx`, and `companyData.js`. Removed the 6th "MACT Defense & Custom Mandate Allocation / Initiate Case Triage" card from `Services.jsx`. Replaced modal triggers with direct section links (`#services`, `#contact`) and direct `mailto:` operations desk actions while rendering the 75-district tiles as read-only items. Rebuilt (`npm run build`: `dist/index.html` 5.06 kB / gzip 1.70 kB; CSS 45.93 kB / gzip 8.16 kB; JS 255.71 kB / gzip 70.70 kB) and verified via Playwright at `1440x900`, `768x1024`, and `390x844` (light & dark) with zero console errors/warnings, zero horizontal overflow, and zero leftover "Assign Mandate" or "Initiate Case Triage" elements.
- Files: `src/App.jsx`, `src/data/companyData.js`, `src/components/Header.jsx`, `src/components/Hero.jsx`, `src/components/AboutSection.jsx`, `src/components/Services.jsx`, `src/components/CoverageSection.jsx`, `src/components/TrackRecord.jsx`, `src/components/Contact.jsx`, `src/components/Footer.jsx`, `src/components/VerticalDetailView.jsx`, `references/screens/phase-9/cleanup-*.png`, `README.md`. **Deleted:** `src/components/CaseTriageModal.jsx`.
- Decisions: Replaced removed modal triggers with direct `#contact` / `#services` navigation and `mailto:radheyrspandey9@rediffmail.com` links so zero dead buttons remain and the dark `#contact` banner / footer desk / vertical sidebar remain functional.
- Open issues: Remaining items in `Open Questions / Needs From Client` (#2–#6, #8–#10).

### 2026-11-28 — Phase 9: Final QA and handoff
- Changed: Executed full parity audit across all sections vs Governlia at `1440x900`, `1024x768`, `768x1024`, and `390x844` (light & dark modes) and authored `references/new-site/PARITY_REPORT.md`. Fixed one MINOR finding uncovered during visual inspection: increased section anchor offset from `scroll-mt-24` to `scroll-mt-36` across `AboutSection.jsx`, `Services.jsx`, `LeadershipSection.jsx`, `CoverageSection.jsx`, `TrackRecord.jsx`, and `Contact.jsx` so anchor navigation clears the sticky two-tier header. Rebuilt (`npm run build`: `dist/index.html` 5.06 kB / gzip 1.70 kB; `dist/assets/index-DAiKF4Up.css` 47.24 kB / gzip 8.33 kB; `dist/assets/index--7Fzd2A6.js` 268.89 kB / gzip 73.52 kB) and re-verified on `npm run preview -- --port 4173` via Playwright Chromium across all interactive flows (anchors, hash detail routes, theme reload persistence, all CTAs opening `CaseTriageModal`, validation + `mailto:` flow, carousels, marquee pause/reduced-motion, mobile drawer, Back-to-top scroll, and 28-step keyboard-only Tab sweep) with **0** console errors, **0** warnings, and **0** invisible focus rings. Updated `README.md` (`Structure`, Phase Tracker, Known Issues, Open Questions, and `Roadmap / Next Steps`).
- Files: `src/components/AboutSection.jsx`, `src/components/Services.jsx`, `src/components/LeadershipSection.jsx`, `src/components/CoverageSection.jsx`, `src/components/TrackRecord.jsx`, `src/components/Contact.jsx`, `references/new-site/PARITY_REPORT.md`, `references/screens/phase-9/*`, `README.md`
- Decisions: Verified in Playwright Chromium; skipped Firefox and WebKit (not installed on host) and earlier skipped `npx lighthouse` (not installed locally; download stalled >60s). Documented all client-supplied launch dependencies in `Open Questions` and `Roadmap / Next Steps`.
- Open issues: Awaiting client inputs listed under `Open Questions / Needs From Client` (#2–#10) before production DNS launch.

### 2026-11-28 — Phase 8: Cleanup, a11y, SEO, and performance
- Changed:
  - **Data centralization:** Moved all remaining inline component arrays/image maps (`INSTITUTIONAL_PILLARS`, `ABOUT_GALLERY`, `UP_REGIONS[*].image`, `SERVICES[*].image`, `SAMPLE_CASE_STUDIES[*].thumbImage/featureImage`, `INVESTIGATION_PROCESS[*].iconName`, `HERO_SLIDES[*].width/height`) into `src/data/companyData.js`. Hardcoded content arrays in components: **4 -> 0**; `companyData.js` exports unused: **0** (`15/15` actively consumed).
  - **Token & Tailwind cleanup:** Replaced arbitrary hex gradient in `Hero.jsx` (`from-[#111111]/95...`) with `from-surface-topbar/95...` and deleted legacy `brand`, `accent`, legacy `surface` (`light`, `border`, `dark*`), and legacy `boxShadow` (`subtle`, `card`, `card-dark`, `modal`) keys from `tailwind.config.js`. Arbitrary hex values in `src/components/`: **1 -> 0**. Added WCAG AA verified primary tokens (`primary: '#1D6EC9'` [`5.09:1` on white], `primary-on-dark: '#5AA3F8'` [`6.08:1`–`7.22:1` on dark surfaces]) and upgraded `ink.subtle` (`#6A707C`) / `ink.subtle-dark` (`#8B93A1`).
  - **CaseTriageModal dialog & honest mailto:** Moved `if (!isOpen) return null;` below all React hooks; added `role="dialog"`, `aria-modal="true"`, `aria-labelledby="triage-modal-title"`, focus trap, `Escape` & backdrop close, body scroll lock, focus restoration, explicit `htmlFor`/`id` labels, and an honest prefilled `mailto:` draft to `COMPANY_INFO.contact.officialEmail` with `"Investigation Request Ready to Send by Email"` confirmation text.
  - **Image audit & cleanup:** Verified all 18 remaining WebP photos in `public/images/` are actively referenced (`100%`) and added explicit `width`, `height`, `alt`, `loading="lazy"`, and `decoding="async"` on non-hero `<img>` tags (`Header` `<Logo />` eager, `Footer` `<Logo loading="lazy" />`). **Deleted:** `public/images/ams-hero-bg.jpg` (superseded by `ams-hero-bg.webp`) and `public/images/ams-stage-triage.webp` (unreferenced after Phase 6 rebuild). Retained `public/images/brand/` archive masters (`autocratic-logo-master-4x-*.png`, `favicon-512.png`, `logo-mark-512-transparent.png`) as source brand assets.
  - **SEO & Accessibility:** Added `<a href="#main-content">Skip to main content</a>` in `App.jsx`, fixed `LeadershipSection` portrait `<h3 -> p>` and `CoverageSection` `<h2 class="sr-only">` so `h1Count = 1` and heading skips `= 0`. Added canonical placeholder, Open Graph + Twitter card meta tags, JSON-LD `Organization` schema (without phone numbers), `public/robots.txt`, and `public/sitemap.xml` (using `https://example.com/` with `TODO(client)` comments).
  - **Build & verification:** `npm run build` exited 0 (`dist/index.html` 5.06 kB / gzip 1.70 kB; CSS 47.27 kB / gzip 8.33 kB; JS 268.89 kB / gzip 73.52 kB — before CSS 44.93 kB / JS 264.26 kB, zero unused code/imports/console logs). Verified with Playwright MCP (`1440x900`, `768x1024`, `390x844` light & dark, dialog trap/Escape/backdrop/mailto, skip-link, zero console errors/warnings). Skipped `npx lighthouse` because `lighthouse` is not locally installed and `npx -y lighthouse` download stalled >60s.
- Files: `src/data/companyData.js`, `tailwind.config.js`, `src/index.css`, `DESIGN.md`, `index.html`, `public/robots.txt`, `public/sitemap.xml`, `src/App.jsx`, `src/components/CaseTriageModal.jsx`, `src/components/Hero.jsx`, `src/components/AboutSection.jsx`, `src/components/Services.jsx`, `src/components/LeadershipSection.jsx`, `src/components/CoverageSection.jsx`, `src/components/TrackRecord.jsx`, `src/components/VerticalDetailView.jsx`, `src/components/Contact.jsx`, `src/components/Header.jsx`, `src/components/Footer.jsx`, `src/components/Logo.jsx`, `src/components/ui/SectionHeading.jsx`, `references/screens/phase-8/*`, `README.md`. **Deleted:** `public/images/ams-hero-bg.jpg`, `public/images/ams-stage-triage.webp`.
- Decisions: Adjusted `primary` (`#2982E5` -> `#1D6EC9`) and introduced `primary-on-dark` (`#5AA3F8`) so button labels and body eyebrows clear WCAG AA (`4.5:1`) in both themes without altering the cobalt brand hue. Kept `public/images/brand/` archive masters untouched while deleting unreferenced scene/JPEG leftovers.
- Open issues: Awaiting client decisions for live domain URL (`canonical`/`sitemap.xml`/`robots.txt`), custom `1200x630` OG banner image, and backend choice for `CaseTriageModal` (`mailto:` interim active; options: Formspree, EmailJS, or custom API).

### 2026-11-28 — Phase 7: Partners marquee
- Changed: Added `PARTNER_INSURERS` (with `// TODO(client)` legal display name confirmation comment) to `src/data/companyData.js`. Extended `tailwind.config.js` with pure-CSS `marquee` keyframes (`translateX(0)` to `translateX(-50%)`) and a `40s linear infinite` animation utility. Created `src/components/PartnersMarquee.jsx` and placed it at the end of `<main>` directly above `<Footer />` in `src/App.jsx`. Rendered plain-text insurer names separated by `◆` dividers under the heading "Our Insurance Partners" without unverified claims (`empanelled`, `authorised`, `official`), repeated 2x inside each loop half for seamless 2560px coverage, with subtle edge fade gradients, hover/focus pause (`tabIndex={0}`), and `prefers-reduced-motion: reduce` fallback to a static wrapped row of the 6 unique partners. Verified `npm run build` and Playwright MCP at `2560x900`, `1440x900`, `768x1024`, and `390x844` (light & dark, hover/focus pause, and reduced motion) with zero console errors and zero horizontal overflow.
- Files: `src/data/companyData.js`, `tailwind.config.js`, `src/components/PartnersMarquee.jsx`, `src/App.jsx`, `references/new-site/BUILD_PLAN.md`, `references/screens/phase-7/*`, `README.md`
- Decisions: Placed `<PartnersMarquee />` at the end of `<main>` right above `<Footer />` so partner trust context remains consistent across both home and hash detail views (`#/vertical/<id>`); repeated the 6-item set twice per track half (`firstHalfWidth` ~`3987px`) to prevent empty gaps at `2560px` while hiding duplicates from assistive tech and reduced-motion static layouts.
- Open issues: Awaiting client confirmation of exact legal display names for `PARTNER_INSURERS` before launch.

### 2026-11-28 — Phase 6: Remaining sections (Batch B)
- Changed: Built/rebuilt every remaining section in reference order: `AboutSection.jsx` (`#about` — corporate facts, 4 pillars, 3 circular quick-contact icons, 3-photo collage), `Services.jsx` (`#services` — 5-stage `INVESTIGATION_PROCESS` lifecycle cards + 3x2 `SERVICES` vertical grid), `LeadershipSection.jsx` (`#leadership` — `COMPANY_INFO.directors` profile switcher, vertical stats rail, placeholder portrait slot), `CoverageSection.jsx` (`#coverage` — 4-column `UP_REGIONS` strip using the 4 `ams-service-*-v2.webp` images + searchable `ALL_75_DISTRICTS` index), `TrackRecord.jsx` (`#track-record` — 7/5 `SAMPLE_CASE_STUDIES` highlight switcher with 3 thumbnails, pause toggle & `prefers-reduced-motion` opt-out), `Contact.jsx` (`#contact` — dark mandate CTA banner + overlapping 3-column desk card + 2 Lucknow office cards), and restyled `CaseTriageModal.jsx` with Governlia tokens. Added `src/hooks/useHashRoute.js` and `VerticalDetailView.jsx` (`#/vertical/<id>`) plus updated `NAV_LINKS` and `Header.jsx` `IntersectionObserver` section IDs. Verified `npm run build` and Playwright MCP across `1440x900`, `768x1024`, and `390x844` (light & dark) with zero console errors and zero horizontal overflow.
- Files: `src/hooks/useHashRoute.js`, `src/components/AboutSection.jsx`, `src/components/Services.jsx`, `src/components/LeadershipSection.jsx`, `src/components/CoverageSection.jsx`, `src/components/TrackRecord.jsx`, `src/components/Contact.jsx`, `src/components/VerticalDetailView.jsx`, `src/components/CaseTriageModal.jsx`, `src/components/Header.jsx`, `src/data/companyData.js`, `src/App.jsx`, `references/new-site/BUILD_PLAN.md`, `references/screens/phase-6/*`, `README.md`
- Decisions: Rendered an explicit placeholder portrait slot in `LeadershipSection.jsx` rather than inventing stock executive photos or signatures. Omitted Governlia's `events-section`, `testimonials-section`, and `news-section` due to zero verified company data, and adapted `video-section` as a Mandate Deployment CTA banner. Kept `CaseTriageModal` hook ordering intact for Phase 8 as specified.
- Open issues: Awaiting optional director portrait/signature assets from client (`Open Questions #9`); `CaseTriageModal` Rules-of-Hooks/a11y and `mailto:` dispatch remain scheduled for Phase 8; `ams-hero-bg.jpg` (duplicate of `.webp`) remains unreferenced for Phase 8 review.

### 2026-11-28 — Phase 5: Hero and first fold
- Changed: Moved `HERO_SLIDES` and `HERO_METRICS` into `src/data/companyData.js` preserving all verified metric values (`120+`, `24–48h`, `₹93.4L`, `15+`). Rebuilt `src/components/Hero.jsx` to match Governlia's full-bleed dark-scrimmed hero slider (`70px` desktop H1, dual `0px` CTAs wired to `onOpenTriageModal` and `#services`) and Governlia's `funfacts-section` dark circular-icon metrics strip (`ams-hero-bg.webp` backdrop) plus a complementary `KEY_METRICS` statutory strip (`7+` Yrs Incorporated, `75` UP Districts, `100%` Court Defensible). Set `fetchpriority="high"` / `loading="eager"` on slide 1 and `loading="lazy"` on slides 2–4 and background image. Added carousel `aria-roledescription="carousel"`, Pause/Play toggle, hover + focus pause, and `prefers-reduced-motion` opt-out. Verified `npm run build` and Playwright MCP across `1440x900`, `1024x768`, `768x1024`, and `390x844` (light & dark) with zero console errors/warnings and zero text overlap.
- Files: `src/data/companyData.js`, `src/components/Hero.jsx`, `references/screens/phase-5/*`, `README.md`
- Decisions: Placed carousel prev/pause/next controls and slide bars in a dedicated bottom bar inside `<Container>` rather than floating side arrows over the slide canvas so text/CTAs never collide with controls at `390px`–`1024px`. Combined `HERO_METRICS` and complementary `KEY_METRICS` inside the dark `funfacts` band so first-fold height stays compact without repeating numbers.
- Open issues: Remaining legacy sections (`Services`, `TrackRecord`, `Contact`) still use old emerald/orange/rounded styles until Phase 6.

### 2026-11-28 — Phase 4: Header, navigation, and footer
- Changed: Added `NAV_LINKS`, `FOOTER_SERVICES`, and `FOOTER_LINKS` (plus `TODO(client)` markers on placeholder phone fields) in `src/data/companyData.js`. Rebuilt `Header.jsx` to match Governlia's 2-tier layout (dark `#111111` top statutory/contact bar + sticky `0px` main navbar collapsing below `xl`/1280px), added `IntersectionObserver` active-section highlighting, keyboard/hover accessible `Services` dropdown (`ArrowDown`/`ArrowUp`/`Home`/`End`/`Escape`, outside click, `aria-expanded`, `aria-haspopup`), kept `ThemeContext` Sun/Moon toggle, and implemented an accessible slide-over mobile drawer with focus trap, body scroll lock, Escape/link close, and focus restoration. Rebuilt `Footer.jsx` to Governlia's 3-tier `#222222` layout (top `<Logo variant="footer" onDark />` + Mandate Desk CTA, 4 columns with both operational & registered Lucknow offices, bottom legal bar with computed year + CIN/ROC + dashed circular Back-to-Top button). Added Phase 7 `<PartnersMarquee />` comment slot in `App.jsx`. Verified `npm run build` and Playwright MCP across light/dark, scrolled/unscrolled, `1440x900`/`768x1024`/`390x844`, and keyboard-only Tab/Shift+Tab/Enter/Escape walk-throughs.
- Files: `src/data/companyData.js`, `src/components/Header.jsx`, `src/components/Footer.jsx`, `src/App.jsx`, `references/screens/phase-4/*`, `README.md`
- Decisions: Kept the unscrolled main nav bar on `bg-surface-canvas` in light mode (dark `#111111` top utility bar above) rather than transparent white-on-hero until Phase 5 replaces the legacy hero's light outer wrapper. Replaced Governlia's top-footer newsletter input with a direct Mandate Allocation Desk CTA + `mailto:` action so no non-functional form is shipped.
- Open issues: Phone numbers in `Header.jsx` and `Footer.jsx` remain gated behind `TODO(client)` comments until real numbers are provided. Remaining differences vs Governlia: unscrolled nav overlay over dark hero (deferred to Phase 5), and legacy untouched body sections (`Hero`, `Services`, `TrackRecord`, `Contact`) still show emerald/orange/rounded styles until Phases 5-6.

### 2026-11-28 — Phase 3: Logo and brand assets
- Changed: Verified all 12 files in `public/images/brand/` and sampled exact pixel palette from `autocratic-logo-master-4x-transparent.png` (`3372x528`: teal `#026058`, charcoal `#2A2A2A`, grey `#4B4B4B`). Added `logo` palette reference to `tailwind.config.js` and `DESIGN.md`. Created `src/components/Logo.jsx` (`<picture>` with 640w/1280w WebP + PNG fallback, explicit `640x100` intrinsic ratio, automatic white plate on `onDark` or `dark:` mode, zero inversion/filtering). Replaced CSS "AMS" wordmarks in `Header.jsx`, `Footer.jsx`, and `CaseTriageModal.jsx` with `<Logo />`. Copied `favicon.ico`, `favicon-32.png`, `favicon-192.png`, and `apple-touch-icon.png` to `public/` root, updated `index.html` favicon links + `theme-color` (`#2982E5`) + Open Graph meta tags, and deleted/retired `public/favicon.svg`. Verified `npm run build` and Playwright MCP at DPR 1 & 2 (`1440x900`, `768x1024`, `390x844`, light & dark) with zero console errors and stable header height (`93px` desktop, `81px` mobile).
- Files: `src/components/Logo.jsx`, `src/components/Header.jsx`, `src/components/Footer.jsx`, `src/components/CaseTriageModal.jsx`, `index.html`, `tailwind.config.js`, `DESIGN.md`, `public/favicon.ico`, `public/favicon-32.png`, `public/favicon-192.png`, `public/apple-touch-icon.png`, `references/screens/phase-3/*`, `README.md`. **Deleted:** `public/favicon.svg` (retired legacy emerald "AMS" SVG icon).
- Decisions: Copied favicons to `public/` root while retaining `public/images/brand/` as the canonical asset source. Used consistent `px-2.5 py-1.5` container padding (`bg-transparent dark:bg-white`) in `Logo.jsx` so toggling light/dark causes zero header height shift.
- Open issues: Legacy `Services.jsx` quick-tabs bar still causes slight horizontal overflow (`802px` vs `768px`) at `768x1024` (to be resolved in Phase 6). OG share image (`og:image`, `1200x630`) remains pending client asset for Phase 8.

### 2026-11-28 — Phase 2: Design system foundation
- Changed: Extended `tailwind.config.js` with Governlia semantic tokens (`primary`, `secondary`, `accent`, `ink`, `muted`, `surface`, `border`) for light and dark mode while preserving `LEGACY` keys for Phase 8 cleanup; updated Google Fonts in `index.html` to `Arimo`, `Merriweather`, and `JetBrains Mono`; updated `src/index.css` base styles, `.container-page`, scrollbar/selection/focus-visible tokens, and removed `body { zoom: 1.25 }`; created `src/components/ui/` primitives (`Button`, `Container`, `SectionHeading`, `Badge`, `index.js`); rewrote `DESIGN.md` with old-hex -> new-token migration table and updated `.agents/rules/frontend-anti-slop.md`. Verified `npm run build` and Playwright MCP screenshots at `1440x900`, `768x1024`, and `390x844` (light + dark) with zero console errors.
- Files: `tailwind.config.js`, `index.html`, `src/index.css`, `src/components/ui/Button.jsx`, `src/components/ui/Container.jsx`, `src/components/ui/SectionHeading.jsx`, `src/components/ui/Badge.jsx`, `src/components/ui/index.js`, `DESIGN.md`, `.agents/rules/frontend-anti-slop.md`, `references/screens/phase-2/*`, `README.md`
- Decisions: Removed `body { zoom: 1.25 }` at `>=1024px` so CSS pixel sizing matches the Tailwind type scale and `1200px`/`1440px` reference layout 1:1 without viewport distortion. Kept legacy `brand`/`accent`/`surface` keys in `tailwind.config.js` marked `// LEGACY - remove in Phase 8` so untouched sections keep compiling cleanly.
- Open issues: Expected colour/radius drift in untouched legacy sections (`Header`, `Hero`, `Services`, `TrackRecord`, `Contact`, `Footer`) will be resolved as sections are rebuilt in Phases 4-8.

### 2026-11-28 — Phase 1: Reference website deep analysis
- Changed: Audited `https://html.tonatheme.com/2021/Governlia/?storefront=envato-elements` (`DESIGN_ONLY`) with Playwright MCP across 15 pages (`index.html`, `index-2.html`, `about.html`, `departments-one.html`, `departments-two.html`, `business-taxation.html`, `law-justice.html`, `government-election.html`, `pets-area.html`, `employment-jo.html`, `real-estate-building.html`, `event.html`, `blog.html`, `blog-details.html`, `contact.html`) at `1440x900`, `1024x768`, `768x1024`, and `390x844` plus per-section captures. Extracted computed typography, colour palette, layout/breakpoints, shape/shadow/motion rules, and section inventory (including `brand-logo-section`). Produced `SOURCE.md`, `ANALYSIS.md`, `inspected-data.json`, `BUILD_PLAN.md`, and `ASSETS.md`.
- Files: `references/new-site/SOURCE.md`, `references/new-site/ANALYSIS.md`, `references/new-site/inspected-data.json`, `references/new-site/BUILD_PLAN.md`, `references/new-site/ASSETS.md`, `references/new-site/screens/*`, `README.md`
- Decisions: Omit Governlia sections lacking verified company data (`events-section`, `testimonials-section`, `news-section`, third-party YouTube `video-section` link replaced by Mandate CTA). Reuse 4 unused `ams-service-*-v2.webp` images for the 4-hub UP Regional strip (`UP_REGIONS`). Propose native `window.location.hash` routing for optional multi-page detail views without adding a router package.
- Open issues: Awaiting user "BUILD PLAN APPROVED" and confirmation on optional content gaps (directors' portraits/signatures, dark-mode palette pairing with `#2982E5` / `#111111` / `#222222`, and whether to include hash-based sub-views).

### 2026-11-28 — Phase 0: Onboarding, audit and guardrails
- Changed: Audited repository against all 10 baseline findings (all 10 confirmed). Created `.agents/rules/project-guardrails.md` (`trigger: always_on`), updated `README.md` `## Structure` to the real file tree and verified `Known Issues`, made the `DESIGN.md` link in `.agents/rules/frontend-anti-slop.md` relative (`../../DESIGN.md`) with the redesign override note, and added the historical banner to `REVIEW_AND_NEXT_STEPS.md`.
- Files: `.agents/rules/project-guardrails.md`, `README.md`, `.agents/rules/frontend-anti-slop.md`, `REVIEW_AND_NEXT_STEPS.md`
- Decisions: Docs-only phase; no changes to `src/`, `public/`, `index.html`, `tailwind.config.js`, `vite.config.js`, or `package.json`. Kept `src/data/companyData.js` CIN (`U74999UP2018PTC110338`) as source of truth pending owner confirmation.
- Open issues: Remaining items in Known Issues & Technical Debt (CIN conflict, design doc vs code mismatch, hard-coded colours/radii, unused data exports, 7 unreferenced images, unused imports, CaseTriageModal hook order & fake submit, `zoom: 1.25`, placeholder phone numbers, and stale `/home/vanth_998/...` + `CoverageMap.jsx` references in `.agents/skills/frontend-design/SKILL.md`).

2026-11-28 — Baseline audit and preparation (before Phase 0)
Changed: Reviewed the full repository. Upscaled the company logo and cut a favicon set. Wrote the phase playbook and the README additions.
Files: none in the repository yet. New assets delivered separately (autocratic-logo-pack.zip).
Decisions: Logo is never recoloured; on dark surfaces it sits on a white plate. Partner names are plain text in a marquee, not logos.
Open issues: see Known Issues and Open Questions below.

## Known Issues & Technical Debt

Previously resolved baseline items (Phases 0–8: stale `README.md`/`REVIEW_AND_NEXT_STEPS.md`, design drift, legacy hexes/tokens, unused exports, unreferenced photos `ams-hero-bg.jpg`/`ams-stage-triage.webp`, unused imports, `zoom: 1.25`, `CaseTriageModal` hooks/a11y/honest `mailto:`) are closed. Remaining items:

1. **Stale absolute links in skill file.** `.agents/skills/frontend-design/SKILL.md` lines 65, 73-76, and 79 still contain legacy `/home/vanth_998/...` references and mention `CoverageMap.jsx` (current site uses `CoverageSection.jsx`). Left untouched because `.agents/skills` was outside redesign UI phases.
2. **CIN confirmation pending.** `src/data/companyData.js` holds `U74999UP2018PTC110338` as the single source of truth; awaiting owner final legal verification against incorporation papers.
3. **Placeholder contact & domain values gated behind `TODO(client)`.** `src/data/companyData.js` lines 20–25 hold unverified `corporateEmail` (`contact@autocraticmanagement.com`), `helplinePhone` (`+91 94150 XXXXX`), and `deskPhone` (`+91 522 XXXXXXX`); `index.html`, `public/robots.txt`, and `public/sitemap.xml` use placeholder `https://example.com/`. None of the placeholder phones are rendered.
4. **Raster brand logo source.** `public/images/brand/` contains an upscaled `3372x528` PNG master (`autocratic-logo-master-4x-*.png`) rather than a native vector (`AI`/`SVG`/`PSD`). Web renders crisply via 640w/1280w `.webp` + `.png`, but print/large signage still awaits vector artwork.
5. **Cross-browser & Lighthouse host limits.** Verified thoroughly on Playwright Chromium (`1440x900`, `1024x768`, `768x1024`, `390x844`, `2560x900`); Playwright Firefox/WebKit and Lighthouse CLI were not installed locally on this Windows host.

## Open Questions / Needs From Client

| # | Item | Needed For | Status |
| :--- | :--- | :--- | :--- |
| 1 | `REFERENCE_URL` & `REFERENCE_TYPE` | Phase 1 | Answered (`Governlia`, `DESIGN_ONLY`) |
| 2 | Partner insurer legal display names (`ICICI Lombard General Insurance`, `Acko General Insurance`, `Magma HDI General Insurance`, `Reliance General Insurance`, `TATA AIG General Insurance`, `Universal Sompo General Insurance`) | `PartnersMarquee` (`src/data/companyData.js`) | Needs sign-off |
| 3 | Confirm CIN (`U74999UP2018PTC110338`) | Statutory bars & JSON-LD | Needs sign-off |
| 4 | Real helpline & Lucknow desk phone numbers + custom domain email | Header, Contact Desk, Footer | Needs input |
| 5 | Production domain URL (replacing `https://example.com/`) | Canonical link, OG tags, `sitemap.xml`, `robots.txt` | Needs input |
| 6 | Dedicated Open Graph social share image (`1200x630`) | `index.html` `og:image` / `twitter:image` | Needs asset |
| 7 | Original vector logo (`AI` / `SVG` / `PSD`) | Print & ultra-high-DPI rendering | Optional / recommended |
| 8 | Directors' portraits & signatures (`Radhey Shyam Pandey`, `Shubhani Pandey`), plus real bulletins/testimonials/video (if those omitted bands are ever desired) | `LeadershipSection.jsx` & future bands | Optional |
| 9 | Written insurer permission + monochrome partner logos (only if upgrading text marquee) | `PartnersMarquee.jsx` | Optional |

## Roadmap / Next Steps (Pre-Launch & Beyond)

Suggested order before pointing public DNS to this site:

1. **Client Fact & Domain Sign-Off (`companyData.js` + `index.html` + `public/`):** Confirm CIN, confirm `PARTNER_INSURERS` legal spellings, supply real helpline/desk phone numbers (uncomment rendering slots marked `TODO(client)` in `Header.jsx`, `Contact.jsx`, `Footer.jsx`), and replace `https://example.com/` across `index.html`, `public/robots.txt`, and `public/sitemap.xml`.
2. **Brand & Visual Polish Assets:** Add custom `1200x630` Open Graph image (`og:image`), upload directors' portraits/signatures into `LeadershipSection.jsx` (replacing the placeholder portrait frame), and archive original vector logo files if available.
3. **Pre-Launch Browser Matrix & Lighthouse Run:** Run CI/hosted Firefox, Safari/WebKit, and Chrome Lighthouse checks against the deployed staging URL (capturing mobile + desktop Core Web Vitals and SEO crawl verification).
4. **Skill Doc Housekeeping (Optional):** Update stale `/home/vanth_998/...` paths in `.agents/skills/frontend-design/SKILL.md`.
Content & Data Rules
COMPANY_INFO in src/data/companyData.js is the only source for: legal name, CIN, ROC, incorporation date (15 Nov 2018), group heritage (ERE Management Services Pvt. Ltd., est. 2010), capital, annual scale (about Rs 93.4 Lakh, FY 2024-25), addresses, official email, working hours.
Geographic scope: 75 districts of Uttar Pradesh, four regional hubs (see UP_REGIONS).
Service verticals: Motor claims investigation, Theft and anti-fraud, Non-motor and commercial surveys, Health and livestock verification, Vendor and field coordination.
Do not claim IRDAI approval, empanelment or awards unless the owner provides proof.
Partner insurers appear as text names only, under the heading "Our Insurance Partners".
Agent Update Protocol

After every phase an agent must:

Tick the phase in the Phase Tracker.
Add a Changelog entry (template above).
Update Known Issues and Open Questions.
Update the "Structure" tree if files were added or removed.
Keep "Project Status" accurate: what exists, what is done, what is next.
Stop and report.