import { readFileSync, readdirSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";
import { localDate } from "./editions.mjs";

const root = "content/experiments/";
const readJSON = (file) => JSON.parse(readFileSync(root + file, "utf8"));
const ensure = (ok, message) => {
  if (!ok) throw Error("Experiment: " + message);
};
const idPattern = /^exp-\d{3,}$/;
const validKey = (key) =>
  typeof key === "string" && /^[a-z][a-zA-Z0-9-]{0,63}$/.test(key);
const utcStamp = (stamp) =>
  typeof stamp === "string" &&
  /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(stamp) &&
  Number.isFinite(Date.parse(stamp)) &&
  new Date(stamp).toISOString() === stamp;
const validText = (value) =>
  typeof value === "string" &&
  value.trim() &&
  !/[<>\x00-\x1f]|&(?:#|[a-z]+;)/i.test(value);
function shape(object, fields) {
  ensure(
    object &&
      typeof object === "object" &&
      !Array.isArray(object) &&
      Object.keys(object).length === fields.length &&
      fields.every((k) => Object.hasOwn(object, k)),
    "unexpected fields",
  );
}
export function readSpec(key) {
  ensure(idPattern.test(key), "invalid ID");
  return validateSpec(key, readJSON(key + ".json"));
}
export function validateSpec(key, spec) {
  shape(spec, [
    "id",
    "date",
    "title",
    "summary",
    "question",
    "provider",
    "model",
    "source",
    "methods",
    "scenarios",
    "methodology",
    "findings",
    "limits",
    "upstream",
    "reproduce",
  ]);
  ensure(
    idPattern.test(key) &&
      spec.id === key.toUpperCase() &&
      typeof spec.date === "string" &&
      utcStamp(spec.date + "T00:00:00.000Z"),
    "invalid ID or date",
  );
  const { source, methods, scenarios } = spec;
  const nested = source && Object.hasOwn(source, "directory");
  shape(source, [
    "repository",
    "revision",
    "format",
    ...(nested ? ["directory"] : []),
  ]);
  if (nested)
    ensure(
      source.directory === "experiments/" + key,
      "source directory must match the experiment ID",
    );
  ensure(
    typeof source.repository === "string" &&
      typeof source.revision === "string" &&
      /^khasbutdinov\/[A-Za-z0-9][A-Za-z0-9_-]*$/.test(source.repository) &&
      /^(?:[a-f0-9]{40}|[a-f0-9]{64})$/.test(source.revision) &&
      ["mcp-code-v1", "paired-v1"].includes(source.format),
    "expected a pinned public experiment",
  );
  ensure(
    Array.isArray(methods) &&
      methods.length === 2 &&
      methods[0].key !== methods[1].key,
    "expected two named methods",
  );
  for (const method of methods) {
    shape(method, ["key", "name", "setup"]);
    ensure(
      validKey(method.key) &&
        validText(method.name) &&
        method.name.length <= 22 &&
        validText(method.setup),
      "invalid method",
    );
  }
  ensure(methods[0].name !== methods[1].name, "duplicate method names");
  if (source.format === "mcp-code-v1")
    ensure(
      methods[0].key === "classic" && methods[1].key === "codeMode",
      "invalid capture methods",
    );
  ensure(
    scenarios &&
      typeof scenarios === "object" &&
      Object.keys(scenarios).length &&
      Object.keys(scenarios).every(validKey),
    "invalid scenario",
  );
  ensure(
    Array.isArray(spec.findings) &&
      spec.findings.length &&
      [
        spec.title,
        spec.summary,
        spec.question,
        spec.provider,
        spec.model,
        spec.methodology,
        spec.limits,
        spec.upstream,
        spec.reproduce,
        ...spec.findings,
        ...Object.values(scenarios),
      ].every(validText),
    "expected plain English copy",
  );
  return spec;
}

// Older commits store a single study at the repository root.
export function experimentSource({ repository, revision, directory }) {
  const path = revision + (directory ? "/" + directory : "");
  const github = "https://github.com/" + repository;
  return {
    raw:
      "https://raw.githubusercontent.com/" +
      repository +
      "/" +
      path +
      "/results.json",
    links: {
      results: github + "/blob/" + path + "/results.json",
      code: github + "/tree/" + path,
      readme: github + "/blob/" + path + "/README.md",
    },
  };
}

function provenance({ source, provider, model, methods }) {
  return { source, provider, model, methods: methods.map((m) => m.key) };
}

// Treat external JSON as data only. Keep numeric measurements and a boolean
// score for each declared arm. Never import answers, logs or prompts.
export function extractRuns(spec, data) {
  ensure(
    data.provider === spec.provider && Array.isArray(data.runs),
    "missing runs or wrong provider",
  );
  const legacy = spec.source.format === "mcp-code-v1";
  if (!legacy) ensure(data.model === spec.model, "wrong model");
  const runs = data.runs.map((run) => {
    if (legacy) ensure(run.provider === spec.provider, "mixed providers");
    const measurements = spec.methods.map(({ key }) => {
      const r = legacy ? run[key] : run.measurements?.[key];
      ensure(
        r && (!legacy || r.pricingModel === spec.model),
        "missing method or wrong model",
      );
      const match = legacy ? run[key + "MatchesGroundTruth"] : r.match;
      if (legacy)
        ensure(
          run.comparison?.[key + "MatchesGroundTruth"] === match,
          "inconsistent reference score",
        );
      return {
        input: r.billedInputTokens,
        output: r.billedOutputTokens,
        ms: r.latencyMs,
        match,
      };
    });
    return { scenario: run.scenarioId, at: run.capturedAt, measurements };
  });
  const snapshot = { ...provenance(spec), runs };
  validateRuns(spec, snapshot);
  if (legacy) {
    const s = data.summary;
    ensure(
      s &&
        s.runCount === runs.length &&
        s.scoredGroundTruthCount === runs.length &&
        spec.methods.every(
          ({ key }, i) =>
            s[key + "MatchesGroundTruthCount"] ===
            runs.filter((r) => r.measurements[i].match).length,
        ),
      "capture summary does not reconcile",
    );
  }
  return snapshot;
}

export function validateRuns(spec, snapshot) {
  const { runs, ...info } = snapshot;
  ensure(isDeepStrictEqual(info, provenance(spec)), "stale snapshot");
  ensure(
    Array.isArray(runs) && runs.length > 0 && runs.length <= 10000,
    "invalid run count",
  );
  const seen = new Set();
  for (const row of runs) {
    shape(row, ["scenario", "at", "measurements"]);
    const { at, scenario, measurements } = row;
    ensure(
      typeof scenario === "string" &&
        Object.hasOwn(spec.scenarios, scenario) &&
        utcStamp(at) &&
        localDate(at) <= spec.date,
      "unknown scenario or invalid timestamp",
    );
    const id = scenario + "/" + at;
    ensure(!seen.has(id), "duplicate pair");
    seen.add(id);
    ensure(
      Array.isArray(measurements) &&
        measurements.length === spec.methods.length,
      "incomplete pair",
    );
    for (const m of measurements) {
      shape(m, ["input", "output", "ms", "match"]);
      ensure(
        [m.input, m.output, m.ms].every(
          (n) => Number.isSafeInteger(n) && n >= 0 && n <= 1e10,
        ) &&
          m.input + m.output > 0 &&
          typeof m.match === "boolean",
        "invalid measurement",
      );
    }
  }
  ensure(
    Object.keys(spec.scenarios).every((s) =>
      runs.some((row) => row.scenario === s),
    ),
    "missing scenario",
  );
}

export function summarize(runs) {
  const sides = [0, 1].map((i) => {
    const values = runs.map((r) => r.measurements[i]);
    const times = values.map((v) => v.ms).sort((a, b) => a - b);
    const sum = (key) => values.reduce((n, v) => n + v[key], 0);
    const median =
      (times[Math.floor((times.length - 1) / 2)] +
        times[Math.floor(times.length / 2)]) /
      2;
    return {
      input: sum("input"),
      output: sum("output"),
      tokens: sum("input") + sum("output"),
      matches: sum("match"),
      median,
      faster: runs.filter(
        (r) => r.measurements[i].ms < r.measurements[1 - i].ms,
      ).length,
    };
  });
  return {
    count: runs.length,
    sides,
    reduction: 100 * (1 - sides[1].tokens / sides[0].tokens),
  };
}
export function readExperiments() {
  const files = readdirSync(root)
    .filter((f) => f.endsWith(".json"))
    .sort();
  const snapshots = readdirSync(root + "runs")
    .filter((f) => f.endsWith(".json"))
    .sort();
  ensure(isDeepStrictEqual(files, snapshots), "unpaired experiment files");
  return files
    .map((file) => {
      const key = file.slice(0, -5);
      const spec = readSpec(key);
      const snapshot = readJSON("runs/" + file);
      validateRuns(spec, snapshot);
      const { runs } = snapshot;
      const stats = summarize(runs);
      const breakdown = Object.fromEntries(
        Object.keys(spec.scenarios).map((s) => [
          s,
          summarize(runs.filter((r) => r.scenario === s)),
        ]),
      );
      const { links } = experimentSource(spec.source);
      return { ...spec, key, links, runs, stats, breakdown };
    })
    .sort((a, b) => b.date.localeCompare(a.date) || b.key.localeCompare(a.key));
}

export function experimentCSV({ id, methods, runs }) {
  return (
    [
      "experiment,pair,scenario,captured_utc,method,billed_input,billed_output,total_tokens,latency_ms,reference_match",
      ...runs.flatMap(({ scenario, at, measurements }, i) =>
        measurements.map((m, j) =>
          [
            id,
            i + 1,
            scenario,
            at,
            methods[j].key,
            m.input,
            m.output,
            m.input + m.output,
            m.ms,
            m.match,
          ].join(","),
        ),
      ),
    ].join("\n") + "\n"
  );
}
