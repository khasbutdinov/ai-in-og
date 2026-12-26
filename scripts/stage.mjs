import {
  copyFileSync,
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  renameSync,
  rmSync,
} from "node:fs";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { compile } from "./build.mjs";

export function manifest() {
  const { cards, site } = compile();
  const labs = Object.keys(site.labTitles);
  return [
    "index.html",
    ".nojekyll",
    "LICENSE",
    "assets/styles/site.css",
    "assets/styles/lab-theme.css",
    "assets/scripts/site.js",
    "assets/scripts/lab-frame.js",
    "generated/library.js",
    ...[6, 7, 8].map((id) => "generated/lab-" + id + ".js"),
    ...labs.flatMap((id) => [
      "labs/" + id + ".html",
      "assets/scripts/lab-" + id + ".js",
      "assets/styles/lab-" + id + ".css",
    ]),
    ...cards.flatMap((_, i) => [
      "content/reports/" + (i + 1) + ".md",
      "downloads/" + (i + 1) + ".pdf",
    ]),
    ...site.collection.map((file) => "downloads/" + file),
  ];
}

export function stage() {
  const files = manifest();
  const out = resolve("dist");
  if (
    existsSync(out) &&
    (!lstatSync(out).isDirectory() || !existsSync(out + "/.nojekyll"))
  )
    throw Error("Expected a generated dist directory");
  const tmp = mkdtempSync(resolve(".site-"));
  try {
    for (const file of files) {
      let parent = ".";
      for (const piece of file.split("/")) {
        parent += "/" + piece;
        if (lstatSync(parent).isSymbolicLink())
          throw Error("Unexpected link in " + file);
      }
      if (!lstatSync(file).isFile()) throw Error("Invalid public file " + file);
      mkdirSync(dirname(tmp + "/" + file), { recursive: true });
      copyFileSync(file, tmp + "/" + file);
    }
    if (existsSync(out)) rmSync(out, { recursive: true });
    renameSync(tmp, out);
    console.log("Staged " + files.length + " public files");
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url)
  stage();
