---
name: Warm Modern Pet Retail
colors:
  surface: '#f8f9ff'
  surface-dim: '#d8dadf'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3f9'
  surface-container: '#eceef3'
  surface-container-high: '#e6e8ee'
  surface-container-highest: '#e1e2e8'
  on-surface: '#191c20'
  on-surface-variant: '#4b4732'
  inverse-surface: '#2e3135'
  inverse-on-surface: '#eff0f6'
  outline: '#7d7760'
  outline-variant: '#cec7ab'
  surface-tint: '#6b5f00'
  primary: '#6b5f00'
  on-primary: '#ffffff'
  primary-container: '#f8dd1b'
  on-primary-container: '#6e6100'
  inverse-primary: '#e0c700'
  secondary: '#705d00'
  on-secondary: '#ffffff'
  secondary-container: '#ffd71f'
  on-secondary-container: '#715e00'
  tertiary: '#765a00'
  on-tertiary: '#ffffff'
  tertiary-container: '#ffd879'
  on-tertiary-container: '#795d00'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#fee324'
  primary-fixed-dim: '#e0c700'
  on-primary-fixed: '#201c00'
  on-primary-fixed-variant: '#514700'
  secondary-fixed: '#ffe170'
  secondary-fixed-dim: '#e9c400'
  on-secondary-fixed: '#221b00'
  on-secondary-fixed-variant: '#544600'
  tertiary-fixed: '#ffdf95'
  tertiary-fixed-dim: '#f3c02a'
  on-tertiary-fixed: '#251a00'
  on-tertiary-fixed-variant: '#594400'
  background: '#f8f9ff'
  on-background: '#191c20'
  surface-variant: '#e1e2e8'
typography:
  display-hero:
    fontFamily: Plus Jakarta Sans
    fontSize: 56px
    fontWeight: '700'
    lineHeight: 64px
    letterSpacing: -0.03em
  display-hero-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-section:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-section-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 26px
    fontWeight: '700'
    lineHeight: 34px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
  product-title:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 22px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 26px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 22px
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.04em
  price-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 22px
    fontWeight: '700'
    lineHeight: 28px
  price-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 17px
    fontWeight: '700'
    lineHeight: 22px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 0.75rem
  margin: 3rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style
The design system reflects a modern, playful minimalism tailored for high-end pet supplies in bilingual markets (English & Arabic). It rejects cluttered discount-store tropes in favor of an airy, tactile, and joyful boutique retail aesthetic.

The visual tone is warm, confident, and delightfully approachable:
- **65% Canvas & Ground:** Crisp white and warm off-white tones create high-end breathing space, allowing product photography to shine.
- **20% Structure & Contrast:** Deep charcoal tones supply clear typographic readability and structured architectural anchors.
- **15% Kinetic Energy:** Sunny canary yellows and golds offer deliberate accents for actions, highlights, and micro-interactions.
- **Bilingual Equilibrium:** Symmetrical consideration for both LTR (English) and RTL (Arabic) rendering, ensuring visual parity in weights, optical balances, and spacing.

## Colors
The palette balances vibrant, welcoming energy with clean, editorial restraint. It is strictly light mode to preserve a fresh, sunny, lifestyle-oriented storefront.

### Primary Accents
- **Primary Yellow (`#F8DD1B`):** Brand anchor. Used for primary CTAs, key tags, active navigational indicators, and primary visual focal points. Text on primary yellow must always be charcoal (`#121519`) for strict accessibility compliance.
- **Secondary Yellow (`#F5CE0D`):** Interactive hover states for primary controls, promotional flags, and category markers.
- **Dark Gold (`#DDAC0D`):** Active/pressed states, micro-badges, and star-rating highlights.

### Charcoal & Monochromes
- **Primary Charcoal (`#121519`):** Primary text, major headlines, deep icons, and high-contrast solid secondary elements.
- **Secondary Dark (`#2E3137`):** Subtitles, meta-information, secondary body copy.
- **Muted Dark (`#3F4247`):** Tertiary information, form field labels, breadcrumbs.
- **Neutral Gray (`#86898B`):** Placeholder text, inactive indicators, disabled buttons, subtle icons.

### Surfaces & Borders
- **Pure White (`#FFFFFF`):** Base card surfaces, elevated sheets, input fields, and modal containers.
- **Warm Off-White (`#FAFAF7`):** Canvas background across all viewports to reduce eye fatigue and infuse warmth.
- **Soft Surface (`#F5F5F2`):** Subtle container backgrounds, cart summary strips, pill badges, and table headers.
- **Light Border (`#E8E8E5`):** Structural 1px outlines on cards, dividers, and input borders.

## Typography
Typographic rhythm combines geometric clarity with rounded, friendly humanist terminals.

### Font Pairings & Localization
- **Primary Latin Font:** `Plus Jakarta Sans` across all headings, body, and labels.
- **Arabic Localization:** Substitute with `IBM Plex Sans Arabic` for all Arabic content. Maintain equivalent sizing and bump line heights by +2px to account for ascender and descender characteristics in Arabic script.

### Typographic Principles
- Headings use tight negative tracking (`-0.02em` to `-0.03em`) to deliver modern editorial cohesion.
- Price figures (`price-lg`, `price-md`) always render in bold weight. In Arabic, display currency as `ر.س` (or SAR in English) positioned according to standard localized conventions with matching baseline alignment.
- Product titles are restricted to 2-line maximum clamping (`line-clamp-2`) to preserve card grid alignment.

