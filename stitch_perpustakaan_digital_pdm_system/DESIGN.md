---
name: Perpustakaan Digital Majelis PDM
colors:
  surface: '#faf8ff'
  surface-dim: '#d2d9f4'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3ff'
  surface-container: '#eaedff'
  surface-container-high: '#e2e7ff'
  surface-container-highest: '#dae2fd'
  on-surface: '#131b2e'
  on-surface-variant: '#3e4947'
  inverse-surface: '#283044'
  inverse-on-surface: '#eef0ff'
  outline: '#6e7977'
  outline-variant: '#bdc9c6'
  surface-tint: '#006a63'
  primary: '#005c55'
  on-primary: '#ffffff'
  primary-container: '#0f766e'
  on-primary-container: '#a3faef'
  inverse-primary: '#80d5cb'
  secondary: '#006b5f'
  on-secondary: '#ffffff'
  secondary-container: '#6df5e1'
  on-secondary-container: '#006f64'
  tertiary: '#755b00'
  on-tertiary: '#ffffff'
  tertiary-container: '#cea72c'
  on-tertiary-container: '#503d00'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#9cf2e8'
  primary-fixed-dim: '#80d5cb'
  on-primary-fixed: '#00201d'
  on-primary-fixed-variant: '#00504a'
  secondary-fixed: '#71f8e4'
  secondary-fixed-dim: '#4fdbc8'
  on-secondary-fixed: '#00201c'
  on-secondary-fixed-variant: '#005048'
  tertiary-fixed: '#ffe08e'
  tertiary-fixed-dim: '#ecc246'
  on-tertiary-fixed: '#241a00'
  on-tertiary-fixed-variant: '#584400'
  background: '#faf8ff'
  on-background: '#131b2e'
  surface-variant: '#dae2fd'
typography:
  display:
    fontFamily: Plus Jakarta Sans
    fontSize: 38px
    fontWeight: '700'
    lineHeight: 46px
    letterSpacing: -0.025em
  display-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 38px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 26px
    fontWeight: '600'
    lineHeight: 34px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 19px
    fontWeight: '600'
    lineHeight: 26px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: -0.005em
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.025em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 2rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system reflects an institutional, progressive, and intellectually grounded digital library platform for an Indonesian regional Muhammadiyah leadership council (*Pimpinan Daerah Muhammadiyah*). It harmonizes contemporary civic software standards with disciplined Islamic academic reverence.

### Core Character
- **Institutional Dignity & Trust:** Structured layouts, authoritative yet accessible hierarchy, and rigorous contrast convey civic credibility and administrative order.
- **Progressive Islamic Modernism (*Tajdid*):** Eschews heavy ornamentation and archaic visual clichés. Spiritual and cultural identity is articulated through thoughtful proportion, refined emerald and warm gold accents, and bilingual typographic harmony (Indonesian Latin script alongside Arabic calligraphic typesetting).
- **Calm, Scholarly Focus:** Prioritizes reading ergonomics, generous whitespace, legible metadata densities, and distraction-free catalog navigation.

### Design Movement
**Minimalist Institutional Modernism.** High clarity, crisp 1px structural dividing lines, controlled atmospheric depth, and purposeful color usage where hues function primarily as semantic markers rather than arbitrary decoration.

## Colors

The palette operates in strict semantic roles to support focused cataloging, status tracking, and prolonged reading sessions.

### Palette Architecture
- **Primary (`#0F766E` Deep Teal / Emerald):** Anchor brand color used for dominant actions, active navigation states, primary focus states, and key interactive touchpoints.
  - *Primary Dark / Hover (`#115E59`):* Pressed and hover states for primary controls.
  - *Primary Subtle Tint (`#ECFDF5`):* Surface wash for active selection indicators, navigation items, and highlighted reading panels.
- **Secondary (`#14B8A6` Vibrant Teal):** Used for interactive data visualizations, progress track fills, interactive hover accents, and informational callouts.
- **Tertiary (`#C9A227` Warm Gold):** Applied sparingly to elevate premium scholarly collections (*Khazanah Utama*), verified manuscripts, and curated council recommendations. Never used for general interactive alerts.
- **Neutral Tone System:**
  - *Background Base (`#F8FAFC` Slate 50):* Low-fatigue canvas backdrop.
  - *Surface Canvas (`#FFFFFF` Pure White):* Clean card backgrounds, table containers, dialogs, and reading surfaces.
  - *Neutral Outline (`#E2E8F0` Slate 200):* Low-contrast perimeter boundaries defining structured components.
  - *Text Primary (`#0F172A` Slate 900):* High-legibility anchor for headlines and data values.
  - *Text Secondary (`#475569` Slate 600):* Accessible metadata, author attributions, call numbers, and supplementary instructions.
  - *Text Tertiary (`#94A3B8` Slate 400):* Inactive states, breadcrumb separators, and subtle timestamp stamps.

