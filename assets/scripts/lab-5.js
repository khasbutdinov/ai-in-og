"use strict";
const get = (e) => document.getElementById(e),
  col = get("col"),
  height = get("height"),
  buttons = Array.from(document.querySelectorAll("[data-x]")),
  meters = (e) => String(e).replace(/^(\d)(\d{3})$/, "$1 $2") + " m";
function update() {
  const e = +col.value,
    t = +height.value,
    o = 400 - 10 * t,
    r = (o / 400).toFixed(3).replace(/(\d\d)0$/, "$1");
  ((get("x").textContent = e + " of 40"),
    (get("size").textContent = meters(10 * t)),
    col.setAttribute("aria-valuetext", "Column " + e + " of 40"),
    height.setAttribute("aria-valuetext", meters(10 * t)),
    buttons.forEach((t) =>
      t.setAttribute("aria-pressed", String(+t.dataset.x === e)),
    ));
  let l = [],
    a = 0;
  for (let o of [1, 2]) {
    const n = get("plane" + o),
      s = 7.3,
      c = 48 + (e - 0.5) * 8,
      i = n.querySelectorAll("rect.cut");
    for (let e of i) e.setAttribute("height", t * s);
    const u = (1 === o ? e >= 25 && e <= 34 : e >= 7 && e <= 16) ? t : 0;
    let h = Math.min(e - 1, 40 - e),
      g = 11 - Math.floor(h / 2) - (h >= 10 ? 1 : 0);
    ((a = 2e3 + 10 * g),
      l.push(10 * u),
      get("shaft" + o).setAttribute("transform", "translate(" + c + ",0)"),
      get("cap" + o).setAttribute("cy", 20 + (g + u) * s),
      (get("score" + o).textContent = "IoU " + r),
      (get("result" + o).textContent = meters(a + 10 * u)),
      (get("err" + o).textContent = meters(10 * u)),
      (get("err" + o).className = u ? "miss" : ""),
      n.setAttribute(
        "aria-label",
        "Column " +
          e +
          ". Reference " +
          meters(a) +
          ". Forecast " +
          meters(a + 10 * u) +
          ".",
      ));
  }
  ((get("calc").textContent = o + " / 400 = " + r),
    (get("conclusion").textContent =
      "The reference depth here is " +
      meters(a) +
      ". " +
      (l[0] || l[1]
        ? "Model " +
          (l[0] ? "B" : "A") +
          " matches the reference. Model " +
          (l[0] ? "A" : "B") +
          " places the boundary " +
          meters(10 * t) +
          " deeper."
        : 0 === t
          ? "Both predictions match the reference."
          : "Both models are correct at the well. Their errors lie elsewhere.")));
}
for (let e of [col, height]) e.addEventListener("input", update);
for (let e of buttons)
  e.onclick = () => {
    ((col.value = e.dataset.x), update());
  };
for (let e of [1, 2])
  get("plane" + e).onclick = (t) => {
    const o = get("plane" + e).getBoundingClientRect();
    ((col.value = Math.min(
      40,
      Math.max(
        1,
        1 + Math.floor((((t.clientX - o.left) / o.width) * 380 - 48) / 8),
      ),
    )),
      update());
  };
((get("revert").onclick = () => {
  ((col.value = 10), (height.value = 4), update());
}),
  update());
