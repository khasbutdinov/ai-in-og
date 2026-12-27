import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { extractRuns, readSpec } from "./experiments.mjs";

async function verify(key, write = false) {
  const spec = readSpec(key);
  const { repository, revision } = spec.source;
  const url =
    "https://raw.githubusercontent.com/" +
    repository +
    "/" +
    revision +
    "/results.json";
  const response = await fetch(url, {
    redirect: "error",
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok)
    throw Error("Cannot read pinned public results: " + response.status);
  const chunks = [];
  let size = 0;
  for await (const chunk of response.body) {
    size += chunk.length;
    if (size > 4_000_000) throw Error("Capture exceeds 4 MB");
    chunks.push(chunk);
  }
  let results;
  try {
    results = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw Error("Invalid JSON capture");
  }
  const snapshot = extractRuns(spec, results);
  const path = "content/experiments/runs/" + key + ".json";
  const content = JSON.stringify(snapshot, null, 2) + "\n";
  if (write) writeFileSync(path, content);
  else if (readFileSync(path, "utf8") !== content)
    throw Error("Snapshot differs from pinned source");
  console.log(
    spec.id,
    write ? "imported" : "verified",
    snapshot.runs.length,
    "pairs from",
    url,
  );
}

const [id, flag, ...extra] = process.argv.slice(2);
if (id === "--changed" && !flag) {
  // In a pull_request workflow HEAD is the test merge and its first parent
  // is the target branch. Compare that tree with the actual proposed tree.
  const files = execFileSync(
    "git",
    [
      "diff",
      "--name-only",
      "-z",
      "--no-renames",
      "--diff-filter=AM",
      "HEAD^1",
      "HEAD",
      "--",
      "content/experiments/",
    ],
    { encoding: "utf8" },
  ).split("\0");
  const keys = new Set();
  for (const path of files) {
    const m = path.match(
      /^content\/experiments\/(?:runs\/)?(exp-\d{3,})\.json$/,
    );
    if (m) keys.add(m[1]);
  }
  for (const key of keys) await verify(key);
} else {
  if (!id || (flag && flag !== "--write") || extra.length)
    throw Error("Usage: npm run experiment -- EXP-001 [--write]");
  await verify(id.toLowerCase(), flag === "--write");
}
