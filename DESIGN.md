# Visual Design Specification: Institutional Civic & Forensic Precision

> Corporate design specification for **Autocratic Management Services Private Limited** (company facts, statutory identifiers such as CIN, addresses, and service data: **see `src/data/companyData.js`**).

---

## 1. Aesthetic Summary

Derived from the structural and visual grammar of the reference template (`references/new-site/ANALYSIS.md`) and tailored to an institutional insurance investigation, claims verification, and anti-fraud agency serving insurers across all 75 districts of Uttar Pradesh:

- **High-Clarity Light Ledger & Authoritative Dark Bands:** Alternating crisp white (`#FFFFFF`) and muted stone (`#F4F4F4`) content bands anchored by deep charcoal (`#111111` / `#222222`) utility bars, stat strips, and footer chrome.
- **Architectural Sharpness:** Strictly rectilinear `0px` corners on buttons, cards, inputs, and containers (`rounded-none`), paired with subtle `0 10px 21.25px 3.75px rgba(0,0,0,0.06)` card elevation and `1px` structural hairline borders.
- **Single Institutional Cobalt Accent:** `#2982E5` (`primary`) directs attention to eyebrows, active indicators, icons, primary actions, and keyboard focus rings.
- **Zero Consumer SaaS Tropes:** No pill-shaped action buttons, no `rounded-xl`/`rounded-2xl` bubbles, no purple/neon glows, no decorative blur blobs, and no fabricated numbers or claims.

---

## 2. Typography System

| Role | Font Family | Weights | Scale (Desktop / Mobile) | Line-Height | Token / Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display (H1)** | `Arimo` | `400` | `70px` / `40px–48px` | `74px` (`1.06`) | `font-sans` — primary hero slide headline |
| **Section Title (H2)** | `Arimo` | `400` | `50px` / `30px–36px` | `56px` (`1.12`) | `font-heading` — `SectionHeading` title |
| **Subhead (H3)** | `Arimo` | `400–600` | `24px` | `30px` (`1.25`) | `font-heading` — subsection & footer widget headings |
| **Card Title (H4)** | `Arimo` | `700` | `20px–24px` | `30px–34px` | `font-sans font-bold` — vertical, case & stat titles |
| **Eyebrow / Micro Label** | `Arimo` | `700` | `14px` (`11px–14px`) | `20px–27px` | `uppercase tracking-[1px] text-primary` |
| **Body Regular** | `Arimo` | `400` | `16px` (`1rem`) | `27.2px` (`1.7`) | `font-sans` — default paragraph & list copy |
| **Button Label** | `Arimo` | `700` | `15px` (`12px` sm) | `24px` | `font-bold uppercase tracking-wide` |
| **Editorial Quote (Optional)** | `Merriweather` | `400` (normal/italic) | `16px–18px` | `1.7` | `font-serif italic` — verbatim attributed quotes only |
| **Statutory / Telemetry** | `JetBrains Mono` | `400`, `500`, `600` | `11px–14px` | `1.4` | `font-mono tabular-nums` — CIN, ROC, TATs, case IDs |

- **Explicitly Banned Fonts:** `Inter`, `Roboto`, `Arial`.
- **Desktop Scale Rule:** `body { zoom: 1.25 }` is removed from `src/index.css`; all sizes come directly from the `16px` root (`html { font-size: 16px }`) and Tailwind type scale.

---

## 3. Colour Tokens (Light + Dark)

Defined in `tailwind.config.js` (`theme.extend.colors`). Always use Tailwind semantic tokens instead of raw hex values in components.

