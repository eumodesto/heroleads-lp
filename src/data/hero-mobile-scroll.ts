import { heroConversationMessages } from "@/components/hero/data/hero-conversation";

/** Distância de pin do scroll mobile — proporcional ao desktop (1900), ajustada para viewport menor. */
export const HERO_MOBILE_SCROLL_STORY = {
  distance: 1500,
  scrub: 0.85,
} as const;

/** Escala do deslocamento vertical do chat em relação ao desktop (viewport ~521px → ~400px). */
const MOBILE_CHAT_SCROLL_SCALE = 0.58;

export function getHeroMobileChatScrollY(messageId: string): number {
  const message = heroConversationMessages.find((item) => item.id === messageId);
  if (!message) {
    return 0;
  }
  return Math.round(message.chatScrollY * MOBILE_CHAT_SCROLL_SCALE);
}
