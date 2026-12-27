"use strict";
const $ = (s) => document.querySelector(s);
const { site, reports } = library;
const feedUrl = site.url + "rss.xml";
$(".feed-link").href = feedUrl;
for (const template of document.querySelectorAll("template[data-view]"))
  template.replaceWith(template.content);
const titles = site.labTitles,
  collection = site.collection;
const descriptions = site.navigation.map((x) => x.description);
const data = [
  [],
  ...library.cards.map((x) => [x.title, x.topic, x.summary, x.lead, x.test]),
];
const { topics } = library;
const plain = reports.map((html) =>
  new DOMParser()
    .parseFromString(html, "text/html")
    .body.textContent.replace(/\s+/g, " "),
);
const feature = site.featured;
$("#feature-label").textContent =
  "Featured research  /  " + String(feature.report).padStart(2, "0");
$("#hero h1").textContent = data[feature.report][0];
$("#hero p").textContent = feature.description;
$("#read-feature").dataset.go = "report-" + feature.report;
$("#read-feature").href = hrefFor("report-" + feature.report);
$(".logo").onclick = () => go("home");
$(".searchlink").onclick = () => panel("search");
$("#theme").onclick = () => {
  document.body.classList.toggle("dark");
  remember();
  drawSeismicSection();
};
$("#cap button").onclick = () => dismiss();
const icons = {
  home: "M3 10L12 3L21 10V21H15V14H9V21H3Z",
  weekly: "M3 4H18V20H3ZM18 8H21V20H18M6 8H15M6 12H15M6 16H11",
  ai: "M6 6H18V18H6ZM9 2V6M15 2V6M9 18V22M15 18V22M2 9H6M2 15H6M18 9H22M18 15H22M10 10H14V14H10Z",
  upstream: "M3 21H21M6 21L11 3H13L18 21M8 14L16 18M16 14L8 18M6 9H18",
  argentina:
    "M12 22Q3 13 4 9A8 8 0 1 1 20 9Q21 13 12 22ZM9 9A3 3 0 1 0 15 9A3 3 0 1 0 9 9",
  industrial: "M2 12H6L9 4L14 20L17 12H22",
  twins: "M3 7L12 2L21 7V17L12 22L3 17ZM3 7L12 12L21 7M12 12V22",
  technology: "M21 12A9 9 0 1 1 12 3M17 12A5 5 0 1 1 12 7M12 12L21 3",
  research: "M3 4H8V20H3ZM8 4H13V20H8ZM14 5L18 4L22 19L18 20Z",
  experiments: "M3 4V21H21M7 16V11M12 16V5M17 16V8",
  labs: "M8 3H16M10 3V10L3 21H21L14 10V3M7 15H17",
  methodology: "M4 3H20V21H4ZM8 8H16M8 14L11 17L16 11",
  about: "M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M12 11V17M12 7V8",
};
const sections = site.navigation.map((x) => [x.key, x.label, icons[x.key]]);
const sel = $("#archive select"),
  q = $("#archive input");
sel.length = 1;
data.slice(1).forEach((d) => sel.add(new Option(d[1], d[1])));
function list() {
  let n = 0;
  $("#rows").innerHTML =
    data
      .map(([t, c, s, ...rest], i) => {
        if (
          !i ||
          (sel.value && sel.value != c) ||
          ![t, c, s, ...rest, plain[i]]
            .join(" ")
            .toLowerCase()
            .includes(q.value.trim().toLowerCase())
        )
          return "";
        n++;
        return (
          "<a class=row " +
          linkTo("report-" + i) +
          "><span class=num>0" +
          i +
          "</span><span><strong>" +
          t +
          "</strong><em>" +
          s +
          "</em></span><span class=tag>" +
          c +
          '</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 19L19 5M6 5H19V18"/></svg></a>'
        );
      })
      .reverse()
      .join("") ||
    '<p>No matches. <button data-action="reset">Clear filters</button></p>';
  $("#count").textContent = n + (n === 1 ? " report" : " reports");
}
function clearSearch() {
  q.value = sel.value = "";
  list();
}
q.oninput = sel.onchange = list;
list();
const el = $("article");
function remember() {
  try {
    localStorage.ogTheme = document.body.className;
  } catch {}
}
try {
  if (localStorage.ogTheme === "dark") document.body.className = "dark";
} catch {}
function file(k, label) {
  const path = k.endsWith(".md") ? "content/reports/" : "downloads/";
  return (
    '<a href="' +
    path +
    k +
    '" download="' +
    (k.length < 7 ? "AI-in-OG-0" : "") +
    k +
    '">' +
    label +
    " ↓</a>"
  );
}
$("#downloads div").innerHTML = collection
  .filter((k) => k.startsWith("Oil"))
  .sort()
  .map((k) =>
    file(
      k,
      k.endsWith("xlsx")
        ? "Product and source index · XLSX"
        : k.includes("Guide")
          ? "Software guide · PDF"
          : "Research overview · PDF",
    ),
  )
  .join("");
