"use strict";
const $ = (t) => document.getElementById(t),
  q = $("q"),
  r = $("r"),
  a = $("actual"),
  chart = $("graph"),
  ends = Array.from(document.querySelectorAll(".picks button")),
  num = (t, e = 0) =>
    t
      .toLocaleString("en-US", { maximumFractionDigits: e })
      .replace(/^(\d)(\d{3})(?=,|$)/, "$1 $2"),
  rate = (t) => (t > 0 && t < 0.1 ? "< 0.1" : num(t, t < 10 ? 1 : 0)),
  months = (t) => t + " months";
let T = 24;
const set = (t, e) => {
  $(t).textContent = e;
};
function update() {
  const t = +q.value,
    e = +r.value / 100,
    n = Math.round(t * e),
    o = (a) => t * Math.pow(e, a / 6),
    s = (a) => t / (1 + ((1 / e - 1) * a) / 6),
    i = o(T),
    l = s(T),
    d = $("test").open;
  (ends.forEach((t) =>
    t.setAttribute("aria-pressed", String(+t.textContent === T)),
  ),
    set("qo", num(t)),
    set("ro", num(n) + " bbl/d"),
    set("fraction", r.value + "% of initial rate"),
    q.setAttribute("aria-valuetext", num(t) + " bbl/d"),
    r.setAttribute("aria-valuetext", num(n) + " bbl/d, " + r.value + "%"),
    set("ahead", "Forecast " + months(T - 6) + " ahead"),
    set("title", "Oil rate after " + months(T)),
    set("ev", rate(i)),
    set("hv", rate(l)),
    set(
      "note",
      "Difference at month " +
        T +
        " — " +
        (l - i < 0.1 ? "less than 0.1" : num(l - i, 1)) +
        " bbl/d. " +
        (d
          ? "The diamond marks the third reading."
          : "Compare both forecasts with a third reading below."),
    ),
    (a.max = String(n)),
    +a.value > n && (a.value = n));
  const h = +a.value;
  (set("av", num(h) + " bbl/d"),
    set("fl", "Reading after " + months(T)),
    a.setAttribute("aria-valuetext", num(h) + " bbl/d"));
  const u = Math.abs(i - h),
    c = Math.abs(l - h),
    m = (t) => (t > 0 && t < 0.05 ? "less than 0.1" : num(t, 1));
  set(
    "errors",
    "Absolute error, exponential — " +
      m(u) +
      " bbl/d, harmonic — " +
      m(c) +
      " bbl/d.",
  );
  const f = chart.clientWidth,
    b = chart.clientHeight,
    v = f - 60,
    p = b - 25,
    g = (t) => 43 + (v * t) / T,
    x = (e) => p - ((p - 26) * e) / t;
  if (f < 100) return;
  (chart.setAttribute("viewBox", "0 0 " + f + " " + b),
    chart.setAttribute(
      "aria-label",
      "Oil rate of " +
        num(t) +
        " to " +
        num(n) +
        " in six months. Forecast at " +
        months(T) +
        " from start. Exponential — " +
        rate(i) +
        ", harmonic — " +
        rate(l) +
        " barrels per day." +
        (d ? " Third reading — " + num(h) + "." : ""),
    ));
  const k = "var(--orange)",
    w = "var(--fg)",
    y = "var(--series)",
    A = "var(--secondary)",
    E = (t, e, a, r, n = "", o = "var(--edge)") =>
      '<path d="M' +
      t +
      " " +
      e +
      " L" +
      a +
      " " +
      r +
      '" stroke="' +
      o +
      '" fill="none" ' +
      n +
      "/>",
    L = (t, e, a, r = 4.6) =>
      '<circle cx="' +
      g(t) +
      '" cy="' +
      x(e) +
      '" r="' +
      r +
      '" fill="' +
      a +
      '" stroke="var(--page)" stroke-width="1.5"/>',
    F = (t, e, a, r = "middle", n = A, o = 500) =>
      '<text x="' +
      t +
      '" y="' +
      e +
      '" font-size="' +
      (f < 350 ? 11 : 12) +
      '" text-anchor="' +
      r +
      '" font-weight="' +
      o +
      '" fill="' +
      n +
      '">' +
      a +
      "</text>",
    M = (t, e, a = "") =>
      '<path stroke="' +
      e +
      '" stroke-width="2.6" ' +
      a +
      ' fill="none" d="' +
      Array.from(
        { length: 181 },
        (e, a) =>
          (a ? "L" : "M") +
          g((a * T) / 180).toFixed(2) +
          " " +
          x(t((a * T) / 180)).toFixed(2),
      ).join(" ") +
      '"/>';
  let S =
    '<rect x="' +
    g(6) +
    '" y="20" width="' +
    (g(T) - g(6)) +
    '" height="' +
    (p - 26 + 6) +
    '" fill="var(--surface)"/>';
  ((S += F((g(T) + g(6)) / 2, 13, "Forecast", "middle", k, 650)),
    (S += F(43, 13, "Readings", "start", A, 650)));
  for (let e = 0; e <= 4; e++) {
    const a = (e * t) / 4;
    S += E(43, x(a), g(T), x(a)) + F(34, x(a) + 4, num(a), "end");
  }
  let C = g(6) - 43 < 39 ? 12 : 6;
  const R = [0, 6, T];
  for (let t = C; t < T; t += C)
    t > 6 && g(t) - g(6) >= 29 && g(T) - g(t) >= 29 && R.push(t);
  for (let t of R) S += F(g(t), p + 19, t, "middle", t === T ? k : A, 650);
  ((S +=
    E(g(6), 21, g(6), p, 'stroke-dasharray="2 3"', A) +
    M(s, k) +
    M(o, y, 'stroke-dasharray="5 4"')),
    (S += L(0, t, w) + L(6, n, w) + L(T, l, k, 3.8) + L(T, i, y, 3.8)),
    d &&
      (S +=
        '<rect x="' +
        (g(T) - 5.5) +
        '" y="' +
        (x(h) - 5.5) +
        '" width="11" height="11" rx="1" fill="var(--page)" stroke="' +
        w +
        '" stroke-width="2" transform="rotate(45 ' +
        g(T) +
        " " +
        x(h) +
        ')"/>'),
    (chart.innerHTML = S));
}
([q, r, a].forEach((t) => t.addEventListener("input", update)),
  ends.forEach((t) =>
    t.addEventListener("click", () => {
      ((T = +t.textContent), update());
    }),
  ),
  ($("reset").onclick = () => {
    ((q.value = 1e3),
      (r.value = 60),
      (T = 24),
      (a.max = 600),
      (a.value = 200),
      ($("test").open = !1),
      update());
  }),
  $("test").addEventListener("toggle", update),
  window.addEventListener("resize", update),
  update());