### Functional Status Tokens
- **Available / Tersedia:** Text `#065F46`, Foreground `#10B981`, Container `#D1FAE5`.
- **Reserved / In Queue / Menunggu:** Text `#92400E`, Foreground `#F59E0B`, Container `#FEF3C7`.
- **Overdue / Terlambat / Alert:** Text `#991B1B`, Foreground `#EF4444`, Container `#FEE2E2`.

## Typography

The typographic hierarchy balances structural catalog navigation with high-fidelity editorial readability.

### Typeface Roles
- **Primary Typeface (`Plus Jakarta Sans`):** Selected for its geometric clarity, humanist proportions, and balanced open counters. Utilized across UI controls, data grids, headlines, and general body reading.
- **Classical Script Role (`Amiri`, Serif fallback):** Dedicated exclusively to Arabic script elements—such as *Ayat*, *Hadits*, *Doa*, and theological matan citations.
  - Sizing for Arabic text must be set at least **1.2×** to **1.3×** the corresponding Latin point size (e.g., Arabic accompanying `body-md` should render at `19px–20px`) with a baseline line-height of `2.0` to preserve vocalization (*harakat*) clarity.
  - Reading direction is explicitly tagged with `dir="rtl"` and paired with Latin translations in `body-sm` or `body-md`.

### Editorial Hierarchy Rules
- Display and H1 elements utilize optical negative kerning (`-0.02em` to `-0.025em`) to maintain editorial presence across wide viewports.
- Body long-form text (book summaries, council fatwa abstracts) adheres strictly to line-heights between `1.6` and `1.65` with a comfortable reading measure of 60–75 characters per line.
- Badges, status markers, and library catalog classification tags (e.g., DDC numbers) leverage `label-sm` in uppercase or title-case with elevated tracking (`0.025em`).

## Layout & Spacing

Layout geometry is desktop-first, structured around a formal 12-column responsive fluid grid designed to support information-dense library indices, multidimensional search filters, and document preview engines.

### Grid & Breakpoints
- **Desktop (>= 1280px):** 12-column grid, max content width `1320px`, centered. Side gutters `1.5rem` (`24px`), outer canvas margin `2rem` (`32px`). Sidebar navigation occupies a fixed 260px or 3-column span; content area spans 9 columns.
- **Tablet (768px – 1279px):** 8-column layout. Filter sidebars collapse into a slide-over drawer triggered by a prominent filter pill. Content gutters adjust to `1.25rem` (`20px`).
- **Mobile (< 768px):** 4-column layout. Outer page margin tightens to `1rem` (`16px`), gutters scale to `1rem` (`16px`). Navigation transitions into a bottom navigation bar or top header modal drawer.

### Spacing Rhythms
- `space-xs` (4px): Micro-spacing between icon glyphs and associated badge labels.
- `space-sm` (8px): Internal button horizontal padding, field label-to-input gap, inline chip margins.
- `space-md` (16px): Standard container padding, list item vertical spacing, card sub-section divisions.
- `space-lg` (24px): Card internal padding, grid gaps for book displays, form section gaps.
- `space-xl` (40px): Segment separation, hero section padding, catalog header-to-table vertical rhythm.

## Elevation & Depth

Visual hierarchy combines low-contrast outlines with soft, atmospheric ambient shadows to avoid visual fatigue and preserve institutional seriousness.

### Elevation Architecture
1. **Level 0 (Flat Ground):**
   - Background canvas `#F8FAFC`.
   - Used for the primary app viewport canvas behind card surfaces.
2. **Level 1 (Structural Surface):**
   - Background `#FFFFFF` with a crisp `1px solid #E2E8F0` border.
   - Shadow: `0 1px 2px 0 rgba(15, 23, 42, 0.04)`.
   - Used for book catalog cards, data tables, filter toolbars, and segmented controls.
3. **Level 2 (Interactive Floating & Hover):**
   - Background `#FFFFFF` with `1px solid #CBD5E1`.
   - Shadow: `0 4px 6px -1px rgba(15, 23, 42, 0.06), 0 2px 4px -2px rgba(15, 23, 42, 0.04)`.
   - Used for hovered book cards, active dropdown menus, and popover tooltips.
4. **Level 3 (Modal & Overlay Layer):**
   - Background `#FFFFFF` with `1px solid #E2E8F0`.
   - Shadow: `0 20px 25px -5px rgba(15, 23, 42, 0.08), 0 8px 10px -6px rgba(15, 23, 42, 0.04)`.
   - Accompanied by a backdrop wash of `rgba(15, 23, 42, 0.45)` with a `backdrop-blur(4px)` treatment.
   - Used for quick-view modal readers, citation generators, and loan confirmation dialogs.

