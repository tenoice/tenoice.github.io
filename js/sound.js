/* Ambiance sonore : tout est joué par le navigateur (Web Audio), aucun fichier son à charger.
   - une nappe très légère, qui change d'accord lentement ;
   - une petite note au survol des liens (à la souris), une autre au clic des boutons, aucune au changement de page ;
   - un clic très réverbéré quand on franchit l'écran d'entrée.
   Les navigateurs interdisent le son avant le premier geste : il commence donc au premier clic ou à la première touche.
   D'une page à l'autre, la musique s'efface un instant puis reprend là où elle en était.
   Le bouton en bas à droite coupe tout ; sur téléphone, le site démarre en silence et c'est ce bouton qui lance le son. */
(() => {
  "use strict";
  const START_ON = true;        // sur ordinateur ; false : silence tant que le visiteur n'a pas activé le son
  const PHONE_ON = false;       // sur téléphone et tablette : silence à chaque visite, jusqu'à l'appui sur le bouton du son
  const MUSIC = 0.5;            // volume de la nappe
  const EFFECTS = 0.5;          // volume des petits sons
  const CLICK = 0.1;            // volume du clic d'entrée (crête)
  const PHONE = 0.4;            // sur téléphone et tablette, tout est ramené à 40 % : le haut-parleur est près de l'oreille
  const TOUCH = matchMedia("(hover: none) and (pointer: coarse)").matches;
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;

  const words = (key) => window.SITE?.ui?.[document.documentElement.lang]?.[key] || window.SITE?.ui?.en?.[key] || key;
  // Au doigt, le choix ne vaut que pour la visite en cours ; à la souris, il est retenu
  const recall = () => { try { return (TOUCH ? sessionStorage : localStorage).getItem("sound"); } catch (e) { return null; } };
  const saved = recall();
  let on = saved ? saved === "on" : TOUCH ? PHONE_ON : START_ON;
  let ctx, master, music, effects, origin = 0, turn = 0, timer = 0, away = false;   // away : on quitte la page
  // position dans la musique, en secondes : transmise à la page suivante
  let heard = 0; try { heard = parseFloat(sessionStorage.getItem("music")) || 0; } catch (e) { /* stockage indisponible */ }
  const position = () => ctx.currentTime - origin;

  const hz = (note) => 440 * 2 ** ((note - 69) / 12);
  const CHORDS = [[45, 52, 59, 60, 64], [41, 48, 57, 60, 64], [48, 55, 59, 62, 64], [43, 50, 57, 59, 62]];   // la mineur 9, fa 7M, do 7M 9, sol 9
  const EVERY = 10, LAST = 17;  // un accord toutes les 10 s ; il s'entend encore 17 s après son début
  const SCALE = [69, 72, 74, 76, 79, 81];

  // Le son réverbéré est calculé d'avance, dès l'ouverture de la page, pour partir sans retard
  const OfflineAudio = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const RATE = 48000, sounds = {};
  let echoes, waiting = "";     // waiting : le son à jouer dès que le navigateur l'autorise
  function render(name, { time, peak, dry, decay, low, from, to }, play) {
    let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647 * 2 - 1;
    const off = new OfflineAudio(2, RATE * time, RATE), hall = off.createBuffer(2, Math.round(RATE * time * .85), RATE), noise = off.createBuffer(1, RATE, RATE);
    const n = noise.getChannelData(0); for (let i = 0; i < n.length; i++) n[i] = rnd();
    for (let c = 0; c < 2; c++) { const h = hall.getChannelData(c); for (let i = 0; i < h.length; i++) h[i] = rnd() * Math.min(1, i / (RATE * .03)) * (1 - i / h.length) ** decay; }
    const mix = off.createGain(), room = off.createConvolver(), soft = off.createBiquadFilter(), direct = off.createGain(), thin = off.createBiquadFilter();
    room.buffer = hall; direct.gain.value = dry;
    soft.type = "lowpass"; soft.frequency.setValueAtTime(from, 0); soft.frequency.exponentialRampToValueAtTime(to, time * .6);
    thin.type = "highpass"; thin.frequency.value = low;
    mix.connect(room).connect(thin).connect(soft).connect(off.destination); mix.connect(direct).connect(off.destination);
    // un souffle filtré, et une note brève
    const hiss = (at, level, length, type, freq, q) => {
      const src = off.createBufferSource(), band = off.createBiquadFilter(), g = off.createGain();
      src.buffer = noise; band.type = type; band.Q.value = q; band.frequency.setValueAtTime(freq[0], at);
      freq.slice(1).forEach((f, i, all) => band.frequency.exponentialRampToValueAtTime(f, at + length * (all.length > 1 && !i ? .14 : 1)));
      g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(level, at + length * .1); g.gain.exponentialRampToValueAtTime(.001, at + length);
      src.connect(band).connect(g).connect(mix); src.start(at); src.stop(at + length);
    };
    const drop = (at, level, length, start, end) => {
      const osc = off.createOscillator(), g = off.createGain();
      osc.frequency.setValueAtTime(start, at); osc.frequency.exponentialRampToValueAtTime(end, at + length * .25);
      g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(level, at + Math.min(.008, length * .05)); g.gain.exponentialRampToValueAtTime(.001, at + length);
      osc.connect(g).connect(mix); osc.start(at); osc.stop(at + length + .02);
    };
    play(hiss, drop);
    off.startRendering().then((sound) => {
      let top = 0; const both = [0, 1].map((c) => sound.getChannelData(c));
      both.forEach((d) => d.forEach((v) => { top = Math.max(top, Math.abs(v)); }));
      both.forEach((d) => { for (let i = 0; i < d.length; i++) d[i] *= peak / top * Math.min(1, (d.length - i) / (RATE * Math.min(.5, time * .3))); });
      sounds[name] = sound; echo();
    }).catch(() => {});
  }
  function echo() {
    if (!waiting || !sounds[waiting] || !on || ctx?.state !== "running") return;
    const src = ctx.createBufferSource(); src.buffer = sounds[waiting]; waiting = "";
    src.connect(echoes); src.start();
  }
  // Écran d'entrée (app.js) : un clic net, qui résonne longtemps
  if (OfflineAudio && document.documentElement.classList.contains("intro")) {
    render("click", { time: 4.5, peak: CLICK, dry: .4, decay: 2.8, low: 1200, from: 10000, to: 3200 }, (hiss, drop) => {
      hiss(0, 1, .009, "bandpass", [6200], 1.2);
      drop(0, .6, .035, 3600, 2300);
      hiss(.06, .4, .007, "bandpass", [7800], 1.4);
    });
    document.addEventListener("enter", () => { if (!on) return; waiting = "click"; echo(); });
  }
  function build() {
    ctx = new Audio();
    master = ctx.createGain(); master.gain.value = 0;
    const limit = ctx.createDynamicsCompressor();
    const out = ctx.createGain(); out.gain.value = TOUCH ? PHONE : 1;
    master.connect(limit).connect(out).connect(ctx.destination);
    echoes = ctx.createGain(); echoes.connect(limit);
    // réverbération : un souffle qui s'éteint
    const length = Math.round(ctx.sampleRate * 3.2), hall = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const data = hall.getChannelData(c);
      for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 3;
    }
    const reverb = ctx.createConvolver(); reverb.buffer = hall;
    const wet = ctx.createGain(); wet.gain.value = .5;
    reverb.connect(wet).connect(master);
    music = ctx.createGain(); music.gain.value = MUSIC; music.connect(master); music.connect(reverb);
    effects = ctx.createGain(); effects.gain.value = EFFECTS; effects.connect(master); effects.connect(reverb);
    origin = ctx.currentTime + .1 - heard;
    turn = Math.max(0, Math.floor((heard - LAST) / EVERY));
    timer = setInterval(score, 500);
    score();
  }

  function tone(out, { note, at, attack, hold, release, level, type = "sine", detune = 0, cut = 0, soft = false }) {
    const osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = type; osc.frequency.value = hz(note); osc.detune.value = detune;
    // « at » peut être déjà passé (reprise en cours d'accord) : on entre alors dans la note à la bonne hauteur
    const now = Math.max(at, ctx.currentTime), past = now - at, full = attack + hold, end = full + release;
    if (past >= end) return;
    gain.gain.setValueAtTime(past < attack ? level * past / attack : past < full ? level : soft ? level * (1 - (past - full) / release) : level * (.00001 / level) ** ((past - full) / release), now);
    if (past < attack) gain.gain.linearRampToValueAtTime(level, at + attack);
    if (past < full) gain.gain.setValueAtTime(level, at + full);
    if (soft) gain.gain.linearRampToValueAtTime(0, at + end); else gain.gain.exponentialRampToValueAtTime(.00001, at + end);
    if (cut) {
      const low = ctx.createBiquadFilter(); low.type = "lowpass"; low.frequency.value = cut;
      osc.connect(low).connect(gain);
    } else osc.connect(gain);
    gain.connect(out);
    osc.start(now); osc.stop(at + end + .05);
    osc.onended = () => gain.disconnect();
  }

  // La nappe : un accord toutes les dix secondes, qui se fond dans le suivant, et quelques notes perdues.
  // Le hasard dépend du numéro de l'accord : la même position donne toujours la même musique.
  const chance = (n, k) => { const v = Math.sin(n * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
  function score() {
    if (!on) return;
    while (turn * EVERY < position() + 1) {
      const n = turn++, at = origin + n * EVERY;
      CHORDS[n % CHORDS.length].forEach((note, i) => [-5, 5].forEach((detune) =>
        tone(music, { note, at: at + i * .25, attack: 4, hold: 5, release: 6, level: .014, type: "triangle", detune, cut: 620, soft: true })));
      for (let i = 0; i < 2; i++) if (chance(n, i) < .7)
        tone(music, { note: SCALE[Math.floor(chance(n, i + 2) * SCALE.length)], at: at + 2 + chance(n, i + 4) * 7, attack: .02, hold: 0, release: 2.8, level: .012 });
    }
  }

  // Une vidéo avec du son est lancée : l'ambiance s'efface. Une vidéo sans piste son la laisse jouer.
  const heardIn = (v) => v.tagName === "AUDIO" || v.webkitAudioDecodedByteCount > 0 || v.mozHasAudio || v.audioTracks?.length > 0;
  const busy = () => [...document.querySelectorAll("video, audio")].some((v) => !v.paused && !v.muted && v.volume > 0 && heardIn(v)) ||
    !!document.querySelector('iframe[src*="youtube"], iframe[src*="vimeo"]');
  function level(time = .6) {
    if (!ctx) return;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(on && !away && !busy() ? 1 : 0, ctx.currentTime, time / 3);
  }

  function wake() {
    if (!on) return;
    if (!ctx) build();
    const start = () => { echoes.gain.value = 1; echo(); score(); level(heard ? 1.5 : 2.5); show(); };
    if (ctx.state === "suspended" && !document.hidden) ctx.resume().then(start).catch(() => {});
    else start();
  }

  const button = document.createElement("button");
  button.type = "button"; button.className = "sound"; button.innerHTML = "<i></i><i></i><i></i><i></i>";
  function show() {
    const text = words(on ? "sound_off" : "sound_on");
    button.setAttribute("aria-label", text); button.title = text;
    button.classList.toggle("is-on", on);
    button.classList.toggle("is-playing", on && ctx?.state === "running");
  }
  button.addEventListener("click", () => {
    on = !on;
    try { (TOUCH ? sessionStorage : localStorage).setItem("sound", on ? "on" : "off"); } catch (e) { /* stockage refusé */ }
    if (on) wake(); else { level(.3); if (ctx) echoes.gain.setTargetAtTime(0, ctx.currentTime, .05); }
    show();
  });
  (document.querySelector(".dock") || document.body).append(button);
  show();

  ["pointerup", "keydown"].forEach((type) => addEventListener(type, (e) => {
    // pas sur un lien : la musique démarrerait pour s'arrêter aussitôt (iPhone attend un geste à chaque page)
    if (!button.contains(e.target) && ctx?.state !== "running" && !leaving(e)) wake();
  }, { passive: true }));

  const TARGETS = "a, button, input[type=range], summary";
  const ready = () => on && ctx?.state === "running" && !busy();
  let last = null, step = 0, quiet = 0;
  document.addEventListener("pointerover", (e) => {
    const target = e.pointerType === "mouse" ? e.target.closest?.(TARGETS) : null;
    if (target === last) return;
    last = target;
    if (!target || !ready() || performance.now() < quiet) return;
    quiet = performance.now() + 70;
    step = (step + 1 + Math.floor(Math.random() * 2)) % SCALE.length;
    tone(effects, { note: SCALE[step] + 12, at: ctx.currentTime, attack: .004, hold: 0, release: .22, level: .035 });
  });
  // Lien vers une autre page du site, ouvert normalement
  function leaving(e) {
    const link = e.target.closest?.("a[href]");
    if (!link || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || link.target || link.hasAttribute("download")) return null;
    return link.origin !== location.origin || (link.hash && link.pathname === location.pathname) ? null : link;
  }
  document.addEventListener("click", (e) => {
    if (!e.target.closest?.(TARGETS) || !on || busy()) return;
    const link = leaving(e);
    if (!ready()) return;
    if (!link) {
      tone(effects, { note: 57, at: ctx.currentTime, attack: .004, hold: 0, release: .3, level: .06 });
      tone(effects, { note: 69, at: ctx.currentTime + .05, attack: .004, hold: 0, release: .35, level: .035 });
      return;
    }
    // La musique s'efface sans retarder la page ; elle revient si, finalement, on n'est pas parti
    away = true; level(.09);
    setTimeout(() => { away = false; level(); }, 4000);
  });
  addEventListener("pagehide", () => {
    if (ctx) try { sessionStorage.setItem("music", position().toFixed(2)); } catch (e) { /* stockage refusé */ }
  });
  // Page rendue telle quelle par le bouton Précédent : on repart de la position la plus récente
  addEventListener("pageshow", (e) => {
    if (!e.persisted) return;
    try { heard = parseFloat(sessionStorage.getItem("music")) || heard; } catch (err) { /* stockage indisponible */ }
    on = (recall() || (on ? "on" : "off")) === "on";
    waiting = ""; away = false;
    if (ctx) { clearInterval(timer); ctx.close(); ctx = null; }
    show(); wake();
  });

  ["play", "pause", "ended", "volumechange"].forEach((type) => document.addEventListener(type, () => level(.8), true));
  // Le navigateur ne sait qu'une vidéo a du son qu'une fois la lecture commencée : on revérifie en cours de route
  let covered = false;
  document.addEventListener("timeupdate", () => { const now = busy(); if (now !== covered) { covered = now; level(.8); } }, true);
  new MutationObserver((list) => { if (list.some((m) => [...m.addedNodes].some((n) => n.nodeName === "IFRAME"))) level(.8); }).observe(document.body, { childList: true, subtree: true });
  document.addEventListener("visibilitychange", () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend(); else if (on) ctx.resume().then(show);
  });

  // D'une page à l'autre, certains navigateurs autorisent la reprise immédiate
  if (on && document.referrer.startsWith(location.origin + "/")) wake();
})();