document.addEventListener("click", (event) => {
  const button = event.target.closest("button,a[data-go]");
  if (!button) return;
  if (button.matches("a")) {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    )
      return;
    event.preventDefault();
  }
  const { go: destination, panel: name, action } = button.dataset;
  if (destination) go(destination);
  if (name) panel(name);
  if (action === "top") scrollTo(0, 0);
  if (action === "expand") $("iframe")?.requestFullscreen?.();
  if (action === "full") $("#full").scrollIntoView();
  if (action === "reset") clearSearch();
  if (action === "copy-feed") copyFeed(button);
});
function go(i) {
  const key = typeof i === "number" ? "report-" + i : i;
  if (currentKey() === key) return route();
  if (!published) {
    location.hash = key;
    return;
  }
  history.pushState(null, "", hrefFor(key));
  route();
}
const side = $("#side"),
  hub = $("#hub"),
  latest = $("#latest");
const sheet = $("#sheet"),
  find = $("#find"),
  results = $("#results"),
  dock = $("#dock"),
  trail = $("#trail");
const getTitle = (k) =>
  sections.find((s) => s[0] === k)?.[1] || "Research Library";
const icon = (d) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="' +
  d +
  '"/></svg>';
const groupNames = ["Read", "Explore topics", "Resources"];
const sectionIndex = (key) => sections.findIndex(([k]) => k === key);
const groups = [
  ["home", "weekly", "research", "experiments"],
  ["ai", "upstream", "argentina", "industrial", "twins", "technology"],
  ["labs", "methodology", "about"],
].map((keys) => keys.map(sectionIndex));
const moreSections = [sectionIndex("experiments"), ...groups[2]];
side.innerHTML = groups
  .map(
    (g, j) =>
      "<small>" +
      groupNames[j] +
      "</small>" +
      g
        .map((i) => {
          const [k, t, d] = sections[i];
          return (
            "<a " +
            linkTo(k) +
            ">" +
            icon(d) +
            t +
            (k === "research"
              ? "<span class=badge>" + library.cards.length + "</span>"
              : k === "experiments"
                ? "<span class=badge>" + library.experiments.length + "</span>"
                : "") +
            "</a>"
          );
        })
        .join(""),
  )
  .join("");
const tabs = [
  ["home", "Home", icons.home],
  ["weekly", "Weekly", icons.weekly],
  [
    "topics",
    "Topics",
    "M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z",
  ],
  ["research", "Library", icons.research],
  ["more", "More", "M4 12h.1M12 12h.1M20 12h.1"],
];
dock.innerHTML = tabs
  .map(
    ([k, t, d]) =>
      '<button data-tab="' +
      k +
      '" ' +
      (["topics", "more"].includes(k)
        ? 'aria-haspopup="dialog" data-panel="' + k + '"'
        : 'data-go="' + k + '"') +
      ">" +
      icon(d) +
      t +
      "</button>",
  )
  .join("");
if (!/Mac|iPhone|iPad/.test(navigator.platform))
  $("kbd").textContent = "Ctrl K";
new ResizeObserver(() => {
  document.documentElement.style.setProperty(
    "--dockHeight",
    dock.offsetHeight + "px",
  );
}).observe(dock);
let mode = "";
const shade = $("#shade"),
  navKeys = ["topics", "more"],
  navButtons = [...dock.querySelectorAll("[aria-haspopup]")];
