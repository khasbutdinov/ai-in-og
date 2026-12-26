"use strict";
const $ = (e) => document.getElementById(e),
  tests = scenarioData.map(({ title, description, records, note }) => [
    title,
    description,
    records,
    note,
  ]),
  fmt = (e, t = 2) => e.toLocaleString("en-US", { maximumFractionDigits: t }),
  pct = (e) => fmt(e, Math.abs(e - 9.375) < 1e-9 ? 3 : 2) + "%",
  key = (e) => "D" + e.day + " v" + e.revision;
function calc(e) {
  const t = new Map(),
    n = [];
  e.forEach((i, a) => {
    const o = t.get(i.day);
    if (void 0 !== o) {
      if (i.revision < e[o].revision) return void (n[a] = "Old revision");
      if (i.revision === e[o].revision) return void (n[a] = "Duplicate");
      n[o] = "Replaced";
    }
    (t.set(i.day, a),
      (n[a] =
        null === i.water
          ? "Missing reading"
          : "L" === i.water_unit
            ? "Liters → m³"
            : "Included"));
  });
  const i = Array.from(t.values())
      .map((t) => {
        const n = e[t],
          i = n.oil_m3,
          a =
            null === n.water
              ? null
              : n.water / ("L" === n.water_unit ? 1e3 : 1),
          o = null === a ? null : i + a;
        return {
          id: key(n),
          o: i,
          w: a,
          q: o,
          f: o > 0 ? (100 * a) / o : null,
        };
      })
      .sort((e, t) => e.id.localeCompare(t.id)),
    a = 2 !== i.length || i.some((e) => null === e.q),
    o = a ? null : i.reduce((e, t) => e + t.w, 0),
    r = a ? null : i.reduce((e, t) => e + t.q, 0),
    s = r > 0 ? (100 * o) / r : null,
    l = a || i.some((e) => null === e.f) ? null : (i[0].f + i[1].f) / 2;
  return {
    status: n,
    active: i,
    water: o,
    liq: r,
    total: s,
    avg: l,
    missing: a,
  };
}
const names = {
  total: "Water cut over the full period",
  avg: "Mean daily water cut",
};
function testJSON(e, t) {
  const n = calc(tests[e][2]);
  return {
    case: tests[e][0],
    question:
      names[t] +
      " for VM-17 over D1 and D2. Use the latest revision for each day. Remove duplicates, convert volumes to the same units and leave missing values blank.",
    input: tests[e][2],
    expected: {
      percent: n[t],
      status:
        null !== n[t]
          ? "ok"
          : n.missing
            ? "missing_measurement"
            : "zero_denominator",
      selected_records: n.active.map((e) => e.id),
      decisions: n.status,
    },
  };
}
function panel(e, t, n) {
  const i = $(e);
  let a, o;
  (null === n[t]
    ? ((o = n.missing ? "Missing reading" : "Undefined"),
      (a = n.missing
        ? "Day two is missing a water volume."
        : "The volume of liquid is zero."))
    : ((o = pct(n[t])),
      (a =
        "total" === t
          ? fmt(n.water) + " m³ / " + fmt(n.liq) + " m³ × 100%"
          : "(" + n.active.map((e) => pct(e.f)).join(" + ") + ") / 2")),
    (i.className = null === n[t] ? "bad" : "picked" === e ? "target" : ""),
    (i.innerHTML =
      '<div class="eyebrow">' +
      ("picked" === e ? "Answer to the question" : "For comparison") +
      "</div><b>" +
      names[t] +
      '</b><div class="num">' +
      o +
      '</div><div class="eq">' +
      a +
      '</div><div class="caption">' +
      ("total" === t
        ? "Each cubic meter has an equal weight."
        : "Both days are of equal weight.") +
      "</div>"));
}
let current = 0;
function render() {
  const e = $("metric").value,
    t = "avg" === e ? "total" : "avg",
    [, n, i, a] = tests[current],
    o = calc(i);
  ([...$("choices").children].forEach((e, t) =>
    e.setAttribute("aria-pressed", String(t === current)),
  ),
    ($("hint").textContent = n),
    panel("picked", e, o),
    panel("other", t, o));
  const r = calc(tests[0][2])[e];
  (($("verdict").textContent =
    null === o[e]
      ? "No valid two-day result. " +
        (o.missing
          ? "Check the second day."
          : "Dividing by zero is not defined.")
      : 0 === current
        ? "total" === e
          ? "Day one accounts for 90% of the liquid, so the two-day result is closer to 10% than to 40%."
          : "Each day counts equally. Select water cut over the full period to weight each day by its liquid volume."
        : "In the original example, " +
          pct(r) +
          ". " +
          (o[e] === r
            ? "The answer remained the same."
            : "After the data change, it was " + pct(o[e]) + ".")),
    ($("bars").innerHTML = o.active
      .map((e) => {
        const t = null === e.w ? "no-measurement" : fmt(e.w) + " m³",
          n = null === e.f ? "fraction undetermined" : pct(e.f) + " water";
        return (
          '<div class="barline"><b>' +
          e.id +
          "</b><span>" +
          fmt(e.o) +
          " m³ of oil · water " +
          t +
          "</span><b>" +
          n +
          '</b></div><div class="bar" aria-hidden="true"><div class="oil" style="width:' +
          e.o / 9 +
          '%"></div>' +
          (null === e.w
            ? ""
            : '<div class="water" style="width:' + e.w / 9 + '%"></div>') +
          "</div>"
        );
      })
      .join("")),
    ($("rows").innerHTML = i
      .map(
        (e, t) =>
          '<tr class="' +
          (["Duplicate", "Replaced", "Old revision"].includes(o.status[t])
            ? "off"
            : "") +
          '"><td>' +
          key(e) +
          "</td><td>" +
          fmt(e.oil_m3) +
          " m³</td><td>" +
          (null === e.water
            ? "—"
            : fmt(e.water) + ("L" === e.water_unit ? " L" : " m³")) +
          "</td><td>" +
          o.status[t] +
          "</td></tr>",
      )
      .join("")),
    ($("why").textContent = a),
    ($("log").textContent =
      "Rows received — " +
      i.length +
      ". Selected " +
      o.active.map((e) => e.id).join(" and ") +
      ". " +
      (o.missing
        ? "Total volume unknown."
        : "Total water " +
          fmt(o.water) +
          " m³, total liquid " +
          fmt(o.liq) +
          " m³.")),
    ($("preview").textContent = JSON.stringify(testJSON(current, e), null, 2)),
    ($("save").href =
      "data:application/json;charset=utf-8," +
      encodeURIComponent(
        JSON.stringify(
          tests.map((t, n) => testJSON(n, e)),
          null,
          2,
        ),
      )));
}
(tests.forEach(([e], t) => {
  const n = document.createElement("button");
  ((n.textContent = e),
    (n.type = "button"),
    n.addEventListener("click", () => {
      ((current = t), render());
    }),
    $("choices").appendChild(n));
}),
  $("metric").addEventListener("change", render),
  render());
