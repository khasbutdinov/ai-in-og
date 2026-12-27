"use strict";

// The build validates all editorial text, IDs and URL components before
// adding them to the library. Only local data is needed to render a study.
const experimentByKey = new Map(library.experiments.map((e) => [e.key, e]));
const expDate = (value) =>
  new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
const expNumber = (value) => value.toLocaleString("en-US");
const expCount = (n, label) => n + " " + label + (n === 1 ? "" : "s");
const expTime = (value) => (value / 1000).toFixed(2) + " s";
const expMetrics = {
  tokens: { title: "Billed tokens", format: expNumber },
  matches: {
    title: "Reference matches",
    format: (n, count) => n + " / " + count,
  },
  median: { title: "Median time", format: expTime },
};

function experimentLinks(studies, heading) {
  if (!studies.length) return "";
  return (
    `<h2>${heading}</h2>` +
    studies
      .map(
        (e) => `
    <a class="lab exp-short" ${linkTo(e.key)}>${e.title}
      <span>${e.id} · ${e.summary}</span><i>→</i>
    </a>`,
      )
      .join("")
  );
}

function expBars(e, stats, metric) {
  const { sides, count } = stats;
  const max =
    metric === "matches" ? count : Math.max(1, ...sides.map((m) => m[metric]));
  return sides
    .map(
      (s, i) => `
    <div class="exp-bar">
      <div><span>${e.methods[i].name}</span><strong>${expMetrics[metric].format(s[metric], count)}</strong></div>
      <div class="exp-track" aria-hidden="true"><div style="width:${(100 * s[metric]) / max}%"></div></div>
    </div>`,
    )
    .join("");
}
function expChange({ reduction }, methods) {
  if (!reduction) return "Both methods used the same number of billed tokens.";
  const value = Math.abs(reduction);
  const difference = value < 0.05 ? "less than 0.1" : value.toFixed(1);
  return `${methods[1].name} used <strong>${difference}% ${reduction > 0 ? "fewer" : "more"}</strong> billed tokens.`;
}
function expCard(e) {
  return `<a class="exp-card" ${linkTo(e.key)}>
    <div>
      <small>${e.id} &nbsp; / &nbsp; ${expDate(e.date)}</small>
      <h2>${e.title}</h2><p>${e.summary}</p><span class="textlink">View experiment →</span>
    </div>
    <div class="exp-mini">
      <small>Billed tokens · ${expCount(e.stats.count, "pair")}</small>
      ${expBars(e, e.stats, "tokens")}
    </div>
  </a>`;
}
function expTable(e, stats) {
  const rows = [
    ["Input tokens", "input", expNumber],
    ["Output tokens", "output", expNumber],
    ["Billed tokens", "tokens", expNumber],
    ["Reference matches", "matches", expMetrics.matches.format],
    ["Median time", "median", expTime],
    ["Finished first", "faster", expMetrics.matches.format],
  ];
  const header = e.methods
    .map((m) => `<th scope="col">${m.name}</th>`)
    .join("");
  const body = rows
    .map(([label, key, format]) => {
      const cells = stats.sides
        .map((s) => `<td>${format(s[key], stats.count)}</td>`)
        .join("");
      return `<tr><th scope="row">${label}</th>${cells}</tr>`;
    })
    .join("");
  return `<table class="exp-table">
    <thead><tr><th scope="col">${expCount(stats.count, "paired run")}</th>${header}</tr></thead>
    <tbody>${body}</tbody>
  </table>`;
}
function expPairs(e, scenario) {
  return e.runs
    .map(({ scenario: key, measurements }, index) => {
      if (scenario && key !== scenario) return "";
      const body = measurements
        .map(
          (m, i) => `
      <tr><th scope="row">${e.methods[i].name}</th>
      <td>${expNumber(m.input + m.output)}</td><td>${expTime(m.ms)}</td><td>${m.match ? "Yes" : "No"}</td></tr>`,
        )
        .join("");
      return `<table class="exp-table exp-pair">
      <caption>Pair ${index + 1} · ${e.scenarios[key]}</caption>
      <thead><tr><th scope="col">Method</th><th scope="col">Tokens</th><th scope="col">Time</th><th scope="col">Match</th></tr></thead>
      <tbody>${body}</tbody>
    </table>`;
    })
    .join("");
}
function experimentResults(e, selection, metric) {
  const stats = selection ? e.breakdown[selection] : e.stats;
  const notes = {
    tokens: expChange(stats, e.methods),
    matches: "A match means the structured answer agreed with the reference.",
    median:
      "Time from the start of each method to its result. Shorter bars mean faster responses.",
  };
  return `<div class="exp-plot">
    <strong>${expMetrics[metric].title}</strong>
    ${expBars(e, stats, metric)}<p>${notes[metric]}</p>
    </div>
    ${expTable(e, stats)}
    <details class="exp-runs"><summary>Inspect paired runs</summary>${expPairs(e, selection)}</details>`;
}
function renderExperiments(hub, e) {
  if (!e) {
    hub.innerHTML = `<small><i class="dot"></i>Original research</small><h1>Experiments</h1>
      <p>${pages.experiments.description}</p>${library.experiments.map(expCard).join("")}`;
    return;
  }
  const { repository, revision } = e.source;
  const github = "https://github.com/" + repository;
  const scenarios = Object.entries(e.scenarios);
  const options = scenarios
    .map(([key, label]) => `<option value="${key}">${label}</option>`)
    .join("");
  const metrics = Object.entries(expMetrics)
    .map(
      ([key, m]) =>
        `<button data-metric="${key}" aria-pressed="${key === "tokens"}">${m.title}</button>`,
    )
    .join("");
  hub.innerHTML = `<div class="exp-detail">
    <a class="textlink" ${linkTo("experiments")}>← Experiments</a>
    <small>${e.id} &nbsp; / &nbsp; <time datetime="${e.date}">${expDate(e.date)}</time></small>
    <h1>${e.title}</h1><p>${e.question}</p>
    <div class="exp-context">
      <span>${e.model}</span><span>${expCount(scenarios.length, "scenario")}</span><span>${expCount(e.stats.count, "paired run")}</span>
    </div>
    <div class="exp-controls"><h2>Results</h2>
      <select aria-label="Filter results by scenario"><option value="">All scenarios</option>${options}</select>
    </div>
    <div class="exp-metrics" role="group" aria-label="Chart metric">${metrics}</div>
    <div class="exp-results" aria-live="polite" aria-atomic="false"></div>
    <div class="exp-sources">
      <a download href="generated/${e.key}.csv">Download all runs · CSV ↓</a>
      <a href="${github}/blob/${revision}/results.json">Source data ↗</a>
    </div>
    <div class="exp-story">
      <h2>What changed</h2>${e.findings.map((text) => `<p>${text}</p>`).join("")}
      <h2>How the test worked</h2><p>${e.methodology}</p>
      ${e.methods.map((m) => `<p><strong>${m.name}.</strong> ${m.setup}</p>`).join("")}
      <h2>Limits</h2><p>${e.limits}</p>
      <h2>What to test upstream</h2><p>${e.upstream}</p>
      <h2>Reproduce the experiment</h2><p>${e.reproduce}</p>
      <div class="exp-sources">
        <a href="${github}/tree/${revision}">Source code · ${revision.slice(0, 7)} ↗</a>
        <a href="${github}/blob/${revision}/README.md">Run instructions ↗</a>
      </div>
    </div>
  </div>`;
  const select = hub.querySelector(".exp-controls select");
  const buttons = hub.querySelectorAll("[data-metric]");
  let metric = "tokens";
  function draw() {
    const results = hub.querySelector(".exp-results");
    const open = results.querySelector("details")?.open;
    results.innerHTML = experimentResults(e, select.value, metric);
    if (open) results.querySelector("details").open = true;
  }
  for (const button of buttons)
    button.onclick = () => {
      metric = button.dataset.metric;
      for (const b of buttons)
        b.setAttribute("aria-pressed", String(button === b));
      draw();
    };
  select.onchange = draw;
  draw();
}