function menuState(name = "") {
  const active = navKeys.includes(name);
  shade.hidden = !active;
  sheet.classList.toggle("menuSheet", active);
  for (const b of navButtons) {
    b.setAttribute("aria-controls", "sheet");
    b.setAttribute("aria-expanded", String(b.dataset.tab === name));
  }
  for (const region of document.querySelectorAll("header,#layout,footer"))
    region.inert = active;
}
function dismiss() {
  menuState();
  if (sheet.open) sheet.close();
}
menuState();
shade.onclick = dismiss;
sheet.addEventListener("close", () => {
  if (!sheet.open) menuState();
});
const smallScreen = matchMedia("(max-width:1050px)");
smallScreen.addEventListener("change", () => {
  if (sheet.open && navKeys.includes(mode)) dismiss();
});
function panel(name) {
  if (sheet.open && mode === name) {
    dismiss();
    return;
  }
  const switching =
    sheet.open && navKeys.includes(mode) && navKeys.includes(name);
  if (sheet.open && !switching) dismiss();
  menuState(name);

  mode = name;
  find.value = "";
  find.hidden = name !== "search";
  $("#sheetTitle").textContent = {
    topics: "Explore topics",
    more: "Resources",
    search: "Search AI in OG",
    contents: "Contents",
  }[name];
  populate();
  if (!sheet.open) {
    if (navKeys.includes(name)) sheet.show();
    else sheet.showModal();
  }
  if (!find.hidden) find.focus();
  else $("#cap button").focus({ preventScroll: true });
}
function populate() {
  const term = find.value.toLowerCase().trim();
  results.scrollTop = 0;
  results.replaceChildren();
  function label(t) {
    let x = document.createElement("small");
    x.textContent = t;
    results.append(x);
  }
  function row(d, t, sub, cb, selected = false) {
    const b = document.createElement("button");
    b.innerHTML =
      icon(d) +
      '<span><strong></strong><em></em></span><i aria-hidden="true">›</i>';
    b.querySelector("strong").textContent = t;
    b.querySelector("em").textContent = sub;
    if (selected) {
      b.setAttribute("aria-current", "page");
      b.querySelector("i").textContent = "✓";
    }
    b.onclick = () => {
      dismiss();
      cb();
    };
    results.append(b);
  }
  if (mode === "contents") {
    document.querySelectorAll("#full h2").forEach((h) =>
      row(icons.research, h.textContent, "", () => {
        h.scrollIntoView();
        h.tabIndex = -1;
        h.focus({ preventScroll: true });
      }),
    );
    return;
  }
  const ids =
    mode === "topics"
      ? groups[1]
      : mode === "more"
        ? moreSections
        : groups.flat();
  const matches = ids.filter((i) =>
    (sections[i][1] + " " + descriptions[i]).toLowerCase().includes(term),
  );
  if (matches.length && mode === "search") label("Sections");
  matches.forEach((i) => {
    let [k, t, d] = sections[i];
    row(d, t, descriptions[i], () => go(k), k === current);
  });
  if (mode !== "search") return;
  const studies = library.experiments.filter((e) =>
    [
      e.id,
      e.title,
      e.question,
      e.summary,
      e.model,
      e.methodology,
      ...e.methods.flatMap((m) => [m.name, m.setup]),
      ...e.findings,
      e.limits,
      e.upstream,
      e.reproduce,
      ...Object.values(e.scenarios),
    ]
      .join(" ")
      .toLowerCase()
      .includes(term),
  );
  if (studies.length) label("Experiments · " + studies.length);
  for (const e of studies)
    row(
      icons.experiments,
      e.title,
      e.id + " · " + e.model,
      () => go(e.key),
      current === e.key,
    );
  const reportsFound = data
    .map((r, i) => i)
    .filter(
      (i) => i && [...data[i], plain[i]].join(" ").toLowerCase().includes(term),
    )
    .reverse();
  if (reportsFound.length) label("Research · " + reportsFound.length);
  reportsFound.forEach((i) => {
    let p = plain[i].toLowerCase().indexOf(term),
      snippet =
        term && p >= 0
          ? "…" + plain[i].slice(Math.max(0, p - 22), p + 55).trim() + "…"
          : data[i][1];
    row(icons.research, data[i][0], snippet, () => {
      go(i);
      if (p >= 0 && term)
        setTimeout(() => {
          const node = [
            ...document.querySelectorAll(
              "#full p,#full li,#full h2,#full h3,#full td",
            ),
          ].find((x) => x.textContent.toLowerCase().includes(term));
          if (node) {
            node.scrollIntoView({ block: "center" });
            node.animate(
              [{ background: "var(--tint)" }, { background: "transparent" }],
              1800,
            );
          }
        }, 80);
    });
  });
  if (!results.childElementCount)
    results.innerHTML =
      "<p>No results. Try a topic, company or product name.</p>";
}
find.oninput = populate;
sheet.onclick = (e) => {
  if (e.target === sheet) {
    let r = sheet.getBoundingClientRect();
    if (
      e.clientY < r.top ||
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY > r.bottom
    )
      dismiss();
  }
};
document.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    panel("search");
    return;
  }
  if (!sheet.open) return;
  if (e.key === "Escape") {
    e.preventDefault();
    dismiss();
    return;
  }
  const rows = [...results.querySelectorAll("button")],
    i = rows.indexOf(document.activeElement);
  if (e.key === "Enter" && e.target === find) {
    e.preventDefault();
    rows[0]?.click();
  }
  if (["ArrowDown", "ArrowUp"].includes(e.key)) {
    e.preventDefault();
    if (e.key === "ArrowUp" && i <= 0 && !find.hidden) find.focus();
    else
      rows[
        (i + (e.key === "ArrowDown" ? 1 : -1) + rows.length) % rows.length
      ]?.focus();
  }
});
function target({ report: n, part }) {
  return "report-" + n + (Number.isInteger(part) ? "-part-" + part : "");
}
function item(r) {
  return (
    "<a class=lab " +
    linkTo(target(r)) +
    ">" +
    r.title +
    "<span>" +
    r.summary +
    "</span><i>→</i></a>"
  );
}
latest.innerHTML =
  "<h2>Key findings</h2><div class=strip>" +
  topics.weekly.items
    .map(
      (r) =>
        "<a " +
        linkTo(target(r)) +
        "><small>" +
        data[r.report][1] +
        "</small><h3>" +
        r.title +
        "</h3><p>" +
        r.summary +
        "</p></a>",
    )
    .join("") +
  "</div><a class=textlink " +
  linkTo("weekly") +
  ">Weekly Intelligence · " +
  site.issue +
  " →</a>" +
  experimentLinks(library.experiments.slice(0, 1), "Latest experiment") +
  "<h2>Latest research</h2>" +
  library.cards
    .map((_, i) => i + 1)
    .slice(-3)
    .reverse()
    .map((i) => item({ report: i, ...library.cards[i - 1] }))
    .join("") +
  "<br><a class=cta " +
  linkTo("research") +
  ">All " +
  (data.length - 1) +
  " reports →</a>";
