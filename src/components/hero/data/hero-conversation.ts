export const heroLead = {
  name: "Amanda",
} as const;

export const heroAssistant = {
  name: "Ana",
  role: "Assistente do corretor Pedro",
} as const;

export const heroAgent = {
  name: "Pedro",
} as const;

export const heroProperty = {
  code: "CA0017",
  type: "Sobrado",
  city: "Sorocaba",
  neighborhood: "Zona Leste",
  condominium: "Residencial Vista Verde",
  price: "R$ 890.000",
  bedrooms: 3,
  suites: 1,
  bathrooms: 3,
  parkingSpots: 2,
  builtArea: "150 m²",
  landArea: "200 m²",
  highlights: ["Ambientes integrados", "Acabamento moderno", "Iluminação natural"],
} as const;

export const heroCondominium = {
  name: "Residencial Vista Verde",
  highlights: [
    "Portaria 24h",
    "Área de lazer completa",
    "Playground",
    "Quadra poliesportiva",
    "Localização privilegiada",
  ],
} as const;

export const heroVisit = {
  day: "quarta-feira",
  time: "10:00",
  availableSlots: ["quarta-feira, das 8h às 10h", "quarta-feira, às 15h"],
} as const;

export const HERO_CHAT_IMAGE_PATH = "/images/hero/chat";

/** @see hero-chat-images.ts — reexport para compatibilidade */
export {
  getHeroChatImageSources,
  getHeroChatObjectPosition,
  heroChatImages,
  HERO_LEGACY_PROPERTY_IMAGE,
} from "./hero-chat-images";

import type { HeroCardSlotId } from "@/data/hero-layout";

export type HeroMessageKind =
  | "lead-ad"
  | "ana-property"
  | "text-incoming"
  | "text-outgoing"
  | "condo-image"
  | "maps-location";

export type HeroConversationMessage = {
  id: string;
  step: number;
  scrollStart: number;
  scrollEnd: number;
  chatScrollY: number;
  sender: "amanda" | "ana";
  kind: HeroMessageKind;
  time: string;
  text: string;
  narrativeCard?: HeroCardSlotId;
};

export const heroConversationMessages: HeroConversationMessage[] = [
  {
    id: "lead-ad",
    step: 1,
    scrollStart: 0,
    scrollEnd: 0.08,
    chatScrollY: 0,
    sender: "amanda",
    kind: "lead-ad",
    time: "10:24",
    text: "Olá, tenho interesse neste imóvel.",
  },
  {
    id: "ana-property-intro",
    step: 2,
    scrollStart: 0.08,
    scrollEnd: 0.2,
    chatScrollY: -88,
    sender: "ana",
    kind: "ana-property",
    time: "10:24",
    text: "Olá, Amanda! Sou Ana, assistente do corretor Pedro.\n\nEsse sobrado no Residencial Vista Verde, em Sorocaba, é o código CA0017. Ele possui 3 quartos, 2 vagas e 150 m² de área construída.",
  },
  {
    id: "ana-condo-question",
    step: 3,
    scrollStart: 0.2,
    scrollEnd: 0.28,
    chatScrollY: -178,
    sender: "ana",
    kind: "text-outgoing",
    time: "10:25",
    text: "Você já conhece o condomínio?",
  },
  {
    id: "lead-not-yet",
    step: 4,
    scrollStart: 0.28,
    scrollEnd: 0.36,
    chatScrollY: -228,
    sender: "amanda",
    kind: "text-incoming",
    time: "10:25",
    text: "Ainda não.",
  },
  {
    id: "ana-condo-pitch",
    step: 5,
    scrollStart: 0.36,
    scrollEnd: 0.48,
    chatScrollY: -328,
    sender: "ana",
    kind: "condo-image",
    time: "10:26",
    text: "O condomínio é muito bem localizado e oferece portaria 24h, área de lazer completa, playground e quadra poliesportiva. É uma ótima opção para quem busca segurança, conforto e praticidade no dia a dia.",
  },
  {
    id: "lead-visit-request",
    step: 6,
    scrollStart: 0.48,
    scrollEnd: 0.58,
    chatScrollY: -418,
    sender: "amanda",
    kind: "text-incoming",
    time: "10:27",
    text: "Gostei bastante. Posso conhecer o imóvel?",
  },
  {
    id: "ana-availability",
    step: 7,
    scrollStart: 0.58,
    scrollEnd: 0.68,
    chatScrollY: -472,
    sender: "ana",
    kind: "text-outgoing",
    time: "10:27",
    text: "Sim. Tenho disponibilidade na quarta-feira, das 8h às 10h, ou às 15h. Qual horário funciona melhor para você?",
  },
  {
    id: "lead-confirm-time",
    step: 8,
    scrollStart: 0.68,
    scrollEnd: 0.76,
    chatScrollY: -528,
    sender: "amanda",
    kind: "text-incoming",
    time: "10:28",
    text: "Quarta-feira às 10h fica ótimo.",
  },
  {
    id: "ana-visit-scheduled",
    step: 9,
    scrollStart: 0.76,
    scrollEnd: 0.88,
    chatScrollY: -712,
    sender: "ana",
    kind: "maps-location",
    time: "10:28",
    text: "Perfeito, sua visita está agendada.",
  },
  {
    id: "ana-pedro-followup",
    step: 10,
    scrollStart: 0.88,
    scrollEnd: 1,
    chatScrollY: -884,
    sender: "ana",
    kind: "text-outgoing",
    time: "10:29",
    text: "O corretor Pedro vai entrar em contato para se apresentar. Obrigada até aqui.",
  },
];