| Token | Light Hex | Dark Hex (`dark:*`) | Role & Usage |
| :--- | :--- | :--- | :--- |
| `primary` | `#1D6EC9` | `#1D6EC9` | Primary buttons, eyebrows, active indicator dot, icons, focus ring, selection (WCAG AA `5.09:1` on white) |
| `primary-on-dark` | `#5AA3F8` | `#5AA3F8` | Accent typography & active text on dark surfaces (`7.22:1` on `#111111`, `6.08:1` on `#222222`) |
| `primary-hover` | `#175BA8` | `#175BA8` | Hover state for primary interactive fills |
| `primary-active` | `#124A8A` | `#124A8A` | Pressed/active state for primary buttons |
| `primary-soft` / `primary-dark-soft` | `#EBF4FD` | `#16283F` | Subtle tinted highlight wells |
| `secondary` / `secondary-dark` | `#222222` | `#181B20` | Dark card buttons, dark secondary blocks |
| `surface-canvas` / `surface-canvas-dark` | `#FFFFFF` | `#111111` | Page background canvas |
| `surface-subtle` / `surface-subtle-dark` | `#F4F4F4` | `#1A1D22` | Alternating section bands & icon wells |
| `surface-card` / `surface-card-dark` | `#FFFFFF` | `#181B20` | Elevated card & modal surfaces |
| `surface-elevated` / `surface-elevated-dark` | `#FFFFFF` | `#222222` | Raised popovers, sticky surfaces |
| `surface-topbar` | `#111111` | `#111111` | Top utility bar & sticky dark header |
| `surface-footer` / `surface-footer-dark` | `#222222` | `#0A0B0E` | Main corporate footer background |
| `muted` / `muted-dark` | `#F4F4F4` | `#1A1D22` | Muted containers, subtle badges |
| `muted-watermark` / `muted-watermark-dark` | `#F6F6F6` | `#1E2229` | Giant background watermark text in `SectionHeading` |
| `ink` / `ink-dark` | `#222222` | `#F3F4F6` | Primary headings and body copy |
| `ink-secondary` / `ink-secondary-dark` | `#525866` | `#9CA3AF` | Subheadings and secondary descriptions |
| `ink-muted` / `ink-muted-dark` | `#666666` | `#94A3B8` | Supporting labels, captions, card excerpts |
| `ink-subtle` / `ink-subtle-dark` | `#6A707C` | `#8B93A1` | Tertiary metadata, placeholders |
| `ink-inverse` | `#FFFFFF` | `#FFFFFF` | Text on `#2982E5`, `#111111`, `#222222`, and dark photo scrims |
| `border` / `border-dark` | `#E5E7EB` | `#2A2F37` | Standard `1px` card, divider, and input borders |
| `border-subtle` / `border-dark-subtle` | `#ECEEEF` | `#1F242B` | Subtle section separators and internal hairlines |
| `border-strong` | `#D1D5DB` | `#2A2F37` | `SectionHeading` divider lines & strong outlines |

### Logo Palette (Reference Only — `public/images/brand/`)

Sampled directly from `autocratic-logo-master-4x-transparent.png` (`3372x528`, aspect ratio `6.39:1`):

| Token (`logo.*`) | Sampled Hex | Logo Element | Contrast & Placement Rule |
| :--- | :--- | :--- | :--- |
| `logo-teal` | `#026058` | Three-stroke swoosh accent & `"AUTO"` wordmark | Reference only; do not force into UI tokens |
| `logo-charcoal` | `#2A2A2A` | Swoosh stroke & `"CRATIC"` wordmark | Unreadable on dark surfaces — requires white/very light plate |
| `logo-grey` | `#4B4B4B` | Outer swoosh stroke & `"MANAGEMENT SERVICES PVT. LTD."` | Reference only |

- **Placement Rule:** Never invert, recolour, filter, or crop the logo (`src/components/Logo.jsx`). On light/white backgrounds render directly (`bg-transparent`); on dark backgrounds or in `dark` mode place on a white plate (`bg-white px-2.5 py-1.5 rounded-xs`).

---

## 4. Spacing, Container & Grid

- **Container Class:** `.container-page` (or `<Container>` primitive) = `w-full max-w-container mx-auto px-4 sm:px-6 lg:px-10 xl:px-[90px]` (`maxWidth.container: 1350px`).
- **Vertical Section Rhythm:**
  - Major sections: `py-16 md:py-24 xl:py-section` (`120px` desktop vertical padding).
  - Compact bands (metric strips, partner marquee): `py-12 md:py-20` (`80px`).
- **Grid:** 12-column responsive CSS grid (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`, `5/7` splits `lg:grid-cols-12` with `gap-6` / `gap-[30px]` = `gap-gutter`).
- **Nav Breakpoint:** Full desktop navigation visible at `xl:` (`>=1280px`, closely matching Governlia's `1200px` collapse); mobile/tablet drawer trigger below `xl:`.

---

## 5. Border Radius & Shadows

| Class | Value | Permitted Usage |
| :--- | :--- | :--- |
| `rounded-none` | `0px` | **Default** for buttons, cards, inputs, modals, date badges, footer blocks |
| `rounded-xs` | `2px` | Compact inline submit buttons or micro tags |
| `rounded-pill` | `22.5px` | Read-only location/time metadata pills only (never action buttons) |
| `rounded-full` | `9999px` | **Strictly restricted** to circular icon rings, status dots (`w-2 h-2`), and the scroll-to-top circle |

- **Banned Radii:** `rounded-xl`, `rounded-2xl`, `rounded-3xl`, and pill-shaped CTA buttons (`rounded-full px-6`).
- **Shadows:**
  - `shadow-governlia-card`: `0 10px 21.25px 3.75px rgba(0, 0, 0, 0.06)` (light elevated cards)
  - `shadow-governlia-card-dark`: `0 10px 24px 0 rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.08)`
  - `shadow-sticky-header`: `0 0 15px 0 rgba(0, 0, 0, 0.1)`

---

## 6. Motion & Accessibility Rules

- **Easing:** `ease-governlia` (`cubic-bezier(0.16, 1, 0.3, 1)`), `duration-200` (`200ms`–`300ms` max).
- **Interactive States Required Everywhere:**
  - Default, Hover (`hover:bg-primary-hover` or `hover:border-primary`), `focus-visible` (`focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`), Active (`active:scale-[0.99]`), and Disabled (`disabled:opacity-50 disabled:pointer-events-none`).
- **`prefers-reduced-motion`:** Every carousel, auto-advancing hero slider, and the Phase 7 partner marquee must pause or disable auto-motion when `@media (prefers-reduced-motion: reduce)` matches.

---

## 7. Shared UI Primitives (`src/components/ui/`)

Import from `src/components/ui` (`index.js`):

```jsx
import { Container, SectionHeading, Button, Badge } from './ui';

