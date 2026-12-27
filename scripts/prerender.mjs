import { chromium } from "playwright-core";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { drawCard } from "./card.mjs";

// Store only the active view as normal HTML. The client restores the inactive
// templates to enable navigation without another page load.
function snapshot(key) {
  if (current !== key || !document.querySelector('link[rel="canonical"]'))
    throw Error("Route did not render: " + key);
  const root = document.documentElement.cloneNode(true);
  root.removeAttribute("style");
  root.querySelector("#trail").removeAttribute("style");
  const frame = root.querySelector("iframe");
  if (frame) frame.remove();
  const main = root.querySelector("main");
  const inactive = main.hidden
    ? [main]
    : [...main.querySelectorAll(":scope > section[hidden]")];
  if (key !== "research") root.querySelector("#rows").replaceChildren();
  if (key !== "home") root.querySelector("#latest").replaceChildren();
  for (const node of inactive) {
    const template = document.createElement("template");
    template.dataset.view = "";
    node.replaceWith(template);
    template.content.append(node);
  }
  return "<!doctype html>\n" + root.outerHTML + "\n";
}

export async function prerender(root, files, { site, pages }) {
  const html = readFileSync(root + "/index.html", "utf8").replace(
    '<html lang="en">',
    '<html lang="en" data-published>',
  );
  const browser = await chromium.launch(
    process.env.CHROME_PATH
      ? { executablePath: process.env.CHROME_PATH }
      : { channel: "chrome" },
  );
  try {
    const page = await browser.newPage({ offline: true });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e));
    await page.route("**/*", (route) => {
      const req = route.request();
      if (!req.url().startsWith(site.url)) return route.abort();
      if (req.isNavigationRequest() && req.frame() === page.mainFrame())
        return route.fulfill({
          contentType: "text/html; charset=utf-8",
          body: html,
        });
      const path = req.url().slice(site.url.length);
      if (!files.includes(path)) return route.abort();
      return route.fulfill({ path: root + "/" + path });
    });
    mkdirSync(root + "/previews");
    for (const [key, entry] of Object.entries(pages)) {
      await page.goto(entry.url, { waitUntil: "load" });
      if (errors.length) throw errors[0];
      const html = await page.evaluate(snapshot, key);
      const png = await page.evaluate(drawCard, { entry, brand: site.name });
      writeFileSync(
        root + "/" + (key === "home" ? "index" : key) + ".html",
        html,
      );
      writeFileSync(
        root + "/previews/" + key + ".png",
        Buffer.from(png, "base64"),
      );
    }
  } finally {
    await browser.close();
  }
}