export const heroAdCardCopy = {
  title: "Sobrado à venda em condomínio fechado",
  location: `${heroProperty.city} • ${heroProperty.code}`,
  price: heroProperty.price,
} as const;

export const heroPropertyPreviewCopy = {
  code: heroProperty.code,
  title: `${heroProperty.type} no ${heroProperty.condominium}`,
  specs: `${heroProperty.bedrooms} quartos • ${heroProperty.suites} suíte • ${heroProperty.parkingSpots} vagas`,
  builtArea: `${heroProperty.builtArea} construídos`,
  price: heroProperty.price,
} as const;

export const heroNarrativeCards = {
  "new-lead": {
    title: "Novo lead",
    line1: `${heroLead.name} demonstrou interesse`,
    line2: "Origem: anúncio imobiliário",
  },
  property: {
    title: "Imóvel identificado",
    line1: `${heroProperty.code} • ${heroProperty.type}`,
    line2: heroProperty.condominium,
  },
  appointment: {
    title: "Visita agendada",
    line1: `${heroVisit.day} • ${heroVisit.time}`,
    line2: `${heroAgent.name} será notificado`,
  },
} as const;

export const HERO_SCENE_CARD_IDS = [
  "ai-active",
  "new-lead",
  "automation",
  "property",
  "appointment",
  "conversion",
] as const;

/** Cards ao redor do telefone — revelados progressivamente no scroll */
export const heroSceneCardReveals: {
  id: (typeof HERO_SCENE_CARD_IDS)[number];
  scrollStart: number;
}[] = [
  { id: "new-lead", scrollStart: 0.02 },
  { id: "property", scrollStart: 0.02 },
  { id: "ai-active", scrollStart: 0.2 },
  { id: "automation", scrollStart: 0.2 },
  { id: "appointment", scrollStart: 0.76 },
  { id: "conversion", scrollStart: 0.88 },
];

/** @deprecated Use HERO_SCENE_CARD_IDS */
export const HERO_NARRATIVE_CARD_IDS = ["new-lead", "property", "appointment"] as const;

/** @deprecated Todos os cards participam da cena */
export const HERO_SCROLL_ONLY_HIDDEN_CARD_IDS = [] as const;

/** Ordem narrativa dos cards no scroll — igual à sequência de `heroSceneCardReveals`. */
export function getHeroSceneCardRevealOrder(): (typeof HERO_SCENE_CARD_IDS)[number][] {
  const seen = new Set<(typeof HERO_SCENE_CARD_IDS)[number]>();
  const order: (typeof HERO_SCENE_CARD_IDS)[number][] = [];

  for (const { id } of heroSceneCardReveals) {
    if (!seen.has(id)) {
      seen.add(id);
      order.push(id);
    }
  }

  return order;
}
