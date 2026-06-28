import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const outputDir = path.join(rootDir, "docs", "validation");
const outputPath = path.join(outputDir, "hero-capture-1448x1086.png");

const baseUrl = process.env.HERO_CAPTURE_URL ?? "http://localhost:3000";

async function main() {
  await mkdir(outputDir, { recursive: true });

  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 1448, height: 1086 },
    deviceScaleFactor: 1,
  });

  await page.goto(baseUrl, { waitUntil: "networkidle" });
  await page.waitForTimeout(500);

  const screenshot = await page.screenshot({ fullPage: false, type: "png" });
  await browser.close();

  await writeFile(outputPath, screenshot);
  console.log(`Saved ${outputPath}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
