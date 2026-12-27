import { move, plain } from "./editions.mjs";

export function catalog({
  site,
  cards,
  reports,
  topics,
  archive,
  experiments,
}) {
  const base = new URL(site.url);
  if (
    base.protocol !== "https:" ||
    base.search ||
    base.hash ||
    base.username ||
    base.password ||
    !site.url.endsWith("/")
  )
    throw Error("Expected the public HTTPS directory URL");
  const pages = {};
  function add(key, title, description, section, extra = {}) {
    if (
      !/^[a-z][a-z0-9-]*$/.test(key) ||
      Object.hasOwn(pages, key) ||
      !title ||
      !description
    )
      throw Error("Invalid or duplicate page " + key);
    pages[key] = {
      title,
      description,
      section,
      url: new URL(key === "home" ? "./" : key + ".html", base).href,
      image: new URL("previews/" + key + ".png", base).href,
      ...extra,
    };
  }
  const summaries = { about: site.about, methodology: site.methodology.lead };
  for (const { key, label, summary } of site.navigation) {
    add(
      key,
      key === "home" ? site.overview : label,
      summary || summaries[key] || topics[key]?.description,
      topics[key]?.label && key !== "weekly" ? topics[key].label : "Overview",
    );
  }
  for (const e of experiments)
    add(e.key, e.title, e.summary, e.id + " / Experiments", {
      date: e.date,
      experiment: e.key,
    });
  cards.forEach((card, i) => {
    const match = reports[i + 1].match(
      /^<h1>(.+?)<\/h1>\s*<p>(\d{1,2} [A-Za-z]+ \d{4})<\/p>/,
    );
    if (!match)
      throw Error("Missing report title or date for report " + (i + 1));
    const date = new Date(match[2] + " 00:00:00 UTC")
      .toISOString()
      .slice(0, 10);
    add(
      "report-" + (i + 1),
      plain(match[1]),
      card.summary,
      "Report " + String(i + 1).padStart(2, "0") + " / " + card.topic,
      { date },
    );
  });
  for (const [n, title] of Object.entries(site.labTitles))
    add("lab-" + n, title, site.labSummaries[n], "Interactive lab");
  for (const edition of [...archive, topics.weekly])
    add(
      "weekly-" + edition.week,
      edition.title,
      edition.description,
      "Weekly Intelligence",
      { week: edition.week },
    );
  return pages;
}

const xmlHeader = '<?xml version="1.0" encoding="UTF-8"?>\n';
const xml = (s) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
export function sitemap(pages) {
  return (
    xmlHeader +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    Object.values(pages)
      .map(({ url }) => "  <url><loc>" + xml(url) + "</loc></url>\n")
      .join("") +
    "</urlset>\n"
  );
}
export function feed({ site, pages }) {
  // A coverage week is not a publication timestamp. Use its last day for
  // ordering, and emit pubDate only for dated reports and experiments.
  const order = (p) => p.date || move(p.week, 6);
  const entries = Object.values(pages)
    .filter((p) => p.date || p.week)
    .sort(
      (a, b) => order(b).localeCompare(order(a)) || b.url.localeCompare(a.url),
    );
  const items = entries.map((p) => {
    const title = p.week
      ? "Weekly Intelligence · " + p.week + " · " + p.title
      : p.title;
    return [
      "    <item>",
      "      <title>" + xml(title) + "</title>",
      "      <link>" + xml(p.url) + "</link>",
      '      <guid isPermaLink="true">' + xml(p.url) + "</guid>",
      "      <description>" + xml(p.description) + "</description>",
      "      <category>" +
        (p.week
          ? "Weekly Intelligence"
          : p.experiment
            ? "Experiments"
            : "Research") +
        "</category>",
      ...(p.date
        ? ["      <pubDate>" + new Date(p.date).toUTCString() + "</pubDate>"]
        : []),
      "    </item>",
    ].join("\n");
  });
  return (
    xmlHeader +
    [
      '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
      "  <channel>",
      "    <title>" + xml(site.name) + "</title>",
      "    <link>" + xml(site.url) + "</link>",
      "    <description>" + xml(site.feed) + "</description>",
      "    <language>en</language>",
      '    <atom:link href="' +
        xml(site.url) +
        'rss.xml" rel="self" type="application/rss+xml" />',
      ...items,
      "  </channel>",
      "</rss>",
      "",
    ].join("\n")
  );
}
