import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { marked, Renderer } from "marked";
import { compileIssues } from "./editions.mjs";
import { renderMap } from "./map.mjs";
import { catalog } from "./publication.mjs";
import { readExperiments, experimentCSV } from "./experiments.mjs";

export const read = (path) => readFileSync(path, "utf8");
export const content = (name) => JSON.parse(read("content/" + name + ".json"));
export const escapeText = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
export function publicLink(url) {
  if (
    new URL(url).protocol !== "https:" ||
    new URL(url).username ||
    new URL(url).password
  )
    throw Error("Invalid source URL");
  return escapeText(url);
}
const renderer = new Renderer();
renderer.html = () => {
  throw Error("Use Markdown without embedded HTML in reports");
};
renderer.link = function ({ href, tokens }) {
  return (
    '<a href="' +
    publicLink(href) +
    '" rel="noopener noreferrer" target="_blank">' +
    this.parser.parseInline(tokens) +
    "</a>"
  );
};
renderer.image = () => {
  throw Error("Reports must not load third-party images");
};
renderer.table = function (token) {
  return (
    '<div class="table">' +
    Renderer.prototype.table.call(this, token) +
    "</div>"
  );
};
export function renderMarkdown(markdown) {
  return marked.parse(markdown, { renderer, gfm: true, async: false });
}
export function compile() {
  const site = content("site"),
    cards = content("reports/library"),
    topics = content("topics");
  for (const value of [site, cards, topics]) {
    if (/<|&(?:#|[a-z]+;)/i.test(JSON.stringify(value)))
      throw Error("Use plain text for site labels and summaries");
  }
  if (site.collection.some((file) => !/^[a-z0-9.-]+\.(pdf|xlsx)$/i.test(file)))
    throw Error("Invalid filename");
  if (
    Object.keys(site.labTitles).some((key) => !/^[0-9]+$/.test(key)) ||
    site.navigation.some((n) => !/^[a-z]+$/.test(n.key))
  )
    throw Error("Invalid route");
  const reports = [
    "",
    ...cards.map((_, i) =>
      renderMarkdown(read("content/reports/" + (i + 1) + ".md")),
    ),
  ];
  const experiments = readExperiments();
  const archive = compileIssues(reports, undefined, experiments);
  topics.weekly = archive.pop();
  site.issue = topics.weekly.issue;
  for (const { items } of Object.values(topics)) {
    for (const { report, part } of items) {
      const headings = reports[report]?.match(/<h[23]>/g);
      if (
        !headings ||
        (part !== undefined &&
          (!Number.isInteger(part) || part < 0 || part >= headings.length))
      )
        throw Error("Missing chapter for report " + report);
    }
  }
  const library = { site, cards, topics, reports, archive, experiments };
  return { ...library, pages: catalog(library) };
}
export function outputs() {
  const data = compile();
  const result = {
    "generated/library.js":
      "// Generated from content/ by npm run build.\nconst library = " +
      JSON.stringify(data, null, 2) +
      ";\n",
    "labs/0.html": read("content/labs/map.html").replace("{{catalog}}", () =>
      renderMap(
        content("technology"),
        content("labs/taxonomy"),
        escapeText,
        publicLink,
      ),
    ),
  };
  for (const experiment of data.experiments)
    result["generated/" + experiment.key + ".csv"] = experimentCSV(experiment);
  for (const id of [6, 7, 8]) {
    const scenarios = content("labs/" + id);
    if (JSON.stringify(scenarios).includes("<"))
      throw Error("Use plain text for lab data");
    result["generated/lab-" + id + ".js"] =
      "// Generated from content/labs/.\nconst scenarioData = " +
      JSON.stringify(scenarios, null, 2) +
      ";\n";
  }
  return result;
}
if (
  process.argv[1] &&
  pathToFileURL(process.argv[1]).href === import.meta.url
) {
  mkdirSync("generated", { recursive: true });
  for (const [file, value] of Object.entries(outputs()))
    writeFileSync(file, value);
}
export function register() {
  const map = new Map(content("technology").map((row) => [row.id, row]));
  return content("register").map((row) => {
    const parent = map.get(row.mapId);
    if (row.mapId && !parent)
      throw Error("Missing technology record for " + row.name);
    const sources = [...new Set([...row.sources, ...(parent?.sources || [])])];
    sources.forEach(publicLink);
    return { ...parent, ...row, sources };
  });
}
