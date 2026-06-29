import { ChatImage } from "./ChatImage";
import type { HeroChatImageKey } from "../data/hero-chat-images";

const VARIANT_CONFIG: Record<
  "exterior" | "preview" | "thumbA" | "thumbB" | "thumbC",
  { imageKey: HeroChatImageKey; objectPosition?: string }
> = {
  exterior: { imageKey: "propertyExterior", objectPosition: "center center" },
  preview: { imageKey: "condominiumHero", objectPosition: "center center" },
  thumbA: { imageKey: "propertyLivingRoom", objectPosition: "center center" },
  thumbB: { imageKey: "propertyKitchen", objectPosition: "center center" },
  thumbC: { imageKey: "propertyBedroom", objectPosition: "center center" },
};

type PropertyHeroImageVariant = keyof typeof VARIANT_CONFIG;

type PropertyHeroImageProps = {
  variant?: PropertyHeroImageVariant;
  className?: string;
};

export function PropertyHeroImage({
  variant = "exterior",
  className = "",
}: PropertyHeroImageProps) {
  const config = VARIANT_CONFIG[variant];

  return (
    <ChatImage
      imageKey={config.imageKey}
      alt=""
      className={className}
      objectPosition={config.objectPosition}
    />
  );
}
