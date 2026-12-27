// Draw at native size in the same offline Chrome session as the HTML pages.
// Reuse the site's illustration and palette without loading fonts or images.
export function drawCard({ entry, brand }) {
  const card = document.createElement("canvas");
  card.width = 1200;
  card.height = 630;
  const ctx = card.getContext("2d");
  const ink = "#1c2223",
    accent = "#c43e0b",
    muted = "#586162";
  function box(color, x, y, w, h) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }
  function label(text, x, y, font, color = ink, align = "left") {
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.font = font;
    ctx.fillText(text, x, y);
  }
  box("#faf9f5", 0, 0, 1200, 630);
  box(ink, 60, 107, 1080, 2);
  label(brand, 60, 77, "bold 44px Arial, sans-serif");
  const header =
    entry.title === "Research Library"
      ? library.cards.length + " REPORTS"
      : "RESEARCH LIBRARY";
  label(
    entry.week || header,
    1140,
    74,
    '22px "Courier New", monospace',
    muted,
    "right",
  );
  ctx.fillStyle = "#ff531b";
  ctx.beginPath();
  ctx.arc(68, 182, 8, 0, 2 * Math.PI);
  ctx.fill();
  label(
    entry.section.toUpperCase(),
    92,
    190,
    'bold 22px "Courier New", monospace',
    accent,
  );

  // Wrap at word boundaries. Long edited titles must still fit the safe area.
  let lines, size;
  for (size = 76; size >= 30; size -= 2) {
    ctx.font = size + 'px Georgia, "Times New Roman", serif';
    lines = [];
    for (const word of entry.title.split(/\s+/)) {
      const line = (lines.at(-1) || "") + " " + word;
      if (!lines.length || ctx.measureText(line).width > 550) lines.push(word);
      else lines[lines.length - 1] = line;
    }
    if (
      lines.length * size * 1.06 <= 284 &&
      lines.every((l) => ctx.measureText(l).width <= 550)
    )
      break;
  }
  if (size < 30) throw Error("Preview title too long");
  ctx.textAlign = "left";
  ctx.fillStyle = ink;
  lines.forEach((line, i) =>
    ctx.fillText(line, 58, 227 + size * 0.82 + i * size * 1.06),
  );

  const seismic = document.querySelector("#hero canvas");
  box("#eeeee7", 648, 155, 492, 343);
  ctx.drawImage(seismic, 160, 0, 1162, 810, 648, 155, 492, 343);
  box("#b8bcb7", 60, 542, 1080, 1);
  label(
    document.querySelector(".profiles span").textContent,
    60,
    590,
    "24px Arial, sans-serif",
    muted,
  );
  label(
    "FIG. 01   /   SEISMIC SECTION",
    1140,
    588,
    '19px "Courier New", monospace',
    muted,
    "right",
  );
  return card.toDataURL("image/png").split(",")[1];
}
