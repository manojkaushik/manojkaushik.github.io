/* Shared header navigation for all directory pages.
   Each page has <nav id="site-nav"></nav> in its <header> and loads this file right after it.
   To add or rename a page, edit PAGES below only. */
(function () {
  const PAGES = [
    ["index.html", "IITs"],
    ["IIITs.html", "IIITs"],
    ["NITs.html", "NITs"],
    ["Other_Research_Institutes.html", "Other Research Institutes"],
    ["CUs.html", "CUs"],
    ["CSIR_Labs.html", "CSIR Labs"],
    ["jobs.html", "Jobs"],
    ["postdocs.html", "PostDocs"]
  ];

  const css = `
#site-nav{display:flex;flex-wrap:wrap;align-items:center;gap:2px 0;font-size:14px;font-weight:600}
#site-nav a{color:#c9d8e8;text-decoration:none;padding:4px 10px;border-radius:6px;white-space:nowrap}
#site-nav a:hover,#site-nav a:focus-visible{color:#fff;background:rgba(255,255,255,.12)}
#site-nav a[aria-current="page"]{color:#0f2942;background:#fff}
#site-nav .sep{color:rgba(255,255,255,.35);user-select:none}
#site-nav .soon{font-size:10px;font-weight:600;margin-left:5px;padding:1px 5px;border-radius:8px;
  background:rgba(255,255,255,.16);color:#fde68a;vertical-align:1px}
@media (max-width:700px){#site-nav{font-size:13px}#site-nav a{padding:4px 7px}}
header{position:sticky;top:0;z-index:30}
thead th{top:var(--site-hdr,0px)}`;
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  const nav = document.getElementById("site-nav");
  if (!nav) return;
  // keep table column headings just below the frozen header
  const hdr = nav.closest("header");
  if (hdr) {
    const setH = () => document.documentElement.style.setProperty("--site-hdr", hdr.offsetHeight + "px");
    setH();
    if (window.ResizeObserver) new ResizeObserver(setH).observe(hdr); else window.addEventListener("resize", setH);
  }
  nav.setAttribute("aria-label", "Directory pages");
  const here = decodeURIComponent(location.pathname.split("/").pop() || "index.html");
  nav.innerHTML = PAGES.map(([file, label, soon], i) => {
    const cur = file === here ? ' aria-current="page"' : "";
    const badge = soon ? `<span class="soon" title="${soon}">soon</span>` : "";
    const sep = i ? '<span class="sep" aria-hidden="true">·</span>' : "";
    return `${sep}<a href="${file}"${cur}${soon ? ` title="${soon}"` : ""}>${label}${badge}</a>`;
  }).join("");
})();