const method =
  "<small>Editorial practice</small><h1>Methodology</h1><p>" +
  site.methodology.lead +
  "</p>" +
  site.methodology.steps
    .map(([t, p]) => "<h3>" + t + "</h3><p>" + p + "</p>")
    .join("") +
  '<button class=cta data-go="labs">Try the exercises →</button>';
function weeklyContent(edition) {
  const releases = edition.releases
    .map(
      ({ name, tag, url, date }) =>
        '<li><a href="' +
        url +
        '" rel="noopener noreferrer" target="_blank">' +
        name +
        " · " +
        tag +
        ' ↗</a> <time datetime="' +
        date +
        '">' +
        date +
        "</time></li>",
    )
    .join("");
  return (
    (releases
      ? '<h2>Latest releases by project</h2><ul class="releases">' +
        releases +
        "</ul>"
      : "") +
    experimentLinks(
      (edition.experiments || []).map((k) => experimentByKey.get(k)),
      "New experiments",
    ) +
    "<h2>From the research library</h2>" +
    edition.items.map(item).join("")
  );
}
const editions = new Map(
  [...library.archive, topics.weekly].map((issue) => [
    "weekly-" + issue.week,
    issue,
  ]),
);
function issueLink(edition) {
  return (
    '<a class="textlink" ' +
    linkTo("weekly-" + edition.week) +
    ">Link to this issue</a>"
  );
}
async function copyFeed(button) {
  const status = button.nextElementSibling;
  try {
    await navigator.clipboard.writeText(feedUrl);
    status.textContent = "Feed link copied.";
  } catch {
    status.textContent = "Copy this link into your RSS reader: " + feedUrl;
  }
}
const subscribe =
  '<div class="subscribe"><a href="' +
  feedUrl +
  '">Subscribe via RSS</a><button data-action="copy-feed">Copy feed link</button><span role="status"></span></div>';
