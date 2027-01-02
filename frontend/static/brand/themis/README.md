# Themis Brand Guide

**Themis** (테미스 / `THEMIS`) is the LIG Identity & Access Management (OIDC/OAuth2/WebAuthn)
product built on Rauthy.

## Meaning

In Greek mythology, Themis is the Titaness of divine law, order, custom, and oaths. The symbol
combines two balanced scale pans and a horizontal beam (order, fairness, policy) with a central
pillar housing a geometric **keyhole** (authentication, access control, key custody).

## Color Specification (LIG Brand Book Palette)

| Role                           | Light     | Dark      | Notes                            |
| ------------------------------ | --------- | --------- | -------------------------------- |
| Innovative Blue (Brand / Tile) | `#002F6D` | `#002F6D` | Primary corporate navy           |
| Action / Accent                | `#02348B` | `#A9C9F1` | Primary CTA, focus, active state |
| Canvas Background              | `#F5F7FA` | `#101926` | Page canvas                      |
| Card Surface                   | `#FFFFFF` | `#192536` | Elevated card / workspace        |
| Body Text                      | `#17263D` | `#F2F6FF` | High-contrast body copy          |
| Futuristic Gray / Border       | `#D0D3D4` | `#2E415C` | Hairlines and subtle chrome      |
| Success                        | `#22634F` | `#52B794` | Positive / info state            |
| Warning                        | `#805317` | `#E0A64B` | Caution state                    |
| Destructive / Error            | `#A13747` | `#E57384` | Error / critical state           |
| Info                           | `#335D86` | `#7BAAD6` | Informational notice             |

## Asset Inventory

- `themis-icon.svg` — Rounded square tile (`#002F6D` + white emblem), used for favicons and app
  icons.
- `themis-mark-light.svg` — Open two-tone navy emblem for light surfaces.
- `themis-mark-dark.svg` — Reversed light-on-dark emblem (`#F2F6FF` + `#A9C9F1`) for dark surfaces.
- `themis-mark-mono.svg` — Single-color (`currentColor`) flat mark.
- `themis-wordmark-light.svg` / `themis-wordmark-dark.svg` — `THEMIS` wordmark (Montserrat Bold).
- `themis-lockup-light.svg` / `themis-lockup-dark.svg` — Horizontal mark + wordmark lockup.
- `themis-icon-{48,96,180,192,512}.png` — Raster app icons.
- `favicon.ico` — Multi-resolution (16×16, 32×32, 48×48) icon.

## Minimum Size & Clearspace

- **App Icon (`themis-icon`)**: minimum `16 × 16 px` (favicon).
- **Open Mark (`themis-mark-*`)**: minimum `24 × 24 px` in UI headers/sidebars.
- **Lockup (`themis-lockup-*`)**: minimum height `24 px` (`93 px` width).
- **Clearspace**: maintain at least `0.25 × height` of unobstructed space on all four sides.

## Usage Rules (Don'ts)

- Do not add drop shadows, outer glows, bevels, or gradients to the mark.
- Do not stretch, rotate, skew, or alter the keyhole-to-beam proportions.
- Do not place `themis-mark-light.svg` on dark surfaces or `themis-mark-dark.svg` on light surfaces.
- Do not recolor, crop, trace, or reassemble official LIG Defense & Aerospace CI artwork.

## Private LIG Corporate Artwork (Local / Internal Builds Only)

Official LIG Defense & Aerospace logo files are **never committed** to the public remote
repository. For local or internal builds that include the small corner corporate attribution:

1. Place the official LIG web logo files in the gitignored directory:
   `frontend/static/brand/lig/private/`
   - `logo_n.png` (or `logo_b.png`) for light surfaces
   - `logo_long.svg` (or `logo.png`) for dark surfaces
2. Build or run the frontend with `VITE_LIG_ARTWORK=true`:
   ```sh
   VITE_LIG_ARTWORK=true npm run build
   ```
3. In public builds (when `VITE_LIG_ARTWORK` is unset or not `'true'`), the corner badge cleanly
   falls back to plain typography (`LIG Defense & Aerospace · Powered by Rauthy`) with zero broken
   images.
