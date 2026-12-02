# CyberMang Design DNA Specification & Architectural Trade-Offs

- **Reference URL:** `https://www.cybermang.com/`
- **Target Rebuild Brand:** `Aether Arcana` (100% original brand, copy, and copyright-free assets)
- **Measured Viewports:** `1440x900` (desktop), `768x1024` (tablet), `390x844` (mobile)

## 1. Stage 1 — Visual Measurements (>5% Surface Primacy)

### Color Roles
- **Canvas Void Background:** `#021322` (adapted closely from `#001525` abyssal navy)
- **Deep Translucent Surface (Nav / Auth):** `#061b2c` at 60% alpha with `blur(12px)`
- **Elevated Card Surface:** `#13293c` to `#183146` with bottom-left radial crimson illumination
- **Single-Hue Accent (CTAs / Hover Glow):** `#b83226` (hover `#a0291f`, bright border highlight `#dc4e41`)
- **Primary Serif & Heading Text:** `#f7dcb8` (warm parchment, contrast >13:1 on `#021322`) and `#ffffff` on hero display text
- **Kicker Micro-Labels:** `#f5b8a8` (`11px-14px`, uppercase, `0.3em` letter-spacing)
- **Body Copy:** `#c4cad2` (cool mist gray, `leading-7` / `leading-8`)
- **Hairline Borders:** `rgba(247, 220, 184, 0.12)` default, `rgba(255, 255, 255, 0.28)` active/dividers

### Typography & Scale
- **Display Serif Stack:** `Cormorant Garamond`, fallback `Anuphan`, `Georgia`, `serif` (weight `400`, tight `-0.01em` tracking, `line-height: 1.05`)
- **Body / Thai UI Sans Stack:** `Anuphan`, `Noto Sans Thai Looped`, `Inter`, `sans-serif` (weights `400`, `500`, `600`)
- **Type Scale (`px`):** Hero Display `96` (`48` mobile) -> Section H2 `48` (`30` mobile) -> Card H3 `36` (`24` mobile) -> Nav/Body `18`/`16` -> Kicker `11-14`

### Spacing, Grid & Shape
- **Container Max Width:** `1280px` (`max-w-7xl`), horizontal gutters `clamp(1.5rem, 5vw, 4rem)`
- **Header:** Fixed `72px` height (`h-18`), blurred translucent shell with `1px` active bottom indicator
- **Radii Discipline:** `0px` on all buttons, feature cards, pricing panels, auth modals, and form inputs; `9999px` reserved strictly for prompt chips and circular icon badges

## 2. Stage 2 — Repeatable Component Systems

| Pattern Name | Exact Evidence | System Role |
|---|---|---|
| **Translucent Blurred Top Rail** | `72px` fixed bar, `30%` background alpha + `blur(12px)`, `1px` white glow underline on active link | Anchors navigation and `TH / EN / ZH` switcher without opaque header crowding |
| **Overlapping Asymmetric Card Trio** | `-96px` negative top margin into hero bottom, `352x500px` desktop cards, `+40px` vertical offset on card #2 | Creates editorial visual continuity between full-bleed hero and main sections |
| **Directional Ember Glow Card** | Mineral texture + `radial-gradient(69% 69% at 25% 115%, #b83226, transparent)` at `60%` opacity + `blur(59px)` | Separates interactive cards from midnight void while reserving upper space for text |
| **Staggered Vertical Staircase Grid** | `lg:grid-cols-4` with stepped top padding (`0px`, `64px`, `128px`, `192px`) and `1px` vertical `::after` dividers | Guides reading order across numbered `01-04` steps without boxy containers |
| **Native `<details>` FAQ Accordion** | Zero-box horizontal divider rows with `180deg` chevron rotation on `[open]` | Keeps answers scannable with minimal DOM overhead and native keyboard a11y |

## 3. Stage 3 — Design Trade-Offs (`Trigger -> Decision -> Reason -> Evidence`)

1. **Zero-Radius Rectilinear Framing vs Rounded Pill Interfaces**
   - *Trigger:* Online divination platforms risk looking like generic SaaS templates when styled with rounded-xl corners.
   - *Decision:* Apply `border-radius: 0px` consistently across buttons, cards, modals, and form inputs, saving circular `9999px` shape only for prompt suggestion chips and 32px icon circles.
   - *Reason:* Sharp poster corners maintain editorial authority and visual tension alongside organic nebula artwork.
   - *Evidence:* Observed `0px` radius on Hero `BEGIN JOURNEY` button and 3 lower feature cards in `final_step_73.png`.

2. **Asymmetric Vertical Staircase vs Flat Equal-Height Rows**
   - *Trigger:* Stacking multiple 3-column and 4-column blocks vertically on 1280px screens creates grid monotony.
   - *Decision:* Drop the middle feature card by `40px` and offset the `01-04` steps downward in `64px` increments against translucent vertical dividers.
   - *Reason:* Pulls the visitor smoothly down the scroll path while exposing dark negative space around the celestial wheel backdrop.
   - *Evidence:* Desktop layout metrics (`lg:mt-10` on center card; `0/16/32/48` step utilities on `01-04` columns).

3. **Bottom-Left Warm Illumination vs Even Flat Card Backgrounds**
   - *Trigger:* Dark `#13293c` containers over a `#021322` page canvas risk fading into low contrast.
   - *Decision:* Anchor cards with a blurred crimson radial glow concentrated at `25% 115%` combined with faint `1px` perimeter hairlines.
   - *Reason:* Delivers warm candlelit depth at the base while keeping `#f7dcb8` headings bright and unobstructed at the top.
   - *Evidence:* Visual hierarchy in the 3 overlapping hero-seam cards (`final_step_73.png`).

4. **Restraint Principle: Restrained Two-Pole Palette & Zero Heavy 3D**
   - *Trigger:* Esoteric themes often accumulate multi-color gradients, heavy WebGL shaders, and ornate borders that hurt legibility and load speed.
   - *Decision:* Exclude `<video>`, WebGL `<canvas>` bloat, and competing hues — rely strictly on midnight navy surfaces, `#f7dcb8` parchment ink, `#b83226` vermilion CTAs, an SVG astrolabe ring, and subtle GPU-friendly CSS transitions (respecting `prefers-reduced-motion`).
   - *Reason:* Protects Thai/English/Chinese reading comfort and guarantees fast edge loading under static Cloudflare Pages export.
   - *Evidence:* Zero heavy shader/video stacks on target DOM; fast static CSS rendering.
