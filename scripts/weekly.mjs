import { writeFileSync, appendFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { compile, content } from "./build.mjs";
import {
  completedWeek,
  compileIssues,
  localDate,
  monday,
  move,
  period,
  plain,
  projects,
  readIssues,
  releaseLink,
} from "./editions.mjs";

export function readings(reports, history, reportNumbers) {
  const previous = history.flatMap((issue) => issue.items);
  return reportNumbers.map((report) => {
    const cases = [
      ...reports[report].matchAll(
        /<h3>((?:\d\d)(?:\. | · )(.+?))<\/h3>([\s\S]*?)(?=<h[23]>|$)/g,
      ),
    ]
      .filter((match) => match[3].includes('href="https://'))
      .map(([, heading, title, body]) => {
        const lead = plain(body.match(/<p>(.+?)<\/p>/s)[1]);
        const summary =
          report === 1
            ? [
                ...new Intl.Segmenter("en", {
                  granularity: "sentence",
                }).segment(lead),
              ][0].segment.trim()
            : lead;
        return {
          report,
          heading: plain(heading),
          title: plain(title),
          summary,
        };
      });
    const lastUsed = (item) =>
      previous.findLastIndex(
        (p) => p.report === item.report && p.heading === item.heading,
      );
    const best = cases.sort((a, b) => lastUsed(a) - lastUsed(b))[0];
    if (!best) throw Error("Missing cited cases for report " + report);
    return best;
  });
}

export function selectReleases(project, rows, week) {
  if (!Array.isArray(rows)) throw Error("Invalid response");
  const end = move(week, 7);
  const found = [];
  for (const row of rows
    .filter((row) => typeof row?.published_at === "string")
    .sort((a, b) => b.published_at.localeCompare(a.published_at))) {
    if (
      row.draft !== false ||
      row.prerelease !== false ||
      !row.published_at ||
      !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(row.published_at)
    )
      continue;
    const stamp = Date.parse(row.published_at);
    if (
      !Number.isFinite(stamp) ||
      new Date(stamp).toISOString().replace(".000Z", "Z") !== row.published_at
    )
      continue;
    const date = localDate(stamp);
    if (date < week || date >= end) continue;
    const tag = row.tag_name;
    let link;
    try {
      link = releaseLink(project, tag);
    } catch {
      continue;
    }
    if (link !== row.html_url) continue;
    found.push({ project, tag, date });
    break;
  }
  return found;
}

export async function collect(week, request = fetch) {
  const releases = [],
    unavailable = [];
  for (const project of Object.keys(projects)) {
    try {
      const result = await request(
        "https://api.github.com/repos/" + project + "/releases?per_page=100",
        {
          headers: {
            Accept: "application/vnd.github+json",
            "User-Agent": "ai-in-og-weekly",
          },
          signal: AbortSignal.timeout(12000),
          redirect: "error",
        },
      );
      if (!result.ok) throw Error("Source unavailable");
      const rows = await result.json();
      releases.push(...selectReleases(project, rows, week));
    } catch {
      unavailable.push(project);
    }
  }
  if (unavailable.length === Object.keys(projects).length)
    throw Error(
      "All release sources failed. The last approved issue remains unchanged.",
    );
  return {
    releases: releases.sort(
      (a, b) =>
        b.date.localeCompare(a.date) ||
        a.project.localeCompare(b.project) ||
        a.tag.localeCompare(b.tag),
    ),
    unavailable,
  };
}
export function createIssue(
  week,
  history,
  reports,
  releases,
  experiments = [],
) {
  monday(week);
  if (history.at(-1).week >= week)
    throw Error("Only append a new, completed reporting week");
  const plan = content("weekly-plan");
  const theme = plan[(history.length - 1) % plan.length];
  // An experiment can reach main after the week it was run. Pick it up in
  // the next draft and keep every already reviewed edition unchanged.
  const covered = new Set(history.flatMap((issue) => issue.experiments || []));
  const fresh = experiments
    .filter((e) => e.date < move(week, 7) && !covered.has(e.key))
    .map((e) => e.key);
  const issue = {
    week,
    title: theme.title,
    description: theme.description,
    items: readings(reports, history, theme.reports),
    releases,
    ...(fresh.length ? { experiments: fresh } : {}),
  };
  compileIssues(reports, [...history, issue], experiments);
  return issue;
}

function output(name, value) {
  if (process.env.GITHUB_OUTPUT)
    appendFileSync(process.env.GITHUB_OUTPUT, name + "=" + value + "\n");
}
export async function draft({
  week = completedWeek(),
  now = new Date(),
  save = false,
  request = fetch,
} = {}) {
  monday(week);
  if (week > completedWeek(now))
    throw Error("The week has not closed in Buenos Aires");
  const history = readIssues();
  output("week", week);
  if (week <= history.at(-1).week) {
    output("created", "false");
    console.log("No new edition for " + week);
    return;
  }
  const { reports, experiments, pages } = compile();
  const { releases, unavailable } = await collect(week, request);
  const issue = createIssue(week, history, reports, releases, experiments);
  const json = JSON.stringify(issue, null, 2) + "\n";
  if (unavailable.length)
    console.warn("Unavailable release sources: " + unavailable.join(", "));
  const review = [
    "Weekly Intelligence · " + period(week),
    "",
    "Review the source dates in Buenos Aires time. Check each release link and each reading before approving the latest commit.",
    "",
    "### Latest stable release from each project",
    ...releases.map(
      (r) =>
        "- " +
        projects[r.project] +
        " · " +
        r.date +
        " · " +
        releaseLink(r.project, r.tag),
    ),
    ...(releases.length
      ? []
      : ["No eligible stable releases were found in the sources checked."]),
    ...(unavailable.length
      ? ["", "Unavailable sources · " + unavailable.join(", ")]
      : []),
    "",
    ...(issue.experiments
      ? [
          "### New experiments",
          ...issue.experiments.map(
            (key) => "- [" + key.toUpperCase() + "](" + pages[key].url + ")",
          ),
          "",
        ]
      : []),
    "### From the research library",
    ...issue.items.map(
      (r) =>
        "- Report " +
        r.report +
        " · " +
        r.heading +
        " · [Review](https://github.com/khasbutdinov/ai-in-og/blob/main/content/reports/" +
        r.report +
        ".md)",
    ),
    "",
    "Approval and merge are separate. This workflow never merges a pull request.",
    "",
  ].join("\n");
  if (save) {
    writeFileSync("content/weekly/" + week + ".json", json, { flag: "wx" });
    if (process.env.REVIEW_FILE) writeFileSync(process.env.REVIEW_FILE, review);
    output("created", "true");
  }
  console.log(json);
  return issue;
}
if (
  process.argv[1] &&
  pathToFileURL(process.argv[1]).href === import.meta.url
) {
  const args = process.argv.slice(2);
  if (args.some((arg) => arg !== "--write" && !/^\d{4}-\d\d-\d\d$/.test(arg)))
    throw Error("Use an optional Monday date and --write to save");
  await draft({
    week:
      args.find((arg) => arg !== "--write") ||
      process.env.WEEK_START ||
      completedWeek(),
    save: args.includes("--write"),
  });
}