function previousIssues() {
  if (!library.archive.length) return "";
  return (
    "<h2>Previous issues</h2>" +
    library.archive
      .slice()
      .reverse()
      .map(
        (edition) =>
          '<details class="edition"><summary>' +
          edition.label +
          " · " +
          edition.title +
          "</summary><p>" +
          edition.description +
          "</p>" +
          issueLink(edition) +
          weeklyContent(edition) +
          "</details>",
      )
      .join("")
  );
}
function renderPage(k) {
  const issue = editions.get(k);
  $("#archive").hidden = k !== "research";
  latest.hidden = $("#hero").hidden = k === "research";
  hub.hidden = true;
  hub.replaceChildren();
  if (k === "experiments" || experimentByKey.has(k)) {
    $("main").hidden = el.hidden = true;
    el.replaceChildren();
    hub.hidden = false;
    renderExperiments(hub, experimentByKey.get(k));
    scrollTo(0, 0);
    return;
  }
  if (Object.hasOwn(topics, k) || issue || k === "methodology") {
    $("main").hidden = el.hidden = true;
    el.innerHTML = "";
    hub.hidden = false;
    scrollTo(0, 0);
    if (k === "methodology") hub.innerHTML = method;
    else {
      const { label, title, description: desc, items } = issue || topics[k];
      hub.innerHTML =
        "<small><i class=dot></i>" +
        (issue || k === "weekly" ? "Weekly Intelligence · " : "") +
        label +
        "</small><h1>" +
        title +
        "</h1><p>" +
        desc +
        "</p>" +
        (k === "technology"
          ? '<button class=cta data-go="lab-0">Explore technology map →</button><div class=actions>' +
            collection
              .filter((a) => a.endsWith("xlsx") || a.includes("Guide"))
              .map((a) =>
                file(
                  a,
                  a.endsWith("xlsx")
                    ? "Register · XLSX"
                    : "Software guide · PDF",
                ),
              )
              .join("") +
            "</div>"
          : "") +
        (issue
          ? '<a class="textlink" ' +
            linkTo("weekly") +
            ">All issues</a>" +
            weeklyContent(issue) +
            subscribe
          : k === "weekly"
            ? issueLink(topics.weekly) +
              subscribe +
              weeklyContent(topics.weekly) +
              previousIssues()
            : items.map(item).join("")) +
        (k === "ai"
          ? experimentLinks(
              library.experiments.slice(0, 3),
              "Related experiments",
            )
          : "") +
        '<br><button class=textlink data-go="research">Open research library →</button>';
    }
  } else {
    renderArticle(k);
  }
}

let current = "",
  originKey = "research",
  savedY = 0;
