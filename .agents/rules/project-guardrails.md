---
trigger: always_on
---

# Permanent Project Guardrails

1. STACK LOCK: React 18 + Vite 6 + Tailwind CSS 3.4 + lucide-react only. Never add runtime dependencies (no router, no UI kit, no animation library, no CSS-in-JS, no TypeScript migration). Do not install shadcn components. If something seems impossible without a new package, STOP and ask me.
2. Keep the existing architecture: function components + hooks, Tailwind utility classes, `.jsx` files in src/components, theme logic in src/context/ThemeContext.jsx (localStorage key `ams_theme`, `dark` class on <html>).
3. Company facts live ONLY in src/data/companyData.js. Never invent numbers, certifications, partners, phone numbers, addresses or claims. Unknown values stay as visible `TODO(client)` comments and are NOT rendered in the UI.
4. The reference website (see references/new-site/SOURCE.md) is a source of STRUCTURE, layout, visual language and interaction patterns. If REFERENCE_TYPE = DESIGN_ONLY, never copy its text, logos, brand names or images, and never hotlink its assets.
5. Preserve existing line endings (CRLF). Do not reformat whole files. Make focused edits.
6. After every code change: `npm run build` must pass with zero errors and no new console errors in the browser.
7. Visual verification is mandatory: use the Playwright MCP at 1440x900, 768x1024 and 390x844, in BOTH light and dark mode. Save screenshots to references/screens/phase-<N>/.
8. Every interactive element needs hover, focus-visible, active and disabled states and a keyboard path. Respect prefers-reduced-motion for every carousel and marquee.
9. Work in small steps. When you finish a phase, update README.md ("Phase Tracker" tick + dated "Changelog" entry with files touched, decisions, open issues), report, then STOP. Never start the next phase on your own.
10. Never delete files without listing them first in the Changelog. Prefer moving to deleting when unsure.
