import assert from "node:assert/strict";
import test from "node:test";
import { existsSync } from "node:fs";
import { compile, read } from "../scripts/build.mjs";
import {
  completedWeek,
  compileIssues,
  move,
  readIssues,
  releaseLink,
  period,
} from "../scripts/editions.mjs";
import {
  createIssue,
  collect,
  draft,
  selectReleases,
} from "../scripts/weekly.mjs";
import { manifest } from "../scripts/stage.mjs";
const { reports } = compile();
const first = readIssues()[0];
const project = "equinor/ert";
const week = "2026-12-21";
const release = (tag, stamp, extra = {}) => ({
  published_at: stamp,
  tag_name: tag,
  html_url: "https://github.com/equinor/ert/releases/tag/" + tag,
  draft: false,
  prerelease: false,
  ...extra,
});

test("Use completed Monday–Sunday weeks in Buenos Aires across year boundaries", () => {
  assert.equal(completedWeek("2026-12-28T02:59:59Z"), "2026-12-14");
  assert.equal(completedWeek("2026-12-28T03:00:00Z"), week);
  assert.equal(completedWeek("2027-01-04T03:00:00Z"), "2026-12-28");
  assert.equal(move("2026-12-28", 7), "2027-01-04");
  assert.match(period("2026-12-28"), /2026.*2027/);
  assert.throws(() => move("2026-12-22", 7));
  assert.throws(() => move("2026-02-30", 7));
});
test("Release dates use publication time, local week boundaries and canonical URLs", () => {
  const a = release("v1.0", "2026-12-21T03:00:00Z");
  const b = release("v1.1", "2026-12-28T02:59:59Z");
  const excluded = [
    release("v1", "2026-12-21T02:59:59Z"),
    release("v2", "2026-12-28T03:00:00Z"),
    { ...b, prerelease: true },
    { ...b, draft: true },
    { ...b, html_url: "https://example.org" },
    { ...b, published_at: null },
    release("v3-rc1", b.published_at),
    release("v3.1rc2", b.published_at),
    release("v3.1.dev1", b.published_at),
    release("v3", "2026-12-26T26:59:59Z"),
    release("v3<script>", b.published_at),
  ];
  assert.deepEqual(selectReleases(project, excluded, week), []);
  assert.equal(selectReleases(project, [a], week)[0].date, week);
  const filtered = selectReleases(project, [a, b, b, ...excluded], week);
  assert.deepEqual(filtered, [{ project, tag: "v1.1", date: "2026-12-27" }]);
  assert.throws(() => releaseLink("other/project", "1.2"));
});
test("Source outages are reported and a total outage preserves the approved edition", async () => {
  const bad = async () => ({ ok: false });
  await assert.rejects(collect(week, bad), /All release sources failed/);
  const partial = await collect(week, async (url) =>
    url.includes(project) ? { ok: true, json: async () => [] } : bad(),
  );
  assert.equal(partial.unavailable.length, 6);
  assert.deepEqual(partial.releases, []);
});
test("Replays and future weeks cannot call providers or overwrite an existing issue", async () => {
  let calls = 0;
  const request = async () => {
    calls++;
    throw Error("Unexpected network call");
  };
  const now = "2027-01-02T10:00:00Z";
  await draft({ week: first.week, now, request });
  await assert.rejects(
    draft({ week: "2026-12-28", now, request }),
    /has not closed/,
  );
  assert.equal(calls, 0);
  assert.throws(
    () => createIssue(first.week, [first], reports, []),
    /Only append/,
  );
});
test("A year of editions resolves headings, preserves the original and rotates through cases", () => {
  const history = [structuredClone(first)];
  for (let index = 0; index < 52; index++) {
    const item = createIssue(
      move(history.at(-1).week, 7),
      history,
      reports,
      [],
    );
    assert.equal(item.items.length, 3);
    assert.deepEqual(item.releases, []);
    history.push(item);
  }
  assert.deepEqual(history[0], first);
  const ids = new Set(
    history.flatMap((entry) =>
      entry.items.map((x) => x.report + ":" + x.heading),
    ),
  );
  assert.ok(ids.size >= 138);
  assert.equal(compileIssues(reports, history).length, 53);
});
test("Block a stale chapter, HTML injection, malformed links and out-of-week releases", () => {
  const issue = createIssue(week, [first], reports, [
    { project, tag: "v1", date: week },
  ]);
  assert.throws(() =>
    compileIssues(reports, [{ ...issue, title: "<script>" }]),
  );
  assert.throws(() =>
    compileIssues(reports, [
      {
        ...issue,
        items: issue.items.map((x) => ({ ...x, heading: "removed" })),
      },
    ]),
  );
  for (const changes of [
    { tag: "../bad" },
    { project: "example/repo" },
    { date: "2026-12-28" },
  ]) {
    const row = { ...issue.releases[0], ...changes };
    assert.throws(() =>
      compileIssues(reports, [{ ...issue, releases: [row] }]),
    );
  }
});
test("Pages files come from a fixed allowlist and contain no build tools or editorial sources", () => {
  const files = manifest();
  assert.ok(files.every((f) => existsSync(f)));
  assert.equal(files.length, new Set(files).size);
  assert.ok(
    files.every(
      (f) =>
        !/^(\.github|tests|scripts|node_modules|content\/weekly)|\.json$/.test(
          f,
        ),
    ),
  );
  assert.ok(
    files.includes("generated/library.js") && files.includes("downloads/1.pdf"),
  );
});
test("The bot can open a PR without pushing to main or merging it", () => {
  const script = read("scripts/open-weekly-pr.sh");
  assert.match(script, /gh pr create/);
  assert.doesNotMatch(
    script,
    /gh pr (merge|review)|--force|--auto-merge|push.*:refs\/heads\/main/,
  );
  assert.match(
    read(".github/CODEOWNERS"),
    /^\/content\/weekly\/ @khasbutdinov$/m,
  );
});

test("Edited drafts enforce the same stable release rules as the collector", () => {
  const item = { project, tag: "v1.0", date: week };
  const issue = createIssue(week, [first], reports, [item]);
  for (const releases of [
    [item, { ...item, tag: "v1.1" }],
    [{ ...item, tag: "v1.0-beta.2" }],
    [{ ...item, project: [project] }],
  ]) {
    assert.throws(() => compileIssues(reports, [{ ...issue, releases }]));
  }
});
