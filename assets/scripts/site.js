"use strict";
const $ = (s) => document.querySelector(s);
const { site, reports } = library;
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
$("#read-feature").onclick = () => go(feature.report);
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
  labs: "M8 3H16M10 3V10L3 21H21L14 10V3M7 15H17",
  methodology: "M4 3H20V21H4ZM8 8H16M8 14L11 17L16 11",
  about: "M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M12 11V17M12 7V8",
};
const sections = site.navigation.map((x) => [x.key, x.label, icons[x.key]]);
const sel = $("#archive select"),
  q = $("#archive input");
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
          '<button class=row data-go="report-' +
          i +
          '"><span class=num>0' +
          i +
          "</span><span><strong>" +
          t +
          "</strong><em>" +
          s +
          "</em></span><span class=tag>" +
          c +
          '</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 19L19 5M6 5H19V18"/></svg></button>'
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
  const button = event.target.closest("button");
  if (!button) return;
  const { go: destination, panel: name, action } = button.dataset;
  if (destination) go(destination);
  if (name) panel(name);
  if (action === "top") scrollTo(0, 0);
  if (action === "expand") $("iframe")?.requestFullscreen?.();
  if (action === "full") $("#full").scrollIntoView();
  if (action === "reset") clearSearch();
});
function go(i) {
  const hash = "#" + (typeof i === "number" ? "report-" + i : i);
  if (location.hash === hash) route();
  else location.hash = hash;
}
const side = $("#side"),
  hub = $("#hub"),
  latest = document.createElement("section");
latest.id = "latest";
$("#hero").after(latest);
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
const groupNames = ["Read", "Explore topics", "Resources"],
  groups = [
    [0, 1, 8],
    [2, 3, 4, 5, 6, 7],
    [9, 10, 11],
  ];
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
            '<a href="#' +
            k +
            '">' +
            icon(d) +
            t +
            (i === 8
              ? "<span class=badge>" + library.cards.length + "</span>"
              : "") +
            "</a>"
          );
        })
        .join(""),
  )
  .join("");
