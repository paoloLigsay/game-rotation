# Style Guide

## Design direction

Bold, dark, and sporty. The app should feel like a modern sports brand — high contrast, energetic, and unapologetically fun. Think pickleball meets streetwear, not a corporate dashboard.

### Principles

- **Dark-first** — near-black backgrounds with vibrant lime green accents
- **Bold typography** — large uppercase headings, heavy font weights, tight tracking
- **Rounded corners everywhere** — cards, buttons, badges, inputs (minimum `rounded-xl`, prefer `rounded-2xl` for cards)
- **Generous whitespace** — let elements breathe, avoid clutter
- **Minimal UI** — only show what's needed, no extra chrome or decoration
- **High contrast** — lime on dark, white on dark, clear visual hierarchy

## Color palette

Dark theme with vibrant lime green (inspired by llaollao) and violet accents (pickleball court surfaces).

### Primary colors

| Role         | Hex                          | CSS variable       | Usage                                   |
|--------------|------------------------------|---------------------|-----------------------------------------|
| Lime         | `#BFFF00`                    | `--color-lime`      | Primary accent, CTAs, on-court states   |
| Lime Dark    | `#a6e000`                    | `--color-lime-dark` | Hover/pressed states for lime           |
| Lime Muted   | `rgba(191, 255, 0, 0.15)`   | `--color-lime-muted`| Subtle lime backgrounds                 |
| Violet       | `#7C3AED`                    | `--color-violet`    | Secondary accent, queued states         |
| Violet Muted | `rgba(124, 58, 237, 0.15)`  | `--color-violet-muted`| Subtle violet backgrounds            |

### Neutral colors

| Role        | Hex       | CSS variable        | Usage                          |
|-------------|-----------|---------------------|--------------------------------|
| Background  | `#0a0a0a` | `--color-bg`        | Page background                |
| Card        | `#161616` | `--color-card`      | Card/surface background        |
| Card Hover  | `#1e1e1e` | `--color-card-hover`| Hovered card/surface           |
| Border      | `#2a2a2a` | `--color-border`    | Subtle borders                 |
| Text        | `#f5f5f5` | `--color-text`      | Primary text                   |
| Muted       | `#737373` | `--color-muted`     | Secondary text, labels         |
| Sitting     | `#525252` | `--color-sitting`   | Idle/paused player states      |

### Semantic colors

| Role      | Color          | Usage                              |
|-----------|----------------|------------------------------------|
| On court  | Lime           | Player is currently playing        |
| In queue  | Violet         | Player is waiting to play          |
| Sitting   | Sitting (gray) | Player sitting out / paused        |

## Typography

- Font: system font stack (no custom fonts needed)
- Hero text: black weight, uppercase, tight tracking (`tracking-tighter`), responsive sizing via `clamp()`
- Headings: semibold or bold, text color
- Body: regular weight, text color, minimum 16px
- Labels: uppercase, wide tracking (`tracking-widest`), muted color, small size
- Small/muted: muted color, minimum 14px

## Components

### Hero / Landing
- Full viewport height, centered content
- Stacked uppercase words, alternating lime and white
- Large CTA button with `rounded-2xl`, lime background, black text

### Cards
- `rounded-2xl`, card background, border (no shadow)
- Padding: `p-5`

### Buttons
- `rounded-xl`, medium-large padding
- Primary: lime bg, black text, uppercase, bold, wide tracking
- Secondary: violet bg, white text
- Tertiary: card bg, border, muted text
- All buttons: `active:scale-95` for tactile feel

### Player chips
- `rounded-xl`, tinted background matching status color
- On court: lime-muted bg, lime text
- In queue: violet-muted bg, violet text
- Waiting: bg background, text color

### Inputs
- `rounded-xl`, border, card background
- Focus: lime border with lime ring glow

## What to avoid

- Light/white themes
- Sharp corners or boxy layouts
- Thin font weights for headings
- Dense tables or spreadsheet-like UIs
- Gradients (keep it flat)
- Shadows (use borders for depth on dark backgrounds)
