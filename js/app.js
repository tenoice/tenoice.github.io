/* =====================================================================
   APP.JS — le moteur du site.
   Il lit data/site.js et data/projects.js et construit chaque page.
   Tu n'as normalement JAMAIS besoin de modifier ce fichier.
   ===================================================================== */
(function () {
  "use strict";

  const SITE = window.SITE;
  const PROJECTS = Array.isArray(window.PROJECTS) ? window.PROJECTS : null;
  const page = document.body.dataset.page;
  const root = document.documentElement;
  const $ = (id) => document.getElementById(id);
  const $$ = (sel, scope = document) => Array.from(scope.querySelectorAll(sel));

  /* Fichier de données cassé (virgule ou guillemet manquant) : message clair au lieu d'une page vide */
  if (!SITE || !PROJECTS) {
    const file = !SITE ? "data/site.js" : "data/projects.js";
    $("page").innerHTML =
      `<div class="data-error"><strong>Oups — le fichier ${file} contient une erreur.</strong><br><br>` +
      `Annule ta dernière modification ou vérifie les virgules et les guillemets autour de la ligne modifiée. ` +
      `Appuie sur F12 puis onglet « Console » : le numéro de ligne exact y est indiqué. (Voir GUIDE.md → « En cas de problème ».)</div>`;
    return;
  }
  root.classList.add("js");

  // Projets affichés dans les listes (listed: false = page accessible, mais absente de l'accueil et de Work),
  // classés du plus récent au plus ancien d'après "date" ("2026-02"), ou à défaut "year".
  // "order: 1" (ou plus) fait descendre un projet après tous les autres, quelle que soit sa date.
  const sortKey = (p) => String(p.date || p.year || "");
  const LISTED = PROJECTS.filter((p) => p.listed !== false)
    .sort((a, b) => (a.order || 0) - (b.order || 0) || sortKey(b).localeCompare(sortKey(a)));

  /* ------------------------------------------------------------------
     Langue
     ------------------------------------------------------------------ */
  const LANGS = ["en", "fr"];
  // Chaque page existe en anglais (work.html) et en français (fr/work.html) : la langue est celle de la page.
  // Seule la page 404, unique, suit la langue du visiteur.
  const PRERENDERED = $("page").childElementCount > 0;
  let lang = root.lang === "fr" ? "fr" : "en";
  if (page === "404" && PRERENDERED) {
    let saved; try { saved = localStorage.getItem("lang"); } catch (e) { /* stockage indisponible */ }
    if (saved ? saved === "fr" : /^fr/i.test(navigator.language || "")) lang = "fr";
  }

  /* ------------------------------------------------------------------
     Petits outils
     ------------------------------------------------------------------ */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Texte bilingue { en, fr } ou simple texte
  const t = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] ?? v.en ?? "" : v ?? "");
  const ui = (key) => SITE.ui?.[lang]?.[key] ?? SITE.ui?.en?.[key] ?? key;
  const list = (v) => (v == null || v === "" ? [] : Array.isArray(v) ? v : [v]);
  const paragraphs = (s) => esc(s).split(/\n\s*\n/).map((p) => `<p>${p.replace(/\n/g, "<br>")}</p>`).join("");
  const cats = (p) => list(p.category);
  // Adresses : toutes partent de la racine du site (voir <base> dans chaque page)
  const to = (file, l = lang) => (l === "fr" ? "fr/" : "") + file;
  const projectUrl = (p, l) => to(`projects/${p.slug}.html`, l);
  const currentProject = () => PROJECTS.find((x) => x.slug === document.body.dataset.slug);
  const FILES = { home: "index.html", work: "work.html", about: "about.html", contact: "contact.html", legal: "legal.html", terms: "terms.html" };
  const here = (l) => (page === "project" && currentProject() ? projectUrl(currentProject(), l) : to(FILES[page] || "index.html", l));
  const setTitle = (key, fallback) => { document.title = t(SITE.seo?.[key]?.title) || `${fallback}, ${SITE.name}`; };

  // "cover.webp" → assets/images/projects/<slug>/cover.webp ; chemins complets et liens laissés tels quels
  function resolve(src, project) {
    if (!src) return "";
    if (/^(https?:)?\/\//.test(src) || src.includes("/")) return src;
    return project ? `assets/images/projects/${project.slug}/${src}` : src;
  }

  function parseSize(size, fallback = "1920x1080") {
    const m = String(size || "").match(/(\d+)\s*[x×*]\s*(\d+)/i) || fallback.match(/(\d+)x(\d+)/);
    return { w: +m[1], h: +m[2] };
  }

  /* ------------------------------------------------------------------
     Images, placeholders, vidéos
     ------------------------------------------------------------------ */
  function placeholder(size, label, decorative) {
    const { w, h } = parseSize(size);
    const text = label || ui("placeholder");
    const a11y = decorative ? 'aria-hidden="true"' : `role="img" aria-label="${esc(text)} — ${w} × ${h}"`;
    return `<div class="ph" style="aspect-ratio:${w}/${h}" ${a11y}>` +
      `<span class="ph__label" aria-hidden="true">${esc(text)}</span>` +
      `<span class="ph__size" aria-hidden="true">${w} × ${h}</span></div>`;
  }

  function img(src, { size, alt = "", label = "", eager = false } = {}) {
    if (!src) return placeholder(size, label, !alt);
    const { w, h } = parseSize(size);
    return `<img src="${esc(src)}" alt="${esc(alt)}" width="${w}" height="${h}" ` +
      (eager ? 'fetchpriority="high" ' : 'loading="lazy" ') +
      `decoding="async" data-size="${w}x${h}" data-label="${esc(label)}" onerror="window.Portfolio&&Portfolio.imgFail(this)">`;
  }

  // Appelé quand une image / vidéo est introuvable : on la remplace par un placeholder
  function imgFail(el) {
    el.onerror = null;
    const target = el.closest(".zoom") || el;
    target.outerHTML = placeholder(el.dataset.size, el.dataset.label || "", el.tagName === "IMG" && !el.alt);
  }

  // Lien YouTube / Vimeo → adresse d'intégration (sinon "")
  function embedUrl(url, background = false) {
    const s = String(url);
    const yt = s.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
    if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}?rel=0` + (background ? `&autoplay=1&mute=1&loop=1&playlist=${yt[1]}&controls=0` : "");
    const vm = s.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vm) return `https://player.vimeo.com/video/${vm[1]}?dnt=1` + (background ? "&background=1" : "");
    return "";
  }

  // RGPD : une vidéo YouTube / Vimeo n'est chargée qu'après un clic du visiteur (aucune donnée envoyée avant)
  function consentEmbed(src, title) {
    const provider = /vimeo/.test(src) ? "Vimeo" : "YouTube";
    return `<button type="button" class="embed-consent" data-embed="${esc(src)}" data-title="${esc(title)}">` +
      `<span class="embed-consent__play">${esc(ui("embed_play"))}</span>` +
      `<span class="embed-consent__note">${esc(ui("embed_note").replace("{provider}", provider))}</span></button>`;
  }

  /* ------------------------------------------------------------------
     En-tête et pied de page (communs à toutes les pages)
     ------------------------------------------------------------------ */
  function langSwitch() {
    if (!SITE.showLangSwitch) return "";
    return `<div class="lang" role="group" aria-label="${esc(ui("lang_label"))}">` +
      LANGS.map((l) => `<a href="${here(l)}" data-lang="${l}" lang="${l}" hreflang="${l}"${l === lang ? ' aria-current="true"' : ""}>${l.toUpperCase()}</a>`).join("") +
      `</div>`;
  }

  function renderHeader() {
    const current = page === "project" ? "work" : page;
    const links = [["work", "work.html", "nav_work"], ["about", "about.html", "nav_about"], ["contact", "contact.html", "nav_contact"]];
    $("site-header").innerHTML = `
      <div class="container site-header__inner">
        <a class="brand" href="${to("index.html")}">${esc(SITE.name)}</a>
        <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav">${esc(ui("menu"))}</button>
        <nav class="nav" id="site-nav" aria-label="${esc(ui("menu"))}">
          <ul class="nav__list">
            ${links.map(([key, href, label]) => `<li><a class="nav__link" href="${to(href)}"${key === current ? ' aria-current="page"' : ""}>${esc(ui(label))}</a></li>`).join("")}
          </ul>
          ${langSwitch()}
        </nav>
      </div>`;
  }

  function socials(cls) {
    return `<ul class="${cls}">` + list(SITE.socials).map((s) =>
      `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}<span class="visually-hidden"> (${esc(ui("new_tab"))})</span></a></li>`
    ).join("") + `</ul>`;
  }

  function renderFooter() {
    $("site-footer").innerHTML = `
      <div class="container">
        ${page === "contact" ? "" : `
        <div class="site-footer__mail">
          <p>${esc(t(SITE.availability))}</p>
          <a class="mail" href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>
        </div>
        ${socials("socials")}`}
        <div class="site-footer__bottom">
          <span>© <span id="year">${new Date().getFullYear()}</span> ${esc(SITE.name)}</span>
          <nav class="site-footer__legal" aria-label="${esc(ui("legal_nav"))}">
            <a class="link" href="${to("legal.html")}">${esc(ui("legal_link"))}</a>
            <a class="link" href="${to("terms.html")}">${esc(ui("terms_link"))}</a>
          </nav>
          <a class="link" href="${here()}#main">${esc(ui("back_top"))}</a>
        </div>
      </div>`;
  }

  /* ------------------------------------------------------------------
     Projet dans une liste : l'image, puis un bandeau comme dans la démo
     (nom, rôle, logos des logiciels)
     ------------------------------------------------------------------ */
  function logos(names) {
    const known = list(names).map((n) => list(SITE.tools).find((tool) => tool.name === n)).filter(Boolean);
    return known.length ? `<ul class="logos" aria-label="${esc(ui("software"))}">${known.map((tool) =>
      `<li><img src="${esc(tool.icon)}" alt="${esc(tool.name)}" title="${esc(tool.name)}" width="28" height="28" loading="lazy"></li>`).join("")}</ul>` : "";
  }

  function card(p, half) {
    return `
      <li class="reveal${half ? " half" : ""}">
        <a class="work" href="${projectUrl(p)}">
          <div class="work__media">${img(resolve(p.cover, p), { size: "1920x1080" })}</div>
          <div class="credit">
            <div>
              <h3 class="credit__name">${esc(t(p.title))}</h3>
              <p class="credit__role">${esc(t(p.short) || cats(p).join(", "))}</p>
            </div>
            ${logos(p.software)}
          </div>
        </a>
      </li>`;
  }

  /* ------------------------------------------------------------------
     ACCUEIL
     ------------------------------------------------------------------ */
  function renderHome() {
    setTitle("home", t(SITE.role));
    const [first, ...last] = SITE.name.split(/\s+/);
    const hero = SITE.hero || {};
    const reel = SITE.showreel || {};
    const reelPage = reel.page && PROJECTS.find((p) => p.slug === reel.page);
    const featured = LISTED.filter((p) => p.featured).slice(0, SITE.featuredLimit || 6);
    return `
      <section class="hero" aria-labelledby="hero-title">
        ${hero.video ? `<video class="hero__video" id="hero-video" muted loop playsinline preload="auto" poster="${esc(hero.poster || "")}" src="${esc(hero.video)}" aria-hidden="true" tabindex="-1"></video>` : ""}
        <div class="hero__text">
          <h1 class="hero__name" id="hero-title"><span>${esc(first)}</span> <span>${esc(last.join(" "))}</span></h1>
          <div class="hero__foot">
            <p class="hero__role"><strong>${esc(t(SITE.role))}</strong>${esc(t(SITE.status))}</p>
            <p>${esc(t(SITE.tagline))}</p>
            ${hero.video ? `<button class="hero__toggle" id="hero-toggle" type="button">${esc(ui("pause"))}</button>` : ""}
          </div>
        </div>
      </section>

      ${reel.type && reel.type !== "none" ? `
      <section class="section container reel" aria-labelledby="reel-title">
        <h2 class="title" id="reel-title">${esc(t(reel.label))}</h2>
        <div class="reel__frame" id="reel-frame"></div>
        ${reelPage ? `<p class="reel__more"><a class="link" href="${projectUrl(reelPage)}">${esc(ui("reel_page"))}</a></p>` : ""}
      </section>` : ""}

      ${featured.length ? `
      <section class="section container" aria-labelledby="selected-title">
        <h2 class="title" id="selected-title">${esc(ui("work_title"))}</h2>
        <ul class="works">${featured.map((p, i) => card(p, i > 1 && !(i === featured.length - 1 && featured.length % 2))).join("")}</ul>
      </section>` : ""}

      ${list(SITE.tools).length ? `
      <section class="section container" aria-labelledby="tools-title">
        <h2 class="title" id="tools-title">${esc(ui("software"))}</h2>
        <ul class="tools">${SITE.tools.map((tool) => `<li class="reveal"><img src="${esc(tool.icon)}" alt="" width="72" height="72" loading="lazy">${esc(tool.name)}</li>`).join("")}</ul>
      </section>` : ""}`;
  }

  // Vidéo d'ouverture : muette, en boucle, avec un bouton pause. Fixe si le visiteur réduit les animations.
  function mountHero() {
    const v = $("hero-video"), btn = $("hero-toggle");
    if (!v || !btn) return;
    const sync = () => { btn.textContent = v.paused ? ui("play") : ui("pause"); };
    btn.addEventListener("click", () => (v.paused ? v.play() : v.pause()));
    v.addEventListener("play", sync); v.addEventListener("pause", sync);
    v.muted = true;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) v.play().catch(sync);
    sync();
  }

  // Couverture animée d'un projet : posée sur l'image, qui reste visible tant que la vidéo n'est pas prête.
  // Muette, en boucle, avec un bouton pause. Arrêtée hors de l'écran ; ne démarre pas seule si le visiteur réduit les animations.
  function mountCover() {
    const v = $("cover-video"), btn = $("cover-toggle");
    if (!v || !btn) return;
    let wanted = !matchMedia("(prefers-reduced-motion: reduce)").matches && !navigator.connection?.saveData;
    let visible = true;
    const sync = () => { btn.textContent = wanted ? ui("pause") : ui("play"); };
    const update = () => {
      if (wanted && visible) v.play().catch((err) => { if (err.name === "NotAllowedError") { wanted = false; sync(); } });
      else v.pause();
      sync();
    };
    v.muted = true;
    v.addEventListener("playing", () => v.classList.add("is-ready"), { once: true });
    v.addEventListener("error", () => { v.remove(); btn.remove(); });
    btn.addEventListener("click", () => { wanted = !wanted; update(); });
    btn.hidden = false;
    if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => { visible = e.isIntersecting; update(); }).observe(v);
    update();
  }

  // <model-viewer> et son décodeur Draco sont hébergés sur le site (js/vendor) : aucun appel à un serveur tiers (RGPD)
  const MODEL_VIEWER_URL = "js/vendor/model-viewer.min.js";
  const localUrl = (p) => new URL(p, document.baseURI).href;
  let modelViewerReady;

  function mountModel(frame, src, alt, poster) {
    const fail = () => { frame.innerHTML = placeholder("1920x1080", ui("model_soon")); };
    if (!src) return fail();
    modelViewerReady = modelViewerReady || new Promise((ok, ko) => {
      if (customElements.get("model-viewer")) return ok();
      window.ModelViewerElement = {
        dracoDecoderLocation: localUrl("js/vendor/draco/"),
        ktx2TranscoderLocation: localUrl("js/vendor/basis/"),        // non fourni : évite la compression KTX2
        lottieLoaderLocation: localUrl("js/vendor/LottieLoader.js"), // non fourni : pas de textures Lottie
      };
      const s = document.createElement("script");
      s.type = "module"; s.src = MODEL_VIEWER_URL; s.onload = ok; s.onerror = ko;
      document.head.appendChild(s);
    });
    modelViewerReady.then(() => {
      const mv = document.createElement("model-viewer");
      mv.setAttribute("src", src);
      mv.setAttribute("alt", alt);
      mv.setAttribute("camera-controls", "");
      mv.setAttribute("touch-action", "pan-y");
      mv.setAttribute("shadow-intensity", "1");
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) mv.setAttribute("auto-rotate", "");
      if (poster) mv.setAttribute("poster", poster);
      mv.addEventListener("error", fail);
      frame.replaceChildren(mv);
    }, fail);
  }

  // Demoreel : image fixe, puis lecture avec le son au clic (rien n'est téléchargé avant)
  function mountShowreel() {
    const frame = $("reel-frame");
    if (!frame) return;
    const r = SITE.showreel;
    if (r.type === "model") return mountModel(frame, r.model, t(r.label), r.poster);
    if (!r.video) { frame.innerHTML = placeholder("1920x1080", ui("showreel_soon")); return; }
    const embed = embedUrl(r.video);
    if (embed) { frame.innerHTML = consentEmbed(embed, t(r.label)); return; }
    frame.innerHTML = `<button type="button" class="reel__play">${r.poster ? `<img src="${esc(r.poster)}" alt="" loading="lazy">` : ""}<span class="btn">${esc(ui("reel_play"))}</span></button>`;
    frame.firstChild.addEventListener("click", () => {
      const v = document.createElement("video");
      Object.assign(v, { controls: true, playsInline: true, src: r.video });
      v.setAttribute("aria-label", t(r.label));
      v.addEventListener("error", () => { frame.innerHTML = placeholder("1920x1080", ui("showreel_soon")); });
      $("hero-video")?.pause();
      frame.replaceChildren(v);
      v.focus();
      v.play().catch(() => {});
    });
  }

  /* ------------------------------------------------------------------
     PROJETS (la liste complète)
     ------------------------------------------------------------------ */
  function renderWork() {
    setTitle("work", ui("work_title"));
    const extra = PROJECTS.filter((p) => p.listed === false);
    const all = [...LISTED, ...extra];
    return `
      <section class="page-head container"><h1 class="title title--xl">${esc(ui("work_title"))}</h1></section>
      <section class="container" aria-label="${esc(ui("all_projects"))}">
        <ul class="works">${all.map((p, i) => card(p, i > 0 && !(i === all.length - 1 && all.length % 2 === 0))).join("")}</ul>
      </section>`;
  }

  /* ------------------------------------------------------------------
     PAGE PROJET (un seul modèle pour tous les projets)
     ------------------------------------------------------------------ */
  const normImg = (g) => (typeof g === "string" ? { src: g } : g || {});

  function figure(g, p, fallbackAlt) {
    const src = resolve(g.src, p);
    const alt = t(g.alt) || t(g.caption) || fallbackAlt;
    const size = g.size || "1920x1080";
    const inner = src
      ? `<button type="button" class="zoom" aria-label="${esc(ui("open_image"))} : ${esc(alt)}">${img(src, { size, alt })}</button>`
      : placeholder(size);
    return `<figure class="reveal${g.half ? " half" : g.third ? " third" : ""}">${inner}${g.caption ? `<figcaption>${esc(t(g.caption))}</figcaption>` : ""}</figure>`;
  }

  function videoFigure(v, p) {
    const cap = t(v.caption);
    const embed = embedUrl(v.url);
    const inner = embed
      ? consentEmbed(embed, cap || t(p.title))
      : `<video controls playsinline ${v.loop ? "loop " : ""}preload="${v.poster ? "none" : "metadata"}" src="${esc(resolve(v.url, p))}"${v.poster ? ` poster="${esc(resolve(v.poster, p))}"` : ""} aria-label="${esc(cap || t(p.title))}" data-size="1920x1080" data-label="${esc(ui("placeholder_video"))}" onerror="window.Portfolio&&Portfolio.imgFail(this)"></video>`;
    return `<figure class="reveal"><div class="video">${inner}</div>${cap ? `<figcaption>${esc(cap)}</figcaption>` : ""}</figure>`;
  }

  // Avant / après : « après » à gauche, « avant » à droite. On fait glisser la ligne.
  function compareSlider(c, p) {
    const { w, h } = parseSize(c.size);
    return `
      <figure class="compare reveal" style="aspect-ratio:${w}/${h}">
        ${img(resolve(c.after, p), { size: c.size, alt: `${t(p.title)}, ${ui("compare_after")}` })}
        <div class="compare__before">${img(resolve(c.before, p), { size: c.size, alt: `${t(p.title)}, ${ui("compare_before")}` })}</div>
        <span class="compare__tag compare__tag--after" aria-hidden="true">${esc(ui("compare_after"))}</span>
        <span class="compare__tag compare__tag--before" aria-hidden="true">${esc(ui("compare_before"))}</span>
        <span class="compare__line" aria-hidden="true"></span>
        <input class="compare__range" type="range" min="0" max="100" step="0.5" value="50" aria-label="${esc(ui("compare_label"))}">
      </figure>`;
  }

  // Curseur des passes : plusieurs images de même cadrage, qui se recouvrent l'une après l'autre
  function passesSlider(s, p) {
    const items = list(s.images);
    const max = items.length - 1, start = Math.min(1.5, max);
    return `
      <div class="passes reveal" style="--p:${start}">
        <div class="passes__stage">
          ${items.map((g, i) => img(resolve(g.src, p), { size: g.size, alt: `${t(p.title)}, ${t(g.name)}` }).replace("<img ", `<img style="--i:${i}" `)).join("")}
        </div>
        <div class="passes__ui">
          <input class="passes__range" type="range" min="0" max="${max}" step="0.05" value="${start}" aria-label="${esc(t(s.title))}" aria-valuetext="${esc(t(items[Math.round(start)].name))}">
          <div class="passes__names">${items.map((g, i) => `<button type="button" data-pass="${i}" aria-pressed="${i === Math.round(start)}">${esc(t(g.name))}</button>`).join("")}</div>
        </div>
      </div>`;
  }

  function setPass(root, value) {
    root.style.setProperty("--p", value);
    const near = Math.round(value), btns = $$("[data-pass]", root), range = root.querySelector(".passes__range");
    btns.forEach((b, i) => b.setAttribute("aria-pressed", String(i === near)));
    range.setAttribute("aria-valuetext", btns[near].textContent);
  }

  const section = (title, inner) => (inner ? `<section class="section container"><h2 class="title">${esc(title)}</h2>${inner}</section>` : "");
  const notes = (items) => list(items).map((n) => `<div class="reveal"><h3>${esc(t(n.title))}</h3><p>${esc(t(n.text))}</p></div>`).join("");

  function renderProject() {
    const p = currentProject();
    if (!p) {
      document.title = `${ui("not_found")} ${SITE.name}`;
      return `<section class="container notice"><h1 class="title title--xl">404</h1><p>${esc(ui("not_found"))}</p><a class="btn" href="${to("work.html")}">${esc(ui("back_to_work"))}</a></section>`;
    }
    const title = t(p.title);
    document.title = `${t(p.seo?.title) || title}, ${SITE.name}`;

    const gallery = list(p.gallery).map(normImg);
    const videos = list(p.videos).map((v) => (typeof v === "string" ? { url: v } : v)).filter((v) => v && v.url);
    const breakdown = list(p.breakdown).filter((s) => s && (s.title || s.text || list(s.images).length));
    const facts = [["role", t(p.role)], ["team", t(p.team)], ["context", t(p.context)], ["software", list(p.software).join(", ")], ["year", p.year]].filter(([, v]) => v);
    // le premier paragraphe de la description sert de résumé, la suite est le détail
    const [summary = "", ...details] = t(p.description).split(/\n\s*\n/);
    const li = LISTED.indexOf(p);
    const next = LISTED[(li + 1) % LISTED.length];

    const galleryHtml = section(ui("gallery"), gallery.length ? `<div class="gallery">${gallery.map((g, n) => figure(g, p, `${title}, ${n + 1}`)).join("")}</div>` : "");
    const videoHtml = section(ui("videos"), videos.length ? `<div class="videos">${videos.map((v) => videoFigure(v, p)).join("")}</div>` : "");
    const challenges = notes(p.challenges), references = t(p.references);

    return `
      <article>
        <div class="cover${p.coverVideo ? " cover--film" : ""}">${img(resolve(p.cover, p), { size: "1920x1080", alt: t(p.coverAlt) || title, eager: true })}${p.coverVideo ? `
          <video class="cover__video" id="cover-video" muted loop playsinline preload="none" src="${esc(resolve(p.coverVideo, p))}" aria-hidden="true" tabindex="-1"></video>
          <button class="hero__toggle cover__toggle" id="cover-toggle" type="button" hidden>${esc(ui("play"))}</button>` : ""}</div>
        <header class="container project-head">
          <h1 class="title title--xl">${esc(title)}</h1>
          <div class="project-intro">
            <div><p class="lead">${esc(summary)}</p>${details.length ? `<div class="prose" style="margin-top:1.5rem">${paragraphs(details.join("\n\n"))}</div>` : ""}</div>
            <dl class="facts">${facts.map(([k, v]) => `<div><dt>${esc(ui(k))}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
          </div>
        </header>
        ${p.passes ? section(t(p.passes.title), passesSlider(p.passes, p)) : ""}
        ${p.model ? section(ui("model"), `<div class="reel__frame" id="model-frame"></div>`) : ""}
        ${p.videosFirst ? videoHtml + galleryHtml : galleryHtml + videoHtml}
        ${section(ui("breakdown"), breakdown.map((s) => `
          <div class="step reveal">
            <div><h3>${esc(t(s.title))}</h3>${s.text ? `<p>${esc(t(s.text))}</p>` : ""}</div>
            <div>
              ${s.compare ? compareSlider(s.compare, p) : ""}
              ${list(s.images).length ? `<div class="gallery">${list(s.images).map(normImg).map((g, m) => figure(g, p, `${title}, ${t(s.title)} ${m + 1}`)).join("")}</div>` : ""}
            </div>
          </div>`).join(""))}
        ${challenges || references ? `
        <section class="section container two">
          ${challenges ? `<div><h2 class="title" style="margin-bottom:1.5rem">${esc(ui("challenges"))}</h2><div class="notes">${challenges}</div></div>` : ""}
          ${references ? `<div><h2 class="title" style="margin-bottom:1.5rem">${esc(ui("references"))}</h2><div class="prose">${paragraphs(references)}</div></div>` : ""}
        </section>` : ""}
        ${next && next !== p ? `
        <a class="next" href="${projectUrl(next)}">
          ${img(resolve(next.cover, next), { size: "1920x1080" })}
          <span class="next__text"><span>${esc(ui("next"))}</span><span class="title" style="display:block">${esc(t(next.title))}</span></span>
        </a>` : ""}
      </article>`;
  }

  /* ------------------------------------------------------------------
     À PROPOS
     ------------------------------------------------------------------ */
  function renderAbout() {
    setTitle("about", ui("about_title"));
    const a = SITE.about || {};
    const [lead = "", ...rest] = t(a.bio).split(/\n\s*\n/);
    const ul = (items) => `<ul>${list(items).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`;
    return `
      <section class="page-head container"><h1 class="title title--xl">${esc(ui("about_title"))}</h1></section>
      <section class="container about">
        <div class="about__portrait">${img(a.portrait, { size: "1200x1500", alt: SITE.name, label: ui("placeholder_portrait"), eager: true })}</div>
        <div class="about__text">
          <div>
            <p class="lead">${esc(lead)}</p>
            ${rest.length ? `<div class="prose">${paragraphs(rest.join("\n\n"))}</div>` : ""}
            ${a.cv ? `<p style="margin-top:2rem"><a class="btn" href="${esc(a.cv)}" download>${esc(ui("download_cv"))}</a></p>` : ""}
          </div>
          <div class="about__cols">
            <div><h2>${esc(ui("skills"))}</h2>${ul(t(a.skills))}</div>
            <div><h2>${esc(ui("software"))}</h2>${ul(a.software)}</div>
            <div><h2>${esc(ui("education"))}</h2>${list(a.education).map((e) => `<p>${esc(t(e.school))}<br>${esc(t(e.title))}<br>${esc(t(e.years))}</p>`).join("")}</div>
            <div><h2>${esc(ui("languages"))}</h2><p>${esc(t(a.languages))}</p></div>
          </div>
        </div>
      </section>`;
  }

  /* ------------------------------------------------------------------
     CONTACT
     ------------------------------------------------------------------ */
  function renderContact() {
    setTitle("contact", ui("nav_contact"));
    const c = SITE.contact || {};
    const form = c.formspreeId ? `
        <div style="margin-top:3rem"><h2>${esc(ui("form_title"))}</h2>
        <form class="form" id="contact-form" action="https://formspree.io/f/${esc(c.formspreeId)}" method="POST">
          <div class="field"><label for="f-name">${esc(ui("form_name"))}</label><input id="f-name" name="name" autocomplete="name" required></div>
          <div class="field"><label for="f-email">${esc(ui("form_email"))}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
          <div class="field"><label for="f-msg">${esc(ui("form_message"))}</label><textarea id="f-msg" name="message" required></textarea></div>
          <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" class="visually-hidden" aria-hidden="true">
          <p>${esc(ui("form_privacy"))} <a class="link" href="${to("legal.html")}">${esc(ui("legal_link"))}</a></p>
          <div><button class="btn" type="submit">${esc(ui("form_send"))}</button><p class="form__status" role="status"></p></div>
        </form></div>` : "";
    return `
      <section class="page-head container"><h1 class="title title--xl">${esc(ui("contact_title"))}</h1></section>
      <section class="container"><div class="contact">
        <a class="mail" href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>
        <div class="contact__row">
          <button class="btn" type="button" data-copy="${esc(SITE.email)}">${esc(ui("copy"))}</button>
          <span id="copy-status" role="status"></span>
        </div>
        <div class="contact__foot">
          <div><p class="lead">${esc(t(c.intro))}</p>${form}</div>
          ${socials("socials socials--big")}
        </div>
      </div></section>`;
  }

  /* ------------------------------------------------------------------
     PAGES LÉGALES (textes dans data/legal.js)
     ------------------------------------------------------------------ */
  // échappe le texte puis rend cliquables les emails et les liens https://
  const linkify = (s) => esc(s)
    .replace(/https:\/\/[^\s<]+[^\s<.,;:)]/g, (u) => `<a href="${u}" target="_blank" rel="noopener">${u.replace(/^https:\/\/(www\.)?/, "")}</a>`)
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+[\w]/g, (m) => `<a href="mailto:${m}">${m}</a>`);

  function renderLegal() {
    const doc = window.LEGAL && window.LEGAL[page];
    if (!doc) return renderNotFound();
    document.title = `${t(doc.title)}, ${SITE.name}`;
    return `
      <section class="page-head container">
        <h1 class="title">${esc(t(doc.title))}</h1>
        <p style="margin-top:1rem">${esc(ui("updated"))} : ${esc(t(doc.updated))}</p>
      </section>
      <section class="container legal">
        ${list(doc.sections).map((s) => `
          <div class="legal__section">
            <h2 class="legal__title">${esc(t(s.title))}</h2>
            <div class="prose">${list(t(s.body)).map((p) => `<p>${linkify(p)}</p>`).join("")}</div>
          </div>`).join("")}
      </section>`;
  }

  function renderNotFound() {
    document.title = `404, ${SITE.name}`;
    return `<section class="container notice"><h1 class="title title--xl">404</h1><p>${esc(ui("page_404"))}</p><a class="btn" href="${to("index.html")}">${esc(ui("home"))}</a></section>`;
  }

  /* ------------------------------------------------------------------
     Apparition au scroll
     ------------------------------------------------------------------ */
  let observer;
  function observeReveal() {
    const items = $$(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window)) return items.forEach((el) => el.classList.add("is-visible"));
    observer = observer || new IntersectionObserver((entries) => {
      // visible à l'écran, ou déjà dépassé (saut rapide en bas de page)
      entries.forEach((e) => {
        if (e.isIntersecting || e.boundingClientRect.bottom < 0) { e.target.classList.add("is-visible"); observer.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
    items.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------
     Rendu global
     ------------------------------------------------------------------ */
  const renderers = { home: renderHome, work: renderWork, project: renderProject, about: renderAbout, contact: renderContact, legal: renderLegal, terms: renderLegal };

  function renderAll() {
    // Page déjà écrite par construire.js : on garde son contenu, on ajoute seulement l'interactivité
    if (!PRERENDERED || root.lang !== lang) {
      root.lang = lang;
      renderHeader();
      $("page").innerHTML = (renderers[page] || renderNotFound)();
      renderFooter();
    }
    if ($("year")) $("year").textContent = new Date().getFullYear();
    // images introuvables avant l'arrivée de ce script
    $$("#page img").forEach((im) => { if (im.dataset.size && im.complete && im.currentSrc && !im.naturalWidth) imgFail(im); });
    if (page === "home") { mountHero(); mountShowreel(); }
    if (page === "project") mountCover();
    const modelFrame = $("model-frame");
    if (modelFrame) {
      const p = currentProject();
      mountModel(modelFrame, resolve(p.model, p), t(p.title), resolve(p.cover, p));
    }
    $("site-footer").classList.toggle("is-flush", !!document.querySelector(".next"));
    observeReveal();
  }

  /* ------------------------------------------------------------------
     Interactions (une seule fois, par délégation)
     ------------------------------------------------------------------ */
  function toggleMenu(force) {
    const nav = $("site-nav"), btn = document.querySelector(".menu-btn");
    if (!nav || !btn) return;
    const open = force ?? !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.textContent = open ? ui("close") : ui("menu");
    document.body.classList.toggle("menu-open", open);
  }

  document.addEventListener("click", (e) => {
    const target = e.target;
    if (target.closest(".menu-btn")) return toggleMenu();

    // « Aller au contenu » et « Haut de page » : sans recharger la page
    if (target.closest('a[href$="#main"]')) {
      e.preventDefault();
      scrollTo(0, 0);
      return $("main").focus({ preventScroll: true });
    }

    const pass = target.closest("[data-pass]");
    if (pass) {
      const root = pass.closest(".passes");
      root.classList.add("is-jumping");
      root.querySelector(".passes__range").value = pass.dataset.pass;
      return setPass(root, +pass.dataset.pass);
    }

    const zoom = target.closest(".zoom");
    if (zoom && window.Lightbox) {
      const all = $$(".zoom");
      const items = all.map((b) => {
        const im = b.querySelector("img");
        return { src: im.currentSrc || im.src, alt: im.alt, caption: b.parentElement.querySelector("figcaption")?.textContent || "" };
      });
      return window.Lightbox.open(items, all.indexOf(zoom), { close: ui("close"), prev: ui("prev"), next: ui("next") });
    }

    const consent = target.closest(".embed-consent");
    if (consent) {
      const iframe = document.createElement("iframe");
      iframe.src = consent.dataset.embed + (consent.dataset.embed.includes("autoplay=1") ? "" : "&autoplay=1");
      iframe.title = consent.dataset.title;
      iframe.allow = "autoplay; fullscreen; picture-in-picture";
      iframe.allowFullscreen = true;
      consent.replaceWith(iframe);
      return;
    }

    const copy = target.closest("[data-copy]");
    if (copy) {
      navigator.clipboard?.writeText(copy.dataset.copy).then(() => {
        const s = $("copy-status");
        if (s) { s.textContent = ui("copied"); setTimeout(() => (s.textContent = ""), 2000); }
      }).catch(() => {});
    }
  });

  // Choix de la langue : retenu, y compris si le lien est ouvert dans un nouvel onglet
  ["click", "auxclick"].forEach((type) => document.addEventListener(type, (e) => {
    const link = e.target.closest("[data-lang]");
    if (link) try { localStorage.setItem("lang", link.dataset.lang); } catch (err) { /* ignore */ }
  }));

  // Slider avant / après
  document.addEventListener("input", (e) => {
    const range = e.target.closest(".compare__range");
    if (range) range.parentElement.style.setProperty("--pos", `${range.value}%`);
    const passes = e.target.closest(".passes__range");
    if (passes) {
      const root = passes.closest(".passes");
      root.classList.remove("is-jumping");
      setPass(root, +passes.value);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.body.classList.contains("menu-open")) {
      toggleMenu(false);
      document.querySelector(".menu-btn")?.focus();
    }
  });

  // Formulaire Formspree (envoi sans quitter la page)
  document.addEventListener("submit", async (e) => {
    const form = e.target.closest("#contact-form");
    if (!form) return;
    e.preventDefault();
    const status = form.querySelector(".form__status");
    const btn = form.querySelector("button[type=submit]");
    btn.disabled = true;
    status.textContent = ui("form_sending");
    try {
      const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      status.textContent = ui("form_ok");
    } catch (err) {
      status.textContent = ui("form_error");
    }
    btn.disabled = false;
  });

  // En-tête : se cache en descendant, réapparaît en remontant
  let lastY = 0;
  addEventListener("scroll", () => {
    const header = $("site-header");
    const y = scrollY;
    header.classList.toggle("is-scrolled", y > 8);
    header.classList.toggle("is-hidden", y > lastY && y > 240 && !document.body.classList.contains("menu-open"));
    lastY = y;
  }, { passive: true });

  // Vérification utile : deux projets avec le même slug
  const seen = new Set();
  PROJECTS.forEach((p) => {
    if (!p.slug) console.warn("[portfolio] Un projet n'a pas de slug :", p.title);
    else if (seen.has(p.slug)) console.warn(`[portfolio] Slug en double : "${p.slug}" — chaque projet doit avoir un slug unique.`);
    seen.add(p.slug);
  });

  window.Portfolio = { imgFail, render: renderAll };
  renderAll();
})();
