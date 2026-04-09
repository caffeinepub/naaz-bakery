# Design Brief

## Direction

Warm Elegance — premium bakery showcase with editorial refinement, inspired by luxury confectionery and food photography.

## Tone

Sophisticated minimalism with warmth: refined, inviting, never rustic. Typography and spacing drive elegance; cream palette evokes premium craftsmanship.

## Differentiation

Soft warm-pink + sage-taupe palette creates "bespoke luxury cake" emotion where typical bakeries use earthy or generic pastels; paired with Lora serif + spacious card grid.

## Color Palette

| Token      | OKLCH        | Role                       |
|------------|-------------|---------------------------|
| background | 0.96 0.015 75 | Warm cream base           |
| foreground | 0.2 0.03 50  | Dark warm brown text      |
| card       | 0.98 0.01 75 | Gallery cards, sections   |
| primary    | 0.5 0.12 30  | CTA buttons, accents      |
| accent     | 0.5 0.1 160  | Secondary highlights      |
| muted      | 0.92 0.02 75 | Disabled, subtle states   |
| border     | 0.88 0.025 75| Card/section separators   |

## Typography

- Display: Lora — hero, headings, section titles; serif warmth
- Body: General Sans — paragraphs, labels, forms; clean & readable
- Mono: Geist Mono — form code, timestamps
- Scale: hero `text-5xl md:text-7xl font-bold`, h2 `text-3xl md:text-5xl font-bold`, label `text-sm font-semibold`, body `text-base`

## Elevation & Depth

Subtle warm shadows (0.08–0.12 opacity) on cards/sections create layered depth; no harsh shadows; soft lighting evokes baked goods and handmade quality.

## Structural Zones

| Zone    | Background         | Border              | Notes                                |
|---------|------------------|-------------------|--------------------------------------|
| Header  | bg-card            | border-b border-border | Logo + nav, warm white with bottom line |
| Hero    | bg-background      | —                 | Cream base, large typography         |
| Content | bg-background (alt: bg-card) | —       | Gallery cards on cream; every other section uses bg-card for rhythm |
| Footer  | bg-card            | border-t border-border | Warm white, business info, top line   |

## Spacing & Rhythm

Spacious layout: `gap-8 md:gap-12` between sections, `p-6 md:p-8` on cards. Micro-spacing: `gap-2 md:gap-3` within card content. Breathing room reinforces premium feel.

## Component Patterns

- Buttons: primary pink (`bg-primary text-primary-foreground`), hover darkens to `oklch(0.42 0.12 30)`
- Cards: `rounded-sm md:rounded-md`, `shadow-warm`, cream background, spacious padding
- Badges: `bg-accent/20 text-accent`, rounded, label-weight text
- Forms: input `bg-background border-border`, focus ring `ring-primary`, label in serif

## Motion

- Entrance: fade-in `opacity-0 → opacity-100` on scroll (0.6s ease-out)
- Hover: CTA buttons subtle scale (`scale-105`) + shadow-lift (0.2s)
- Decorative: none (keeps premium feel focused)

## Constraints

- Avoid rust, mustard, or earth tones (common bakery cliche)
- No full gradients; use token colors only
- Minimum `rounded-sm` (4px); maximum `rounded-md` (6px) except inputs
- No animations beyond entrance/hover; movement should feel intentional

## Signature Detail

Warm pink primary accent (rarely seen in bakery context) paired with sage secondary creates distinctive, upscale color story that signifies custom artisanal work.
