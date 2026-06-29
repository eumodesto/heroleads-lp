"use client";

import { useState } from "react";
import {
  getHeroChatImageSources,
  getHeroChatObjectPosition,
  type HeroChatImageKey,
} from "../data/hero-chat-images";

type ChatImageProps = {
  imageKey: HeroChatImageKey;
  alt: string;
  className?: string;
  objectPosition?: string;
  fill?: boolean;
};

export function ChatImage({
  imageKey,
  alt,
  className = "",
  objectPosition,
  fill = true,
}: ChatImageProps) {
  const sources = getHeroChatImageSources(imageKey);
  const [sourceIndex, setSourceIndex] = useState(0);
  const position = objectPosition ?? getHeroChatObjectPosition(imageKey);
  const exhausted = sourceIndex >= sources.length;

  if (exhausted) {
    return (
      <div
        className={`${fill ? "absolute inset-0" : ""} bg-gradient-to-br from-[#dcefe4] via-[#c8e6d4] to-[#b8dcc8] ${className}`}
        aria-hidden={alt === ""}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element -- cascade de fallback local confiável
    <img
      src={sources[sourceIndex]}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setSourceIndex((current) => current + 1)}
      className={`${fill ? "absolute inset-0 h-full w-full" : ""} object-cover ${className}`}
      style={{ objectPosition: position }}
    />
  );
}

type ChatImageLegacyProps = {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  fill?: boolean;
  fallbackSrc?: string;
};

/** Para usos pontuais com src explícito (ex.: card externo com crop dedicado) */
export function ChatImageLegacy({
  src,
  alt,
  className = "",
  objectPosition = "center",
  fill = true,
  fallbackSrc,
}: ChatImageLegacyProps) {
  const sources = fallbackSrc ? [src, fallbackSrc] : [src];
  const [sourceIndex, setSourceIndex] = useState(0);
  const exhausted = sourceIndex >= sources.length;

  if (exhausted) {
    return (
      <div
        className={`${fill ? "absolute inset-0" : ""} bg-gradient-to-br from-[#dcefe4] via-[#c8e6d4] to-[#b8dcc8] ${className}`}
        aria-hidden={alt === ""}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={sources[sourceIndex]}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setSourceIndex((current) => current + 1)}
      className={`${fill ? "absolute inset-0 h-full w-full" : ""} object-cover ${className}`}
      style={{ objectPosition }}
    />
  );
}
