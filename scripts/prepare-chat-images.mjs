import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const CARD_SOURCE = path.join(ROOT, "public/images/hero/card-property.png");
const CHAT_DIR = path.join(ROOT, "public/images/hero/chat");

/** Foto do imóvel na coluna esquerda do card (924×561) — só a imagem, sem chrome/UI. */
const HOUSE_PHOTO = { left: 24, top: 176, width: 365, height: 278 };
/** Overlay de preço do card Figma no canto superior da foto — excluir dos crops do chat. */
const HOUSE_PRICE_BADGE_HEIGHT = 52;
const CONDO_HERO = { left: 8, top: 163, width: 450, height: 380 };

const WEBP_OPTIONS = { quality: 82, effort: 4 };

async function toBuffer(input) {
  if (Buffer.isBuffer(input)) {
    return input;
  }
  return input.toBuffer();
}

async function writePair(name, input) {
  const buffer = await toBuffer(input);
  const webpPath = path.join(CHAT_DIR, `${name}.webp`);
  const pngPath = path.join(CHAT_DIR, `${name}.png`);

  await sharp(buffer).webp(WEBP_OPTIONS).toFile(webpPath);
  await sharp(buffer).png().toFile(pngPath);

  console.log(`✓ ${name}`);
}

async function main() {
  const meta = await sharp(CARD_SOURCE).metadata();
  console.log(`Fonte: card-property.png (${meta.width}×${meta.height})\n`);

  const houseBuffer = await sharp(CARD_SOURCE).extract(HOUSE_PHOTO).toBuffer();
  const houseMeta = await sharp(houseBuffer).metadata();
  const houseWidth = houseMeta.width ?? HOUSE_PHOTO.width;
  const houseHeight = houseMeta.height ?? HOUSE_PHOTO.height;
  const cleanHouseTop = Math.min(
    HOUSE_PRICE_BADGE_HEIGHT,
    Math.max(0, houseHeight - 1),
  );
  const cleanHouseHeight = houseHeight - cleanHouseTop;

  const cleanHouseBuffer = await sharp(houseBuffer)
    .extract({
      left: 0,
      top: cleanHouseTop,
      width: houseWidth,
      height: cleanHouseHeight,
    })
    .toBuffer();

  await writePair("property-exterior", cleanHouseBuffer);

  const thumbHeight = Math.max(120, Math.floor(cleanHouseHeight * 0.52));
  await writePair(
    "property-bedroom",
    sharp(cleanHouseBuffer).extract({
      left: 0,
      top: 0,
      width: houseWidth,
      height: thumbHeight,
    }),
  );
  await writePair(
    "property-living-room",
    sharp(cleanHouseBuffer).extract({
      left: 0,
      top: Math.floor(cleanHouseHeight * 0.18),
      width: houseWidth,
      height: thumbHeight,
    }),
  );
  await writePair(
    "property-kitchen",
    sharp(cleanHouseBuffer).extract({
      left: 0,
      top: Math.max(0, cleanHouseHeight - thumbHeight),
      width: houseWidth,
      height: thumbHeight,
    }),
  );

  await writePair("condominium-hero", sharp(CARD_SOURCE).extract(CONDO_HERO));

  const legacyWebp = path.join(ROOT, "public/images/hero/card-property.webp");
  await sharp(cleanHouseBuffer).webp(WEBP_OPTIONS).toFile(legacyWebp);

  console.log(`\n✓ card-property.webp`);
  console.log("\nImagens do chat preparadas.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
