import test from "node:test";
import assert from "node:assert/strict";
import { compile, content } from "../scripts/build.mjs";
import { manifest } from "../scripts/stage.mjs";
import { compileIssues, readIssues } from "../scripts/editions.mjs";
import { createIssue } from "../scripts/weekly.mjs";
import {
  readSpec,
  validateSpec,
  experimentSource,
  extractRuns,
  validateRuns,
  summarize,
  experimentCSV,
} from "../scripts/experiments.mjs";

const { experiments, reports } = compile();
const study = experiments.find((e) => e.key === "exp-001");
const spec = readSpec("exp-001");
const snapshot = content("experiments/runs/exp-001");

test("The importer and the three reader links use the same pinned study folder", () => {
  const path = spec.source.revision + "/experiments/exp-001";
  const github = "https://github.com/khasbutdinov/agent-experiments";
  const urls = experimentSource(spec.source);
  assert.equal(
    urls.raw,
    `https://raw.githubusercontent.com/khasbutdinov/agent-experiments/${path}/results.json`,
  );
  assert.deepEqual(urls.links, {
    results: `${github}/blob/${path}/results.json`,
    code: `${github}/tree/${path}`,
    readme: `${github}/blob/${path}/README.md`,
  });
  assert.deepEqual(study.links, urls.links);
});

test("Omitting the folder supports root captures but invalidates a nested snapshot", () => {
  const legacy = structuredClone(spec);
  delete legacy.source.directory;
  validateSpec("exp-001", legacy);
  const { repository, revision } = legacy.source;
  const github = "https://github.com/" + repository;
  assert.deepEqual(experimentSource(legacy.source), {
    raw: `https://raw.githubusercontent.com/${repository}/${revision}/results.json`,
    links: {
      results: `${github}/blob/${revision}/results.json`,
      code: `${github}/tree/${revision}`,
      readme: `${github}/blob/${revision}/README.md`,
    },
  });
  assert.throws(() => validateRuns(legacy, snapshot), /stale snapshot/);
});

test("A source folder must identify only its own study", () => {
  for (const directory of [
    "",
    null,
    ["experiments/exp-001"],
    "experiments/exp-002",
    "/experiments/exp-001",
    "experiments/exp-001/",
    "experiments/exp-001/pilot",
    "experiments/../exp-001",
    "experiments/%2e%2e",
    "experiments/exp-001?other",
  ]) {
    const invalid = { ...spec, source: { ...spec.source, directory } };
    assert.throws(() => validateSpec("exp-001", invalid), /source directory/);
  }
});

test("EXP-001 reconciles billed input and output, reference matches and paired times", () => {
  assert.equal(study.stats.count, 8);
  assert.deepEqual(study.stats.sides, [
    {
      input: 153177,
      output: 3559,
      tokens: 156736,
      matches: 4,
      median: 5268.5,
      faster: 4,
    },
    {
      input: 17260,
      output: 5423,
      tokens: 22683,
      matches: 6,
      median: 4887.5,
      faster: 4,
    },
  ]);
  assert.equal(study.stats.reduction.toFixed(1), "85.5");
  assert.ok(study.runs.every((r) => summarize([r]).reduction > 0));
  assert.deepEqual(
    Object.fromEntries(
      Object.entries(study.breakdown).map(([key, stats]) => [
        key,
        stats.sides.map((s) => s.matches),
      ]),
    ),
    {
      "q4-churn-refund-audit": [0, 0],
      "pr-velocity-stale-triage": [2, 2],
      "incident-root-cause": [2, 2],
      "enterprise-health-scoring": [0, 2],
    },
  );
  const csv = experimentCSV(study).trim().split("\n");
  assert.equal(csv.length, 17);
  assert.ok(csv.every((row) => row.split(",").length === 10));
  assert.equal(
    csv[1],
    "EXP-001,1,q4-churn-refund-audit,2026-12-26T19:21:36.140Z,classic,25380,690,26070,6006,false",
  );
  assert.ok(manifest().includes("generated/exp-001.csv"));
  assert.ok(!manifest().some((p) => p.startsWith("content/experiments/")));
});

function arm({ input, output, ms, match }) {
  return {
    billedInputTokens: input,
    billedOutputTokens: output,
    latencyMs: ms,
    match,
  };
}
test("The original capture adapter rejects inconsistent scores and ignores non-billed totals", () => {
  const data = {
    provider: spec.provider,
    summary: {
      runCount: 8,
      scoredGroundTruthCount: 8,
      classicMatchesGroundTruthCount: 4,
      codeModeMatchesGroundTruthCount: 6,
    },
    runs: study.runs.map(({ scenario, at, measurements: [a, b] }) => {
      const comparison = {
        classicMatchesGroundTruth: a.match,
        codeModeMatchesGroundTruth: b.match,
      };
      const result = (m) => ({
        ...arm(m),
        pricingModel: spec.model,
        tokens: { total: 9 },
        details: "not for export",
      });
      return {
        provider: spec.provider,
        capturedAt: at,
        scenarioId: scenario,
        classic: result(a),
        codeMode: result(b),
        comparison,
        ...comparison,
      };
    }),
  };
  assert.deepEqual(extractRuns(spec, data), snapshot);
  data.summary.runCount++;
  assert.throws(() => extractRuns(spec, data), /reconcile/);
  data.summary.runCount--;
  data.runs[0].classicMatchesGroundTruth = true;
  assert.throws(() => extractRuns(spec, data), /score/);
});

