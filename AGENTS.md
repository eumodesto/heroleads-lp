<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Heroleads LP — agent guide

## Design system (required for section work)

Before implementing or modifying any **non-Hero** section:

1. **Read** [`docs/heroleads-design-system.md`](docs/heroleads-design-system.md) — brand, tokens, and component APIs.
2. **Reuse** primitives from `src/components/ui/` (`SectionContainer`, `SectionEyebrow`, `SectionTitle`, `SectionDescription`, `PrimaryButton`, `SystemLabel`, `MetricCard`). Do not duplicate them.
3. **Use tokens** from `src/styles/design-tokens.css` — CSS variables (`--hl-*`) or Tailwind `hl-*` theme utilities. No magic hex colors, font stacks, shadows, spacing, or motion values.
4. **Do not invent** new colors, typography, shadows, spacing, or motion without explicit approval.
5. **Do not alter** the approved Hero section (`src/components/hero/*`, `src/data/hero-layout.ts`, hero GSAP/motion) unless the user explicitly requests it. Do not apply new UI components inside Hero.
6. **No duplicate components** — extend existing UI primitives or propose new ones in the design-system doc first.
7. **Validate** before finishing:
   ```bash
   npm run lint
   npm run build
   ```
8. **Do not auto-commit** — only commit when the user explicitly asks.

For new sections, start from [`docs/section-brief-template.md`](docs/section-brief-template.md).

## Typography note

Font families are declared as tokens only. Do not load Bricolage Grotesque, Work Sans, or Space Mono in `layout.tsx` unless explicitly requested.

## Project stack

- Next.js 16
- React 19
- Tailwind CSS v4 (`@import "tailwindcss"` in `globals.css`)
- TypeScript, path alias `@/*` → `src/*`