const tabs = [
  ["home", "Home", sections[0][2]],
  ["weekly", "Weekly", sections[1][2]],
  [
    "topics",
    "Topics",
    "M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z",
  ],
  ["research", "Library", sections[8][2]],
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
      row(sections[8][2], h.textContent, "", () => {
        h.scrollIntoView();
        h.tabIndex = -1;
        h.focus({ preventScroll: true });
      }),
    );
    return;
  }
  const ids =
    mode === "topics" ? groups[1] : mode === "more" ? groups[2] : groups.flat();
  const matches = ids.filter((i) =>
    (sections[i][1] + " " + descriptions[i]).toLowerCase().includes(term),
  );
  if (matches.length && mode === "search") label("Sections");
  matches.forEach((i) => {
    let [k, t, d] = sections[i];
    row(d, t, descriptions[i], () => go(k), k === current);
  });
  if (mode !== "search") return;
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
    row(sections[8][2], data[i][0], snippet, () => {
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
    '<button class=lab data-go="' +
    target(r) +
    '">' +
    r.title +
    "<span>" +
    r.summary +
    "</span><i>→</i></button>"
  );
}
latest.innerHTML =
  "<h2>Key findings</h2><div class=strip>" +
  topics.weekly.items
    .map(
      (r) =>
        '<a href="#' +
        target(r) +
        '"><small>' +
        data[r.report][1] +
        "</small><h3>" +
        r.title +
        "</h3><p>" +
        r.summary +
        "</p></a>",
    )
    .join("") +
  '</div><button class=textlink data-go="weekly">Weekly Intelligence · ' +
  site.issue +
  " →</button><h2>Latest research</h2>" +
  library.cards
    .map((_, i) => i + 1)
    .slice(-3)
    .reverse()
    .map((i) => item({ report: i, ...library.cards[i - 1] }))
    .join("") +
  '<br><button class=cta data-go="research">All ' +
  (data.length - 1) +
  " reports →</button>";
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
    "<h2>From the research library</h2>" +
    edition.items.map(item).join("")
  );
}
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
          weeklyContent(edition) +
          "</details>",
      )
      .join("")
  );
}
function renderPage() {
  let k = location.hash.slice(1) || "home",
    entry = sections.find((x) => x[0] === k),
    tab = entry ? k : k.startsWith("lab-") ? "labs" : "research";
  side.querySelectorAll("a").forEach((a) => {
    if (a.hash === "#" + tab) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  $("#archive").hidden = k !== "research";
  latest.hidden = $("#hero").hidden = k === "research";
  hub.hidden = true;
  if (Object.hasOwn(topics, k) || k === "methodology") {
    $("main").hidden = el.hidden = true;
    el.innerHTML = "";
    hub.hidden = false;
    document.title = entry[1] + " · AI in OG";
    scrollTo(0, 0);
    if (k === "methodology") hub.innerHTML = method;
    else {
      const { label, title, description: desc, items } = topics[k];
      hub.innerHTML =
        "<small><i class=dot></i>" +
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
        (k === "weekly"
          ? weeklyContent(topics.weekly) + previousIssues()
          : items.map(item).join("")) +
        '<br><button class=textlink data-go="research">Open research library →</button>';
    }
  } else {
    renderArticle();
  }
}

let current = "",
  originKey = "research",
  savedY = 0;
history.scrollRestoration = "manual";
function route() {
  const key = location.hash.slice(1) || "home",
    report = key.startsWith("report-"),
    lab = key.startsWith("lab-"),
    inside = report || lab,
    wasInside = /^(report|lab)-/.test(current);
  if (sheet.open) dismiss();
  if (inside && !wasInside) {
    originKey =
      (sections.some((s) => s[0] === current) ? current : null) ||
      (lab ? "labs" : "research");
    savedY = scrollY;
  }
  const parent = inside ? originKey : key;
  const tab = groups[1].some((i) => sections[i][0] === parent)
    ? "topics"
    : groups[2].some((i) => sections[i][0] === parent)
      ? "more"
      : parent;
  renderPage();
  document.title = key === "home" ? "Overview · AI in OG" : document.title;
  dock.querySelectorAll("button").forEach((b) => {
    if (b.dataset.tab === tab) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
  });
  side.querySelectorAll("a").forEach((a) => {
    if (a.hash === "#" + parent) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  trail.hidden = !inside;
  if (inside) {
    trail.innerHTML =
      "<button id=return>← " +
      getTitle(parent) +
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

onhashchange = route;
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
function renderArticle() {
  const key = location.hash.slice(1),
    i = Number(key.split("-")[1]),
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
  document.title =
    "AI in OG · " +
    (lab ||
      (!active
        ? "Research library"
        : key === "about"
          ? "About"
          : key === "labs"
            ? "Labs"
            : data[i][0]));
  if (!active) return;
  if (lab) {
    el.innerHTML =
      "<small>Interactive lab</small><h2>" +
      lab +
      '</h2><div class=actions><button data-go="' +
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
            '<button class=lab data-go="lab-' +
            n +
            '"><small>0' +
            n +
            "</small>" +
            titles[n] +
            " →</button>",
        )
        .join("");
    return;
  }
  if (key === "about") {
    el.innerHTML =
      "<small>About</small><h1>AI in OG</h1><p>" + site.about + "</p>";
    return;
  }
  const [t, c, s, a, b] = data[i],
    next = (i % (data.length - 1)) + 1;
  el.innerHTML =
    "<small>" +
    c +
    " / 0" +
    i +
    " · Dec 2026</small><h1>" +
    t +
    "</h1><p class=brief>" +
    s +
    '</p><div class=actions><button class=cta data-action="full">Full report ↓</button>' +
    file(i + ".pdf", "PDF") +
    file(i + ".md", "Markdown") +
    (titles[i] ? '<button data-go="lab-' + i + '">Open lab →</button>' : "") +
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
