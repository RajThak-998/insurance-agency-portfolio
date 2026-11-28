---
trigger: glob
globs: "**/*.tsx, **/*.jsx, **/*.css, **/*.html, **/*.vue, **/*.svelte"
---

# Frontend Anti-Slop Directive: Institutional Quality Enforcement

During the redesign (Phases 2-9) the design system in DESIGN.md — rewritten in Phase 2 from the reference website — overrides the legacy navy/cognac tokens and radius limits.

This rule is automatically triggered whenever you inspect, create, or modify frontend UI files (`.tsx`, `.jsx`, `.css`, `.html`, `.vue`, `.svelte`) within this project. You must strictly abide by these directives without exception.

---

## 1. Mandatory Pre-Flight Contract: Read `DESIGN.md`

Before generating or editing a single line of JSX, HTML, or CSS:
1. You must read and align with [DESIGN.md](../../DESIGN.md).
2. Adhere strictly to the defined aesthetic: **Institutional Civic & Forensic Precision** (`references/new-site/ANALYSIS.md`).
3. Use semantic Tailwind tokens from `tailwind.config.js` — never hard-code hex values:
   - **Light Surfaces & Ink:** `bg-surface-canvas` (`#FFFFFF`), `bg-surface-subtle` (`#F4F4F4`), `text-ink` (`#222222`), `text-ink-muted` (`#666666`), `border-border` (`#E5E7EB`).
   - **Dark Surfaces & Ink:** `dark:bg-surface-canvas-dark` (`#111111`), `dark:bg-surface-subtle-dark` (`#1A1D22`), `dark:bg-surface-card-dark` (`#181B20`), `bg-surface-topbar` (`#111111`), `bg-surface-footer` (`#222222`), `dark:text-ink-dark` (`#F3F4F6`), `dark:text-ink-muted-dark` (`#94A3B8`), `dark:border-border-dark` (`#2A2F37`).
   - **Single Institutional Accent:** `bg-primary` / `text-primary` / `border-primary` (`#2982E5`, hover `#1D6EC9`).
4. Apply the approved typography pairing: `Arimo` (`font-sans` / `font-heading`) for UI and display, `Merriweather` (`font-serif`) for optional attributed quotes, and `JetBrains Mono` (`font-mono`) for statutory codes, tabular metrics, and case telemetry.

---

## 2. Zero AI Clichés: Banned Visual & Architectural Slop

Every UI element must feel intentionally engineered for an institutional insurance risk investigation agency. The following patterns are unconditionally banned:

### Banned Visual Patterns
- **NO Gradient Meshes / Purple-Blue Glow Halos:** Do NOT use background blur circles (`blur-2xl`, `blur-3xl`, `bg-gradient-to-r from-purple-500 to-indigo-500`, radial neon blobs).
- **NO Glowing Drop-Shadows:** Do NOT apply neon drop-shadows or ambient glows. Use `1px` borders (`border-border dark:border-border-dark`) and `shadow-governlia-card` (`shadow-governlia-card-dark`) only.
- **NO Generic SaaS Feature Grids:** Do NOT generate consumer startup templates with generic marketing clichés. Use evidentiary inspection cards, regional hub grids, and structured SOP lifecycle steps backed by `src/data/companyData.js`.
- **NO Pill Action Buttons or Bubbly Radii:** Do NOT use `rounded-xl`, `rounded-2xl`, `rounded-3xl`, or `rounded-full` on buttons/cards. Use `rounded-none` (`0px`) by default, `rounded-xs` (`2px`) for micro controls, `rounded-pill` (`22.5px`) only on read-only metadata pills, and `rounded-full` strictly on circular icon rings, status dots, and the scroll-to-top circle.
- **NO Banned Fonts:** Never inject or fall back to `Inter`, `Roboto`, or `Arial`.

### Banned Placeholder Copy
Never insert mock text or generic startup marketing jargon:
- **BANNED:** "Acme Corp", "John Doe", "Jane Smith", "Company XYZ", "Lorem ipsum dolor sit amet...".
- **BANNED:** "Elevate your workflow", "Unlock the future", "Next-generation AI-powered platform", "Supercharge your business", "Seamlessly integrate".

### Mandatory Domain-Authentic Realism
All copy and labels must reflect genuine facts from `src/data/companyData.js`:
- **Corporate Entity & Statutory Identifiers:** See `src/data/companyData.js` (never hard-code CIN or invent numbers, phone numbers, certifications, or partner claims in docs or components).
- **Operational Scope:** 75 districts of Uttar Pradesh across 4 regional hubs (`UP_REGIONS`).
- **Investigation Verticals:** Motor OD/TP & MACT, Theft & Anti-Fraud, Non-Motor & Commercial Surveys, Health & Livestock Verification, Vendor & Field Team Coordination (`SERVICES`).

---

## 3. Mandatory Interactive State Completeness

No interactive component is complete with only a static default state. Every button, link, input, and interactive card must handle:
1. **Hover State:** Crisp border or background shift (`hover:bg-primary-hover`, `hover:border-primary`), `200ms` `ease-governlia` transition.
2. **Focus-Visible State:** High-contrast 2px keyboard focus ring (`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`).
3. **Active/Pressed State:** Tactile feedback (`active:scale-[0.99]`).
4. **Disabled / Loading State:** `disabled:opacity-50 disabled:pointer-events-none`, explicit status feedback.
5. **Empty State:** Clear institutional notice with an actionable next step, never blank voids.
6. **Error State:** High-contrast warning notice preserving all user input.

---

## 4. Mandatory Visual Verification Loop (Playwright MCP)

Never assume code works without inspecting the rendered output. Whenever you create or update any UI view or component:

1. **Run Production Build:** `npm run build` must succeed with zero errors.
2. **Check Dev Server:** Verify Vite is serving (`npm run dev` -> `http://localhost:5173`).
3. **Inspect Viewports & Themes in Playwright MCP:** Capture screenshots at `1440x900`, `768x1024`, and `390x844` in **both light and dark mode** (`references/screens/phase-<N>/`).
4. **Audit Checklist:**
   - [ ] Zero console errors and zero horizontal overflow (`scrollWidth <= innerWidth`).
   - [ ] Contrast meets WCAG AA in both light and dark mode.
   - [ ] No `rounded-xl`, `rounded-2xl`, pill buttons, glowing blobs, or banned fonts (`Inter`, `Roboto`, `Arial`).
   - [ ] `Arimo` and `JetBrains Mono` render cleanly; `prefers-reduced-motion` is respected for carousels and marquee.
5. **Remediation:** Fix any visual or spatial defect observed in screenshots and re-verify before closing out the phase.
