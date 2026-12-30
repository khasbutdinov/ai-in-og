# AI in oil and gas

Eight English reports on engineering applications of AI, original experiments, a technology map and five interactive exercises. The site runs from a static directory. Open `index.html` in Chrome or serve the directory from a web server. Keep the relative paths intact.

## Edit a report

1. Update the full text and citations in `content/reports/1.md` through `8.md`. Use one H1 and use H2 and H3 for the sections. Use HTTPS links and plain Markdown.
2. Edit the matching card in `content/reports/library.json` if the title, summary, lead or test changes. Cards use the report order.
3. Check related items in `content/topics.json` and weekly editions in `content/weekly/`. Weekly editions resolve the exact heading at build time. A link such as `#report-8-part-29` points to the 30th H2 or H3 in report 8. The index starts at zero. Recheck destinations after adding or moving headings.
4. Rebuild the site and export the PDFs. Run the tests before committing the source files and their generated outputs.

## Add an experiment

Start with the [experiment guide](EXPERIMENTS.md). Each study has an English brief, a pinned public source and a snapshot of paired measurements. The build creates its page, CSV, sharing card and RSS entry. The next eligible weekly draft links to it once.

## Build and verify

Use Node.js 20 or later with npm. The publication workflow uses Node.js 24 and Python 3.12. Staging, browser tests and PDF export use an installed Chrome browser. Set `CHROME_PATH` to an alternate Chromium executable when needed.

```sh
npm ci --ignore-scripts
npm run build
npm run pdf
npm run check
SITE_ROOT=dist npm run test:browser
```

The build compiles Markdown, checks topic targets and writes the data files and the map. Browser data is separate from application logic and loads with ordinary script tags so the site works offline. The browser test runs all sections, reports, experiments and labs at two widths, from disk and with a simulated HTTPS subdirectory. It checks search, downloads, filters, navigation and example calculations. It makes no live requests to publishers. Set `SITE_ROOT` to test an unpacked copy or `PROOFS` to save screenshots.

## Where to make changes

| Location | Purpose |
| --- | --- |
| `content/site.json` | Public base URL, site name, author, descriptions, section labels, featured research, methodology, about text and collection filenames |
| `content/topics.json` | Topic pages |
| `content/experiments/`, `content/experiments/runs/` | Experiment briefs and validated measurements |
| `content/weekly/`, `content/weekly-plan.json` | Weekly editions and the rotation of editorial themes |
| `content/technology.json`, `content/labs/taxonomy.json` | Technology records, sources and classification rules |
| `content/register.json` | The 55 product entries in the software guide. A `mapId` reuses the map record and its sources |
| `content/labs/6.json` through `8.json` | Water cut records, pressure readings and the setpoint event log |
| `index.html`, `labs/4.html` through `8.html`, `content/labs/map.html` | Page structure and controls |
| `assets/styles/` | Site, shared lab theme, individual exercise layouts and print styles |
| `assets/scripts/` | Navigation, search, chart rendering, filtering, calculations and frame resizing |
| `scripts/` | Build, map renderer and PDF export |
| `generated/`, `labs/0.html` | Generated files. Recreate these with `npm run build` |
| `downloads/` | Ten generated PDFs and a dated Excel workbook |

The workbook is an editorial snapshot. Update it separately when replacing an edition. Keep product IDs consistent across the guide and all three sheets. The Sources sheet lists selected evidence. The PDFs and Markdown carry their own citations.

## Static copy

Use `npm run stage` to assemble the public files in `dist/`. The allowlist of source files is in `scripts/stage.mjs`. Staging uses Chrome offline to render each page and draw a 1200 × 630 PNG with a results chart for each experiment and a seismic illustration for other pages. Only put generated output in this directory. The site has no runtime dependency on npm. The `.nojekyll` marker keeps Markdown downloads intact on GitHub Pages.

## Sharing and subscriptions

Share the addresses in the published navigation. For example, `report-5.html` has its own title, description, canonical URL, structured data and preview. Old links such as `#report-5-part-2` still open in a browser. For a preview of that report, use `report-5.html#part-2`. Each weekly issue has a permanent `weekly-YYYY-MM-DD.html` address based on its Monday. The latest issue and archive are at `weekly.html`.

Staging builds `sitemap.xml` and `rss.xml` from the same catalog. The feed includes reports, experiments and weekly editions, each identified by its permanent URL. Report dates come from the Markdown. A weekly coverage period determines sort order only. Every page advertises the feed and the Weekly page offers a copy button for RSS readers.

When moving the site, update `url` in `content/site.json` to the public HTTPS directory with a trailing slash. Run `npm run build` and `npm run check`. To inspect the staged copy locally, serve `dist/` and open the root page. The metadata points to the configured public address.

See [Publication and weekly reviews](PUBLICATION.md) for CI, branch rules, review and recovery.

Each web lab runs in a sandboxed frame. The parent accepts sizing messages from the active frame only. When opened directly from disk, the bundled lab also needs local access to its sibling styles and scripts. The exception applies only to `file:` URLs.
