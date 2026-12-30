/* =====================================================================
   CONSTRUIRE.JS — écrit toutes les pages du site.
   À relancer après chaque modification de data/ : double-clic sur
   « Mettre a jour le site.bat » (ou : node construire.js).
   Il crée, en anglais et en français, une vraie page par projet, lisible
   par Google sans JavaScript, ainsi que sitemap.xml et robots.txt.
   ===================================================================== */
const fs = require("fs"), path = require("path"), vm = require("vm"), crypto = require("crypto");
const ROOT = __dirname, DOMAIN = "https://lorenzobrundidia.com/";
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const SOURCES = ["data/site.js", "data/projects.js", "js/lightbox.js", "js/app.js", "js/sound.js"];
const code = Object.fromEntries([...SOURCES, "data/legal.js"].map((f) => [f, new vm.Script(read(f), { filename: f })]));
// numéro de version des fichiers : change tout seul quand leur contenu change
const VERSION = crypto.createHash("sha1").update([...SOURCES, "data/legal.js", "css/style.css"].map(read).join("")).digest("hex").slice(0, 8);
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// Exécute le moteur du site hors navigateur et récupère le HTML produit
function render(page, lang, slug) {
  const none = () => {}, classList = { add: none, remove: none, toggle: none, contains: () => false };
  const el = () => ({ innerHTML: "", childElementCount: 0, classList });
  const nodes = { "site-header": el(), page: el(), "site-footer": el() };
  const document = { title: "", body: { dataset: { page, slug }, classList }, documentElement: { lang, classList }, baseURI: DOMAIN,
    getElementById: (id) => nodes[id] || null, querySelector: () => null, querySelectorAll: () => [], addEventListener: none };
  const ctx = { document, console, URL, URLSearchParams, navigator: { language: lang }, location: { href: DOMAIN, search: "", hash: "" }, addEventListener: none, matchMedia: () => ({ matches: true }), setTimeout: none };
  ctx.window = ctx; vm.createContext(ctx);
  for (const f of ["data/site.js", "data/projects.js", "data/legal.js", "js/app.js"]) code[f].runInContext(ctx);
  const html = Object.values(nodes).map((n) => n.innerHTML);
  if (/undefined|\[object Object\]/.test(html.join(""))) throw new Error(`Texte manquant dans la page ${slug || page} (${lang})`);
  return { header: html[0], main: html[1], footer: html[2], title: document.title, SITE: ctx.SITE, PROJECTS: ctx.PROJECTS };
}

const { SITE, PROJECTS } = render("home", "en");
for (const p of PROJECTS) if (!/^[a-z0-9-]+$/.test(p.slug || "")) throw new Error(`Slug invalide : "${p.slug}" (minuscules, chiffres et tirets seulement)`);
if (new Set(PROJECTS.map((p) => p.slug)).size !== PROJECTS.length) throw new Error("Deux projets ont le même slug");

const LANGS = ["en", "fr"];
const file = (f, lang) => (lang === "fr" ? "fr/" : "") + f;
const url = (f, lang) => DOMAIN + file(f, lang).replace(/index\.html$/, "");
const abs = (src, slug) => DOMAIN + (src.includes("/") ? src : `assets/images/projects/${slug}/${src}`);
const cut = (s, n = 158) => (s.length <= n ? s : s.slice(0, n).replace(/\s+\S*$/, "") + "…");

const person = (tr) => ({
  "@type": "Person", "@id": DOMAIN + "#lorenzo", name: SITE.name, url: DOMAIN, image: DOMAIN + SITE.about.portrait,
  jobTitle: tr(SITE.role), description: tr(SITE.tagline), sameAs: SITE.socials.map((s) => s.url),
  affiliation: { "@type": "CollegeOrUniversity", name: "ARTFX", url: "https://artfx.school/" },
  knowsAbout: [...tr(SITE.about.skills), ...SITE.about.software],
});

const PAGES = [["home", "index.html"], ["work", "work.html"], ["about", "about.html"], ["contact", "contact.html"], ["legal", "legal.html"], ["terms", "terms.html"]]
  .map(([page, f]) => ({ page, f })).concat(PROJECTS.map((p) => ({ page: "project", f: `projects/${p.slug}.html`, p })));

