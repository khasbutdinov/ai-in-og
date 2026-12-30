import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import {
  compile,
  content,
  outputs,
  read,
  register,
  renderMarkdown,
} from "../scripts/build.mjs";
const { cards, reports, topics, site, archive } = compile();

test("Generated pages and data match their editable sources", () => {
  for (const [file, expected] of Object.entries(outputs()))
    assert.ok(read(file) === expected, "Run npm run build to update " + file);
});
test("All eight reports have a title, numbered cases, HTTPS references and a PDF", () => {
  assert.equal(cards.length, 8);
  const counts = [12, 18, 18, 18, 18, 18, 18, 18];
  for (const [i, html] of reports.entries()) {
    if (!i) continue;
    assert.equal(html.match(/<h1>/g)?.length, 1);
    const cases = [...html.matchAll(/<h3>(\d\d)(?:\. | · )/g)].map(
      (m) => +m[1],
    );
    assert.deepEqual(
      cases,
      Array.from({ length: counts[i - 1] }, (_, k) => k + 1),
    );
    assert.match(html, /<a href="https:\/\//);
    assert.doesNotMatch(html, /#page=\d+#page=|&amp;amp;/);
    assert.equal(
      readFileSync("downloads/" + i + ".pdf")
        .subarray(0, 5)
        .toString(),
      "%PDF-",
    );
  }
  for (const file of site.collection)
    assert.ok(statSync("downloads/" + file).size > 0);
});
test("All section links and all lab files resolve", () => {
  const nav = new Set(site.navigation.map((n) => n.key));
  assert.equal(nav.size, 13);
  for (const key in topics) assert.ok(nav.has(key));
  for (const name of Object.keys(site.labTitles)) {
    const html = read("labs/" + name + ".html");
    for (const [, asset] of html.matchAll(/(?:src|href)="\.\.\/([^"]+)"/g))
      assert.ok(statSync(asset).size);
  }
  assert.equal(Object.keys(site.labTitles).length, 6);
  for (const [i, expected] of ["W-17", "pump", "YPF"].entries()) {
    const { report, part } = (archive[0] ?? topics.weekly).items[i];
    const h = reports[report].match(/<h[23]>.*?<\/h[23]>/g)[part];
    assert.ok(h.toLowerCase().includes(expected.toLowerCase()), h);
  }
});
test("The map and product index have unique IDs and complete evidence", () => {
  const map = content("technology"),
    guide = register();
  assert.equal(map.length, 60);
  assert.equal(guide.length, 55);
  for (const rows of [map, guide]) {
    assert.equal(new Set(rows.map((row) => row.id)).size, rows.length);
    for (const r of rows) {
      assert.ok(
        r.name && r.summary && r.check && r.evidence && r.sources.length,
      );
      assert.equal(r.sources.length, new Set(r.sources).size, r.name);
    }
  }
  for (const row of map) assert.match(row.tags, /^[PFSI]+$/);
  for (const path of content("labs/8").paths) {
    const { events, times } = content("labs/8");
    assert.equal(path.length, times.length);
    for (const id of path) assert.ok(Object.hasOwn(events, id));
  }
});
test("The report renderer allows only Markdown and public HTTPS citations", () => {
  for (const bad of [
    "[untrusted](javascript:alert%281%29)",
    "[private](https://user:pass@example.org/)",
    "<script>text</script>",
    "![external](https://example.org/1.png)",
  ])
    assert.throws(() => renderMarkdown(bad));
  assert.match(
    renderMarkdown("[detail](https://example.org/?a=1&b=2)"),
    /a=1&amp;b=2/,
  );
});
test("Public text uses English and contains no embedded files or internal markers", () => {
  const files = [
    "index.html",
    ...["generated", "labs", "assets", "content"].flatMap((dir) =>
      readdirSync(dir, { recursive: true })
        .map((path) => dir + "/" + path)
        .filter((file) => statSync(file).isFile()),
    ),
  ];
  for (const f of files) {
    const text = read(f);
    assert.ok(
      !/[\p{Script=Cyrillic}\p{Script=Han}]|(?:\/Users\/|\/private\/tmp\/)|(?:system|developer) (?:prompt|message)|BEGIN [A-Z ]*PRIVATE KEY|gh[pousr]_[a-zA-Z0-9]{30,}|data:[^,]+;base64,/iu.test(
        text,
      ),
      f,
    );
    if (f.endsWith(".html"))
      assert.ok(!/<style\b|<script(?![^>]*\bsrc=)|\son\w+=/i.test(text), f);
  }
});
