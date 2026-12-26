"use strict";
const { modes, paths, times, events, stages } = scenarioData;
const $ = (selector) => document.querySelector(selector);
let mode = 0,
  step = times.length;
function draw() {
  const log = paths[mode].slice(0, step).map((key) => events[key]);
  $("section").replaceChildren(
    ...stages.map((title, index) => {
      const part = document.createElement("div");
      part.textContent = title;
      const event = log[index];
      const value = document.createElement("b");
      value.textContent =
        event?.value ?? (index === 1 && step >= 3 ? "No record" : "—");
      if (event?.value && !event.uncertain) part.className = "on";
      part.append(value);
      return part;
    }),
  );
  $("ol").replaceChildren(
    ...log.map((item, index) => {
      const row = document.createElement("li"),
        time = document.createElement("time");
      time.textContent = times[index];
      row.append(time, item.log);
      return row;
    }),
  );
  $("#status").textContent = log.at(-1).title;
  $("#detail").textContent = log.at(-1).note;
  $("#counter").textContent = step + " / " + times.length;
  $("input").value = step;
  $("#back").disabled = step === 1;
  $("#next").textContent = step === times.length ? "Restart" : "Next";
  document
    .querySelectorAll("nav button")
    .forEach((button, index) =>
      button.setAttribute("aria-pressed", mode === index),
    );
}
modes.forEach((title, index) => {
  const button = document.createElement("button");
  button.textContent = title;
  button.onclick = () => {
    mode = index;
    step = 1;
    draw();
  };
  $("nav").append(button);
});
$("input").max = times.length;
$("#next").onclick = () => {
  step = (step % times.length) + 1;
  draw();
};
$("#back").onclick = () => {
  step--;
  draw();
};
$("input").oninput = (e) => {
  step = +e.target.value;
  draw();
};
draw();
