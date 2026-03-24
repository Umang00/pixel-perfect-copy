import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const ROOT_DIR = process.cwd();
const IMAGES_DIR = path.join(ROOT_DIR, process.argv[2] || path.join("dist", "exported-slides"));
const OUTPUT_PDF = path.join(
  ROOT_DIR,
  process.argv[3] || path.join("dist", "Final Presentation File.pdf"),
);
const PAGE_WIDTH_IN = process.argv[4] || "16";
const PAGE_HEIGHT_IN = process.argv[5] || "9";
const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

async function buildPdfHtml(imagePaths) {
  const pages = await Promise.all(
    imagePaths.map(async (imagePath) => {
      const data = await fs.readFile(imagePath);
      return `data:image/png;base64,${data.toString("base64")}`;
    }),
  );

  return `<!doctype html>
  <html>
    <head>
      <meta charset="utf-8" />
      <style>
        @page {
          size: ${PAGE_WIDTH_IN}in ${PAGE_HEIGHT_IN}in;
          margin: 0;
        }

        html, body {
          margin: 0;
          padding: 0;
          background: #000;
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
    <body>
      ${pages.map((src) => `<section class="page"><img src="${src}" alt="" /></section>`).join("")}
    </body>
  </html>`;
}

async function main() {
  const files = await fs.readdir(IMAGES_DIR);
  const imagePaths = files
    .filter((file) => file.toLowerCase().endsWith(".png"))
    .sort()
    .map((file) => path.join(IMAGES_DIR, file));

  if (imagePaths.length === 0) {
    throw new Error(`No PNG files found in ${IMAGES_DIR}`);
  }

  const browser = await chromium.launch({
    headless: true,
    executablePath: CHROME_PATH,
  });

  try {
    const page = await browser.newPage();
    await page.setContent(await buildPdfHtml(imagePaths), { waitUntil: "load" });
    await page.pdf({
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