<section className="py-16 xl:py-section bg-surface-subtle dark:bg-surface-subtle-dark">
  <Container>
    <SectionHeading
      watermark="Autocratic"
      eyebrow="Investigation Verticals"
      title="Specialized Claims Verification Services"
      lead="Court-defensible forensic investigation across Uttar Pradesh."
    />
    <div className="mt-10 flex flex-wrap gap-3">
      <Button variant="primary" icon={ArrowRight} showDivider onClick={onOpenTriageModal}>
        Assign Mandate
      </Button>
      <Button variant="secondary" href="#services">
        Explore Services
      </Button>
      <Badge variant="pill">24-48h Field TAT</Badge>
    </div>
  </Container>
</section>
```

---

## 8. Old Hex -> New Token Migration Table

Use this table during Phases 4–8 when refactoring existing components and removing `LEGACY` tokens:

| Legacy Hex(es) | Legacy Meaning / Locations | New Tailwind Token(s) |
| :--- | :--- | :--- |
| `#EA580C`, `#D97706`, `#F59E0B` | Old orange CTAs, metrics, active borders (`Header`, `Hero`, `Services`, `TrackRecord`, `Contact`, `Footer`, `CaseTriageModal`, `App`) | `bg-primary` / `hover:bg-primary-hover` / `text-primary` / `border-primary` |
| `#0F3D30`, `#144E3E`, `#0A2920`, `#10B981`, `#14B8A6` | Old emerald badges, icon boxes, CTA strip gradients (`Header`, `Hero`, `Services`, `Contact`, `Footer`, `CaseTriageModal`) | `bg-primary-soft dark:bg-primary-dark-soft` (icon boxes), `bg-surface-topbar` / `bg-secondary` (dark strips), `text-primary` |
| `#090D16`, `#070D18`, `#0A121E` | Old dark page canvases (`index.html`, `index.css`, `App`, `Hero`, `Services`, `TrackRecord`, `Contact`, `Footer`) | `bg-surface-canvas-dark` (`#111111`) or `bg-surface-subtle-dark` (`#1A1D22`) |
| `#0D1826`, `#0E1726`, `#0B1521`, `#111C2B`, `#131D28`, `#152336` | Old dark card, header, and modal surfaces (`Header`, `Hero`, `Services`, `TrackRecord`, `Contact`, `Footer`, `CaseTriageModal`) | `bg-surface-card-dark` (`#181B20`), `bg-surface-elevated-dark` (`#222222`), or `bg-surface-topbar` (`#111111`) |
| `#0D241C`, `#0A221C`, `#25150B`, `#FFFBF7`, `#FFF9F5`, `#F2F8F5`, `#F0F7F5` | Old lifecycle stage active card fills (`Services.jsx`) | `bg-primary-soft dark:bg-primary-dark-soft` or `bg-surface-card dark:bg-surface-card-dark` |
| `#F8F9FA`, `#F1F5F9` | Old light background / scrollbar track (`index.html`, `index.css`, `App`) | `bg-surface-canvas` (`#FFFFFF`) or `bg-surface-subtle` (`#F4F4F4`) |
| `#0F172A`, `#334155`, `#94A3B8` | Old slate text & scrollbar hover (`index.html`, `index.css`, `App`) | `text-ink dark:text-ink-dark`, `text-ink-secondary dark:text-ink-secondary-dark`, `text-ink-muted dark:text-ink-muted-dark` |
| `#CBD5E1`, `#1E293B` | Old scrollbar thumbs & dark borders (`index.css`) | `border-border dark:border-border-dark` |