## Layout & Spacing
The layout relies on a fluid 12-column responsive grid set within a maximum container width of `1360px`.

### Grid Structure
- **Desktop (1024px+):** 12 columns, 24px gutters, 48px outer page margin.
- **Tablet (768px - 1023px):** 8 columns, 16px gutters, 32px outer page margin.
- **Mobile (< 768px):** 4 columns, 12px gutters, 16px outer page margin.

### Section Flow & Reflow
- **Product Grids:** 4-column display on desktop, 3-column on tablet, and a strict 2-column card layout on mobile.
- **Vertical Hierarchy:** Section blocks maintain generous separation (`3.5rem` to `5rem` on desktop, `2.5rem` on mobile) to maintain an elevated, editorial retail atmosphere.
- **RTL Mirroring:** Full mirror transformation across flex and grid structures when rendering Arabic: column alignments, horizontal scrolling carousels, and directional icon badges reverse natively.

## Elevation & Depth
The design relies on flat structural clarity accented with subtle, warm ambient depth. Harsh drops and multi-layered skeuomorphic shadows are deliberately avoided.

- **Base Surfaces (`#FFFFFF` on `#FAFAF7`):** Separated by structural 1px borders in `#E8E8E5`.
- **Card Hover Elevation:** On hover, product cards lift seamlessly using an ambient shadow: `0 8px 24px -4px rgba(18, 21, 25, 0.06), 0 2px 6px -1px rgba(18, 21, 25, 0.03)`. The border remains intact.
- **Flyouts & Dropdowns:** Elevated with `0 12px 32px -4px rgba(18, 21, 25, 0.08)` and bounded by `#E8E8E5`.
- **Sticky Elements (Navigation & Floating Cart):** Backdrop filter blur (`backdrop-filter: blur(12px)`) at 85% opacity (`rgba(250, 250, 247, 0.85)`) over a bottom 1px divider in `#E8E8E5`.

## Shapes
Shapes express a warm, welcoming geometry without turning infantile or cartoonish. 

- **Primary Interactive Elements (Buttons, Inputs, Selectors):** Smoothly curved at `12px` to `14px` border radius (`rounded-md` to `rounded-lg`).
- **Cards & Containers:** Generously sculpted at `16px` (mobile cards) to `20px` (desktop product and collection cards).
- **Pills, Badges & Chips:** Fully pill-shaped (`9999px`) to emphasize touch-friendliness and dynamic filtering.
- **Nested Media:** Product image frames inside cards inherit a coordinated inner radius of `12px` to `14px` with a 4px inset cushion.

## Components

### Buttons
- **Primary CTA:** Background `#F8DD1B`, text `#121519` (bold), height `48px` (large) or `40px` (medium), radius `14px`. Hover: `#F5CE0D`. Active: `#DDAC0D`.
- **Secondary CTA:** Background `#121519`, text `#FFFFFF`, radius `14px`. Hover: `#2E3137`.
- **Outline / Ghost:** Background transparent, 1.5px border `#E8E8E5`, text `#121519`. Hover: Background `#F5F5F2`, border `#86898B`.
- **Icon Buttons (Add-to-Cart, Wishlist):** Circular or `12px` rounded square. 40px bounding box. In product cards, wishlist defaults to transparent with `#3F4247` stroke; filled with `#F8DD1B` on active.

### Product Cards
- **Structure:** Surface `#FFFFFF`, border 1px solid `#E8E8E5`, radius `18px`, padding `12px` to `16px`.
- **Image Container:** Background `#FAFAF7`, radius `14px`, 1:1 aspect ratio, overflow hidden.
- **Labels / Badges:** Floating top-start badge (e.g., "New", "100% Organic") in pure `#F8DD1B` pill with `#121519` 11px bold text.
- **Pricing:** Prominent `price-md` in `#121519`. Original discount prices in `#86898B` with strikethrough. SAR currency prefix/suffix styled cleanly in 13px medium.

### Chips & Filters
- **Default State:** Background `#FFFFFF`, 1px border `#E8E8E5`, text `#3F4247`, pill-radius `9999px`, padding `8px 16px`.
- **Selected State:** Background `#121519`, text `#FFFFFF`, border `#121519`.
- **Sale / Special Chip:** Background `#F8DD1B`, text `#121519`, border `#F8DD1B`.

### Form Fields & Inputs
- **Input Box:** Surface `#FFFFFF`, 1.5px border `#E8E8E5`, radius `12px`, height `46px`, padding horizontal `16px`. Text `#121519`, placeholder `#86898B`.
- **Focus State:** Border `#121519` with a subtle outer ring `0 0 0 3px rgba(248, 221, 27, 0.35)`.
- **Search Bar:** Pill-shaped variant (`radius: 9999px`) with search icon in `#86898B` and clear button.

### Selection Controls
- **Checkboxes:** 20x20px, radius `6px`, border 1.5px `#86898B`. Checked: Background `#F8DD1B`, border `#F8DD1B`, checkmark `#121519`.
- **Radio Buttons:** Circular 20px, border 1.5px `#86898B`. Selected: 6px inner dot `#121519` within a `#F8DD1B` halo.

### Specialized Pet Commerce Modules
- **Pet Profile Switcher:** Compact header avatar pills (Dog, Cat, Bird) allowing personalized catalog filtering.
- **Weight / Subscription Selector:** Radio card groups with rounded `12px` borders, clearly displaying price per kg and delivery interval tags.