# Reference Website Analysis — Governlia (`DESIGN_ONLY`)

- **URL:** `https://html.tonatheme.com/2021/Governlia/?storefront=envato-elements`
- **Template Title:** `Governlia Government HTML Template`
- **Reference Type:** `DESIGN_ONLY` (structure, visual language, tokens, and interaction patterns only; zero text, logo, or image reuse)
- **Date Audited:** `2026-11-28`
- **Viewports Verified:** `1440x900`, `1024x768`, `768x1024`, `390x844` (plus `1200px` and `991px` breakpoint probes)

---

## 1. Sitemap (Discovered & Crawled Pages)

From the top navigation bar, dropdown menus, and footer links, **17 internal HTML pages** were discovered (`#` placeholders excluded). **15 pages** (homepage + 14 internal templates) were crawled and screenshot-verified across all 4 viewports in `references/new-site/screens/`:

| # | URL / Slug | Role / Template Type | Crawled & Screenshotted |
| :--- | :--- | :--- | :--- |
| 1 | `index.html` | Homepage Style 01 (primary reference) | Yes (`home-*.png`, `sec-00`..`sec-15`) |
| 2 | `index-2.html` | Homepage Style 02 (alternate boxed hero + list events) | Yes (`index-2-*.png`) |
| 3 | `about.html` | About Us (About, Stats, Feature bar, Mayor, Video, 6-card Team grid, CTA) | Yes (`about-*.png`) |
| 4 | `departments-one.html` | Services / Departments Grid Style 01 (Programs + 9-card grid + 4-col photo strip + Logos) | Yes (`departments-one-*.png`) |
| 5 | `departments-two.html` | Services / Departments Grid Style 02 | Yes (`departments-two-*.png`) |
| 6 | `business-taxation.html` | Practice / Department Detail Template (left sidebar menu + complaints card + testimonial + main article + 2x2 icons + Prev/Next) | Yes (`business-taxation-*.png`) |
| 7 | `law-justice.html` | Practice Detail Variant | Yes (`law-justice-*.png`) |
| 8 | `government-election.html` | Practice Detail Variant | Yes (`government-election-*.png`) |
| 9 | `pets-area.html` | Practice Detail Variant | Yes (`pets-area-*.png`) |
| 10 | `employment-jo.html` | Practice Detail Variant | Yes (`employment-jo-*.png`) |
| 11 | `real-estate-building.html` | Practice Detail Variant | Yes (`real-estate-building-*.png`) |
| 12 | `event.html` | Events Listing + CTA | Yes (`event-*.png`) |
| 13 | `blog.html` | News / Case Grid (3x3 cards + pagination) | Yes (`blog-*.png`) |
| 14 | `blog-details.html` | Article / Case Detail with Right Sidebar | Yes (`blog-details-*.png`) |
| 15 | `contact.html` | Contact Page (split dark emergency card + inquiry form + 2-column office cards) | Yes (`contact-*.png`) |
| 16 | `sideways.html` | Practice Detail Variant (same layout as #6–#11) | Discovered in nav |
| 17 | `blog-2.html` | Blog Classic Layout | Discovered in nav |

---

## 2. Design Tokens (Computed Browser Values)

### Typography
- **Primary Sans (Body, Headings, Nav, Buttons):** `Arimo, sans-serif` (Google Fonts `Arimo:wght@400;700`, plus `500`/`600` computed fallbacks).
- **Secondary Serif (Editorial Quotes):** `Merriweather, serif` (Google Fonts `Merriweather:ital@0;1`, weight `400`, used on `.testimonial-block .text`).
- **Google Fonts Equivalents:** Both `Arimo` and `Merriweather` are free Google Fonts (`Arimo` is metrically compatible with clean humanist/grotesque institutional sans; `Plus Jakarta Sans` or `Arimo` can serve in Phase 2 depending on DESIGN.md decision).

| Element | Font Family | Size (Desktop -> Mobile) | Weight | Line-Height | Letter-Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Body (`body`) | `Arimo, sans-serif` | `16px` | `400` | `27.2px` (`1.7`) | `normal` |
| Hero H1 (`.banner-section h1`) | `Arimo, sans-serif` | `70px` (`67.3px` at `390px`) | `400` | `74px` | `normal` |
| Hero Subtitle (`.banner-section .text`) | `Arimo, sans-serif` | `24px` | `400` | `34px` | `normal` |
| Section Watermark (`.sec-title .big-title`) | `Arimo, sans-serif` | `180px` | `700` | `27.2px` | `normal` |
| Section Eyebrow (`.sec-title .sub-title`) | `Arimo, sans-serif` | `14px` | `700` | `27.2px` | `1px` (`uppercase`) |
| Section Heading H2 (`.sec-title h2`) | `Arimo, sans-serif` | `50px` (`40px` at `390px`) | `400` | `56px` | `normal` |
| Card / Subhead H3 | `Arimo, sans-serif` | `24px` | `400` | `30px` | `normal` |
| Card Title H4 | `Arimo, sans-serif` | `24px` | `700` | `34px` | `normal` |
| Micro Label H5 | `Arimo, sans-serif` | `14px` | `700` | `17.5px` | `normal` |
| Top Nav Links | `Arimo, sans-serif` | `18px` | `500` | `30px` | `normal` |
| Buttons (`.theme-btn`) | `Arimo, sans-serif` | `15px` | `700` | `24px` | `normal` (`uppercase`) |
| Footer Widget Title | `Arimo, sans-serif` | `24px` | `600` | `30px` | `normal` |

### Colour Palette (Grouped by Role)

| Role | Hex / RGBA | Usage |
| :--- | :--- | :--- |
| **Canvas Light** | `#FFFFFF` | Main page background, card surfaces, secondary button fill |
| **Surface Muted Light** | `#F4F4F4` | Alternating band backgrounds (`highlights-section`, `testimonials-section`, `city-program-section` base), icon tiles, contact icon circles, event location pills |
| **Watermark Light** | `#F6F6F6` | Large `180px` decorative `.big-title` behind section headings |
| **Dark Bar / Sticky Header** | `#111111` | `.header-top` utility bar and `.sticky-header` scrolled bar |
| **Dark Footer / Dark Ink** | `#222222` | Primary body/heading ink, `.main-footer` background, dark square card action buttons |
| **Secondary Body Ink** | `#666666` | Location pill text, muted card copy |
| **Footer Muted Ink** | `rgba(255, 255, 255, 0.6)` | Footer links and body text on `#222222` |
| **Placeholder Ink** | `#AAAAAA` | Newsletter input placeholder |
| **Primary Brand Accent** | `#2982E5` | Cobalt institutional blue: primary CTAs, eyebrows, active dot indicator, icon fills, event date badges, newsletter submit button, testimonial card top border (`2px solid #2982E5`), scroll-to-top dashed ring, hover fills |
| **Photo Scrims / Overlays** | `rgba(0, 0, 0, 0.5)`–`0.75` | Hero slides, `funfacts-section`, `video-section`, `contact-info-section`, and `page-title` dark photographic overlays |

### Dark Mode
- **Does not exist** (`hasDarkScheme: false`, no dark-mode toggle or CSS variables).
- However, the template natively pairs crisp light sections (`#FFFFFF` / `#F4F4F4` with `#222222` ink) with authoritative dark bands (`#111111` header/sticky bar, `#222222` footer, dark photo-overlay stats/CTA/contact blocks), which provides a direct blueprint for our required `dark` mode palette (`#111111` canvas, `#1A1D21`/`#222222` elevated cards, `#FFFFFF` primary ink, `#2982E5` accent).

### Layout & Breakpoints
- **Container (`.auto-container`):** Full-width centered wrapper with `90px` left/right padding at `>= 1200px`, dropping to `15px` left/right padding at `<= 1199px`.
- **Section Vertical Padding:** `120px` top/bottom on major sections (`about`, `programs`, `services`, `highlights`, `events`, `video`, `news`); `80px` / `50px` on `funfacts`; `90px` on `brand-logo-section`; `170px` / `210px` on `testimonials-section`.
- **Grid:** Bootstrap 12-column (`col-lg-*`, `col-md-*`, `col-xl-*`). Typical splits: `5/7` (About, Mayor), `7/5` (Highlights), `3x4` (`col-lg-4` Programs, Stats, Services, Events), `4x3` (`col-xl-3 col-lg-6` Projects, `col-lg-3 col-md-6` Contact info & Footer), `4/8` (`col-lg-3` / `col-lg-9` Footer top newsletter).
- **Responsive Breakpoints (`responsive.css` + Bootstrap):** `1590px`, `1500px`, `1400px`, `1299px`, `1199px`, `991px`, `767px`, `575px`, `350px`.
  - **Nav collapse:** Desktop menu (`.main-menu`) displays at `>= 1200px` (`display: block` at `1200px`); collapses to mobile drawer toggle (`.mobile-nav-toggler`) at `<= 1199px` (verified `display: none` at `1024px`, `991px`, `768px`, `390px`).
  - **Zero horizontal overflow** observed across `1200px`, `1024px`, `991px`, `768px`, and `390px` (`scrollWidth <= innerWidth`).

### Shape, Shadows & Z-Index
- **Border Radii:** Strictly rectilinear (`0px`) on buttons, cards, inputs, date badges, and containers; `2px` on footer newsletter button; `22.5px` pill only on `.event-block .location`; `50%` circular only on About contact icon links, Funfacts icon rings, Footer social circles, and `.scroll-to-top`.
- **Shadows:** Flat by default; soft elevation `0 10px 21.25px 3.75px rgba(0, 0, 0, 0.06)` on Service cards, Program cards, Event/News cards, and Testimonial boxes; `0 0 15px 0 rgba(0, 0, 0, 0.1)` on `.sticky-header`.
- **Dividers:** Section title signature divider (`— • • • —` with `#2982E5` active dot); hairline `1px` borders in Contact info 4-column bar, Brand logo separators, and Footer bottom border.
- **Z-Index Layers:** `.sticky-header` (`z-index: 999` when fixed), `.scroll-to-top` (`z-index: 100`), `.search-popup` / mobile drawer above header.

### Motion & Interactive Behaviour
- **Transitions:** `0.3s` on nav links and scroll-to-top; `0.5s` on buttons (`.theme-btn` features a horizontal `::before` sweep fill from `width: 0` to `100%` on hover, and a vertical pipe separator `|` before the arrow icon); `500ms` `translateY(0)` reveal on dropdown submenus.
- **Scroll Effects:** Sticky dark header appears on scroll; WOW.js scroll reveal (`fadeInUp` etc.); animated number counters in `funfacts-section`; `.scroll-to-top` button appears on scroll.
- **Carousels:** Hero uses Swiper (3 slides + prev/next hover arrows); Testimonials, News, and Brand Logos use Owl Carousel (`autoplay: true`, `autoplayTimeout: 6000`, `smartSpeed: 1000`, `loop: true`).
- **Video Pulse:** `@keyframes ripple` radial pulse ring around the `video-section` play button.

### Components Inventory
- **Buttons:** `.btn-style-one` (`#2982E5` fill, white bold 15px uppercase text, `16px 66px 16px 33px` with right-side vertical divider + arrow icon); `.style-two` (white fill, `#222222` ink); `.program-block .link-btn a` (`#222222` square icon button on bottom-right corner of notched card).
- **Cards:** Program cards (top-left notched icon corner + underlined category + blue dot + title + bottom-right square button), Service cards (left `#F4F4F4` icon well overhanging/inset + title + 2-line excerpt + arrow link + bottom blue hover border), Event cards (photo + overlapping blue date square + pill location + title + outlined CTA), News cards (photo + category dot + title + excerpt + 3-item meta footer).
- **Forms & Popups:** Footer newsletter input + blue submit button; Contact page inquiry form (`Your Name`, `Your Email`, `Subject`, `Message`); Search popup modal; Mobile slide-over drawer.
- **Icons:** Custom `icomoon` line icons (`32px–48px` inside cards/stats), `Font Awesome 5 Pro/Brands` (`14px–18px`), `Pe-icon-7-stroke`.

---

## 3. Homepage Section Inventory (Top to Bottom)

| Order | Reference Section | Height (1440px) | Layout & Purpose | Content Types & CTA | Interactions & Mobile Behaviour |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 0 | `header.main-header` | `172px` | 2-tier header: dark `#111111` top ticker bar (news label + text + phone + socials) + transparent overlay navbar over hero (logo, 6 links with dropdowns, divider, right action label, search trigger). | Brand logo, nav links, utility contact, search. | Sticky dark header (`#111111`) slides in on scroll; dropdowns on hover; collapses to mobile drawer below `1200px`. |
| 1 | `section.banner-section` | `800px` | Full-bleed dark-scrimmed hero slider (`65px` top offset below top bar). Left-aligned `70px` H1, `24px` subtitle, dual buttons (`READ MORE` blue + `VIRTUAL TOUR` white). | 3 photographic slides, headline, 1-sentence subtitle, 2 CTAs. | Swiper auto-play + hover prev/next arrows. Text scales to `67.3px` / stacks buttons cleanly at `390px`. |
| 2 | `section.about-section` | `894px` | Centered watermarked section title (`Governlia` 180px + blue eyebrow + 50px H2 + `— • • • —` divider) over 2-col `5/7`: left copy, 4 arrowed bullet points, 3 circular icon links; right 3-photo asymmetric collage (2 stacked + 1 tall). | Institutional overview, 4 value bullets, quick-contact icons, 3 photos. | Static showcase; stacks to single column below `992px`. |
| 3 | `section.funfacts-section` | `260px` | Full-width dark-overlay architectural banner with 3 equal metric columns (`col-lg-4 col-md-6`). Each has a circular white-ring icon (`~70px`), horizontal dash, label, and `36px` bold metric. | 3 institutional KPIs (`Area`, `Population`, `Languages`). | Count-up animation on scroll; 2-col at `768px`, 1-col stacked at `390px`. |
| 4 | `section.city-program-section` | `701px` | `#F4F4F4` band with subtle skyline silhouette at bottom. Centered title + 3 staggered white notched cards (`col-lg-4`, middle card raised `-30px` on desktop). | Icon, underlined category + blue dot, bold title, bottom-right dark `→` square button. | Hover turns notched shape / button blue `#2982E5`. Stagger flattens to uniform stack on mobile. |
| 5 | `section.mayor-message-section` | `886px` | 2-col (`5/7`): tall portrait photo on left (bleeding to bottom), leadership message on right (`Message From City Mayor`, leader name, sub-title, 2 paragraphs, handwritten signature). | Executive portrait, quote/message, signature. | Stacks photo above message on tablet/mobile. |
| 6 | `section.projects-section` | `371px` | Full-width edge-to-edge 4-column photo card strip (`col-xl-3 col-lg-6`) with dark overlay, eyebrow, `H3` title, and white square `→` button (hover state reveals excerpt). | 4 featured vertical/guide photo tiles. | Hover swaps to blue accent & excerpt; 2x2 grid at `992px`, 1-col stack on mobile. |
| 7 | `section.services-section` | `1366px` | Centered watermarked title + 3x3 grid (`col-lg-4 col-md-6`, 9 cards). White cards with soft shadow, left `#F4F4F4` icon box, title, 2-line summary, `→` link, and bottom `#2982E5` hover accent bar. | 9 practice/service cards. | Hover highlights icon well & bottom hairline in `#2982E5`. 2-col on tablet, 1-col on mobile. |
| 8 | `section.highlights-section` | `1056px` | `#F4F4F4` split showcase (`col-lg-7` left / `col-lg-5` right). Left: left-aligned section header, active highlight title + copy + blue CTA, 3 thumbnail selector tiles + prev/next square buttons. Right: large square/portrait feature image. | Interactive showcase with 3+ selectable items, thumbnails, detail copy, CTA. | Thumbnail click / prev-next arrows swap active highlight & right photo. Stacks vertically below `992px`. |
| 9 | `section.events-section` | `1021px` | Centered watermarked title + 3 staggered cards (`col-lg-4`, center card elevated). Top photo, overlapping `#2982E5` square date badge, pill time/location tag, title, outlined `READ MORE | →` button. | 3 milestone/event cards. | Uniform 1-col stack on mobile. |
| 10 | `section.video-section` | `668px` | Full-width dark-overlay photo band with centered bold/regular split H2 (`Experience The Great` bold + rest light), 1-line subtitle, and centered blue circular play button with pulsing concentric rings. | Impact banner + video lightbox trigger. | CSS `ripple` animation on play button; opens YouTube/video lightbox. |
| 11 | `section.testimonials-section` | `886px` | `#F4F4F4` band with giant `The Reviews` watermark + 3-column Owl Carousel of quote cards (`testimonial-block`): white card with `2px solid #2982E5` top border, italic `Merriweather` quote, 5 stars, bottom pointer arrow, circular avatar (`80x80`), name & role. | Client/visitor testimonials (3 visible desktop, 2 tablet, 1 mobile). | Auto-advancing Owl Carousel (`6000ms` interval, `1000ms` speed) + prev/next/dots. |
| 12 | `section.contact-info-section` | `588px` | Negative-margin overlapping dark photo-scrimmed card (`#222222` overlay, `90px 50px 60px` padding) bridging Testimonials and News. Centered white H2, subtitle, `• • •` divider, and 4 contact columns separated by thin vertical dividers. | 4 direct desk channels: Phone, Email, Emergency No., Office Hours. | 4 cols desktop -> 2x2 tablet -> 1-col stacked mobile. |
| 13 | `section.news-section` | `1097px` | Centered watermarked title + 3-column horizontal Owl Carousel of article cards (photo, underlined category + blue dot, bold H4, 2-line excerpt, hairline meta bar with author/date/comments) + 4 bottom bar-dots. | News / press / case-study articles. | Auto-advancing Owl Carousel (`6000ms`) with bar pagination dots. |
| 14 | `section.brand-logo-section` | `296px` | **Scrolling Logo / Partner Strip (Marquee/Carousel)** immediately above the footer on `#FFFFFF` canvas (`90px` top/bottom padding). Displays **5 items** simultaneously at `>= 992px` (`4` at `768px`, `2` at `600px`, `1` on `<600px`). | Monochrome partner marks separated by thin vertical `1px` dividers (`~#E5E5E5`). | Owl Carousel configured with `loop: true`, `autoplay: true`, `autoplayTimeout: 6000`, `smartSpeed: 1000` (leftward step advance). Adapts cleanly in Phase 7 to an accessible CSS continuous marquee respecting `prefers-reduced-motion` and pause-on-hover, rendering plain-text partner insurer names. |
| 15 | `footer.main-footer` | `757px` | `#222222` 3-band footer: (1) Top bar (`col-lg-3` white logo + vertical divider + `col-lg-9` "Signup For Newsletter" inline white input & `#2982E5` square `→` button); (2) 4-col body (`About Us` + social circles, `City Departments` 6 links, `Useful Links` 6 links, `Contact Us` address/phone/email with icons); (3) Bottom hairline copyright bar. | Brand summary, 12 links, full contact block, legal copyright. | Stacks cleanly to 2 cols on tablet (`md-6`) and 1 col on mobile. Floating `.scroll-to-top` dashed blue circle sits at bottom-right. |
