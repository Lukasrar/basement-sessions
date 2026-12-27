# Basement Sessions — Visual identity v2.0

Vector assets rebuilt from the v2.0 visual identity board (image sent by Lukas
on 2026-12-27). The symbol — three nested trapezoidal frames on a shared base,
like a tunnel leading down to the basement — was redrawn geometrically (it is
not an automatic trace of the image), and the text in the solid logos is
converted to outlines: no SVG depends on an installed font.

## What's in here

| Folder | Contents |
|---|---|
| `svg/simbolo/` | Standalone symbol: off-white, black, 4 genre colors (flat), 4 neon versions with glow and one `currentColor` |
| `svg/logo-horizontal/` | Symbol + divider + solid BASEMENT/SESSIONS: off-white, black, 4 genres and `currentColor` |
| `svg/logo-neon/` | Monoline neon sign (the main one on the board): techno/red, the other genres and off-white |
| `svg/logo-empilhado/` | Extra, not on the board: symbol above the name (off-white, black, techno) |
| `svg/icone/` | `favicon.svg` (square) and rounded app icons in the 4 genres |
| `color-palette.json` | Full palette with hex, RGB, HSL, the usage of each color and ready-made CSS variables |
| `preview.png` / `preview.svg` | Preview board with the main variations and the palette |
| `_fonte/gerar-assets.py` | Script that generates everything (Python + fontTools + Noto Sans Display Condensed ExtraBold) |

## Colors

Sampled from the neon symbols on the board and normalized into tokens:

- **Techno / main color:** `#FF221A`
- **Post-punk:** `#B7EB17`
- **Darkwave:** `#F740C9`
- **Synthwave:** `#08E6F4`
- **Off-white:** `#F4EFE6`
- **Background:** `#050505`

Each genre also has `core` (the light core of the neon tube) and `deep` (a dark
tinted background) in the JSON, in addition to the interface neutrals.

## Usage

- All logos and symbols have a **transparent background** (only the favicon/icons have one).
- The **off-white and colored** versions are for dark backgrounds; the **black** one is for light backgrounds.
- The **neon** versions have a glow filter: use them on dark backgrounds and at
  larger sizes (suggestion: neon logo from about 160px wide). For small sizes,
  print or interface use, prefer the flat versions.
- The **`currentColor`** versions inherit the CSS color (`color:`), which is handy
  for having the room theme change the logo color along with the genre being
  played.
- Suggested minimum sizes: horizontal logo about 120px, symbol about 24px.
- Suggested clear space around the logo: the height of the symbol's inner frame.
