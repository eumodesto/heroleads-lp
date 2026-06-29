import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const TARGET_DIRS = [path.join(ROOT, "public")];

async function collectPngFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectPngFiles(fullPath)));
      continue;
    }
    if (entry.isFile() && /\.png$/i.test(entry.name)) {
      files.push(fullPath);
    }
  }

  return files;
}

async function convertPngToWebp(pngPath) {
  const webpPath = pngPath.replace(/\.png$/i, ".webp");
  const input = sharp(pngPath);
  const metadata = await input.metadata();
  const hasAlpha = metadata.hasAlpha === true;

  await input
    .webp({
      quality: 82,
      effort: 4,
      lossless: false,
      alphaQuality: hasAlpha ? 90 : undefined,
    })
    .toFile(webpPath);

  const [pngSize, webpSize] = await Promise.all([
    stat(pngPath).then((s) => s.size),
    stat(webpPath).then((s) => s.size),
  ]);

  const saved = pngSize - webpSize;
  const ratio = ((saved / pngSize) * 100).toFixed(1);
  console.log(
    `${path.relative(ROOT, webpPath)} (${(webpSize / 1024).toFixed(1)} KB, -${ratio}%)`,
  );
}

async function main() {
  const pngFiles = (
    await Promise.all(TARGET_DIRS.map((dir) => collectPngFiles(dir)))
  ).flat();

  if (pngFiles.length === 0) {
    console.log("Nenhum PNG encontrado em public/.");
    return;
  }

  console.log(`Convertendo ${pngFiles.length} arquivo(s) PNG para WebP...\n`);

  for (const pngPath of pngFiles) {
    await convertPngToWebp(pngPath);
  }

  console.log("\nConversão concluída.");
  console.log('Execute "npm run prepare:chat-images" para recortar fotos do chat a partir do card.');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
