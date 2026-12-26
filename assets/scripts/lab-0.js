"use strict";
const byId = (id) => document.getElementById(id);
const categories = [...document.querySelectorAll("[data-cat]")];
const cards = [...document.querySelectorAll("article")];
const normalize = (value) => value.toLowerCase().replace(/[‑–]/g, "-");
const searchable = cards.map((card) => normalize(card.textContent));
function filter() {
  const selected = categories
    .filter((button) => button.getAttribute("aria-pressed") === "true")
    .map((button) => button.dataset.cat);
  const terms = normalize(byId("search").value.trim()).split(/\s+/);
  let count = 0;
  cards.forEach((card, i) => {
    const { tags, topic, stage, new: added, option } = card.dataset;
    card.hidden = !(
      selected.every((key) => tags.includes(key)) &&
      (!byId("topic").value || topic === byId("topic").value) &&
      (!byId("stage").value || stage === byId("stage").value) &&
      (!byId("new").checked || added === "1") &&
      (!byId("possible").checked || option === "1") &&
      terms.every((term) => searchable[i].includes(term))
    );
    if (!card.hidden) count++;
  });
  byId("count").textContent = "Showing " + count + " of " + cards.length;
  byId("empty").hidden = count > 0;
}
function resetFilters(topic = "", tag = "") {
  byId("topic").value = topic;
  byId("stage").value = byId("search").value = "";
  for (const id of ["new", "possible", "expand"]) byId(id).checked = false;
  for (const card of cards) card.querySelector("details").open = false;
  for (const button of categories)
    button.setAttribute("aria-pressed", String(button.dataset.cat === tag));
  filter();
}
for (const button of categories)
  button.onclick = () => {
    button.setAttribute(
      "aria-pressed",
      String(button.getAttribute("aria-pressed") !== "true"),
    );
    filter();
  };
for (const id of ["topic", "stage", "search", "new", "possible"])
  byId(id).oninput = filter;
byId("expand").oninput = () =>
  cards.forEach(
    (card) => (card.querySelector("details").open = byId("expand").checked),
  );
byId("reset").onclick = () => resetFilters();
for (const cell of document.querySelectorAll("[data-cell]"))
  cell.onclick = () => {
    resetFilters(...cell.dataset.cell.split(":"));
    document.querySelector(".guide").open = false;
    document.querySelector(".filters").scrollIntoView({ block: "start" });
  };
document.body.classList.remove("off");
filter();