### Subtlety in Cultural Motifs
Islamic geometric tessellations (such as clean 8-point geometric star matrices / *khatam*) must never appear as high-contrast decorations. They are restricted to a **5% opacity monochrome SVG watermark** positioned in the background of the main hero banner and footer areas, lending institutional character without compromising typography or reading legibility.

## Shapes

The design system employs a roundedness factor of `2` (`0.5rem` / `8px` base), producing a balanced, contemporary contour that feels friendly while preserving organizational rectitude.

### Radius Assignments
- **Micro Radii (`4px` / `0.25rem`):** Checkboxes, inline code tokens, and small status indicators.
- **Base Components (`8px` / `0.5rem`):** Form inputs, buttons, segmented toggle items, and dropdown menus.
- **Large Containers (`12px` / `0.75rem` to `16px` / `1rem`):** Book grid cards, reading preview sheets, banner containers, and dialog panels.
- **Pill Form (`9999px` / `rounded-full`):** Category tags, metadata pills, availability badges, author avatars, and search filter chips.

## Components

### Buttons
- **Primary Button:** Solid `#0F766E`, `#FFFFFF` typography (`label-lg`), height `42px`, padding `0 18px`, radius `8px`. Hover: `#115E59`. Active: `#134E4A`. Focus visible: `2px solid #0F766E` with `2px` offset.
- **Secondary / Outline Button:** Surface `#FFFFFF`, border `1px solid #E2E8F0`, text `#0F766E`. Hover: background `#ECFDF5`, border `#0F766E`.
- **Tertiary / Ghost Button:** Borderless, text `#475569`. Hover: `#F1F5F9`, text `#0F172A`.
- **Featured / Khazanah CTA:** Background `#C9A227`, text `#FFFFFF`. Hover: `#B48F1F`.

### Form Fields & Search Inputs
- **Catalog Search Bar:** Large search field (`48px` height) with leading search icon (stroke width `1.75px`, `#94A3B8`), background `#FFFFFF`, border `1px solid #CBD5E1`, text `#0F172A`. Radius `12px` or `rounded-full`. Focus state features a sharp `2px` outline in `#0F766E`.
- **Standard Text Fields:** Height `40px`, border `1px solid #E2E8F0`, radius `8px`. Placeholder `#94A3B8`.
- **Checkboxes & Radios:** `18px × 18px`, border `1.5px solid #CBD5E1`, radius `4px` (checkbox) or `rounded-full` (radio). Checked state: fill `#0F766E` with white icon mark.

### Chips & Badges
- **Status Badges:** Fully rounded pills (`padding: 2px 10px`), font `label-sm`.
  - *Tersedia (Available):* Background `#D1FAE5`, text `#065F46`.
  - *Dipinjam / Mengantre (Reserved):* Background `#FEF3C7`, text `#92400E`.
  - *Terlambat (Overdue):* Background `#FEE2E2`, text `#991B1B`.
- **Curated / Khazanah Badge:** Background `#FEF9C3`, border `1px solid #FDE047`, text `#854D0E` with a leading warm gold star icon.
- **Filter Chips:** Height `32px`, border `1px solid #E2E8F0`, background `#FFFFFF`, text `#475569`, radius `rounded-full`. Selected state: `#ECFDF5` background, `#0F766E` border and label.

### Cards
- **Book Catalog Card:** Surface `#FFFFFF`, border `1px solid #E2E8F0`, radius `12px`, padding `16px`. Displays high-contrast book cover ratio (2:3 or 1:1.4), title in `label-lg`, author in `body-sm` (`#475569`), classification chip at the top right, and clear status badge at base. Hover elevation shifts smoothly to Level 2.
- **Fatwa & Decision Document Card:** Editorial emphasis with calligraphic Arabic title preview on top, Indonesian subject matter underneath, and download/preview actions pinned at the footer.

### Lists & Data Tables
- Header row uses `#F8FAFC` background with `1px solid #E2E8F0` border, labels styled in `label-md` `#475569`.
- Data rows alternate clean `#FFFFFF` with hover highlight `#F8FAFC`. Bottom row divider: `1px solid #F1F5F9`.
- Action cell aligns right with a contextual quick-action dropdown menu.

### Specialized Component: Bilingual Text Reader (Ayat / Matan Viewer)
- Dedicated container with light mint tint (`#ECFDF5`) or clean white with a thick 4px `#0F766E` left indicator border.
- Arabic passage aligned right using `Amiri` at `22px`, line-height `2.2`.
- Indonesian translation directly below in `Plus Jakarta Sans` `body-md` (`#334155`), line-height `1.6`.
- Metadata strip displaying Surah/Ayat or Kitab reference along with copy and citation export actions.