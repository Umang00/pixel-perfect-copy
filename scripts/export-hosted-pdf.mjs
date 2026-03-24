import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const ROOT_DIR = process.cwd();
const TARGET_URL = process.argv[2] || "http://127.0.0.1:4173";
const OUTPUT_PDF = path.join(
  ROOT_DIR,
  process.argv[3] || path.join("dist", "presentation-submission.pdf"),
);
const PAGE_WIDTH_IN = process.argv[4] || "16";
const PAGE_HEIGHT_IN = process.argv[5] || "9";
const SLIDE_COUNT = 9;
const VIEWPORT = { width: 1920, height: 1080 };
const DEVICE_SCALE_FACTOR = 2;
const OUTPUT_DIR = path.join(ROOT_DIR, "dist", "exported-slides");
const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

async function waitForAssets(page) {
  await page.waitForLoadState("domcontentloaded");
  await page.waitForLoadState("networkidle").catch(() => {});
  await page.evaluate(async () => {
    const imagePromises = Array.from(document.images).map((img) => {
      if (img.complete) return Promise.resolve();
      return new Promise((resolve) => {
        img.addEventListener("load", resolve, { once: true });
        img.addEventListener("error", resolve, { once: true });
      });
    });

    await Promise.all(imagePromises);
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }
  });
  await page.waitForTimeout(1200);
}

async function captureSlides(page) {
  const slidePaths = [];

  for (let index = 0; index < SLIDE_COUNT; index += 1) {
    await waitForAssets(page);

    const slidePath = path.join(
      OUTPUT_DIR,
      `slide-${String(index + 1).padStart(2, "0")}.png`,
    );
    await page.screenshot({ path: slidePath });
    slidePaths.push(slidePath);

    if (index < SLIDE_COUNT - 1) {
      await page.keyboard.press("ArrowRight");
      await page.waitForTimeout(500);
    }
  }

  return slidePaths;
}

async function buildPdfHtml(slidePaths) {
  const slideEntries = await Promise.all(
    slidePaths.map(async (slidePath) => {
      const data = await fs.readFile(slidePath);
      return {
        src: `data:image/png;base64,${data.toString("base64")}`,
      };
    }),
  );

  const slidesHtml = slideEntries
    .map(({ src }) => {
      return `
        <section class="page">
          <img src="${src}" alt="" />
        </section>
      `;
    })
    .join("");

  return `
    <!doctype html>
    <html>
      <head>
        <meta charset="utf-8" />
        <style>
          @page {
            size: ${PAGE_WIDTH_IN}in ${PAGE_HEIGHT_IN}in;
            margin: 0;
          }

          html,
          body {
            margin: 0;
            padding: 0;
            background: #000;
          }

          body {
            font-family: sans-serif;
          }

          .page {
            width: ${PAGE_WIDTH_IN}in;
            height: ${PAGE_HEIGHT_IN}in;
            break-after: page;
            page-break-after: always;
            overflow: hidden;
          }

          .page:last-child {
            break-after: auto;
            page-break-after: auto;
          }

          img {
            display: block;
            width: ${PAGE_WIDTH_IN}in;
            height: ${PAGE_HEIGHT_IN}in;
          }
        </style>
      </head>
      <body>${slidesHtml}</body>
    </html>
  `;
}

async function main() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });

  const browser = await chromium.launch({
    headless: true,
    executablePath: CHROME_PATH,
  });

  try {
    const page = await browser.newPage({
      viewport: VIEWPORT,
      screen: VIEWPORT,
      deviceScaleFactor: DEVICE_SCALE_FACTOR,
    });

    await page.goto(TARGET_URL, { waitUntil: "domcontentloaded" });
    await page.mouse.move(0, 0);

    const slidePaths = await captureSlides(page);

    const pdfPage = await browser.newPage();
    await pdfPage.setContent(await buildPdfHtml(slidePaths), {
      waitUntil: "load",
    });
    await pdfPage.waitForLoadState("networkidle").catch(() => {});
    await pdfPage.pdf({
      path: OUTPUT_PDF,
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: "0", right: "0", bottom: "0", left: "0" },
    });
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
