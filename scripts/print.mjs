import { mkdirSync } from "node:fs";
import { chromium } from "playwright-core";
import {
  compile,
  read,
  register,
  escapeText as esc,
  publicLink,
} from "./build.mjs";

const { site, cards, reports } = compile();
const guide = register()
  .map((product) => {
    const sourceLinks = product.sources
      .map(
        (url, i) =>
          '<a href="' +
          publicLink(url) +
          '">' +
          (i + 1) +
          " · " +
          esc(new URL(url).hostname.replace(/^www\./, "")) +
          "</a>",
      )
      .join(" ");
    return (
      '<section class="entry"><h2>' +
      product.id +
      " · " +
      esc(product.name) +
      '</h2><div class="label">' +
      esc(product.stage + "  /  " + product.team) +
      "</div><p>" +
      esc(product.summary + " " + product.evidence) +
      "</p><p><b>Check</b>  " +
      esc(product.check) +
      '</p><div class="links">' +
      sourceLinks +
      "</div></section>"
    );
  })
  .join("");
const overview = cards
  .map(
    ({ topic, title, lead, test }, i) =>
      '<section class="entry"><h2>0' +
      (i + 1) +
      " · " +
      esc(topic) +
      "</h2><h3>" +
      esc(title) +
      "</h3><p>" +
      esc(lead) +
      "</p><p><b>What to check</b>  " +
      esc(test) +
      "</p></section>",
  )
  .join("");

mkdirSync("downloads", { recursive: true });
const browser = await chromium.launch(
  process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH }
    : { channel: "chrome" },
);
try {
  const page = await browser.newPage({ offline: true });
  await page.emulateMedia({ media: "print" });
  async function print(file, title, body, layout = "report") {
    const label = esc(title);
    await page.setContent(
      '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>AI in OG · ' +
        label +
        "</title><style>" +
        read("assets/styles/print.css") +
        '</style></head><body class="' +
        layout +
        '">' +
        body +
        "</body></html>",
    );
    await page.pdf({
      path: "downloads/" + file,
      format: "A4",
      margin: { top: "21mm", bottom: "20mm", left: "21mm", right: "21mm" },
      printBackground: true,
      tagged: true,
      outline: true,
      displayHeaderFooter: true,
      headerTemplate:
        '<div style="font: bold 9px Arial;color:#32505b;display:flex;justify-content:space-between;width:100%;margin:7mm 21mm 0;letter-spacing:1px;text-transform:uppercase"><span>AI in oil &amp; gas</span><span>' +
        label +
        "</span></div>",
      footerTemplate:
        '<div style="font:10px Arial;color:#47585f;display:flex;justify-content:space-between;width:100%;margin:0 21mm 6mm"><span>AI in OG   /   December 2026</span><span><span class="pageNumber"></span>   /   <span class="totalPages"></span></span></div>',
    });
  }
  for (const [i, card] of cards.entries())
    await print(
      i + 1 + ".pdf",
      "Report 0" + (i + 1) + "  /  " + card.topic,
      reports[i + 1],
    );
  const [topicsFile, guideFile] = site.collection;
  await print(
    topicsFile,
    "Research overview",
    "<h1>Eight questions for a field review</h1><p>Use these examples to test a claim. The numbered reports include sources, assumptions and worked calculations.</p>" +
      overview,
    "overview",
  );
  await print(
    guideFile,
    "Software guide",
    "<h1>Software and models in oil and gas</h1><p>17 December 2026 edition · The 37 entries use the same IDs as the product index. Each entry identifies what the sources describe and what an engineering team can check.</p>" +
      guide,
    "guide",
  );
} finally {
  await browser.close();
}
