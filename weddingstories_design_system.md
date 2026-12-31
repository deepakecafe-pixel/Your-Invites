---
name: "WeddingStories - Editorial Luxury"
description: "An editorial luxury design system for WeddingStories, blending modern Indian wedding opulence with soft ivory, champagne gold, and royal crimson."
---

## Overview

WeddingStories is a premium Indian Wedding Invitation Website Builder SaaS platform. The design language balances the warmth and ceremonial richness of modern Indian weddings with the clarity and effortless usability of a contemporary consumer SaaS product. Surfaces feel like fine cotton-rag invitation stationery—soft ivory and warm champagne—anchored by deep royal crimson and muted champagne gold accents. The interface avoids generic dashboard clutter, favouring generous breathing room, refined editorial typography, and tactile, mobile-first presentation.

## Colors

The palette preserves the brand's signature Royal Crimson (`#8B2438`) and Champagne Gold (`#D6B477`) against soft ivory (`#FFFDF9`) and warm champagne (`#F8F3ED`) grounds, paired with deep espresso ink (`#282321`). Companion tonal containers and accessible `on-*` roles are derived from the tonal spread so every interactive control and text surface clears WCAG AA contrast.

- **Primary (`#8B2438`):** Used for primary actions, active filter states, and key focal highlights. Paired with `#FFFFFF` text.
- **Secondary (`#D6B477`):** Used for luxury accents, premium badges, and celebratory highlights. Paired with `#271900` text for crisp legibility.
- **Surfaces:** Soft Ivory (`#FFFDF9`) forms the main canvas; Warm Champagne (`#F8F3ED`) and Silk Sand (`#EEE0D7`) create subtle tonal layering without heavy borders.

```yaml
colors:
  primary: "#8B2438"
  on-primary: "#FFFFFF"
  primary-container: "#FFECED"
  on-primary-container: "#66041F"
  secondary: "#D6B477"
  on-secondary: "#271900"
  secondary-container: "#FFEFD7"
  on-secondary-container: "#412D00"
  background: "#FFFDF9"
  on-background: "#282321"
  surface: "#F8F3ED"
  on-surface: "#282321"
  surface-container-lowest: "#FFFFFF"
  surface-container: "#EEE0D7"
  on-surface-variant: "#665C56"
  muted-text: "#81766F"
  outline: "#D1C4BC"
  outline-variant: "#E6DDD6"
  success: "#206B4A"
  on-success: "#FFFFFF"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  ink-dark: "#24151D"
  on-ink-dark: "#FFFDF9"
```

## Typography

A three-family editorial hierarchy pairs **Playfair** for authoritative, magazine-grade headings, **Poppins** for clean, legible interface controls and descriptions, and **Great Vibes** exclusively for ceremonial couple names and decorative script flourishes. Every display and headline token above `32px` includes a `-mobile` counterpart for `390px` viewports.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 62px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Playfair"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Playfair"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Playfair"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Playfair"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: 0px
  script-lg:
    fontFamily: "Great Vibes"
    fontSize: 40px
    fontWeight: 400
    lineHeight: 48px
    letterSpacing: 0px
  script-lg-mobile:
    fontFamily: "Great Vibes"
    fontSize: 30px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Poppins"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Poppins"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Poppins"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Poppins"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Poppins"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Poppins"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

Mobile-first fluid grid at `390px` (2-column template card grid with `12px` gutters and `16px` page margins) expanding to a centered `1280px` max-width container on desktop (4-column template card grid with `24px` gutters and `48px` horizontal padding). Spacing follows a strict `4px` / `8px` rhythmic scale.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on tonal surface stepping (`background` -> `surface` -> `surface-container-lowest` cards) paired with delicate `1px` warm borders (`outline-variant`) and soft, warm-tinted ambient shadows on elevated cards and phone mockups. Glassmorphism and heavy drop shadows are avoided to preserve an editorial print-inspired feel.

## Shapes

Refined, approachable geometry: pill-shaped (`9999px`) primary buttons and category filter chips contrast with softly rounded (`16px`–`24px`) invitation cards and device frames.

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 28px
  full: 9999px
```

## Motion & Micro-interaction

Motion feels graceful and unhurried—like turning a heavy invitation card. Interactive controls respond crisply in `150ms`, while card hovers and view transitions glide smoothly over `250ms`–`350ms` using `transform` and `opacity` only. Respect `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  card-hover:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, celebratory, and effortless—like a personal wedding stationery concierge. Avoid technical jargon ("deploy", "configure", "HTML", "slug") in customer-facing copy.
- **Capitalisation:** Title Case for section headlines and template names; Sentence case for descriptions, form labels, and helper copy.
- **Button and action labels:** Action-oriented and inviting ("Explore Templates", "Make Your Own", "Live Preview", "Make This Invitation Yours", "Create Your Invitation").
- **Numbers & Dates:** Indian date conventions (`27 February 2027`) and INR (`₹`) pricing where shown.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