function build({ page, f, p }, lang) {
  const tr = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] ?? v.en : v ?? "");
  const r = render(page, lang, p && p.slug), lost = page === "404";
  const here = file(f, lang), base = lost ? "/" : "../".repeat(here.split("/").length - 1);
  const desc = cut(p ? tr(p.seo?.description) || tr(p.description).split(/\n\s*\n/)[0] : tr(SITE.seo[page]?.description) || tr(SITE.seo.home.description));
  const share = p && fs.existsSync(path.join(ROOT, `assets/images/partage/${p.slug}.jpg`)) ? `assets/images/partage/${p.slug}.jpg` : "assets/images/partage.jpg";
  const graph = [];
  if (page === "home") graph.push(person(tr), { "@type": "WebSite", "@id": DOMAIN + "#site", url: DOMAIN, name: SITE.name, inLanguage: LANGS, publisher: { "@id": DOMAIN + "#lorenzo" } });
  if (page === "about") graph.push({ "@type": "ProfilePage", url: url(f, lang), inLanguage: lang, mainEntity: person(tr) });
  if (p) graph.push(
    { "@type": "VisualArtwork", name: tr(p.title), url: url(f, lang), description: desc, image: abs(p.cover, p.slug), inLanguage: lang, dateCreated: String(p.date || p.year || ""), artform: "3D", keywords: [...[].concat(p.category || []), ...(p.software || [])].join(", "), creator: { "@type": "Person", "@id": DOMAIN + "#lorenzo", name: SITE.name, url: DOMAIN } },
    { "@type": "BreadcrumbList", itemListElement: [[SITE.name, "index.html"], [SITE.ui[lang].work_title, "work.html"], [tr(p.title), f]].map(([name, x], i) => ({ "@type": "ListItem", position: i + 1, name, item: url(x, lang) })) });
  const links = lost ? '  <meta name="robots" content="noindex">' : [
    `  <link rel="canonical" href="${url(f, lang)}">`,
    ...LANGS.map((l) => `  <link rel="alternate" hreflang="${l}" href="${url(f, l)}">`),
    `  <link rel="alternate" hreflang="x-default" href="${url(f, "en")}">`,
    `  <meta property="og:url" content="${url(f, lang)}">`].join("\n");
  // Visiteur français sur une page anglaise : on l'envoie sur la version française, sauf s'il a choisi l'anglais
  const jump = lang === "en" && !lost && SITE.defaultLang === "auto"
    ? `var l;try{l=localStorage.getItem("lang")}catch(e){}if(l?l==="fr":/^fr/i.test(navigator.language))location.replace("${file(f, "fr")}"+location.hash);` : "";
  // Ouverture animée de l'accueil : une fois par visite, jamais si les animations sont refusées ; levée d'office au bout de 6 s
  // Écran d'entrée : à la première visite et au rechargement de l'accueil, pas en revenant d'une autre page du site
  const intro = `;try{var again=(performance.getEntriesByType("navigation")[0]||{}).type==="reload";if((again||!sessionStorage.getItem("intro"))&&!location.hash&&!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("intro");history.scrollRestoration="manual";window.introGuard=setTimeout(function(){document.documentElement.classList.remove("intro")},6000)}}catch(e){}`;
  const v = (x) => `${x}?v=${VERSION}`;
  const html = `<!doctype html>
<!-- Page écrite par construire.js : ne la modifie pas à la main, change data/ puis relance « Mettre a jour le site.bat ». -->
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
${base ? `  <base href="${base}">\n` : ""}  <script>${jump}document.documentElement.classList.add("js");try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}${page === "home" ? intro : `;try{sessionStorage.setItem("intro","vue")}catch(e){}`}</script>
  <title>${esc(r.title)}</title>
  <meta name="description" content="${esc(desc)}">
${links}
${SITE.seo.googleVerification && page === "home" ? `  <meta name="google-site-verification" content="${esc(SITE.seo.googleVerification)}">\n` : ""}  <meta name="tdm-reservation" content="1">
  <meta name="theme-color" content="#000000">
  <meta property="og:site_name" content="${esc(SITE.name)}">
  <meta property="og:title" content="${esc(r.title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:type" content="${page === "about" ? "profile" : p ? "article" : "website"}">
  <meta property="og:locale" content="${lang === "fr" ? "fr_FR" : "en_US"}">
  <meta property="og:image" content="${DOMAIN + share}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="assets/favicon.svg?v=2" type="image/svg+xml">
  <link rel="stylesheet" href="${v("css/style.css")}">
${graph.length ? `  <script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")}</script>\n` : ""}${["data/site.js", "data/projects.js", ...(page === "legal" || page === "terms" ? ["data/legal.js"] : []), "js/lightbox.js", "js/app.js", "js/sound.js"].map((x) => `  <script src="${v(x)}" defer${x === "js/app.js" ? ` onerror="document.documentElement.classList.remove('js','intro')"` : ""}></script>`).join("\n")}
</head>
<body data-page="${page}"${p ? ` data-slug="${p.slug}"` : ""}>
  <a class="skip-link" href="${lost ? "" : here}#main">${esc(SITE.ui[lang].skip)}</a>
  <header class="site-header" id="site-header">${r.header}</header>
  <main id="main" tabindex="-1"><div id="page">${r.main}</div></main>
  <footer class="site-footer${r.main.includes('class="next"') ? " is-flush" : ""}" id="site-footer">${r.footer}</footer>
