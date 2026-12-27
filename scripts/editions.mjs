import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

export const zone = "America/Argentina/Buenos_Aires";
export const projects = {
  "petrobras/3W": "Petrobras 3W",
  "NVIDIA/Kumo-TS": "NVIDIA Kumo-TS",
  "equinor/ert": "Equinor ERT",
  "DDSirota/reservoir-neural-bench": "ReservoirNeuralBench",
  "NorskRegnesentral/NCS_models": "NCS models",
  "equinor/segyio": "Equinor segyio",
  "TGSAI/mdio-python": "MDIO",
};
const day = 86400000;
const dates = new Intl.DateTimeFormat("sv-SE", {
  timeZone: zone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});
const range = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
export const localDate = (time) => dates.format(new Date(time));
export function monday(value) {
  const stamp = Date.parse(value + "T00:00:00Z");
  if (
    !Number.isFinite(stamp) ||
    new Date(stamp).getUTCDay() !== 1 ||
    new Date(stamp).toISOString().slice(0, 10) !== value
  )
    throw Error("Expected a Monday in YYYY-MM-DD format");
  return stamp;
}
export const move = (week, days) =>
  new Date(monday(week) + days * day).toISOString().slice(0, 10);
export function completedWeek(now = new Date()) {
  const today = new Date(localDate(now) + "T00:00:00Z");
  today.setUTCDate(today.getUTCDate() - ((today.getUTCDay() + 6) % 7) - 7);
  return today.toISOString().slice(0, 10);
}
export function period(week) {
  return range
    .formatRange(monday(week), monday(week) + 6 * day)
    .replace(/\s*–\s*/g, "–");
}
export function plain(s) {
  return s
    .replace(/<[^>]+>/g, "")
    .replaceAll("&amp;", "&")
    .replaceAll("&#39;", "'")
    .replaceAll("&quot;", '"')
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");
}
export function releaseLink(project, tag) {
  if (
    typeof project !== "string" ||
    !Object.hasOwn(projects, project) ||
    typeof tag !== "string" ||
    /(?:^|[._+0-9-])(?:alpha|beta|rc|pre|dev|snapshot)(?:[._+0-9-]|$)/i.test(
      tag,
    ) ||
    !/^(?=.{1,48}$)(?=.*\d)[a-z0-9][a-z0-9._+-]*$/i.test(tag)
  )
    throw Error("Unexpected release project or tag");
  return "https://github.com/" + project + "/releases/tag/" + tag;
}
export function readIssues(dir = "content/weekly") {
  const files = readdirSync(dir)
    .filter((name) => name.endsWith(".json"))
    .sort();
  if (!files.length) throw Error("Missing weekly edition");
  return files.map((name) => {
    const issue = JSON.parse(readFileSync(join(dir, name), "utf8"));
    monday(issue.week);
    if (name !== issue.week + ".json")
      throw Error("The edition filename and week must agree");
    return issue;
  });
}
function copy(text) {
  if (
    typeof text !== "string" ||
    !text.trim() ||
    /[<>\x00-\x1f]|&(?:#|[a-z]+;)/i.test(text)
  )
    throw Error("Expected plain editorial text");
  return text;
}
export function compileIssues(
  reports,
  issues = readIssues(),
  experiments = [],
) {
  const headings = reports.map((r) =>
    [...r.matchAll(/<h[23]>(.+?)<\/h[23]>/g)].map((m) => plain(m[1])),
  );
  const seen = new Set();
  const featured = new Set();
  return issues.map((edition, index) => {
    const {
      week,
      title,
      description,
      items,
      releases,
      experiments: studies = [],
    } = edition;
    if (!Array.isArray(studies)) throw Error("Invalid experiment list");
    for (const key of studies) {
      const entry = experiments.find((e) => e.key === key);
      if (!entry || entry.date >= move(week, 7) || featured.has(key))
        throw Error("Unknown, future or repeated experiment in " + week);
      featured.add(key);
    }
    const issue = "Issue " + String(index + 1).padStart(2, "0");
    if (items.length !== 3 || new Set(items.map((x) => x.report)).size !== 3)
      throw Error("Choose three different reports");
    const links = items.map(({ report, heading, title, summary }) => {
      const list = headings[report];
      if (
        !Number.isInteger(report) ||
        !list ||
        list.filter((h) => h === heading).length !== 1
      )
        throw Error(
          "Missing or ambiguous chapter in " + week + " for report " + report,
        );
      return {
        report,
        part: list.indexOf(heading),
        title: copy(title),
        summary: copy(summary),
      };
    });
    if (new Set(releases.map((r) => r.project)).size !== releases.length)
      throw Error("Keep only one stable release per project in " + week);
    const updates = releases.map(({ project, tag, date }) => {
      const url = releaseLink(project, tag);
      if (
        seen.has(url) ||
        typeof date !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        date < week ||
        date >= move(week, 7) ||
        new Date(date).toISOString().slice(0, 10) !== date
      )
        throw Error("Duplicate or out-of-week release in " + week);
      seen.add(url);
      return { name: projects[project], tag, date, url };
    });
    return {
      issue,
      week,
      label: issue + " · " + period(week),
      title: copy(title),
      description: copy(description),
      items: links,
      releases: updates,
      ...(studies.length ? { experiments: studies } : {}),
    };
  });
}
