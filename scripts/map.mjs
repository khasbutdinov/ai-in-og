export function renderMap(cards, { categories, topics, stages }, esc, link) {
  const cats = Object.entries(categories);
  const filters = cats
    .map(
      ([key, [label, short]]) =>
        '<button aria-pressed="false" class="cat ' +
        key +
        '" data-cat="' +
        key +
        '" type="button"><span class="top"><span class="num">' +
        cards.filter((c) => c.tags.includes(key)).length +
        '</span><i aria-hidden="true">✓</i></span><strong>' +
        label +
        "</strong><small>" +
        short +
        "</small></button>",
    )
    .join("\n");
  const descriptions = cats
    .map(
      ([key, [label, , definition]]) =>
        '<div><span class="pill ' +
        key +
        '">' +
        key +
        " · " +
        label +
        "</span><p>" +
        definition +
        "</p></div>",
    )
    .join("\n");
  const table = topics
    .map((name, i) => {
      const row = [["", ["All"]], ...cats]
        .map(([key, [title]]) => {
          const n = cards.filter(
            (c) => c.topic === i + 1 && c.tags.includes(key),
          ).length;
          return (
            "<td>" +
            (n
              ? '<button aria-label="' +
                name +
                ", " +
                title +
                '" data-cell="' +
                (i + 1) +
                ":" +
                key +
                '" type="button">' +
                n +
                "</button>"
              : "–") +
            "</td>"
          );
        })
        .join("");
      return "<tr><td>" + name + "</td>" + row + "</tr>";
    })
    .join("\n");
  const options = (entries) =>
    entries
      .map(([key, name]) => '<option value="' + key + '">' + name + "</option>")
      .join("\n");
  const entries = cards
    .map((c) => {
      if (
        !stages[c.stage] ||
        !topics[c.topic - 1] ||
        !Number.isInteger(c.id) ||
        !c.sources.length
      )
        throw Error("Invalid technology entry");
      const pills = [...c.tags]
        .map(
          (tag) =>
            '<span class="pill ' + tag + '">' + categories[tag][1] + "</span>",
        )
        .join(" ");
      const sources = c.sources
        .map(
          (url, i) =>
            '<a href="' +
            link(url) +
            '" rel="noreferrer noopener" target="_blank">' +
            (i + 1) +
            " · " +
            esc(new URL(url).hostname.replace(/^www\./, "")) +
            "</a>",
        )
        .join(" ");
      return `<article class="entry" data-new="${+c.added}" data-option="${+c.supportsTuning}" data-stage="${c.stage}" data-tags="${esc(c.tags)}" data-topic="${c.topic}" id="item-${c.id}">
 <div class="meta"><b>${topics[c.topic - 1]}</b><span>${stages[c.stage]}</span></div>
 <h2>${esc(c.name)}</h2><div class="task">${esc(c.task)}</div>
 <div class="tags">${pills}</div><p>${esc(c.summary)}</p>
 <details><summary>Evidence and limits</summary><p>${esc(c.evidence)}</p><p>${esc(c.check)}</p></details>
 <div class="src">${sources}</div><div class="sub line"><span>${c.supportsTuning ? "Supports fine-tuning" : ""}</span><span class="nr">${c.added ? "New in this edition" : ""}</span></div></article>`;
    })
    .join("\n");
  return `<section aria-label="Technology categories" id="cats">${filters}</section>
 <section><p class="hint" data-js>Choose one or more categories. The counts above cover the full collection.</p>
 <details class="guide"><summary>Categories and examples by topic</summary><div class="descs">${descriptions}</div>
 <div class="tab"><p>An example can appear in several columns. Select a count to filter by topic and category.</p>
 <table><thead><tr><th>Topic</th><th>All</th><th>P</th><th>F</th><th>S</th><th>I</th></tr></thead><tbody>${table}</tbody></table>
 <p class="hint">A release describes a capability. To confirm a deployment or a measured result, open the sources for that project. Operators and suppliers report their own results.</p></div></details>
 <div class="filters" data-js><input aria-label="Search examples" id="search" placeholder="Find a product, task or location" type="search">
 <select aria-label="Topic" id="topic"><option value="">All topics</option>${options(topics.map((t, i) => [i + 1, t]))}</select>
 <select aria-label="Evidence" id="stage"><option value="">All evidence</option>${options(Object.entries(stages))}</select><button class="reset" id="reset" type="button">Reset</button></div>
 <div class="bar" data-js><div class="tools"><label><input id="new" type="checkbox">New in this edition</label><label><input id="possible" type="checkbox">Supports fine-tuning</label><label><input id="expand" type="checkbox">Expand details</label></div><span aria-live="polite" id="count" role="status"></span></div>
 <div class="empty" hidden id="empty"><b>No matching examples</b>Remove a filter or reset the selection.</div>
 <div id="out">${entries}</div></section>`;
}
