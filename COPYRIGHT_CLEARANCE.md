# Aether Arcana — Copyright Clearance & Open-Source Attribution Ledger

**Project:** Aether Arcana (`aether-arcana-tarot`)  
**Brand Identity:** Original fictional sanctuary brand (`Aether Arcana Studio`, `hello@aether-arcana.studio`, `https://aether-arcana.studio`)  
**Audit Date:** December 1, 2026  

---

## 1. Brand, Copy & Editorial Content
- **Brand Name & Marks:** `Aether Arcana` and its tagline *"Read the Unseen • Shape Your Path"* are 100% original creations authored exclusively for this repository.
- **Trilingual Copy (`th`, `en`, `zh`):** All UI copy, 22 Major Arcana card interpretations (`src/data/tarotDeck.ts`), 5 multilingual essays (`src/data/blogPosts.ts`), and legal/policy texts (`src/lib/locales/*.ts`) are freshly authored original text.
- **Zero Third-Party Trademarks:** Contains zero third-party tarot studio trademarks, zero corporate registration identifiers, and zero copied brand slogans.

## 2. Custom Cosmic UI & Vector Artwork
- **Inline SVG Astrolabe & 22 Major Arcana Emblems:** Every geometric astrolabe ring, orbital arc, card back filigree, QR preview motif, and Major Arcana glyph is rendered cleanly via original inline SVG geometry (`#f7dcb8` parchment gold, `#b83226` / `#dc4e41` crimson, `#021322` abyssal navy).
- **Favicon (`public/favicon.svg`):** Original bespoke vector emblem created for Aether Arcana.

## 3. Raster Images (`public/images/`)
Full provenance and dimensions are audited in [`public/images/PROVENANCE.md`](./public/images/PROVENANCE.md):

| Asset | Source & License | Notes |
| --- | --- | --- |
| `public/images/hero-nebula.jpg` | **NASA Public Domain** (JWST NIRCam Carina Nebula, color-graded for Aether Arcana) | Royalty-free public domain per NASA Image and Media Guidelines; no watermarks. |
| `public/images/card-ember.jpg` | **Original Procedural Art** | Bespoke Python-synthesized obsidian slate & crimson-amber radial glow. |
| `public/images/og-cover.jpg` | **NASA Public Domain + Original Procedural Overlay** | Cropped JWST nebula with bespoke geometric astrolabe overlay; zero embedded text. |
| `public/images/blog-1.jpg` | **Original Synthetic Editorial Art** | Bespoke 16:9 nocturnal tarot spread illustration generated for Aether Arcana. |
| `public/images/blog-2.jpg` | **Original Synthetic Editorial Art** | Bespoke 16:9 parchment constellation journal illustration generated for Aether Arcana. |
| `public/images/blog-3.jpg` | **Original Synthetic Editorial Art** | Bespoke 16:9 stone archways & astrolabe reflection illustration generated for Aether Arcana. |
| `public/images/blog-4.jpg` | **Original Synthetic Editorial Art** | Bespoke 16:9 midnight lunar desk & armillary sphere illustration generated for Aether Arcana. |
| `public/images/blog-5.jpg` | **Original Synthetic Editorial Art** | Bespoke 16:9 observatory astrolabe geometry illustration generated for Aether Arcana. |

## 4. Open-Source Typography (`@fontsource`)
All web fonts are self-hosted locally via npm packages (zero external Google Fonts runtime calls):
- `@fontsource/cormorant-garamond` — **SIL Open Font License 1.1 (OFL-1.1)**
- `@fontsource/anuphan` — **SIL Open Font License 1.1 (OFL-1.1)**
- `@fontsource/noto-sans-thai-looped` — **SIL Open Font License 1.1 (OFL-1.1)**
- `@fontsource/inter` — **SIL Open Font License 1.1 (OFL-1.1)**

## 5. Icons & Runtime Packages
- `lucide-react` — **ISC License**
- `next`, `react`, `react-dom` — **MIT License**
- `tailwindcss`, `@tailwindcss/postcss` — **MIT License**
- `framer-motion` — **MIT License**
- `typescript` — **Apache-2.0 License**

## 6. Analytics, Trackers & Commerce Integrity
- **Zero Analytics / Ad Trackers:** Zero third-party tracking scripts, zero social pixels, and zero behavioral retargeting tags anywhere in the codebase.
- **Local-First Session & Simulated Checkout:** Account state, reading history, and simulated checkout tier activation operate strictly inside browser `localStorage` with clear UI transparency banners and zero real financial processing.