history.scrollRestoration = "manual";
function route() {
  const key = currentKey(),
    report = key.startsWith("report-"),
    lab = key.startsWith("lab-"),
    inside = report || lab,
    wasInside = /^(report|lab)-/.test(current);
  if (published && location.hash.slice(1) === key)
    history.replaceState(null, "", hrefFor(key));
  if (sheet.open) dismiss();
  if (inside && !wasInside) {
    originKey =
      (Object.hasOwn(pages, current) ? current : null) ||
      (lab ? "labs" : "research");
    savedY = scrollY;
  }
  const parent = inside ? originKey : key;
  const section = editions.has(parent)
    ? "weekly"
    : experimentByKey.has(parent)
      ? "experiments"
      : parent;
  const tab = groups[1].some((i) => sections[i][0] === parent)
    ? "topics"
    : moreSections.some((i) => sections[i][0] === section)
      ? "more"
      : section;
  renderPage(key);
  setMetadata(key);
  dock.querySelectorAll("button").forEach((b) => {
    if (b.dataset.tab === tab) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
  });
  side.querySelectorAll("a").forEach((a) => {
    if (a.dataset.go === section) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  trail.hidden = !inside;
  if (inside) {
    trail.innerHTML =
      "<button id=return>← " +
      getTitle(section) +
      "</button>" +
      (report
        ? '<button data-panel="contents">' +
          icon("M3 5H21M3 12H21M3 19H21") +
          "Contents</button>"
        : "");
    $("#return").onclick = () => go(parent);
    if (report && key.includes("-part-"))
      document
        .querySelectorAll("#full h2,#full h3")
        [+key.split("-")[3]]?.scrollIntoView();
  }
  if (wasInside && key === originKey) scrollTo(0, savedY);
  if (current) $("#page").focus({ preventScroll: true });
  current = key;
  progress();
}
function progress() {
  let h = document.documentElement.scrollHeight - innerHeight;
  trail.style.setProperty(
    "--read",
    (h > 0 ? Math.min(100, (scrollY * 100) / h) : 0) + "%",
  );
  if ($("#up")) $("#up").hidden = scrollY < 500;
}
addEventListener("scroll", progress, { passive: true });

addEventListener("popstate", route);
addEventListener("hashchange", () => {
  if (currentKey() !== current) route();
});
function updateLab() {
  const f = $("article.wide iframe");
  if (f)
    f.contentWindow.postMessage(
      {
        kind: "labTheme",
        dark: document.body.classList.contains("dark"),
        expanded: document.fullscreenElement === f,
      },
      "*",
    );
}
addEventListener("message", (event) => {
  const f = $("article.wide iframe");
  if (!f || event.source !== f.contentWindow) return;
  const h = event.data?.labHeight;
  if (Number.isInteger(h) && h > 0 && h < 300000 && !document.fullscreenElement)
    f.style.height = h + "px";
});
document.addEventListener("fullscreenchange", updateLab);
new MutationObserver(updateLab).observe(document.body, {
  attributes: true,
  attributeFilter: ["class"],
});
function renderArticle(key) {
  const i = Number(key.split("-")[1]),
    lab = key.startsWith("lab-") && titles[i];
  const active =
    lab ||
    key === "about" ||
    key === "labs" ||
    (key.startsWith("report-" + i) && i > 0 && data[i]);
  $("main").hidden = !!active;
  el.hidden = !active;
  el.classList.toggle("wide", !!lab);
  el.innerHTML = "";
  scrollTo(0, 0);
  if (!active) return;
  if (lab) {
    el.innerHTML =
      "<small>Interactive lab</small><h1>" +
      lab +
      '</h1><p class="lab-summary">' +
      pages[key].description +
      '</p><div class=actions><button data-go="' +
      (i ? "report-" + i : "research") +
      '">' +
      (i ? "Related research" : "All research") +
      ' →</button><button data-action="expand" id=expand>Full screen</button></div><iframe sandbox="allow-scripts allow-downloads allow-popups allow-popups-to-escape-sandbox" title="' +
      lab +
      '"></iframe>';
    const frame = $("iframe");
    // Chromium blocks sibling CSS and JS in opaque file frames. Only the
    // bundled offline copy needs this exception. Web frames stay isolated.
    if (location.protocol === "file:") frame.sandbox.add("allow-same-origin");
    frame.onload = updateLab;
    frame.src = "labs/" + i + ".html";
    $("#expand").hidden = !document.fullscreenEnabled;
    return;
  }
  if (key === "labs") {
    el.innerHTML =
      "<small>Field exercises</small><h1>Interactive labs</h1><p class=brief>Explore the technology map or test a calculation with synthetic data.</p>" +
      Object.keys(titles)
        .map(
          (n) =>
            "<a class=lab " +
            linkTo("lab-" + n) +
            "><small>0" +
            n +
            "</small>" +
            titles[n] +
            " →</a>",
        )
        .join("");
    return;
  }
  if (key === "about") {
    el.innerHTML =
      "<small>About</small><h1>AI in OG</h1><p>" + site.about + "</p>";
    return;
  }
  const month = new Date(pages[pageKey(key)].date).toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  const [t, c, s, a, b] = data[i],
    next = (i % (data.length - 1)) + 1;
  el.innerHTML =
    "<small>" +
    c +
    " / 0" +
    i +
    " · " +
    month +
    '</small><div class="report-intro">' +
    t +
    "</div><p class=brief>" +
    s +
    '</p><div class=actions><button class=cta data-action="full">Full report ↓</button>' +
    file(i + ".pdf", "PDF") +
    file(i + ".md", "Markdown") +
    (titles[i] ? "<a " + linkTo("lab-" + i) + ">Open lab →</a>" : "") +
    "</div><p>" +
    a +
    "</p><h3>What to check</h3><p>" +
    b +
    "</p><section id=full lang=en><small>Report / 0" +
    i +
    "</small>" +
    reports[i] +
    '</section><button class=next data-go="report-' +
    next +
    '">Next · ' +
    data[next][0] +
    ' →</button><button id=up aria-label="Back to top" data-action="top">↑</button>';
  el.querySelectorAll("#full h2,#full h3").forEach(
    (node, idx) => (node.id = "part-" + idx),
  );
  let headings = [...el.querySelectorAll("#full h2")],
    toc = document.createElement("details");
  toc.innerHTML = "<summary>Contents</summary>";
  headings.forEach((x) => {
    let b = document.createElement("button");
    b.textContent = x.textContent;
    b.onclick = () => x.scrollIntoView();
    toc.append(b);
  });
  $("#full h1").after(toc);
  let term =
    originKey === "research" && !key.includes("-part-")
      ? q.value.trim().toLowerCase()
      : "";
  if (term) {
    let w = document.createTreeWalker($("#full"), NodeFilter.SHOW_TEXT),
      n;
    while ((n = w.nextNode())) {
      let k = n.data.toLowerCase().indexOf(term);
      if (k >= 0) {
        let r = new Range();
        r.setStart(n, k);
        r.setEnd(n, k + term.length);
        r.surroundContents(document.createElement("mark"));
        let btn = document.createElement("button");
        btn.textContent = "First match ↓";
        btn.onclick = () => $("mark").scrollIntoView({ block: "center" });
        $(".actions").append(btn);
        break;
      }
    }
  }
}
function drawSeismicSection() {
  const cv = $("canvas"),
    g = cv.getContext("2d");
  cv.width = 1440;
  cv.height = 810;
  g.scale(2, 2);
  g.fillStyle = getComputedStyle(document.body).getPropertyValue("--ink");
  let seed = 7,
    r = () => (seed = (seed * 16807) % 2147483647) / 2147483647,
    { sin, cos, exp } = Math;
  for (let x = 0; x < 720; x += 2.45) {
    for (let y = 0; y < 405; y += 0.9) {
      let z =
          y +
          (0.42 + y / 490) *
            (48 * sin(x / 117 + 0.9) +
              19 * cos(x / 54 + y / 110) +
              5 * sin(x / 21 + y / 61)) +
          3 * sin(x / 9 + y / 31) +
          (x > 284 + y * 0.41 ? 42 : 0) +
          (x > 554 - y * 0.19 ? -19 : 0),
        v =
          sin(z * 0.41) +
          0.74 * cos(z * 0.69) +
          0.66 * sin(z * 0.29) +
          0.75 * r() -
          0.5;
      g.globalAlpha =
        Math.min(1, Math.max(0, v * 0.69)) *
        (0.45 + 0.55 * Math.abs(cos(z / 50)));
      g.fillRect(x, y, 1.6 + v * 0.65, 1.1);
    }
  }
  g.globalAlpha = 1;
  for (let [w, c] of [
    [8, "#fff6e1"],
    [4.5, "#ff4b06"],
  ]) {
    g.strokeStyle = c;
    g.lineWidth = w;
    g.beginPath();
    g.moveTo(158, 0);
    g.lineTo(158, 133);
    g.bezierCurveTo(158, 292, 279, 327, 402, 311);
    g.lineTo(611, 273);
    g.stroke();
  }
  g.beginPath();
  g.arc(611, 273, 8, 0, 7);
  g.fillStyle = "#ff4b06";
  g.fill();
  g.strokeStyle = "#fff";
  g.lineWidth = 2;
  g.stroke();
}
drawSeismicSection();
route();
