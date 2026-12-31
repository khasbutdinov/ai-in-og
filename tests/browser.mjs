import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import { existsSync, statSync } from "node:fs";
import { chromium } from "playwright-core";
import { compile, content } from "../scripts/build.mjs";

const { site, cards, topics, archive, pages, experiments } = compile();
const routes = [
  ...site.navigation.map((n) => n.key),
  ...experiments.map((e) => e.key),
  ...cards.map((_, i) => "report-" + (i + 1)),
  ...Object.keys(site.labTitles).map((n) => "lab-" + n),
];
const root = process.env.SITE_ROOT || ".";
const staged = existsSync(root + "/sitemap.xml");
const base = "https://example.test/ai-in-og/";
async function checkExperimentLinks(page, experiment) {
  const { results, code, readme } = experiment.links;
  const links = page.locator(".exp-sources a:not([download])");
  assert.deepEqual(
    await links.evaluateAll((items) => items.map((a) => a.href)),
    [results, code, readme],
  );
}

async function serve(page) {
  await page.route(base + "**", (route) => {
    const path = new URL(route.request().url()).pathname.slice(
      "/ai-in-og/".length,
    );
    return route.fulfill({ path: root + "/" + (path || "index.html") });
  });
}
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
  if (hosted) await serve(page);
  function destination(key) {
    if (!hosted || !staged) return "**#" + key;
    const [name, part] = key.split("-part-");
    return base + name + ".html" + (part ? "#part-" + part : "");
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
    } else if (route === "exp-001") {
      await screenshot(route);
      await checkExperimentLinks(
        page,
        experiments.find((e) => e.key === route),
      );
      const plot = page.locator(".exp-plot");
      const values = () => plot.locator(".exp-bar strong").allTextContents();
      assert.deepEqual(await values(), ["156,736", "22,683"]);
      assert.match(await plot.innerText(), /85\.5% fewer/);
      assert.equal(await page.locator(".exp-runs table").count(), 8);
      await page.locator(".exp-runs summary").click();
      await overflow(page, "paired runs");
      const control = page.locator(".exp-controls select");
      await control.selectOption("enterprise-health-scoring");
      assert.deepEqual(await values(), ["66,784", "6,312"]);
      await page.locator("[data-metric=matches]").click();
      assert.deepEqual(await values(), ["0 / 2", "2 / 2"]);
      assert.equal(await page.locator(".exp-runs[open] table").count(), 2);
      await page.locator("[data-metric=median]").click();
      assert.deepEqual(await values(), ["4.83 s", "5.58 s"]);
      await control.selectOption("");
      assert.deepEqual(await values(), ["5.27 s", "4.89 s"]);
      assert.equal(
        await page
          .locator("[data-metric][aria-pressed=true]")
          .getAttribute("data-metric"),
        "median",
      );
      await page.locator("#theme").click();
      await overflow(page, "dark results");
      await page.locator("#theme").click();
    } else if (experiments.some((e) => e.key === route)) {
      const e = experiments.find((e) => e.key === route);
      await checkExperimentLinks(page, e);
      const plot = page.locator(".exp-plot");
      const values = () => plot.locator(".exp-bar strong").allTextContents();
      assert.deepEqual(
        await values(),
        e.stats.sides.map((s) => s.tokens.toLocaleString("en-US")),
      );
      assert.equal(
        await page.locator(".exp-runs table").count(),
        e.stats.count,
      );
      await page.locator(".exp-runs summary").click();
      await overflow(page, route + " paired runs");
      const scenario = Object.keys(e.scenarios)[0];
      await page.locator(".exp-controls select").selectOption(scenario);
      await page.locator("[data-metric=matches]").click();
      const filtered = e.breakdown[scenario];
      assert.deepEqual(
        await values(),
        filtered.sides.map((s) => s.matches + " / " + filtered.count),
      );
      assert.equal(
        await page.locator(".exp-runs[open] table").count(),
        filtered.count,
      );
      await page.locator(".exp-controls select").selectOption("");
      await page.locator("[data-metric=tokens]").click();
      await screenshot(route);
    } else if (
      ["home", "research", "report-2", "weekly", "experiments"].includes(route)
    )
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
  await visit("home");
  if (width < 700) {
    await page.locator("[data-tab=more]").click();
    await page
      .locator("#results button")
      .filter({ hasText: "Experiments" })
      .first()
      .click();
  } else {
    await page.locator("#side a[data-go=experiments]").click();
  }
  await page.waitForURL(destination("experiments"));
  assert.equal(
    await page.locator("#hub .exp-card").count(),
    experiments.length,
  );
  await page.locator('.exp-card[data-go="exp-001"]').click();
  await page.waitForURL(destination("exp-001"));
  assert.equal(
    await page.locator("#side a[aria-current=page]").getAttribute("data-go"),
    "experiments",
  );
  await page.locator(".exp-detail a[data-go=experiments]").click();
  await page.waitForURL(destination("experiments"));
  await page.locator(".searchlink").click();
  await page.locator("#find").fill("EXP-001");
  await page
    .locator("#results button")
    .filter({ hasText: "EXP-001" })
    .first()
    .click();
  await page.waitForURL(destination("exp-001"));
  await visit("research");
  await page.locator("#archive input").fill("PetroBench");
  assert.equal(await page.locator("#rows .row").count(), 1);
  await page.locator("#rows .row").click();
  await page.waitForURL(destination("report-6"));
  await page.locator("mark").first().waitFor();
  await page.locator("#return").click();
  await page.waitForURL(destination("research"));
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
  await page.locator('#hub .lab[data-go^="report-"]').first().click();
  await page.waitForURL(
    destination("report-" + first.report + "-part-" + first.part),
  );
  await page.locator("#full h2,#full h3").nth(first.part).waitFor();
  if (width < 700) {
    await page.locator("[data-tab=topics]").click();
    await page.locator("#results button").nth(1).click();
    await page.waitForURL(destination("upstream"));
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
async function checkPublication() {
  // A crawler must receive the correct content and head before running scripts.
  const page = await browser.newPage({
    offline: true,
    javaScriptEnabled: false,
  });
  await serve(page);
  page.setDefaultTimeout(3000);
  const internal = new Set();
  for (const [key, entry] of Object.entries(pages)) {
    await page.goto(base + entry.url.slice(site.url.length));
    const attr = (selector, field = "content") =>
      page.locator(selector).getAttribute(field);
    assert.equal(await attr('link[rel="canonical"]', "href"), entry.url, key);
    assert.equal(
      await attr('link[rel="alternate"][type="application/rss+xml"]', "href"),
      site.url + "rss.xml",
    );
    assert.equal(await attr('meta[name="description"]'), entry.description);
    assert.equal(await attr('meta[property="og:title"]'), await page.title());
    assert.equal(await attr('meta[property="og:url"]'), entry.url);
    assert.equal(await attr('meta[property="og:image"]'), entry.image);
    assert.equal(
      await attr('meta[name="twitter:card"]'),
      "summary_large_image",
    );
    const schema = JSON.parse(
      await page.locator('script[type="application/ld+json"]').textContent(),
    );
    assert.equal(schema.url, entry.url);
    assert.equal(await page.locator("h1").count(), 1, key);
    assert.ok(await page.locator("h1").isVisible(), key);
    if (entry.experiment) {
      const e = experiments.find((e) => e.key === key);
      assert.equal(
        await attr(".exp-detail a[download]", "href"),
        "generated/" + key + ".csv",
      );
      await checkExperimentLinks(page, e);
      assert.equal(
        await page.locator(".exp-runs table").count(),
        e.stats.count,
      );
      assert.ok(await page.locator(".exp-plot").isVisible());
      assert.ok(await page.locator(".exp-controls select").isHidden());
    }
    if (key.startsWith("report-"))
      assert.ok((await page.locator("#full").innerText()).length > 1000);
    if (entry.week)
      assert.equal(
        await page.locator('#hub .lab[data-go^="report-"]').count(),
        3,
      );
    for (const link of await page
      .locator("a[data-go]")
      .evaluateAll((links) => links.map((l) => l.href.split("#")[0])))
      internal.add(link);
  }
  assert.deepEqual(
    internal,
    new Set(
      Object.values(pages).map((p) => base + p.url.slice(site.url.length)),
    ),
  );
  await page.close();

  const reader = await browser.newPage({ offline: true });
  await serve(reader);
  reader.setDefaultTimeout(4000);
  reader.on("pageerror", (e) => errors.push(e.message));
  const issue = "weekly-" + topics.weekly.week;
  await reader.goto(base + "#weekly");
  await reader.waitForURL(base + "weekly.html");
  const rss = site.url + "rss.xml";
  assert.equal(await reader.locator(".feed-link").getAttribute("href"), rss);
  assert.equal(await reader.locator(".subscribe a").getAttribute("href"), rss);
  await reader.evaluate(() =>
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: async (text) => {
          window.copiedFeed = text;
        },
      },
    }),
  );
  await reader.locator('[data-action="copy-feed"]').click();
  assert.equal(await reader.evaluate(() => window.copiedFeed), rss);
  await reader.evaluate(() =>
    Object.defineProperty(navigator, "clipboard", { value: undefined }),
  );
  await reader.locator('[data-action="copy-feed"]').click();
  assert.ok(
    (await reader.locator('.subscribe [role="status"]').innerText()).includes(
      rss,
    ),
  );
  await reader.locator('#hub a[data-go="' + issue + '"]').click();
  await reader.waitForURL(base + issue + ".html");
  await reader.reload();
  assert.equal(
    await reader.locator("#hub h1").innerText(),
    topics.weekly.title,
  );
  await reader.locator('#hub .lab[data-go^="report-"]').first().click();
  const { report, part } = topics.weekly.items[0];
  const path = base + "report-" + report + ".html#part-" + part;
  await reader.waitForURL(path);
  assert.equal(
    await reader.locator('link[rel="canonical"]').getAttribute("href"),
    pages["report-" + report].url,
  );
  await reader.reload();
  assert.ok((await reader.locator("#part-" + part).boundingBox()).y < 150);
  await reader.goBack();
  await reader.locator("#hub h1").waitFor();
  assert.equal(await reader.url(), base + issue + ".html");
  await reader.goto(base + "#report-" + report + "-part-" + part);
  await reader.waitForURL(path);
  await reader.close();
  console.log(
    "Checked static HTML and metadata for " +
      Object.keys(pages).length +
      " pages, share links and legacy bookmarks",
  );
}
try {
  if (staged) await checkPublication();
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
