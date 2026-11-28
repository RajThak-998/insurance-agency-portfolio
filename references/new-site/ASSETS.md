# Reference Assets Inventory & Substitution Map

Do **NOT** download or hotlink any third-party assets from `html.tonatheme.com`. Every image slot in the redesign must use existing `public/images/` files, `public/images/brand/` files, `lucide-react` icons, or new assets explicitly supplied by the owner.

---

## 1. Existing Assets Available Locally

### Brand Assets (`public/images/brand/`)
- `autocratic-logo-master-4x-transparent.png`, `autocratic-logo-master-4x-white.png`
- `autocratic-logo-1280.webp`, `autocratic-logo-1280.png`, `autocratic-logo-640.webp`, `autocratic-logo-640.png`
- `logo-mark-512-transparent.png`, `favicon.ico`, `favicon-32.png`, `favicon-192.png`, `favicon-512.png`, `apple-touch-icon.png`

### Photography (`public/images/` — 20 files)
- **Currently referenced (13):** `ams-slide-motor.webp`, `ams-slide-hospital.webp`, `ams-slide-commercial.webp`, `ams-slide-command.webp`, `ams-clean-motor.webp`, `ams-clean-health.webp`, `ams-clean-commercial.webp`, `ams-clean-fraud.webp`, `ams-stage-triage.webp`, `ams-stage-forensic.webp`, `ams-stage-dossier.webp`, `ams-service-fraud.webp`, `ams-about-consultation.webp`.
- **Currently unreferenced (7):** `ams-corporate-trust.webp`, `ams-hero-bg.jpg`, `ams-hero-bg.webp`, `ams-service-commercial-v2.webp`, `ams-service-fraud-v2.webp`, `ams-service-hospital-v2.webp`, `ams-service-motor-v2.webp`.

---

## 2. Reference Asset Audit & Substitution Mapping

| Reference Asset | Used In | Natural Size | Substitution Strategy (Local) |
| :--- | :--- | :--- | :--- |
| `logo.png` (white logo) | Header (transparent overlay) & Sticky Header | `198x40` | `public/images/brand/autocratic-logo-640.webp` via `Logo.jsx` (on dark surface / white plate per brand rule) |
| `logo-2.png` (blue/white logo) | Footer top bar (`#222222`) | `198x40` | `public/images/brand/autocratic-logo-640.webp` via `Logo.jsx` (white plate variant) |
| `main-slider/image-1.jpg`, `image-2.jpg`, `image-3.jpg` | `banner-section` Hero slides (3 slides) | Full-bleed landscape | Reuse `ams-slide-motor.webp`, `ams-slide-hospital.webp`, `ams-slide-commercial.webp`, `ams-slide-command.webp` (or `ams-hero-bg.webp`) |
| `resource/image-1.jpg`, `image-2.jpg`, `image-3.jpg` | `about-section` 3-photo asymmetric collage (2 small + 1 tall) | `290x250`, `290x250`, `290x513` | Substitute with `ams-about-consultation.webp`, `ams-corporate-trust.webp`, and `ams-stage-dossier.webp` (verify crop aspect ratios in Phase 6) |
| `background/bg-1.jpg` | `funfacts-section` dark photo band | Full-width strip | Substitute with `ams-hero-bg.webp` or `ams-slide-command.webp` with dark scrim |
| `background/bg-2.jpg` | `city-program-section` subtle bottom skyline silhouette | Full-width subtle graphic | Replace with clean CSS/Tailwind geometric grid or subtle local SVG/gradient (no third-party skyline) |
| `background/bg-3.jpg` | `video-section` / dark mandate CTA band | Full-width banner | Substitute with `ams-service-commercial-v2.webp` or `ams-stage-forensic.webp` under dark scrim |
| `background/bg-4.jpg` | `contact-info-section` dark overlapping desk card | Wide card backdrop | Substitute with `ams-about-consultation.webp` or `ams-corporate-trust.webp` under `#222222` scrim |
| `resource/image-4.jpg`, `sign.png` | `mayor-message-section` portrait + signature | `559x820`, `240x53` | **CLIENT MUST SUPPLY** if leadership portrait/signature is desired; otherwise render typographic Director cards from `COMPANY_INFO.directors` without portrait |
| `resource/image-5.jpg`..`image-8.jpg` | `projects-section` 4-column photo strip | `480x500` | Substitute with `ams-service-motor-v2.webp`, `ams-service-hospital-v2.webp`, `ams-service-commercial-v2.webp`, `ams-service-fraud-v2.webp` (gives purpose to 4 currently unused v2 assets!) |
| `resource/image-9.jpg`..`image-12.jpg` | `highlights-section` thumbnails + large feature photo | `205x180`, `650x572` | Substitute with `ams-clean-motor.webp`, `ams-clean-health.webp`, `ams-clean-commercial.webp`, `ams-clean-fraud.webp`, `ams-service-fraud.webp` |
| `resource/image-13.jpg`..`image-15.jpg` | `events-section` (3 cards) | `360x270` | Not needed (section omitted unless client supplies real bulletins/events) |
| `resource/author-1.jpg`..`author-3.jpg` | `testimonials-section` avatars | `80x80` | Not needed (section omitted unless client supplies real client testimonials) |
| `resource/news-1.jpg`..`news-4.jpg` | `news-section` (4 cards) | `400x270` | Not needed (section omitted unless client supplies real articles) |
| `resource/client-logo-1.png`..`5.png` | `brand-logo-section` partner carousel | `~150x80` | **Plain text only** per `README.md` ("Our Insurance Partners" marquee in Phase 7; partner logos only if later supplied and permitted) |
| `icons/icon-1.png`, `icon-2.png`, `icon-3.png`, `icon-bar-2.png` | Footer contact icons & header button | `32x32`, `26x19` | Replace with `lucide-react` (`MapPin`, `Phone`/`Clock`, `Mail`, `Menu`, `ArrowRight`) |
| `icomoon`, `Font Awesome 5`, `Pe-icon-7-stroke` | Cards, checklists, stats, arrows, social links | `14px–48px` | Replace 100% with `lucide-react` icons (`Car`, `HeartPulse`, `Building2`, `KeyRound`, `Network`, `ShieldCheck`, `FileCheck2`, `Clock`, `ArrowRight`, etc.) |
| `preloader.svg` | Full-screen page preloader | N/A | Omit preloader in React SPA for instant FCP |
| YouTube link (`watch?v=nfP5N9Yc72A`) | `video-section` play button | External video | Do not hotlink. Replace video section with Mandate Deployment CTA unless client supplies a company video URL |

---

## 3. Summary of Assets Owner Must Supply (Optional / Phase-Dependent)

1. **Open Graph Social Share Image (`1200x630`):** Needed in Phase 8 for SEO/social previews.
2. **Directors' Portraits & Signatures (optional):** Only if you want the `mayor-message-section` / `about.html` team portrait layout rather than text-only institutional leadership cards.
3. **Original Vector Logo (`AI / SVG / PSD`):** Recommended for ultra-sharp print/high-DPI rendering (current `public/images/brand/` assets are upscaled PNG/WEBP).
4. **Partner Insurer Logos (optional):** Only if insurers grant written permission; otherwise Phase 7 uses plain text names.
