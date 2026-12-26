(() => {
  const e = () =>
    parent.postMessage(
      { labHeight: Math.ceil(document.body.getBoundingClientRect().height) },
      "*",
    );
  (addEventListener("message", (e) => {
    e.source === parent &&
      "labTheme" === e.data?.kind &&
      (document.documentElement.classList.toggle("dark", !!e.data.dark),
      document.body.classList.toggle("expanded", !!e.data.expanded));
  }),
    new ResizeObserver(e).observe(document.body),
    e());
})();