</body>
</html>
`.replace(/[ \t]+$/gm, "").replace(/\n{2,}/g, "\n");
  write(here, html);
}

const written = new Set();
function write(f, s) { const out = path.join(ROOT, f); fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, s); written.add(f); }

for (const lang of LANGS) PAGES.forEach((x) => build(x, lang));
build({ page: "404", f: "404.html" }, "en");

// Anciennes adresses project.html?p=... : renvoi vers les nouvelles
write("project.html", `<!doctype html>
<!-- Page écrite par construire.js : renvoie les anciennes adresses project.html?p=... vers les nouvelles. -->
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>${esc(SITE.name)}</title>
  <link rel="canonical" href="${url("work.html", "en")}">
  <script>
    var p = (location.search.match(/[?&]p=([a-z0-9-]+)/) || [])[1], l;
    try { l = localStorage.getItem("lang"); } catch (e) {}
    location.replace(((l ? l === "fr" : /^fr/i.test(navigator.language)) ? "fr/" : "") + (${JSON.stringify(PROJECTS.map((p) => p.slug))}.indexOf(p) < 0 ? "work.html" : "projects/" + p + ".html"));
  </script>
</head>
<body><a href="work.html">${esc(SITE.name)}</a></body>
</html>
`);

const images = (p) => [...new Set([p.cover, ...(p.gallery || []).map((g) => g.src || g), ...(p.passes?.images || []).map((g) => g.src), ...(p.breakdown || []).flatMap((s) => (s.images || []).map((g) => g.src || g))])].filter((s) => s && !/^https?:/.test(s));
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${PAGES.filter((x) => !["legal", "terms"].includes(x.page)).flatMap(({ f, p }) => LANGS.map((lang) => `  <url>
    <loc>${url(f, lang)}</loc>
${LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${url(f, l)}"/>`).join("\n")}
${p ? images(p).map((s) => `    <image:image><image:loc>${esc(abs(s, p.slug))}</image:loc></image:image>`).join("\n") + "\n" : ""}  </url>`)).join("\n")}
</urlset>
`);
write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${DOMAIN}sitemap.xml\n`);

// Projet retiré de data/projects.js : on supprime les pages que ce script avait écrites pour lui
for (const dir of ["projects", "fr/projects"]) for (const f of fs.readdirSync(path.join(ROOT, dir))) {
  const rel = `${dir}/${f}`;
  if (f.endsWith(".html") && !written.has(rel) && read(rel).includes("Page écrite par construire.js")) { fs.unlinkSync(path.join(ROOT, rel)); console.log("Page retirée :", rel); }
}
console.log(`${written.size} fichiers écrits, version ${VERSION}. Le site est à jour.`);
