import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import { statSync } from "node:fs";
import { chromium } from "playwright-core";
import { compile, content } from "../scripts/build.mjs";

const { site, cards, topics, archive } = compile();
const routes = [
  ...site.navigation.map((n) => n.key),
  ...cards.map((_, i) => "report-" + (i + 1)),
  ...Object.keys(site.labTitles).map((n) => "lab-" + n),
];
const root = process.env.SITE_ROOT || ".";
const url = pathToFileURL(root + "/index.html").href;
const errors = [];
const browser = await chromium.launch(
  process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH }
    : { channel: "chrome" },
);
async function exportCases(page, lab) {
  const anchor = lab === 6 ? "#save" : "#download";
  return page
    .locator(anchor)
    .evaluate((el) => JSON.parse(decodeURIComponent(el.href.split(",")[1])));
}
async function checkViewport(width, height, hosted) {
  const page = await browser.newPage({
    viewport: { width, height },
    offline: true,
  });
  page.setDefaultTimeout(5000);
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("requestfailed", (request) => errors.push(request.url()));
  if (hosted) {
    // Intercept this origin in the browser. No external traffic or web server.
    await page.route("https://example.test/ai-in-og/**", (route) => {
      const path = new URL(route.request().url()).pathname.slice(
        "/ai-in-og/".length,
      );
      return route.fulfill({ path: root + "/" + path });
    });
  }
  await page.goto(hosted ? "https://example.test/ai-in-og/index.html" : url);
  const screenshot = async (key) => {
    if (!hosted && process.env.PROOFS)
      await page.screenshot({
        path: process.env.PROOFS + "/" + key + "-" + width + ".png",
      });
  };
  const overflow = async (frame, key) => {
    const extra = await frame.evaluate(
      () => document.documentElement.scrollWidth - innerWidth,
    );
    if (extra > 1)
      errors.push(key + " / " + width + " overflow " + extra + "px");
  };
  async function visit(route) {
    await page.evaluate((key) => {
      location.hash = key;
    }, route);
    await page.waitForFunction(
      (key) => window.current === key || current === key,
      route,
    );
    const selector =
      route === "research"
        ? "#archive"
        : route === "home"
          ? "#hero"
          : route.startsWith("lab-")
            ? "iframe"
            : route.startsWith("report-")
              ? "#full h1"
              : ["about", "labs"].includes(route)
                ? "article h1"
                : "#hub h1";
    await page.locator(selector).waitFor();
  }
  for (const route of routes) {
    await visit(route);
    if (route.startsWith("lab-")) {
      const id = +route.split("-")[1];
      const frame = page.locator("iframe").contentFrame().locator("body");
      await frame.waitFor();
      if (hosted)
        assert.equal(
          await page
            .locator("iframe")
            .evaluate((f) => f.sandbox.contains("allow-same-origin")),
          false,
        );
      const lab = page
        .frames()
        .find((f) => f.url().endsWith("/labs/" + id + ".html"));
      assert(lab, route);
      await lab.waitForLoadState("load");
      await page.waitForFunction(
        () => parseInt(document.querySelector("iframe").style.height) > 200,
      );
      await overflow(lab, route + " body");
      await screenshot(route);
      const waitForResize = async () => {
        const height = await lab.evaluate(() =>
          Math.ceil(document.body.getBoundingClientRect().height),
        );
        await page.waitForFunction(
          (h) => parseInt(document.querySelector("iframe").style.height) === h,
          height,
        );
      };
      async function press(selector, index = 0) {
        await waitForResize();
        const control = lab.locator(selector).nth(index);
        // Center the control in the *parent* viewport. The frame grows to the
        // full height of the filtered list and the navigation dock is fixed.
        const box = await control.boundingBox();
        await page.evaluate(
          (y) => {
            scrollBy(0, y - innerHeight / 2);
            return new Promise((resolve) =>
              requestAnimationFrame(() =>
                requestAnimationFrame(() => resolve()),
              ),
            );
          },
          box.y + box.height / 2,
        );
        await control.click();
      }
      if (id === 0) {
        const visible = lab.locator("article:visible");
        await lab.locator("article:visible").nth(59).waitFor();
        assert.equal(await visible.count(), 60);
        await lab.locator("#search").fill("EnRG-LLM");
        assert.equal(await visible.count(), 1);
        await waitForResize();
        await press("#reset");
        await waitForResize();
        await lab.locator("article:visible").nth(59).waitFor();
        assert.equal(await visible.count(), 60);
        await press(".guide summary");
        await waitForResize();
        await press('[data-cell="1:"]');
        assert.equal(
          await visible.count(),
          content("technology").filter((r) => r.topic === 1).length,
        );
        await waitForResize();
        await press("#reset");
        await waitForResize();
        for (const tag of ["P", "F"]) await press('[data-cat="' + tag + '"]');
        assert.equal(
          await visible.count(),
          content("technology").filter(
            (r) => r.tags.includes("P") && r.tags.includes("F"),
          ).length,
        );
        await waitForResize();
        await press("#reset");
        await waitForResize();
        await page.locator("#theme").click();
        await lab.waitForSelector("html.dark");
        await page.locator("#theme").click();
        await lab.waitForSelector("html:not(.dark)");
      }
      if (id === 4) {
        for (const [key, value] of [
          ["ev", "130"],
          ["hv", "273"],
        ])
          assert.equal(await lab.locator("#" + key).textContent(), value);
        await press(".picks button");
        await waitForResize();
        await press("#reset");
        await waitForResize();
        assert.equal(await lab.locator("#ev").textContent(), "130");
      }
      if (id === 5) {
        assert.match(
          await lab.locator("#calc").textContent(),
          /360 \/ 400 = 0\.9/,
        );
        await lab.locator("#height").fill("0");
        assert.match(
          await lab.locator("#calc").textContent(),
          /400 \/ 400 = 1/,
        );
      }
      if (id === 6) {
        const rows = await exportCases(lab, 6);
        assert.equal(rows.length, 7);
        assert.equal(rows[0].expected.percent, 13);
        assert.equal(rows[3].expected.status, "missing_measurement");
        await lab.locator("#metric").selectOption("avg");
        assert.equal((await exportCases(lab, 6))[0].expected.percent, 25);
      }
      if (id === 7) {
        const rows = await exportCases(lab, 7);
        assert.equal(rows.length, 8);
        assert.deepEqual(
          rows.slice(0, 4).map((r) => r.expected.max_bar),
          [null, 25, 31.8, null],
        );
        assert.equal(rows[0].expected.status, "clarify");
        assert.equal(rows[3].expected.status, "no_access");
      }
      if (id === 8) {
        for (const [i, label] of [
          "The operator changed the setpoint",
          "Automation sent the command",
          "Execution unknown",
          "Stale reading",
        ].entries()) {
          // The log changes the frame height after each step. Wait for the
          // parent to catch up before clicking the next scenario on mobile.
          await press("nav button", i);
          await lab.locator("ol li").nth(1).waitFor({ state: "detached" });
          assert.equal(
            await lab.locator("nav button").nth(i).getAttribute("aria-pressed"),
            "true",
          );
          assert.equal(await lab.locator("ol li").count(), 1);
          await waitForResize();
          await lab.locator("input").fill("5");
          await lab.locator("ol li").nth(4).waitFor();
          assert.equal(await lab.locator("#status").textContent(), label);
        }
      }
    } else if (["home", "research", "report-2", "weekly"].includes(route))
      await screenshot(route);
    await overflow(page, route);
    assert.doesNotMatch(
      (
        await page
          .locator("button, h1, h2, h3, a, #hub, #hero, .row")
          .allTextContents()
      ).join(" "),
      /\bundefined\b|\[object Object\]/,
      route,
    );
    for (const path of await page
      .locator("a[download]")
      .evaluateAll((links) => links.map((link) => link.getAttribute("href"))))
      assert.ok(statSync(root + "/" + path).size);
  }
  await visit("research");
  await page.locator("#archive input").fill("PetroBench");
  assert.equal(await page.locator("#rows .row").count(), 1);
  await page.locator("#rows .row").click();
  await page.waitForURL("**#report-6");
  await page.locator("mark").first().waitFor();
  await page.locator("#return").click();
  await page.waitForURL("**#research");
  await page.locator(".searchlink").click();
  await page.locator("#find").fill("Novi Labs");
  await page.locator("#results button").first().click();
  await page.locator("#full h1").waitFor();
  await visit("weekly");
  assert.equal(await page.locator("#hub .edition").count(), archive.length);
  assert.equal(
    await page.locator("#hub > .releases a").count(),
    topics.weekly.releases.length,
  );
  const first = topics.weekly.items[0];
  await page.locator("#hub .lab").first().click();
  await page.waitForURL("**#report-" + first.report + "-part-" + first.part);
  await page.locator("#full h2,#full h3").nth(first.part).waitFor();
  if (width < 700) {
    await page.locator("[data-tab=topics]").click();
    await page.locator("#results button").nth(1).click();
    await page.waitForURL("**#upstream");
  }
  // Check the footer with both the report's back-to-top control and mobile dock.
  await visit("report-1");
  const profiles = page.getByRole("navigation", { name: "Social profiles" });
  await profiles.scrollIntoViewIfNeeded();
  assert.equal(await profiles.innerText(), "@khasbutdinov");
  const links = profiles.getByRole("link");
  assert.deepEqual(
    await links.evaluateAll((items) => items.map((a) => [a.ariaLabel, a.href])),
    [
      ["LinkedIn", "https://www.linkedin.com/in/khasbutdinov/"],
      ["YouTube", "https://www.youtube.com/@khasbutdinov"],
      ["GitHub", "https://github.com/khasbutdinov"],
    ],
  );
  for (const link of await links.all()) await link.click({ trial: true });
  await page.close();
  console.log(
    hosted ? "Web" : "Local",
    routes.length + " routes at " + width + " × " + height,
  );
}
try {
  for (const hosted of [true, false])
    for (const size of [
      [1360, 920],
      [390, 844],
    ])
      await checkViewport(...size, hosted);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
