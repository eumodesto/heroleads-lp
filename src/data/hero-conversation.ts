export type HeroConversationMessage = {
  id: string;
  step: number;
  sender: "amanda" | "ana";
  text: string;
  visibleInPhaseOne?: boolean;
};

export const heroAdContext = {
  source: "Facebook Ads",
  property: "Sobrado no Residencial Giverny",
  meta: "Sorocaba • Código CA0017",
};

export const heroConversationMessages: HeroConversationMessage[] = [
  {
    id: "lead-interest",
    step: 1,
    sender: "amanda",
    text: "Olá! Vi o anúncio do Sobrado no Residencial Giverny e gostaria de saber mais.",
    visibleInPhaseOne: true,
  },
  {
    id: "ana-intro",
    step: 3,
    sender: "ana",
    text: "Olá, Amanda! Sou a Ana, assistente virtual do Maurício. Vi que você se interessou pelo Sobrado no Residencial Giverny.",
  },
  {
    id: "ana-property",
    step: 4,
    sender: "ana",
    text: "Esse é o imóvel do anúncio. Separei os principais detalhes para você conhecer melhor.",
  },
  {
    id: "lead-visit",
    step: 5,
    sender: "amanda",
    text: "Gostei. Podemos agendar uma visita?",
  },
  {
    id: "ana-availability",
    step: 6,
    sender: "ana",
    text: "Claro! Tenho disponibilidade no sábado, às 10h. Posso confirmar sua visita?",
  },
  {
    id: "lead-confirm",
    step: 6,
    sender: "amanda",
    text: "Pode sim.",
  },
  {
    id: "ana-scheduled",
    step: 7,
    sender: "ana",
    text: "Perfeito, Amanda! Sua visita ao Sobrado no Residencial Giverny está agendada para sábado, às 10h.",
  },
];