test("A second paired study can name its methods, include ties and omit private fields", () => {
  const future = validateSpec("exp-002", {
    ...spec,
    id: "EXP-002",
    source: {
      repository: "khasbutdinov/example",
      format: "paired-v1",
      revision: "a".repeat(64),
      directory: "experiments/exp-002",
    },
    scenarios: { sample: "Example" },
    methods: [
      { key: "direct", name: "Direct", setup: "One agent." },
      { key: "relay", name: "Relay", setup: "Two agents." },
    ],
  });
  assert.match(
    experimentSource(future.source).raw,
    /\/experiments\/exp-002\/results\.json$/,
  );
  const direct = arm({ input: 8, output: 2, ms: 333, match: true });
  const data = {
    provider: future.provider,
    model: future.model,
    runs: [
      {
        scenarioId: "sample",
        capturedAt: "2026-12-26T10:00:00.000Z",
        notes: "internal",
        measurements: {
          direct,
          relay: {
            ...direct,
            billedInputTokens: 13,
            match: false,
            answer: "private",
          },
        },
      },
    ],
  };
  const clean = extractRuns(future, data);
  assert.doesNotMatch(JSON.stringify(clean), /private|internal/);
  assert.deepEqual(clean.methods, ["direct", "relay"]);
  const stats = summarize(clean.runs);
  assert.equal(stats.reduction, -50);
  assert.deepEqual(
    stats.sides.map((v) => [v.median, v.faster, v.matches]),
    [
      [333, 0, 1],
      [333, 0, 0],
    ],
  );
  assert.throws(() => extractRuns(future, { ...data, model: "other" }));
  delete data.runs[0].measurements.relay.match;
  assert.throws(() => extractRuns(future, data));
  delete data.runs[0].measurements.relay;
  assert.throws(() => extractRuns(future, data));
});

test("Reject stale provenance, missing scenarios, duplicate pairs and unsafe fields", () => {
  for (const change of [
    (e) => (e.source.revision = "main"),
    (e) => (e.source.revision = "a".repeat(7)),
    (e) => (e.source.revision = "a".repeat(48)),
    (e) => (e.source.revision = "z".repeat(64)),
    (e) => (e.source.repository = "khasbutdinov/../other"),
    (e) => (e.date = "2026-02-30"),
    (e) => (e.methods[0].key = ["classic"]),
    (e) => (e.findings = ["<b>text</b>"]),
    (e) => (e.scenarios = { "=1+1": "formula" }),
    (e) => (e.title = "&lt;test"),
    (e) => (e.extra = true),
  ]) {
    const e = structuredClone(spec);
    change(e);
    assert.throws(() => validateSpec("exp-001", e));
  }
  assert.throws(() => readSpec("../site"));
  for (const change of [
    (s) => (s.source.revision = "0".repeat(40)),
    (s) => (s.model = "other"),
    (s) => s.methods.reverse(),
    (s) => s.runs.push(s.runs[0]),
    (s) => s.runs.splice(1),
    (s) => (s.runs[0].scenario = "unknown"),
    (s) => (s.runs[0].at = "2027-01-01T06:00:00.000Z"),
    (s) => s.runs[0].measurements.pop(),
    (s) => (s.runs[0].measurements[0].ms = -1),
    (s) => (s.runs[0].measurements[0].input = 1.1),
    (s) => (s.runs[0].measurements[0].match = "true"),
    (s) => (s.runs[0].measurements[0].notes = "internal"),
  ]) {
    const s = structuredClone(snapshot);
    change(s);
    assert.throws(() => validateRuns(spec, s));
  }
});

test("Weekly drafts pick up a merged study once, including late arrivals", () => {
  const first = readIssues()[0];
  const history = [first];
  const entries = [study];
  const issue = createIssue("2026-12-21", history, reports, [], entries);
  assert.deepEqual(issue.experiments, ["exp-001"]);
  const next = createIssue("2026-12-28", [first, issue], reports, [], entries);
  assert.equal(next.experiments, undefined);
  const late = createIssue("2026-12-28", history, reports, [], entries);
  assert.deepEqual(late.experiments, issue.experiments);
  assert.throws(
    () => compileIssues(reports, [issue, late], entries),
    /repeated/,
  );
  assert.throws(() => compileIssues(reports, [issue], []), /Unknown/);
  assert.throws(
    () =>
      compileIssues(
        reports,
        [{ ...first, experiments: issue.experiments }],
        entries,
      ),
    /future/,
  );
  assert.deepEqual(first, readIssues()[0]);
});

test("Pinned newer captures reconcile all recorded paired measurements", () => {
  const expected = {
    "exp-002": {
      count: 16,
      input: [326577, 337797],
      output: [10605, 34804],
      matches: [3, 6],
      faster: [15, 1],
    },
    "exp-003": {
      count: 24,
      input: [558256, 342797],
      output: [18919, 13301],
      matches: [12, 10],
      faster: [14, 10],
    },
    "exp-004": {
      count: 24,
      input: [556439, 587953],
      output: [10792, 10783],
      matches: [12, 14],
      faster: [14, 10],
    },
  };
  for (const [key, exp] of Object.entries(expected)) {
    const site = experiments.find((e) => e.key === key);
    assert.equal(site.stats.count, exp.count);
    for (const metric of ["input", "output", "matches", "faster"])
      assert.deepEqual(
        site.stats.sides.map((s) => s[metric]),
        exp[metric],
      );
    assert.ok(manifest().includes("generated/" + key + ".csv"));
    assert.ok(
      experimentSource(site.source).raw.endsWith(
        key === "exp-002" ? "/medium/pairs.json" : "/v2/study.json",
      ),
    );
  }
  assert.equal(
    experiments.find((e) => e.key === "exp-004").stats.reduction.toFixed(1),
    "-5.6",
  );
});
