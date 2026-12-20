---
name: "DaurHijau — Sistem Pengolahan Sampah & Daur Ulang"
description: "An eco-friendly, mobile-first design system in Indonesian for waste collection, sorting education, and recycling operations."
---

## Overview

DaurHijau embodies a clean, trustworthy, and approachable eco-friendly visual language for **Sistem Pengolahan Sampah dan Daur Ulang**. Designed for two distinct user roles—**Pelanggan** (households, schools, offices, businesses) and **Admin** (waste management operators)—the interface balances everyday simplicity with operational clarity.

The aesthetic follows a **Modern Minimalist** approach: generous white and soft-botanical surfaces, crisp leaf-green primary actions, rounded cards with gentle tonal separation, and clear Material Symbols Outlined icons. Every screen prioritizes scannable metrics, legible Indonesian copy, and friction-free mobile-first ergonomics.

## Colors

The palette centers on a deep, accessible **Eco Forest Green** (`#006030`) paired with crisp white (`#FFFFFF`) and soft botanical off-white (`#F6FBF3`) surfaces. Semantic status tokens (`success`, `warning`, `error`) are reserved strictly for pickup status, payment state, and sorting category badges.

- **Primary:** Deep forest green for primary CTAs, active navigation states, and key environmental impact metrics.
- **Secondary:** Muted sage green for secondary actions, category chips, and supporting containers.
- **Surfaces:** Crisp white cards (`surface-container-lowest`) layered over soft botanical tint (`surface`) or vice versa with subtle `outline-variant` hairlines.

```yaml
colors:
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  light:
    primary: "#006030"
    on-primary: "#FFFFFF"
    primary-container: "#1B7A43"
    on-primary-container: "#ABFFBF"
    secondary: "#45664C"
    on-secondary: "#FFFFFF"
    secondary-container: "#C7ECCB"
    on-secondary-container: "#4B6C52"
    tertiary: "#8C3443"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#AB4C5A"
    on-tertiary-container: "#FFE7E8"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFFFFF"
    on-background: "#181D18"
    surface: "#FFFFFF"
    surface-dim: "#D7DBD4"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F6FBF3"
    surface-container: "#EBEFE7"
    surface-container-high: "#E5EAE2"
    surface-container-highest: "#DFE4DC"
    on-surface: "#181D18"
    surface-variant: "#DAE6D9"
    on-surface-variant: "#3F4940"
    outline: "#6F7A6F"
    outline-variant: "#BECABD"
    inverse-surface: "#2D322D"
    inverse-on-surface: "#EEF2EA"
    inverse-primary: "#80D998"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#80D998"
    on-primary: "#00391A"
    primary-container: "#1B7A43"
    on-primary-container: "#ABFFBF"
    secondary: "#ABCFB0"
    on-secondary: "#173721"
    secondary-container: "#2E4E36"
    on-secondary-container: "#9ABE9F"
    tertiary: "#FFB2BA"
    on-tertiary: "#5F1223"
    tertiary-container: "#AB4C5A"
    on-tertiary-container: "#FFE7E8"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#101510"
    on-background: "#DFE4DC"
    surface: "#101510"
    surface-dim: "#101510"
    surface-bright: "#353A35"
    surface-container-lowest: "#0B0F0B"
    surface-container-low: "#181D18"
    surface-container: "#1C211C"
    surface-container-high: "#262B26"
    surface-container-highest: "#313631"
    on-surface: "#DFE4DC"
    surface-variant: "#3F4940"
    on-surface-variant: "#BECABD"
    outline: "#899488"
    outline-variant: "#3F4940"
    inverse-surface: "#DFE4DC"
    inverse-on-surface: "#2D322D"
    inverse-primary: "#016D38"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

A three-role Google Fonts pairing balances approachable character with crisp operational legibility: **Alata** for headings and hero numbers, **Instrument Sans** for body copy, forms, and navigation labels, and **Red Hat Mono** for weights (`kg`), pickup codes, and financial figures.

```yaml
typography:
  display-lg:
    fontFamily: "Alata"
    fontSize: 40px
    fontWeight: 400
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Alata"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Alata"
    fontSize: 36px
    fontWeight: 400
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Alata"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 30px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Alata"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "Red Hat Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The application is **mobile-first** (`390px` base viewport) using a **Fluid Grid** with `16px` horizontal page margins and `16px`–`24px` vertical section rhythm. On larger viewports (`md:` and `lg:`), content centers within a `max-w-5xl` container or expands into a 2–3 column card grid.

A strict `4px` / `8px` spacing scale keeps card padding, form gaps, and navigation bars aligned.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 32px
  page-margin: 16px
```

## Elevation & Depth

Hierarchy relies on **tonal surface layering** paired with **low-contrast outlines** (`outline-variant` at subtle opacity) rather than heavy drop shadows. Primary white cards sit on `surface-container-low` (`#F6FBF3`) or use a crisp `1px` border on white `surface` (`#FFFFFF`). Sticky headers and bottom navigation bars use solid white backgrounds with a hairline `outline-variant` divider—never glassmorphism or backdrop blur.

## Shapes

Friendly, organic **rounded cards** define the eco-friendly personality. Cards use `16px` (`rounded-lg`), primary buttons and inputs use `12px` (`rounded-md`), and status badges or filter chips use pill shapes (`rounded-full`).

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is calm, responsive, and purposeful. Button presses and chip selections respond within `120ms`, while bottom sheets and cards transition smoothly over `220ms` with an ease-out deceleration curve. Respect `prefers-reduced-motion` and animate only `transform`, `opacity`, and color.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Language:** All UI labels, headings, statuses, and helper text are written in clear, natural **Bahasa Indonesia**.
- **Tone:** Warm, encouraging, and practical—avoiding bureaucratic jargon for Pelanggan while staying crisp and precise for Admin.
- **Action Labels:** Use clear verb phrases naming the outcome: *"Ajukan Penjemputan"*, *"Catat Sampah Masuk"*, *"Ekspor Laporan"*, *"Bayar Tagihan"*.
- **Numbers & Units:** Use Indonesian number formatting (`12,5 kg`, `Rp 45.000`, `26 Nov 2026`) with `tabular-nums` on all metrics and financial figures.

## Shared Assets & Components

Shared styling, Tailwind design tokens, and interactive prototype logic live in `assets/`:

- `assets/tailwind-config.js` — Canonical Tailwind color, spacing, radius, font, and motion tokens shared across all pages.
- `assets/daurhijau.css` — Shared icon rules, reduced-motion guard, toast, and dialog styles.
- `assets/daurhijau-app.js` — XSS-safe client-side interactions (notifications dialog, auth/register demo validation, pickup submission, admin CRUD/tabs/CSV export).

Reusable component patterns (`badge-*`, `button-*`, `card-*`, `input-field-*`, `tabs-*`) are implemented inline directly within each page HTML with `data-component-id` markers.
