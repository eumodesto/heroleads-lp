export const HERO_CHAT_IMAGE_PATH = "/images/hero/chat";

/** Imagem legada aprovada para crops do card e hero do imóvel */
export const HERO_LEGACY_PROPERTY_IMAGE = "/images/hero/card-property.webp";

export type HeroChatImageKey =
  | "propertyExterior"
  | "propertyLivingRoom"
  | "propertyKitchen"
  | "propertyBedroom"
  | "condominiumHero";

type HeroChatImageAsset = {
  /** Caminho preferido (.webp) */
  primary: string;
  /** Cópia .png no diretório chat, quando existir */
  png: string;
  /** Fallback final garantido no repo */
  fallback: string;
  objectPosition: string;
};

export const heroChatImageAssets: Record<HeroChatImageKey, HeroChatImageAsset> = {
  propertyExterior: {
    primary: `${HERO_CHAT_IMAGE_PATH}/property-exterior.webp`,
    png: `${HERO_CHAT_IMAGE_PATH}/property-exterior.png`,
    fallback: HERO_LEGACY_PROPERTY_IMAGE,
    objectPosition: "center center",
  },
  propertyLivingRoom: {
    primary: `${HERO_CHAT_IMAGE_PATH}/property-living-room.webp`,
    png: `${HERO_CHAT_IMAGE_PATH}/property-living-room.png`,
    fallback: HERO_LEGACY_PROPERTY_IMAGE,
    objectPosition: "center center",
  },
  propertyKitchen: {
    primary: `${HERO_CHAT_IMAGE_PATH}/property-kitchen.webp`,
    png: `${HERO_CHAT_IMAGE_PATH}/property-kitchen.png`,
    fallback: HERO_LEGACY_PROPERTY_IMAGE,
    objectPosition: "center center",
  },
  propertyBedroom: {
    primary: `${HERO_CHAT_IMAGE_PATH}/property-bedroom.webp`,
    png: `${HERO_CHAT_IMAGE_PATH}/property-bedroom.png`,
    fallback: HERO_LEGACY_PROPERTY_IMAGE,
    objectPosition: "center center",
  },
  condominiumHero: {
    primary: `${HERO_CHAT_IMAGE_PATH}/condominium-hero.webp`,
    png: `${HERO_CHAT_IMAGE_PATH}/condominium-hero.png`,
    fallback: HERO_LEGACY_PROPERTY_IMAGE,
    objectPosition: "center center",
  },
};

/** Ordem de tentativa: webp preferido → png local → fallback legado */
export function getHeroChatImageSources(key: HeroChatImageKey): string[] {
  const asset = heroChatImageAssets[key];
  return [asset.primary, asset.png, asset.fallback];
}

export function getHeroChatObjectPosition(key: HeroChatImageKey): string {
  return heroChatImageAssets[key].objectPosition;
}

/** @deprecated Use getHeroChatImageSources — mantido para compatibilidade pontual */
export const heroChatImages = {
  propertyExterior: heroChatImageAssets.propertyExterior.primary,
  propertyLivingRoom: heroChatImageAssets.propertyLivingRoom.primary,
  propertyKitchen: heroChatImageAssets.propertyKitchen.primary,
  propertyBedroom: heroChatImageAssets.propertyBedroom.primary,
  condominiumHero: heroChatImageAssets.condominiumHero.primary,
  condominiumHeroFallback: heroChatImageAssets.propertyExterior.primary,
} as const;
