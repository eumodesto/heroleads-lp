export const HERO_CANVAS = {
  width: 1448,
  height: 1086,
} as const;

export type HeroRect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type HeroCardSlotId =
  | "ai-active"
  | "new-lead"
  | "automation"
  | "property"
  | "appointment"
  | "conversion";

export type HeroCardSlot = {
  id: HeroCardSlotId;
  x: number;
  y: number;
  width: number;
  height: number;
  rotate: number;
  reference: string;
};

export const HERO_Z_INDEX = {
  background: 0,
  slots: 10,
  phone: 20,
  cards: 25,
  chrome: 30,
  debug: 40,
} as const;

export const HERO_PHONE: HeroRect = {
  x: 504,
  y: 382,
  width: 441,
  height: 704,
};

/** Screen inset relative to mao-celular.png (441×704). Entrega 3 only — not rendered in Entrega 1. */
export const HERO_SCREEN = {
  inset: {
    x: 74,
    y: 19,
    width: 241,
    height: 521,
  },
  radius: {
    top: 29,
    bottom: 29,
  },
} as const;

export const HERO_CIRCLES = [
  { cx: 724, cy: 700, radius: 460 },
  { cx: 724, cy: 700, radius: 340 },
  { cx: 724, cy: 700, radius: 230 },
] as const;

export const HERO_GLOW = {
  cx: 724,
  cy: 650,
  radius: 420,
  inner: "rgba(211, 255, 88, 0.55)",
  mid: "rgba(79, 239, 118, 0.38)",
  outer: "rgba(255, 255, 255, 0)",
} as const;

export const HERO_HEADER = {
  logo: { x: 80, y: 36 },
  nav: { y: 48 },
  cta: { x: 1230, y: 36 },
} as const;

export const HERO_COPY = {
  headline: {
    y: 118,
    maxWidth: 920,
    fontSize: 59,
    lineHeight: 1.08,
  },
  subtitle: {
    y: 262,
    maxWidth: 680,
    fontSize: 19,
    lineHeight: 1.42,
  },
} as const;

/** Margem interna entre cards e borda do celular (enquadramento diagramático). */
const HERO_CARD_FRAME_GAP = 72;

const HERO_PHONE_LEFT = HERO_PHONE.x;
const HERO_PHONE_RIGHT = HERO_PHONE.x + HERO_PHONE.width;

/** Colunas alinhadas pela borda interna (voltada para o celular). */
const HERO_CARD_LEFT_INNER = HERO_PHONE_LEFT - HERO_CARD_FRAME_GAP;
const HERO_CARD_RIGHT_INNER = HERO_PHONE_RIGHT + HERO_CARD_FRAME_GAP;

/** Três faixas verticais simétricas ao redor do dispositivo. */
const HERO_CARD_ROW_TOP = 394;
const HERO_CARD_ROW_MIDDLE = 554;
const HERO_CARD_ROW_BOTTOM = 816;

export const HERO_CARD_SLOTS: HeroCardSlot[] = [
  {
    id: "ai-active",
    x: HERO_CARD_LEFT_INNER - 260,
    y: HERO_CARD_ROW_TOP,
    width: 260,
    height: 86,
    rotate: -4,
    reference: "docs/reference/cards/ai-active-reference.png",
  },
  {
    id: "new-lead",
    x: HERO_CARD_RIGHT_INNER,
    y: HERO_CARD_ROW_TOP,
    width: 292,
    height: 92,
    rotate: 4,
    reference: "docs/reference/cards/new-lead-reference.png",
  },
  {
    id: "automation",
    x: HERO_CARD_LEFT_INNER - 250,
    y: HERO_CARD_ROW_MIDDLE,
    width: 250,
    height: 182,
    rotate: -3,
    reference: "docs/reference/cards/automation-reference.png",
  },
  {
    id: "property",
    x: HERO_CARD_RIGHT_INNER,
    y: HERO_CARD_ROW_MIDDLE + 4,
    width: 282,
    height: 172,
    rotate: 3,
    reference: "docs/reference/cards/property-reference.png",
  },
  {
    id: "appointment",
    x: HERO_CARD_LEFT_INNER - 294,
    y: HERO_CARD_ROW_BOTTOM,
    width: 294,
    height: 120,
    rotate: -4,
    reference: "docs/reference/cards/appointment-reference.png",
  },
  {
    id: "conversion",
    x: HERO_CARD_RIGHT_INNER,
    y: HERO_CARD_ROW_BOTTOM + 6,
    width: 252,
    height: 102,
    rotate: 4,
    reference: "docs/reference/cards/conversion-reference.png",
  },
];

export function computeHeroScale(
  viewportWidth: number,
  viewportHeight: number,
): number {
  return Math.min(
    viewportWidth / HERO_CANVAS.width,
    viewportHeight / HERO_CANVAS.height,
    1,
  );
}

export function isHeroDebugEnabled(
  searchParams?: URLSearchParams | null,
): boolean {
  if (process.env.NEXT_PUBLIC_HERO_DEBUG === "1") {
    return true;
  }

  return searchParams?.get("heroDebug") === "1";
}
