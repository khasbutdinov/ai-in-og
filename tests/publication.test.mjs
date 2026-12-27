import test from "node:test";
import assert from "node:assert/strict";
import { compile } from "../scripts/build.mjs";
import { catalog, feed, sitemap } from "../scripts/publication.mjs";
import { move } from "../scripts/editions.mjs";

const library = compile();
const { pages, site, topics, archive, cards } = library;
test("Each route and weekly edition has a unique public URL and preview", () => {
  const total =
    site.navigation.length +
    cards.length +
    library.experiments.length +
    Object.keys(site.labTitles).length +
    archive.length +
    1;
  const data = Object.values(pages);
  assert.equal(data.length, total);
  for (const key of ["image", "url"]) {
    const urls = data.map((p) => p[key]);
    assert.equal(new Set(urls).size, total);
    assert.ok(
      urls.every((url) => url.startsWith(site.url) && !url.includes("#")),
    );
  }
  assert.equal(pages.home.url, site.url);
  assert.equal(sitemap(pages).match(/<loc>/g).length, total);
  assert.equal(pages["report-1"].date, "2026-12-17");
  assert.equal(pages["report-8"].date, "2026-12-19");
  assert.throws(() =>
    catalog({
      ...library,
      site: { ...site, url: "https://example.test/no-trailing-slash" },
    }),
  );
});
test("Publishing the next week preserves old GUIDs and escapes RSS titles", () => {
  const next = {
    ...topics.weekly,
    week: move(topics.weekly.week, 7),
    title: 'Oil & gas "update"',
  };
  const after = catalog({
    ...library,
    archive: [...archive, topics.weekly],
    topics: { ...topics, weekly: next },
  });
  const xml = feed({ site, pages: after });
  const ids = (s) =>
    Array.from(
      s.matchAll(/<guid isPermaLink="true">([^<]+)<\/guid>/g),
      (m) => m[1],
    );
  const old = ids(feed(library));
  assert.equal(
    old.length,
    archive.length + 1 + cards.length + library.experiments.length,
  );
  assert.ok(old.includes(site.url + "exp-001.html"));
  assert.match(xml, /<category>Experiments<\/category>/);
  const nextURL = site.url + "weekly-" + next.week + ".html";
  const latestWeek = move(next.week, 6);
  const newer = library.experiments.filter((e) => e.date > latestWeek).length;
  assert.equal(ids(xml)[newer], nextURL);
  assert.deepEqual(
    ids(xml).filter((id) => id !== nextURL),
    old,
  );
  assert.equal(new Set(ids(xml)).size, old.length + 1);
  assert.match(xml, /Oil &amp; gas &quot;update&quot;/);
  assert.ok(!xml.includes("#report"));
});
