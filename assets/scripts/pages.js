"use strict";
// Staged sites have a real HTML file for each route. Keep hash navigation
// for the editable checkout and file:// copies, including saved bookmarks.
const { pages } = library;
const published =
  document.documentElement.hasAttribute("data-published") &&
  location.protocol !== "file:";
function pageKey(key) {
  return key.replace(/^(report-\d+)-part-\d+$/, "$1");
}
function currentKey() {
  const path = location.pathname
    .split("/")
    .pop()
    .replace(/\.html$/, "");
  const page = Object.hasOwn(pages, path) ? path : "home";
  const hash = location.hash.slice(1);
  if (hash && Object.hasOwn(pages, pageKey(hash))) return hash;
  if (/^report-\d+$/.test(page) && /^part-\d+$/.test(hash))
    return page + "-" + hash;
  return page;
}
function hrefFor(key) {
  if (!published) return "#" + key;
  const name = pageKey(key);
  const part = name === key ? "" : "#" + key.slice(name.length + 1);
  return (name === "home" ? "./" : name + ".html") + part;
}
function linkTo(key) {
  return 'data-go="' + key + '" href="' + hrefFor(key) + '"';
}
function setMetadata(key) {
  const { site } = library;
  const p = pages[pageKey(key)];
  const article = !!(p.date || p.week);
  const title =
    p === pages.home
      ? "AI in oil and gas · Research library"
      : p.title +
        (p.week ? " · Weekly Intelligence · " + p.week : "") +
        " · " +
        site.name;
  const alt =
    p.title +
    (p.experiment
      ? " — billed tokens for both methods"
      : " — illustrated seismic section and well path");
  document.title = title;
  document.head
    .querySelectorAll("[data-page]")
    .forEach((node) => node.remove());
  function add(tag, attributes, content) {
    const node = document.createElement(tag);
    node.dataset.page = "";
    for (const [key, value] of Object.entries(attributes))
      node.setAttribute(key, value);
    if (content) node.textContent = content;
    document.head.append(node);
  }
  add("link", { rel: "canonical", href: p.url });
  add("link", {
    rel: "alternate",
    type: "application/rss+xml",
    title: site.name,
    href: site.url + "rss.xml",
  });
  const meta = {
    description: p.description,
    "og:type": article ? "article" : "website",
    "og:site_name": site.name,
    "og:title": title,
    "og:description": p.description,
    "og:url": p.url,
    "og:image": p.image,
    "og:image:type": "image/png",
    "og:image:width": "1200",
    "og:image:height": "630",
    "og:image:alt": alt,
    "twitter:card": "summary_large_image",
    "twitter:title": title,
    "twitter:description": p.description,
    "twitter:image": p.image,
    "twitter:image:alt": alt,
  };
  for (const [name, content] of Object.entries(meta))
    add("meta", {
      [name.startsWith("og:") ? "property" : "name"]: name,
      content,
    });
  const data = {
    "@context": "https://schema.org",
    "@type": article ? "Article" : p === pages.home ? "WebSite" : "WebPage",
    name: p === pages.home ? site.name : p.title,
    description: p.description,
    url: p.url,
    image: p.image,
    inLanguage: "en",
    ...(article
      ? {
          headline: p.title,
          mainEntityOfPage: p.url,
          author: { "@type": "Person", name: site.author },
        }
      : {}),
    ...(p.date ? { datePublished: p.date } : {}),
  };
  add(
    "script",
    { type: "application/ld+json" },
    JSON.stringify(data).replaceAll("<", "\\u003c"),
  );
}
