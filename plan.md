# Project Plan: Aether Arcana (Reverse-Engineered & Brand-Safe Cosmic Tarot Platform)

- **Workspace:** `C:\Users\nattc\OneDrive\Desktop\AI ลองไปเรื่อย\AetherArcana-Tarot`
- **Reference Inspected:** `https://www.cybermang.com/` (Mode A — Design DNA & Copyright-Safe Rebuild with tasteful enhancements)
- **Live Deployed URL:** Cloudflare Pages (`https://aether-arcana-tarot.pages.dev`) + GitHub Repository (`https://github.com/nattcharoen-beep/aether-arcana`)
- **Primary Goals:**
  1. Faithfully preserve cybermang.com's nocturnal cosmic design grammar: fixed blurred header (`72px`), centered hero with cosmic nebula backdrop, 3-card staggered overlapping showcase (`-mt-24`, center card lowered), SEO editorial intro, giant astrolabe/celestial wheel backdrop, 01–04 staggered staircase workflow, 6-item `<details>` FAQ accordion, dark privacy cookie drawer/modal, trilingual switcher (`TH / EN / ZH`), and matching subpages (`/pricing`, `/reading`, `/[lang]/blog`, `/[lang]/blog/[slug]`, `/about`, `/terms`, `/privacy`, `/login`, `/register`, `/forgot-password`, `/profile`, `/checkout`).
  2. Introduce thoughtful improvements ("เปลี่ยนแปลงนิดหน่อย"):
     - Original brand **AETHER ARCANA** (`Read the Unseen / Shape Your Path`), deep `#021322` abyss + `#f7dcb8` warm parchment + `#b83226` ember-crimson glow.
     - **Actually Functional Tarot Reading Room (`/reading`):** Immediate 2 free daily readings without blocking guests behind a login gate (plus full honest demo login/register & profile history saved locally), interactive **22 Major Arcana Deck Shuffling & Curved Spread Card Picker**, 3D card flip reveal animations, subtle canvas starlight drift (respecting `prefers-reduced-motion`), and rich trilingual (`TH / EN / ZH`) contextual readings.
  3. **100% Copyright-Free Assets:** Replace every proprietary logo, nebula photo, card texture, blog photo, zodiac SVG, corner icon, social logo, legal copy, and analytics pixel with freshly generated AI artwork (`public/images/`), bespoke inline/local SVGs, `@fontsource` SIL OFL open-source fonts (`Cormorant Garamond`, `Anuphan`, `Noto Sans Thai Looped`, `Inter`), and Lucide React (ISC) icons.

## Architecture & Tech Stack
- **Framework:** Next.js 16 (App Router, TypeScript, `output: 'export'` static edge bundle for Cloudflare Pages, `images: { unoptimized: true }`).
- **Styling:** Tailwind CSS v4 + CSS Custom Properties (`tokens.css`) matching reverse-engineered cybermang Design DNA.
- **Motion & Icons:** Framer Motion (`framer-motion` / `motion`) + Lucide React (`lucide-react`).
- **Testing & QA:** Build (`npx tsc --noEmit && npm run build`), headless Playwright visual & functional verification across `1440x900` desktop & `390x844` mobile, Windows PowerShell residue/copyright audit, 8-pillar `universal-web-auditor` + 6-phase security gate, and post-deploy live browser audit.

## Swarm Roster & Parallel Workstreams
- **Tier 0 (Director):** Main Agent — architecture, `plan.md`, `ledger.md`, `docs/cybermang-dna.*`, final integration & judge report.
- **Tier 1 Media & Assets (Parallel Image Generators):** Original Hero Nebula, Card Ember Texture, 5 Editorial Blog Covers, OG Share Banner.
- **Tier 1 Frontend Manager (`dept-manager`, `EnableSubagentTools: true`):** Orchestrates Next.js project scaffold, design tokens/fonts, trilingual dictionaries (`TH / EN / ZH`), and parallel Tier 2 UI & Engine Specialists:
  - Tier 2 Core Shell & Home Builder (Header, Mobile Drawer, Footer, Cookie Modal, Hero Starlight, Staggered Cards, Intro, Astrolabe Wheel SVG, 01–04 Steps, FAQ)
  - Tier 2 Interactive Tarot Engine & `/reading` + `/profile` + `/login` + `/register` + `/forgot-password` Builder (22 Major Arcana SVG cards + Shuffle/Flip UX + Trilingual Reading Synthesizer + Local History/Demo Auth)
  - Tier 2 Commerce, Editorial & Legal Builder (`/pricing`, interactive `/checkout` flow, `/th|en|zh/blog` + 5 rich multilingual articles + `/blog/[slug]`, `/about`, `/terms`, `/privacy` with `#clause-20`)
- **Tier 1 QA & Release Manager (`qa-tester` + `browser` subagent):** Local build, Playwright multi-viewport E2E + screenshot capture, `universal-web-auditor` residue scan, GitHub push (`gh`), Cloudflare Pages deploy (`wrangler pages deploy`), and live deployed verification.
- **Independent Auditor (`independent-auditor`, Read-Only `Pro`):** Final gate inspecting source diffs, copyright residue, security posture, and live verification proof before completion.
