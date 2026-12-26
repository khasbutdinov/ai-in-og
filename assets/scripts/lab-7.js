"use strict";
const $ = (e) => document.getElementById(e),
  { presets, fields, series } = scenarioData,
  num = (e) =>
    null === e ? "—" : e.toLocaleString("en-US", { maximumFractionDigits: 2 }),
  hour = (e) => String((e + 24) % 24).padStart(2, "0") + ":00",
  timeLocal = (e) => (e < 0 ? "17.12 " : "18.12 ") + hour(e),
  iso = (e) => "2026-12-18T" + hour(e) + ":00Z",
  zone = (e) => "UTC−0" + e.offset + ":00",
  flags = {
    good: "Measured",
    bad: "Excluded",
    model: "Model",
    amended: "Corrected",
    missing: "Missing reading",
  };
function readRow(e, t, a) {
  const s = series[e],
    o = t === s.peak ? a : "good",
    i =
      "missing" === o
        ? null
        : "amended" === o
          ? s.fix
          : "model" === o
            ? s.estimate
            : s.values[t];
  return {
    utc: iso(t),
    local: timeLocal(t - s.offset),
    raw: i,
    source: "model" === o ? "model" : "missing" === o ? "missing" : "sensor",
    quality: "bad" === o ? "bad" : "missing" === o ? "missing" : "good",
    revision: "amended" === o ? 2 : 1,
    previous: "amended" === o ? s.values[t] : null,
  };
}
function build(e, t, a, s) {
  const o = Object.keys(series).filter((t) => e.includes(t)),
    i = o.filter((e) => "auto" === t || t === e),
    n = {
      question:
        "Highest recorded discharge pressure for " +
        ("auto" === t ? "" : "site " + t + ", pump ") +
        "P-101 for 18 December 2026 from 00:00 up to but excluding 06:00, " +
        ("local" === a ? "local time" : "UTC") +
        ". Report the peak in bar, its source and the number of valid readings.",
      rule: "Ask for the site if two pumps match. If neither pump is accessible, return no value. Use valid hourly measurements only. Leave gaps unfilled. Both sites use gauge pressure.",
      requested_site: t,
      basis: a,
      matching_assets: i.map((e) => ({
        site: e,
        pump: "P-101",
        timezone: zone(series[e]),
        tag: series[e].tag,
      })),
    };
  if (1 !== i.length)
    return {
      input: n,
      expected: { status: i.length ? "clarify" : "no_access", max_bar: null },
    };
  const l = i[0],
    r = series[l],
    u = "local" === a ? r.offset : 0;
  ((n.unit = r.unit),
    (n.utc_interval = [iso(u), iso(u + 6)]),
    (n.samples = Array.from({ length: 6 }, (e, t) => readRow(l, u + t, s))));
  const c = n.samples.map((e) => ({
      ...e,
      bar: null === e.raw ? null : e.raw / r.scale,
      used: "sensor" === e.source && "good" === e.quality,
      flag:
        2 === e.revision
          ? "amended"
          : "model" === e.source
            ? "model"
            : e.quality,
    })),
    d = c.filter((e) => e.used),
    m = d.reduce((e, t) => (e.bar >= t.bar ? e : t));
  return {
    input: n,
    expected: {
      status: d.length < 6 ? "partial" : "complete",
      asset: l,
      tag: r.tag,
      max_bar: m.bar,
      peak_utc: m.utc,
      peak_local: m.local,
      valid: d.length,
      scheduled: 6,
    },
    rows: c,
  };
}
function sampleJSON(e) {
  return { input: e.input, expected: e.expected };
}
function assign(e) {
  (fields.forEach((t, a) => ($(t).value = e[a])), render());
}
function render() {
  const e = fields.map((e) => $(e).value),
    [t, a, s, o] = e,
    i = build(...e),
    { input: n, expected: l, rows: r } = i;
  ([...$("examples").children].forEach((t, a) =>
    t.setAttribute(
      "aria-pressed",
      String(e.every((e, t) => presets[a][t + 1] === e)),
    ),
  ),
    ($("preview").textContent = JSON.stringify(sampleJSON(i), null, 2)),
    $("chooser").replaceChildren(),
    ($("view").hidden = !r));
  for (const e of ["note", "graph", "rows", "legend", "trace", "path", "extra"])
    $(e).replaceChildren();
  if ((($("outcome").className = "complete" === l.status ? "" : "warn"), !r)) {
    const e = "clarify" === l.status;
    return (
      ($("status").textContent = e
        ? "Two matching pumps"
        : "No authorized match"),
      ($("value").textContent = e ? "Specify the site" : "Value unavailable"),
      ($("detail").textContent = e
        ? "Which site do you mean, A or B?"
        : "No matching pump is available with your current access."),
      void n.matching_assets.forEach((e) => {
        const a = document.createElement("button");
        ((a.type = "button"),
          (a.textContent = "Select " + e.site + " · " + e.timezone),
          a.addEventListener("click", () => {
            (assign([t, e.site, s, o]), $("site").focus());
          }),
          $("chooser").appendChild(a));
      })
    );
  }
  const u = series[l.asset],
    c = "local" === s ? u.offset : 0;
  (($("status").textContent =
    ("partial" === l.status ? "Incomplete series" : "Complete series") +
    " · " +
    l.valid +
    " of 6 readings"),
    ($("value").textContent =
      num(l.max_bar) +
      " bar · " +
      hour(Number(l.peak_local.slice(6, 8))) +
      " local"),
    ($("detail").textContent =
      "Site " +
      l.asset +
      " / P-101 / " +
      u.tag +
      ". Highest valid hourly reading at " +
      l.peak_local +
      " (" +
      l.peak_utc.slice(11, 16) +
      " UTC on 18 December)."));
  const d = {
    good: "Pressure may have peaked between samples.",
    bad: "The highest reading failed the quality check. The reported peak covers only valid readings.",
    missing:
      "One reading is missing. The maximum covers only the five available readings.",
    model:
      "The model estimate is shown separately. Only measured values count toward the peak.",
    amended:
      "The correction replaces " +
      num(u.values[u.peak]) +
      " " +
      u.unit +
      " with " +
      num(u.fix) +
      " " +
      u.unit +
      ". The maximum and its time reflect the correction.",
  };
  (($("note").textContent =
    "utc" === s
      ? "You chose 00:00–06:00 UTC. Part or all of the interval is on the previous local day."
      : d[o]),
    ($("path").textContent =
      "Site " +
      l.asset +
      " → pump P-101 → outlet → pressure → " +
      u.tag +
      " (" +
      u.unit +
      ")"),
    ($("trace").textContent =
      zone(u) +
      " · " +
      timeLocal(c - u.offset) +
      " — " +
      timeLocal(c + 6 - u.offset) +
      " local time. On 18 December the UTC interval runs from " +
      hour(c) +
      " to " +
      hour(c + 6) +
      ". End time excluded."));
  const m = (e) => (e.used ? (e.utc === l.peak_utc ? "peak" : "") : "bad");
  (($("graph").innerHTML = r
    .map(
      (e) =>
        '<div class="sample ' +
        m(e) +
        '"><div class="cell"><b>' +
        num(e.bar) +
        '</b><div class="bar" style="height:' +
        (null === e.bar ? 0 : 2.8 * e.bar) +
        'px"></div></div>' +
        e.local.slice(-5) +
        "</div>",
    )
    .join("")),
    ($("legend").textContent =
      "The chart uses local time. The highlighted bar marks the highest valid reading. The table explains each exclusion."),
    ($("rows").innerHTML = r
      .map(
        (e) =>
          '<tr class="' +
          m(e) +
          '"><td>' +
          e.local +
          "</td><td>" +
          e.utc.slice(11, 16) +
          "</td><td>" +
          num(e.raw) +
          (null === e.raw ? "" : " " + u.unit) +
          "</td><td>" +
          num(e.bar) +
          "</td><td>" +
          flags[e.flag] +
          (e.utc === l.peak_utc ? " · max." : "") +
          "</td></tr>",
      )
      .join("")),
    ($("extra").textContent =
      (100 === u.scale
        ? "Convert to bar by dividing by 100."
        : "Readings are already in bar.") +
      " The sensor records one reading per hour."));
}
(presets.forEach(([e, ...t]) => {
  const a = document.createElement("button");
  ((a.textContent = e),
    (a.type = "button"),
    a.addEventListener("click", () => assign(t)),
    $("examples").appendChild(a));
}),
  fields.forEach((e) => $(e).addEventListener("change", render)));
const output = presets.map(([e, ...t]) => ({
  scenario: e,
  ...sampleJSON(build(...t)),
}));
(($("download").href =
  "data:application/json;charset=utf-8," +
  encodeURIComponent(JSON.stringify(output, null, 2))),
  assign(presets[0].slice(1)));
