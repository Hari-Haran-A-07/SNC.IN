# CHANGELOG — SRI NEYA CRANE SERVICES (SNC)

All notable changes to the SNC enterprise platform are documented in this file.

---

## [1.4.0] — 2026-12-13 — Initial Intro Animation & Ambient Looping Emblem

### Added
- **Branding Asset**: Extracted transparent yellow-and-black Hanuman + SNC mountain emblem (`assets/images/snc-hanuman-emblem-dark.png`) for matte-black `#111111` staging
- **Initial Intro Overlay**: Added `#intro-overlay` on `index.html` playing first before the existing 3D crane-lifting preloader (`crane-loader.js`), featuring golden mountain-peak ambient glow, slow upward-drifting yellow embers (`<canvas>`), gentle localized sash ripple, Skip Intro (`#skip-btn`), Escape dismissal, and optional `snc-intro.mp4` video slot
- **Homepage Header Looping Emblem**: Integrated `#snc-hero-emblem-stage` in the homepage hero and a `Replay Intro` trigger while preserving all existing crane loader and automation animations
- **Motion Engine**: Created `assets/js/intro-animation.js` with `IntersectionObserver` scroll-triggered `.snc-reveal` animations across all pages (`prefers-reduced-motion` compliant)
- **PWA**: Updated `sw.js` cache to `snc-crane-v1.3.0` with `intro-animation.js` and `snc-hanuman-emblem-dark.png`

---

## [1.3.0] — 2026-12-13 — Official Logo Branding, Popups & Poppins Typography

### Added
- **Branding**: Integrated the official Hanuman + SNC mountain emblem (`assets/images/snc-official-logo.png`) across all navbars, mobile drawers, footers, favicons, Apple touch icons, Open Graph/Twitter previews, and PWA `manifest.json`
- **Popups & Modals**: Added official logo badges across `#bookingModal`, `openWorkDetail()`, `selectVehicle()`, and a new session-gated welcome pop-in modal (`initWelcomePopup()`) in `assets/js/main.js`

### Changed
- **Typography**: Switched website heading and body font stack across `assets/css/style.css` and all HTML Tailwind configs to **Poppins** (Google Fonts)
- **PWA**: Bumped `sw.js` cache to `snc-crane-v1.2.0` and added `snc-official-logo.png` to `CORE_ASSETS`

---

## [1.2.1] — 2026-12-13 — Hotline & 12T–16T Fleet Standardization

### Changed
- **Contacts**: Replaced primary hotline number `+91 7373399937` with `+91 7373399936` across all pages, WhatsApp links, JSON-LD, `security.txt`, and `README.md`
- **Fleet**: Standardized crane catalog, booking dropdowns, fleet tracker telemetry, completed works showcase, and load calculator to accurately reflect SNC's **12T to 16T** mobile hydraulic fleet (ACE 12XW, ACE 14XW, ACE 16XW, and dual 12T–16T tandem rigging) and removed unstocked higher-tonnage tiers

---

## [1.2.0] — 2026-12-13 — Accessibility, Navigation & UX Polish

### Added
- **Config**: `.editorconfig` for consistent UTF-8, LF line endings, and 2-space indentation
- **A11y**: Skip-to-content links and `<main id="main-content">` landmarks across `fleet.html`, `emergency.html`, `projects.html`, `contact.html`, and `tracking.html`
- **A11y**: `Escape` key dismissal, `role="dialog"`, `aria-modal`, and `aria-expanded` state management for modals and mobile drawer
- **A11y**: Keyboard `ArrowLeft`/`ArrowRight` navigation, focus pause, and `prefers-reduced-motion` handling on the project carousel
- **Forms**: Shared `window.validateSncPhone` validator and toast dispatch feedback on contact and emergency forms
- **UI**: Caterpillar-styled floating Back-to-Top button (`.snc-back-to-top`) with print suppression
- **UI**: Wired `.snc-current-year` auto-updating spans across all HTML footers and added favicon/manifest/`main.js` to `404.html`

### Fixed
- **Links**: Corrected missing `+91` country code in `index.html` secondary emergency telephone link and added `rel="noopener noreferrer"` to external `target="_blank"` links
- **Navigation**: Added missing `3D Automation Lab` link to mobile drawers on all subpages

### Changed
- **PWA**: Upgraded `sw.js` cache (`snc-crane-v1.1.0`) with favicon/logo/404 precaching and same-origin runtime caching
- **SEO**: Refreshed `sitemap.xml` `<lastmod>` timestamps to `2026-12-13`

---

## [1.1.0] — 2026-11-13 — Platform Quality & SEO Hardening

### Added
- **SEO**: `robots.txt` for search engine crawl policies
- **SEO**: `sitemap.xml` with full page index and priorities
- **SEO**: JSON-LD structured data (`LocalBusiness`, `EmergencyService`) in `index.html`
- **SEO**: Open Graph and Twitter Card social meta tags on all 8 pages
- **PWA**: `manifest.json` with Caterpillar Yellow branding and standalone display
- **PWA**: `sw.js` service worker with offline caching strategy
- **PWA**: Service worker registration in `main.js`
- **UI**: Custom Caterpillar-themed `404.html` error page
- **UI**: SVG favicon `assets/images/favicon.svg` with SNC triangle emblem
- **UI**: Favicon, Apple touch icon, manifest and theme-color meta linked across all pages
- **A11y**: Skip-to-content keyboard link on all pages
- **A11y**: ARIA landmark `<main id="main-content">` on all pages
- **A11y**: `prefers-reduced-motion` media query in `style.css`
- **A11y**: High-visibility `focus-visible` keyboard focus rings in `style.css`
- **Perf**: `preconnect` and `dns-prefetch` hints for fonts and CDN on all pages
- **Security**: `.well-known/security.txt` per RFC 9116
- **Styles**: Comprehensive print stylesheet for fleet specs and emergency contacts
- **Forms**: Phone number validation on booking form
- **JS**: Auto-updating copyright year utility
- **Docs**: `CHANGELOG.md`

### Changed
- Upgraded print styles from minimal to full page-break and colour-safe rules

---

## [1.0.0] — 2026-10-05 — Initial Release

### Added
- ACE-style geometric stencil SNC logo with Caterpillar Yellow branding
- Soundboard with chain tension snap in Automation Lab
- Physical modal lifting chain sound with multi-link cascade clatter
- Interactive crane lifting automation, chain sound engine, preloader
- Full Sri Neya Crane Services enterprise website (Caterpillar UI)
- 1,500+ works completed real-time dashboard
- Live GPS fleet tracker
- 24/7 emergency dispatch portal
