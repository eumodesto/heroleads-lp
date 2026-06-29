# Heroleads Design System

Foundation tokens and UI primitives for sections **after** the approved Hero. The Hero section is locked — do not restyle or refactor it when adopting this system.

## Brand identity

Heroleads should feel **premium, clean, and commercially sophisticated** — technology that earns trust in real-estate sales, not a generic SaaS template.

| Aim for | Avoid |
|--------|--------|
| Confident black/white base with precise green accents | Neon, gamer, or “startup gradient” aesthetics |
| Clear hierarchy and generous whitespace | Cluttered dashboards or badge overload |
| Technical credibility (mono microtext, metrics) | Polluted color mixes or heavy drop shadows |
| Restrained motion and subtle interaction | Flashy animations on every element |

Green accents come from the approved Hero palette:

- **Bright highlight:** `#00df1f` — emphasis words, primary accent
- **Commercial green:** `#15803d` — success, labels, subdued emphasis
- **WhatsApp / channel accent:** `#00a884` — conversational context only where appropriate
- **Muted green surface:** `#ecfdf5` — soft success backgrounds

## Typography roles

Fonts are **declared as tokens only** until explicitly loaded in `layout.tsx`. Components reference token families; system fallbacks apply today.

| Role | Family (future) | Use for |
|------|-----------------|---------|
| **display** | Bricolage Grotesque | Headlines, section titles, commercial metrics |
| **body** | Work Sans | Body copy, subtitles, menus, CTAs, descriptions, UI |
| **mono** | Space Mono | Badges, status, codes, times, technical microtext |

CSS variables:

- `--hl-font-display` / Tailwind `font-hl-display`
- `--hl-font-body` / Tailwind `font-hl-body`
- `--hl-font-mono` / Tailwind `font-hl-mono`

## Color tokens

Core neutrals:

| Token | Value | Usage |
|-------|-------|--------|
| `--hl-color-black` | `#000000` | Primary buttons, strong contrast |
| `--hl-color-white` | `#ffffff` | Surfaces on dark, button text |
| `--hl-color-foreground` | `#171717` | Primary text |
| `--hl-color-muted` | `#525252` | Descriptions, secondary text |
| `--hl-color-subtle` | `#737373` | Eyebrows, tertiary text |
| `--hl-color-border` | `#e5e5e5` | Cards, dividers |
| `--hl-color-surface` | `#fafafa` | Section backgrounds |
| `--hl-color-surface-raised` | `#ffffff` | Cards on surface |

Brand greens: see table above. Tailwind utilities use the `hl-*` prefix (e.g. `text-hl-green-bright`, `bg-hl-primary`).

## Spacing & layout

- Section horizontal padding: `--hl-section-padding-x` (responsive)
- Section vertical padding: `--hl-section-padding-y`
- Section internal gap: `--hl-section-gap`
- Container widths: `--hl-container-narrow` (40rem), `--hl-container-default` (72rem), `--hl-container-wide` (80rem)
- Prose max width: `--hl-container-prose` (42rem)

Breakpoints (reference): `40rem`, `48rem`, `64rem`, `80rem`, `96rem`.

## Radius, shadow, motion

- Radius scale: `--hl-radius-sm` through `--hl-radius-full`
- Shadows are **subtle** (`--hl-shadow-xs` … `--hl-shadow-lg`) — no heavy glow
- Motion: `--hl-duration-fast|normal|slow` and `--hl-ease-default|out|spring`

## UI components

Import from `@/components/ui/*`. Do not duplicate these patterns in section code.

### `SectionContainer`

Outer wrapper for a page section: max-width, horizontal/vertical padding, vertical rhythm.

```tsx
import { SectionContainer } from "@/components/ui/SectionContainer";

<SectionContainer align="left" width="default" id="features">
  {/* eyebrow, title, content */}
</SectionContainer>
```

Props: `as`, `align` (`left` | `center`), `width` (`default` | `narrow` | `wide`), `className`, `id`.

### `SectionEyebrow`

Technical or commercial microtext above a title. Mono-ready, uppercase, subtle.

```tsx
<SectionEyebrow>Atendimento 24/7</SectionEyebrow>
```

### `SectionTitle`

Display-ready section heading. Optional green highlight on a single word.

```tsx
<SectionTitle highlight="Leads" align="left">
  Converta mais Leads
</SectionTitle>
```

### `SectionDescription`

Comfortable reading width for supporting copy.

```tsx
<SectionDescription align="left">
  Padronize o primeiro contato e responda em segundos.
</SectionDescription>
```

### `PrimaryButton`

Black background, white text, subtle hover to `--hl-color-foreground`. No gradient, no heavy shadow.

```tsx
<PrimaryButton href="/contato">Falar com vendas</PrimaryButton>
<PrimaryButton type="button" onClick={handleClick}>Enviar</PrimaryButton>
```

### `SystemLabel`

Technical badge / status chip. Not a generic dashboard tag.

```tsx
<SystemLabel variant="success">Ativo</SystemLabel>
<SystemLabel variant="neutral">v2.4</SystemLabel>
```

Variants: `default`, `success`, `neutral`.

### `MetricCard`

Standalone metric block: label, main value, optional description and trend.

```tsx
<MetricCard
  label="Taxa de resposta"
  value="98%"
  description="Primeiro contato em menos de 30s"
  trend={{ value: "+12%", direction: "up" }}
/>
```

## Token usage rules

1. Prefer CSS variables (`var(--hl-*)`) or Tailwind `hl-*` theme utilities.
2. Do not invent new hex colors, font stacks, shadows, or spacing without approval.
3. Do not modify Hero components or apply these UI primitives inside Hero unless explicitly requested.
4. Wire new fonts only when approved — update `layout.tsx` and map to `--font-bricolage-grotesque`, `--font-work-sans`, `--font-space-mono`.

## File map

| File | Purpose |
|------|---------|
| `src/styles/design-tokens.css` | All design tokens + Tailwind `@theme` bridge |
| `src/components/ui/*` | Reusable section UI primitives |
| `docs/section-brief-template.md` | Brief template for new sections |
| `AGENTS.md` | Agent workflow rules |

## Validation

Before opening a PR for section work:

```bash
npm run lint
npm run build
```
