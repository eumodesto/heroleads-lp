# Entrega 1 — Notas de calibração visual

Comparação: [`hero-capture-1448x1086.png`](hero-capture-1448x1086.png) vs [`../reference/hero-reference.png`](../reference/hero-reference.png)

Captura gerada com `npm run capture:hero` (viewport 1448×1086, `deviceScaleFactor: 1`).

## Coordenadas mantidas (valores iniciais do plano)

| Constante | Valor | Validação |
|-----------|-------|-----------|
| `HERO_CANVAS` | 1448 × 1086 | Screenshot confirma artboard exato |
| `HERO_PHONE` | x:504, y:382, 441×704 | y:382 → base em 1086; punho no limite inferior |
| `HERO_CIRCLES` | cx:724, cy:700 — r:460/340/230 | Centrados no corpo do celular |
| `HERO_GLOW` | cx:724, cy:650, r:420 | Gradiente simétrico único |
| `HERO_HEADER` | logo (80,36), nav y:48, CTA (1230,36) | Alinhado à referência |
| `HERO_COPY.headline` | y:118, max-w:900, fs:61 | Centralizado; “Leads” verde |

## Ajuste fino aplicado

| Constante | Antes | Depois | Motivo |
|-----------|-------|--------|--------|
| `HERO_COPY.subtitle.y` | 248 | **268** | Evitar sobreposição da 2ª linha do H1 (“de atendimento”) com o subtítulo (Geist vs referência Canva) |

## Slots reservados (`HERO_CARD_SLOTS`)

Heights derivados da composição na referência (não das dimensões nativas dos PNGs em `docs/reference/cards/`, que são exports Canva em alta resolução):

| id | x | y | width | height | rotate |
|----|---|---|-------|--------|--------|
| ai-active | 200 | 318 | 178 | 112 | -4° |
| new-lead | 1060 | 292 | 232 | 138 | 0° |
| automation | 295 | 438 | 192 | 118 | 0° |
| property | 985 | 508 | 226 | 198 | 0° |
| appointment | 195 | 848 | 236 | 152 | -5° |
| conversion | 1165 | 858 | 205 | 122 | -4° |

Validação de slots: usar `?heroDebug=1` ou `NEXT_PUBLIC_HERO_DEBUG=1` para outlines + overlay de referência.

## Diferenças residuais esperadas (Entrega 1)

- Referência inclui 6 cards PNG; Entrega 1 mostra apenas slots invisíveis (correto).
- Referência mostra tela verde vazia; Entrega 1 mantém chroma do `mao-celular.png` (WhatsApp = Entrega 3).
- Tipografia Geist vs fonte do Canva — pequeno desvio no kerning/line-height do headline.

## Gates técnicos

- [x] `npm run lint`
- [x] `npm run build`
- [x] `npm run capture:hero` → `docs/validation/hero-capture-1448x1086.png`
