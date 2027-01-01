/* Garrapatero Decks — mazos, cambios, pendientes y editor.
   Datos: Firestore (doc garrapatero/mazos = mazos y listas; garrapatero/estado = progreso).
   Sin Firebase configurado, todo se guarda en este navegador. */
(function () {
  "use strict";
  var KEY = "garrapatero-decks-v1", KEY_DB = "garrapatero-mazos-v1";
  var STATUS = { need: "Por conseguir", have: "Conseguida", done: "En el mazo" };
  var RESERVED = { inicio: 1, pendientes: 1, espontaneo: 1, compartidas: 1, respaldo: 1, historial: 1 };
  var SPR = window.GP_SPR || {};
  var SEED = { decks: window.GP_DECKS || [], extra: window.GP_EXTRA || [], imgs: {} };
  var app = document.getElementById("app");
  var nav = document.getElementById("nav");

  /* ---------- Utilidades ---------- */
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function usd(v) { return v == null || v < 0 ? "Precio por confirmar" : "~" + v.toFixed(2).replace(".", ",") + " USD"; }
  function slug(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function groupOf(t) {
    t = t || "";
    if (/Creature/.test(t)) return "Criaturas";
    if (/Planeswalker/.test(t)) return "Planeswalkers";
    if (/Land/.test(t)) return "Tierras";
    if (/Instant/.test(t)) return "Instantáneos";
    if (/Sorcery/.test(t)) return "Conjuros";
    if (/Artifact/.test(t)) return "Artefactos";
    if (/Enchantment/.test(t)) return "Encantamientos";
    return "Otros";
  }

  /* ---------- Datos de mazos ---------- */
  var DB, DECKS, EXTRA, IMGS, BIG, SPOIL = {}, LOCAL = {};
  // Imágenes que ya vienen en img/n (para no reemplazarlas sin querer)
  SEED.decks.forEach(function (d) {
    LOCAL[d.cs] = 1;
    (d.changes || []).forEach(function (g) { g.items.forEach(function (it) { LOCAL[it.is] = 1; if (it.os) LOCAL[it.os] = 1; }); });
    (d.tokens || []).forEach(function (t) { LOCAL[t.s] = 1; });
    (d.optional || []).forEach(function (o) { LOCAL[o.s] = 1; });
  });
  function setDB(db) {
    DB = db || clone(SEED);
    DB.decks = DB.decks || []; DB.extra = DB.extra || []; DB.imgs = DB.imgs || {};
    DB.decks.forEach(function (d) {
      ["cards", "changes", "tokens", "optional", "side", "how"].forEach(function (k) { d[k] = d[k] || []; });
    });
    DB.spoil = DB.spoil || {};
    DECKS = DB.decks; EXTRA = DB.extra; IMGS = DB.imgs; SPOIL = DB.spoil; BIG = {};
    DECKS.forEach(function (d) { BIG[d.cs] = 1; d.changes.forEach(function (g) { g.items.forEach(function (it) { BIG[it.is] = 1; }); }); });
  }
  // Cartas de spoiler (aún no están en Scryfall): se dibujan como una carta de texto
  function spoilImg(s) {
    var c = SPOIL[s];
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 680"><rect width="488" height="680" rx="24" fill="#1d2b2f"/><rect x="16" y="16" width="456" height="648" rx="14" fill="#efe6d2"/>' +
      '<foreignObject x="30" y="28" width="428" height="624"><div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Georgia,serif;color:#1d1d1d;height:100%;display:flex;flex-direction:column;gap:12px">' +
      '<div style="display:flex;justify-content:space-between;gap:10px;font-weight:bold;font-size:30px;line-height:1.1;border-bottom:3px solid #1d2b2f;padding-bottom:10px"><span>' + esc(c.n) + '</span><span style="white-space:nowrap">' + esc(c.c || "") + "</span></div>" +
      '<div style="font-size:21px;font-style:italic">' + esc(c.tl || "") + "</div>" +
      '<div style="flex:1;font-size:22px;line-height:1.35;background:rgba(255,255,255,.55);border-radius:10px;padding:14px">' + esc(c.t || "") + "</div>" +
      '<div style="font-size:15px;letter-spacing:.08em;color:#7a6440">SPOILER · TEXTO SEGÚN FILTRACIÓN</div></div></foreignObject></svg>';
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  function src(s) { if (SPOIL[s]) return spoilImg(s); return IMGS[s] || "img/n/" + s + ".jpg"; }
  function zm(s, n) { return ' data-zoom="' + esc(s) + '" data-zn="' + esc(n) + '"'; }
  function bigSrc(s, n) {
    if (SPOIL[s]) return spoilImg(s);
    if (IMGS[s]) return IMGS[s].replace("/normal/", "/large/");
    if (BIG[s] || LOCAL[s]) return "img/n/" + s + ".jpg";
    return "https://api.scryfall.com/cards/named?format=image&version=large&exact=" + encodeURIComponent(n);
  }
  function regImg(r) { if (r && r.img && (r.explicit || !LOCAL[r.s])) IMGS[r.s] = r.img; }
  function smallImg(u) { return String(u).replace("/normal/", "/small/").replace("/large/", "/small/").replace("version=normal", "version=small").replace("version=large", "version=small"); }
  function thumb(s, alt) {
    if (SPOIL[s]) return '<img src="' + spoilImg(s) + '" alt="' + alt + '" width="146" height="204" loading="lazy" decoding="async">';
    var p = SPR[s];
    if (IMGS[s] || BIG[s] || LOCAL[s] || !p) return '<img src="' + (IMGS[s] ? smallImg(IMGS[s]) : ((BIG[s] || LOCAL[s]) ? "img/n/" + s + ".jpg" : "img/s/" + s + ".jpg")) + '" alt="' + alt + '" width="146" height="204" loading="lazy" decoding="async">';
    var c = p[1] % 10, r = Math.floor(p[1] / 10);
    return '<span class="spr" role="img" aria-label="' + alt + '" style="background-image:url(img/sp/' + p[0] + ".jpg);background-position:" + (c * 100 / 9).toFixed(3) + "% " + (r * 100 / 9).toFixed(3) + '%"></span>';
  }

  /* ---------- Estado (progreso) ---------- */
  function blank() { return { status: {}, copies: {}, tokens: {}, notes: {}, extra: {}, got: {} }; }
  var state = blank();
  try { var raw = localStorage.getItem(KEY); if (raw) state = Object.assign(blank(), JSON.parse(raw)); } catch (e) {}
  try { var rawDb = localStorage.getItem(KEY_DB); setDB(rawDb ? JSON.parse(rawDb) : null); } catch (e) { setDB(null); }

  /* ---------- Firebase ---------- */
  var CFG = window.GP_FIREBASE || {};
  var ADMIN = String(CFG.adminEmail || "").trim().toLowerCase();
  var hasFb = !!(window.firebase && CFG.config && CFG.config.apiKey && CFG.config.apiKey.indexOf("PEGA") < 0);
  var EDITORS = [ADMIN].concat((CFG.editors || []).map(function (x) { return String(x).trim().toLowerCase(); }));
  var stateRef = null, decksRef = null, histCol = null, user = null, saveT = null, saveDT = null;
  var decksStatus = hasFb ? "loading" : "local"; // loading | ok | missing | local
  // isAdmin = puede editar (dueño o editor). isOwner = el dueño: además borra mazos y restaura el historial.
  var isAdmin = !hasFb, isOwner = !hasFb;
  // Historial: antes de sobrescribir, guarda la versión anterior (como mucho una copia cada 10 min por documento)
  var lastRemote = {}, lastHist = {}, HIST_EVERY = 10 * 60 * 1000;

  function cache() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function cacheDB() { try { localStorage.setItem(KEY_DB, JSON.stringify(DB)); } catch (e) {} }
  function push(ref, obj) {
    setSync("Guardando…");
    var name = ref.id, now = Date.now(), who = user && user.email || "";
    if (lastRemote[name] && (!lastHist[name] || now - lastHist[name] > HIST_EVERY)) {
      lastHist[name] = now;
      histCol.add({ doc: name, data: lastRemote[name], by: who, at: firebase.firestore.FieldValue.serverTimestamp() }).catch(function () {});
    }
    return ref.set({ data: JSON.stringify(obj), by: who, updated: firebase.firestore.FieldValue.serverTimestamp() })
      .then(function () { setSync("Guardado en la nube"); }, function (err) { setSync("No se pudo guardar: " + (err && err.code || "error"), true); });
  }
  function save() {
    cache();
    if (!hasFb || !isAdmin || !stateRef) return;
    clearTimeout(saveT); saveT = setTimeout(function () { push(stateRef, state); }, 500);
  }
  function saveDecks() {
    setDB(DB); cacheDB();
    if (hasFb && isAdmin && decksRef) { clearTimeout(saveDT); saveDT = setTimeout(function () { push(decksRef, DB); }, 300); }
  }
  function maybeSeed() {
    // Primera vez: sube los mazos de data/decks.js a Firestore
    if (hasFb && isAdmin && decksStatus === "missing") { decksStatus = "ok"; push(decksRef, DB); }
  }
  /* ---------- Cambios de Claude (data/cambios.js) ----------
     Claude escribe lotes en data/cambios.js; al abrir la app con sesión de dueño o editor
     se aplican una sola vez a Firestore. Los ids aplicados quedan en DB.aplicados. */
  var LOTES = window.GP_CAMBIOS || [], stateLoaded = !hasFb, applying = false;
  function pendingLotes() {
    var done = DB.aplicados || [];
    return LOTES.filter(function (l) { return l && l.id && done.indexOf(l.id) < 0; });
  }
  function applyPending() {
    if (!applying && !LOTES.length) { refreshPrices(); return; }
    if (applying || !(isAdmin && decksStatus === "ok" && stateLoaded)) return;
    var lotes = pendingLotes(); if (!lotes.length) { refreshPrices(); return; }
    applying = true; setSync("Aplicando cambios de Claude…");
    // 1) Busca en Scryfall todas las cartas que entran (antes de tocar los datos)
    var names = {};
    lotes.forEach(function (l) { (l.ops || []).forEach(function (o) { if ((o.op === "cambio" || o.op === "carta") && o.entra) names[o.entra] = 1; if (o.op === "posible" && o.carta) names[o.carta] = 1; }); });
    var mz = {};
    lotes.forEach(function (l) { (l.ops || []).forEach(function (o) { if (o.op === "mazo") { names[o.commander] = 1; mz[o.deck] = o; } }); });
    var info = {}, lists = {}, p = Promise.resolve();
    Object.keys(mz).forEach(function (id) {
      p = p.then(function () { return lookupList(parseList(mz[id].lista)).then(function (r) { lists[id] = r; }, function () {}); });
    });
    // Todas las cartas sueltas en lotes de 75 (una o dos consultas), con reintentos
    var nl = Object.keys(names), chunks = [];
    for (var i = 0; i < nl.length; i += 75) chunks.push(nl.slice(i, i + 75));
    chunks.forEach(function (ch, k) {
      p = p.then(function () {
        setSync("Aplicando cambios de Claude… buscando cartas " + (k + 1) + "/" + chunks.length);
        return sf("cards/collection", { identifiers: ch.map(function (n) { return { name: n }; }) }, 4).then(function (r) {
          var by = {};
          r.data.forEach(function (c) { by[c.name.toLowerCase()] = c; by[c.name.split(" // ")[0].toLowerCase()] = c; });
          ch.forEach(function (n) { var c = by[n.toLowerCase()]; if (c) info[n] = fromCard(c); });
        }, function () {}).then(function () { return wait(150); });
      });
    });
    p.then(function () { try { applyNow(); } catch (e) { applying = false; setSync("No se pudieron aplicar los cambios de Claude", true); claudeMsg = "Error al aplicar cambios de Claude: " + (e && e.message || e); render(true); } },
      function () { applying = false; setSync("No se pudo conectar con Scryfall", true); });
    function applyNow() {
      // 2) Aplica cada lote completo o no lo aplica (sobre los datos más recientes)
      var ok = [], bad = [], missing = [];
      lotes.forEach(function (l) {
        var probs = [];
        (l.ops || []).forEach(function (o) {
          if (o.op === "borrarMazo") { if (!deckById(o.deck)) probs.push("no existe el mazo " + o.deck); return; }
          if (o.op === "mazo") {
            if ((deckById(o.deck) && o.reemplaza !== o.deck) || RESERVED[o.deck]) probs.push("ya existe un mazo con id " + o.deck);
            if (o.reemplaza && !deckById(o.reemplaza)) probs.push("no existe el mazo a reemplazar " + o.reemplaza);
            if (!info[o.commander] && !(o.spoilers || []).some(function (x) { return x.n === o.commander; })) probs.push(o.commander + ": no encontré el comandante en Scryfall");
            if (!lists[o.deck]) probs.push("no pude buscar la lista del mazo " + o.deck);
            return;
          }
          if (o.op === "spoiler") { if (!o.n || !DB.spoil[slug(o.n)]) probs.push((o.n || "?") + ": no es una carta de spoiler"); return; }
          var d = deckById(o.deck);
          if (!d) { probs.push("no existe el mazo " + o.deck); return; }
          if (o.op === "cambio") {
            if (!info[o.entra]) probs.push(o.entra + ": no la encontré en Scryfall");
            if (changeFor(d, o.entra)) probs.push(o.entra + ": ya tiene un cambio en " + d.title);
            if (o.sale && !d.cards.some(function (c) { return c.n === o.sale; })) probs.push(o.sale + ": no está en " + d.title);
          } else if (o.op === "carta") {
            if (!info[o.entra]) probs.push(o.entra + ": no la encontré en Scryfall");
            if (!d.cards.some(function (c) { return c.n === o.sale; })) probs.push(o.sale + ": no está en " + d.title);
            if (changeFor(d, o.sale)) probs.push(o.sale + ": es parte de un cambio en " + d.title + "; quita el cambio primero");
          } else if (o.op === "token") {
            if (!o.n || !o.s || !o.img) probs.push("token sin nombre, slug o imagen");
            else if (d.tokens.some(function (t) { return t.s === o.s; })) probs.push("el token " + o.n + " ya está en " + d.title);
          } else if (o.op === "quitarPosible") {
            if (!d.optional.some(function (x) { return x.n === o.carta; })) probs.push(o.carta + ": no está en posibles de " + d.title);
          } else if (o.op === "posible") {
            if (!info[o.carta]) probs.push(o.carta + ": no la encontré en Scryfall");
            else if (d.optional.some(function (x) { return x.n === info[o.carta].n; })) probs.push(o.carta + ": ya está en posibles de " + d.title);
          } else if (o.op === "quitar") {
            if (!changeFor(d, o.carta)) probs.push(o.carta + ": no hay cambio en " + d.title);
          } else if (o.op === "estado") {
            if (!STATUS[o.estado]) probs.push(o.carta + ": estado inválido");
          } else probs.push("operación desconocida: " + o.op);
        });
        if (probs.length) { bad.push(l.id + " (" + probs.join("; ") + ")"); return; }
        (l.ops || []).forEach(function (o) {
          if (o.op === "borrarMazo") {
            var bi = DB.decks.indexOf(deckById(o.deck));
            if (bi >= 0) { DB.decks.splice(bi, 1); delete state.status[o.deck]; }
            return;
          }
          if (o.op === "mazo") {
            var cm = info[o.commander];
            // Spoilers: cartas aún no publicadas en Scryfall, con su texto
            (o.spoilers || []).forEach(function (x) { DB.spoil[slug(x.n)] = { n: x.n, c: x.coste || "", tl: x.tipo || "", t: x.txt || "" }; });
            SPOIL = DB.spoil;
            if (!cm) cm = { n: o.commander, s: slug(o.commander), ci: o.colors || "", usd: -1 };
            regImg(Object.assign({}, cm, { explicit: true }));
            var nd = { id: o.deck, title: o.title || cm.n, sub: o.sub || "", commander: cm.n, cs: cm.s, colors: wubrg(o.colors || cm.ci), how: o.how || [], wish: !!o.wish, cards: [], changes: [], tokens: [], optional: [], side: [] };
            if (o.wishValue) nd.wishValue = o.wishValue;
            if (o.combo) nd.combo = true;
            lists[o.deck].found.forEach(function (c) { if (c.n === cm.n) return; regImg(c); addCard(nd, c); });
            (o.spoilers || []).forEach(function (x) { if (x.n === cm.n) return; addCard(nd, { n: x.n, s: slug(x.n), g: x.g || groupOf(x.tipo), usd: -1 }); });
            nd.cards.forEach(function (c) { delete c.new; });
            var at = o.reemplaza ? DB.decks.indexOf(deckById(o.reemplaza)) : -1;
            if (at >= 0) { delete state.status[o.reemplaza]; DB.decks.splice(at, 1, nd); } else DB.decks.push(nd);
            if (lists[o.deck].missing.length) missing.push(nd.title + ": " + lists[o.deck].missing.join(", "));
            return;
          }
          if (o.op === "spoiler") { var sp = DB.spoil[slug(o.n)]; if (o.coste != null) sp.c = o.coste; if (o.tipo != null) sp.tl = o.tipo; if (o.txt != null) sp.t = o.txt; return; }
          var d = deckById(o.deck);
          if (o.op === "cambio") {
            var r = info[o.entra]; regImg(r);
            var outCard = o.sale ? d.cards.filter(function (c) { return c.n === o.sale; })[0] : null;
            addChange(d, { in: r.n, is: r.s, out: o.sale || null, os: outCard ? outCard.s : null, why: o.porque || "", usd: r.usd, st: o.estado || "need", ig: r.g || "Otros" }, o.grupo || "Cambios de Claude");
          } else if (o.op === "carta") {
            var rc = info[o.entra]; regImg(rc); takeCard(d, o.sale); addCard(d, rc);
            d.cards.forEach(function (x) { if (x.n === rc.n) delete x.new; });
          } else if (o.op === "token") {
            regImg({ s: o.s, img: o.img, explicit: true });
            d.tokens.push({ n: o.n, s: o.s, pt: o.pt || "", q: String(o.q || "1"), from: o.from || [] });
          } else if (o.op === "quitarPosible") {
            var qi = d.optional.findIndex(function (x) { return x.n === o.carta; }); if (qi >= 0) d.optional.splice(qi, 1);
          } else if (o.op === "posible") {
            var pc = info[o.carta]; regImg(pc);
            d.optional.push({ n: pc.n, s: pc.s, why: o.porque || "", usd: pc.usd, g: o.grupo || pc.g });
          } else if (o.op === "quitar") removeChange(d, o.carta);
          else if (o.op === "estado") (state.status[d.id] = state.status[d.id] || {})[o.carta] = o.estado;
        });
        (DB.aplicados = DB.aplicados || []).push(l.id); ok.push(l.id);
      });
      applying = false;
      if (ok.length) { save(); saveDecks(); } else setSync(bad.length ? "Hay cambios de Claude sin aplicar" : "Sincronizado", !!bad.length);
      claudeMsg = ((ok.length ? "Cambios de Claude aplicados: " + ok.join(", ") + ". " : "") + (bad.length ? "No se aplicaron (revisa data/cambios.js): " + bad.join(" · ") + ". " : "") + (missing.length ? "Cartas que no encontré: " + missing.join(" · ") : ""));
      setTimeout(function () { claudeMsg = ""; }, 120000);
      setTimeout(refreshPrices, 1500);
      if (bad.length) try { console.warn("Cambios de Claude sin aplicar:", bad); } catch (e) {}
      render(true);
    }
  }
  /* ---------- Precios: Card Kingdom ----------
     La sesión de dueño/editor descarga la lista pública de Card Kingdom (≈70 MB) como mucho
     una vez al día, toma la versión normal (no foil) más barata con stock y guarda esos precios
     en los mazos (Firestore). Invitados y otros dispositivos solo leen lo guardado. */
  var CK_URL = "https://api.cardkingdom.com/api/v2/pricelist", CK_KEY = "gp-ck-v1", CK_EVERY = 24 * 3600 * 1000;
  var CK = null, pricing = false, CK_V = 2; // CK_V: subir para forzar un nuevo cálculo de precios
  try { var ckRaw = localStorage.getItem(CK_KEY); if (ckRaw) { var ckc = JSON.parse(ckRaw); if (ckc && ckc.m) CK = ckc; } } catch (e) {}
  function ckPrice(name) {
    if (!CK || !CK.m || !name) return null;
    var k = String(name).toLowerCase(), v = CK.m[k];
    if (v == null && k.indexOf(" // ") > 0) v = CK.m[k.split(" // ")[0]];
    return v == null ? null : v;
  }
  // Solo descarga con wifi/cable confirmado, o en un computador. En celulares sin dato del tipo
  // de conexión (iPhone/Safari) no descarga: usa los precios que ya guardó otro dispositivo.
  function canDownloadCK() {
    var c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (c && c.saveData) return false;
    if (c && c.type) return c.type === "wifi" || c.type === "ethernet";
    var mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || "") || (window.matchMedia && matchMedia("(pointer: coarse)").matches);
    return !mobile;
  }
  function loadCK() {
    if (CK && CK.at && Date.now() - CK.at < CK_EVERY) return Promise.resolve(CK);
    if (!canDownloadCK()) return Promise.reject("sin wifi");
    setSync("Actualizando precios (Card Kingdom)…");
    return fetch(CK_URL, { cache: "no-store" }).then(function (r) { if (!r.ok) throw r.status; return r.json(); }).then(function (j) {
      var best = {};
      (j.data || []).forEach(function (x) {
        if (x.is_foil !== "false") return;
        var pr = +x.price_retail; if (!(pr > 0)) return;
        var stock = +x.qty_retail > 0, cur;
        [x.name.toLowerCase()].concat(x.name.indexOf(" // ") > 0 ? [x.name.split(" // ")[0].toLowerCase()] : []).forEach(function (n) {
          cur = best[n];
          if (!cur || (stock && !cur[1]) || (stock === cur[1] && pr < cur[0])) best[n] = [pr, stock];
        });
      });
      var m = {}; Object.keys(best).forEach(function (k) { m[k] = best[k][0]; });
      CK = { at: Date.now(), m: m };
      try { localStorage.setItem(CK_KEY, JSON.stringify(CK)); } catch (e) {}
      return CK;
    });
  }
  function repriceDB() {
    var basic = ckPrice("Plains") || 0.35;
    function fix(x, name) { var v = ckPrice(name); if (v != null) x.usd = v; }
    DB.decks.forEach(function (d) {
      var cu = ckPrice(d.commander); if (cu != null) d.cu = cu;
      d.cards.forEach(function (c) { var v = c.basic ? basic : ckPrice(c.n); if (v != null) c.usd = v; });
      d.changes.forEach(function (g) { g.items.forEach(function (it) {
        fix(it, it.in);
        if (it.out) { var ov = it.ob ? basic : ckPrice(it.out); if (ov != null) it.ousd = ov; }
      }); });
      d.optional.forEach(function (o) { fix(o, o.n); });
      d.side.forEach(function (o) { fix(o, o.n); });
      if (d.wish) {
        var t = ckPrice(d.commander) || 0;
        d.cards.forEach(function (c) { t += (c.q || 1) * (c.basic ? basic : (ckPrice(c.n) || 0)); });
        d.wishValue = Math.round(t);
      }
    });
    DB.extra.forEach(function (x) { fix(x, x.n); });
    DB.ckAt = Date.now(); DB.ckV = CK_V;
  }
  function refreshPrices() {
    if (pricing || applying || !(isAdmin && decksStatus === "ok")) return;
    if (DB.ckAt && DB.ckV === CK_V && Date.now() - DB.ckAt < CK_EVERY) return;
    pricing = true;
    loadCK().then(function () {
      pricing = false; repriceDB(); saveDecks(); render(true);
      claudeMsg = claudeMsg || "Precios actualizados con Card Kingdom (versión normal más barata).";
    }, function (why) { pricing = false; if (why !== "sin wifi") setSync("No se pudieron actualizar los precios", true); });
  }
  /* ---------- Brackets de Commander ----------
     Reglas y Game Changers: data/brackets.js (actualización oficial del 14 dic. 2026).
     Prohibidas, destrucción masiva de tierras y turnos extra: Scryfall (banned:commander, otag:mass-land-denial,
     otag:extra-turn). Todo se guarda 7 días en localStorage. Los combos de dos cartas no se detectan solos:
     se marcan a mano por mazo (d.combo). */
  var BRK = window.GP_BRACKETS || { nombres: {}, reglas: {}, gameChangers: {} };
  var BR_KEY = "gp-br-v2", BR_EVERY = 7 * 24 * 3600 * 1000, BR = null, brLoading = false;
  var GC = {}; // nombre en minúsculas → categoría
  Object.keys(BRK.gameChangers).forEach(function (cat) { BRK.gameChangers[cat].forEach(function (n) { GC[n.toLowerCase()] = { n: n, cat: cat }; }); });
  var FAST = "Maná rápido";
  try { var brRaw = localStorage.getItem(BR_KEY); if (brRaw) { BR = JSON.parse(brRaw); if (!BR || BR.fecha !== BRK.fecha) BR = null; } } catch (e) {}
  function sfAll(q) {
    var out = [];
    function page(url) {
      return fetch(url, { headers: { Accept: "application/json" } }).then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); }).then(function (j) {
        out = out.concat(j.data || []);
        return j.has_more && j.next_page ? wait(120).then(function () { return page(j.next_page); }) : out;
      });
    }
    return page(SF + "cards/search?q=" + encodeURIComponent(q));
  }
  function cardText(c) { return c.oracle_text || (c.card_faces || []).map(function (f) { return f.oracle_text; }).join(" // ") || ""; }
  function loadBR() {
    if (brLoading || (BR && BR.at && Date.now() - BR.at < BR_EVERY)) return;
    brLoading = true;
    var res = { at: Date.now(), fecha: BRK.fecha, gc: {}, ban: {}, mld: {}, xt: {} };
    function names(key) { return function (list) { list.forEach(function (c) { res[key][c.name.split(" // ")[0].toLowerCase()] = c.name.split(" // ")[0]; }); }; }
    var gcNames = Object.keys(GC).map(function (k) { return GC[k].n; });
    var chunks = []; for (var i = 0; i < gcNames.length; i += 75) chunks.push(gcNames.slice(i, i + 75));
    var p = Promise.resolve();
    chunks.forEach(function (ch) {
      p = p.then(function () {
        return sf("cards/collection", { identifiers: ch.map(function (n) { return { name: n }; }) }, 3).then(function (r) {
          r.data.forEach(function (c) {
            var n = c.name.split(" // ")[0], g = GC[n.toLowerCase()] || GC[c.name.toLowerCase()];
            res.gc[n.toLowerCase()] = { n: n, cat: g ? g.cat : "", ci: (c.color_identity || []).join(""), img: imgOf(c, "small"), txt: cardText(c), usd: parseFloat(c.prices && c.prices.usd) || null, cost: c.mana_cost || (c.card_faces && c.card_faces[0].mana_cost) || "" };
          });
        });
      });
    });
    p.then(function () { return sfAll("banned:commander").then(names("ban")); })
      .then(function () { return sfAll("otag:mass-land-denial").then(names("mld")); })
      .then(function () { return sfAll("otag:extra-turn").then(names("xt")); })
      .then(function () { BR = res; brLoading = false; try { localStorage.setItem(BR_KEY, JSON.stringify(BR)); } catch (e) {} render(true); },
        function () { brLoading = false; });
  }
  // Lista del mazo: "final" (con todos los cambios) o "actual" (solo cambios ya En el mazo)
  function deckNames(d, actual) {
    var names = {};
    d.cards.forEach(function (c) { if (!c.basic) names[c.n] = 1; });
    if (d.commander) names[d.commander] = 1;
    if (actual) items(d).forEach(function (it) { if (stOf(d, it) !== "done") { delete names[it.in]; if (it.out) names[it.out] = 1; } });
    return Object.keys(names);
  }
  function bracketOf(d, names) {
    var gc = [], fast = [], mld = [], xt = [], ban = [];
    names.forEach(function (n) {
      var k = n.toLowerCase();
      if (GC[k]) { gc.push(n); if (GC[k].cat === FAST) fast.push(n); }
      if (BR) { if (BR.mld[k]) mld.push(n); if (BR.xt[k]) xt.push(n); if (BR.ban[k]) ban.push(n); }
    });
    var combo = !!d.combo, why = [];
    var b = gc.length ? 3 : 2;
    if (gc.length > 3) why.push("más de 3 Game Changers");
    if (fast.length) why.push("Game Changers de maná rápido");
    if (combo) why.push("combo de dos cartas");
    if (xt.length > 1) why.push("más de un turno extra");
    if (why.length) b = 4;
    var why5 = [];
    if (mld.length) why5.push("destrucción masiva de tierras");
    if (gc.length > 6) why5.push("más de 6 Game Changers");
    if (fast.length > 3) why5.push("más de 3 de maná rápido");
    if (why5.length) { b = 5; why = why5; }
    return { b: b, gc: gc, fast: fast, mld: mld, xt: xt, ban: ban, combo: combo, why: why };
  }
  function brName(b) { return BRK.nombres[b] || ""; }
  function brTag(b) { return '<span class="br br' + b + '">Bracket ' + b + " · " + brName(b) + "</span>"; }
  function inColors(ci, colors) { colors = String(colors || ""); return String(ci || "").split("").every(function (c) { return colors.indexOf(c) >= 0; }); }
  function bannedIn(d) { if (!BR) return []; return deckNames(d, false).filter(function (n) { return BR.ban[n.toLowerCase()]; }); }
  function brCard(d, c, opt) {
    var price = ckPrice(c.n); if (price == null) price = c.usd;
    return '<li class="brc"' + zm(slug(c.n), c.n) + ">" + (c.img ? '<img src="' + esc(c.img) + '" alt="" loading="lazy" width="146" height="204">' : "") +
      '<div><b>' + esc(c.n) + '</b><small class="cat">' + esc(c.cat) + " · " + usd(price) + "</small><p>" + esc(c.txt).slice(0, 260) + (c.txt.length > 260 ? "…" : "") + "</p>" +
      (opt ? '<small class="ok">En posibles</small>' : act("br-opt", ' data-deck="' + esc(d.id) + '" data-card="' + esc(c.n) + '"', "+ Posible")) + "</div></li>";
  }
  function viewBracket(d) {
    loadBR();
    var now = bracketOf(d, deckNames(d, true)), fin = bracketOf(d, deckNames(d, false));
    function lst(t, arr) { return arr.length ? "<p><b>" + t + ":</b> " + arr.map(esc).join(", ") + "</p>" : ""; }
    var h = (fin.ban.length ? '<div class="alert"><b>Prohibida en Commander:</b> ' + fin.ban.map(esc).join(", ") + ". Hay que sacarla del mazo.</div>" : "") +
      '<div class="br-now"><div><span class="lbl">Como está ahora</span>' + brTag(now.b) + '</div><div><span class="lbl">Con todos los cambios</span>' + brTag(fin.b) + "</div></div>" +
      '<p class="grp-sub">' + esc(BRK.reglas[fin.b] || "") + (fin.why.length ? " <b>Por qué:</b> " + fin.why.join(", ") + "." : "") + "</p>" +
      '<div class="br-detail">' + lst("Game Changers (" + fin.gc.length + ")", fin.gc.map(function (n) { return n + " (" + GC[n.toLowerCase()].cat + ")"; })) +
      lst("Destrucción masiva de tierras", fin.mld) + lst("Turnos extra", fin.xt) +
      '<label class="chk">' + (isAdmin ? '<input type="checkbox" data-brcombo="' + esc(d.id) + '"' + (d.combo ? " checked" : "") + ">" : "") + " Este mazo tiene un combo de dos cartas (los combos no se detectan solos)</label>" +
      (!BR ? '<p class="grp-sub">Cargando prohibidas, destrucción de tierras y turnos extra desde Scryfall…</p>' : "") + "</div>";
    // Subir de nivel
    var have = {}; deckNames(d, false).forEach(function (n) { have[n.toLowerCase()] = 1; });
    var opt = {}; d.optional.forEach(function (o) { opt[o.n.toLowerCase()] = 1; });
    var pool = BR ? Object.keys(BR.gc).map(function (k) { return BR.gc[k]; }).filter(function (c) { return !have[c.n.toLowerCase()] && inColors(c.ci, d.colors); }) : [];
    function byPrice(a, b) { var x = ckPrice(a.n), y = ckPrice(b.n); x = x == null ? (a.usd || 1e9) : x; y = y == null ? (b.usd || 1e9) : y; return x - y; }
    var up = "", cands = [];
    if (fin.b <= 2) {
      up = "<p>Para que sea <b>bracket 3 (" + brName(3) + ") sí o sí</b>: mete <b>de 1 a 3 Game Changers que no sean de maná rápido</b>. Sigue sin combos de dos cartas, sin más de un turno extra y sin destrucción masiva de tierras.</p>";
      cands = pool.filter(function (c) { return c.cat !== FAST; });
    } else if (fin.b === 3) {
      var f4 = 4 - fin.gc.length;
      up = "<p>Para que sea <b>bracket 4 (" + brName(4) + ") sí o sí</b>, cualquiera de estas: mete <b>" + f4 + " Game Changer" + (f4 > 1 ? "s" : "") + " más</b> (4 a 6 en total), o <b>uno de maná rápido</b> (máximo 3), o un <b>combo de dos cartas</b>, o <b>más de un turno extra</b>. Sin destrucción masiva de tierras.</p>";
      cands = pool;
    } else if (fin.b === 4) {
      up = "<p>Para el <b>bracket 5 (" + brName(5) + ")</b> no hay mínimo: es sin restricciones. Pasa a 5 con más de 6 Game Changers, más de 3 de maná rápido o destrucción masiva de tierras.</p>";
      cands = pool;
    } else up = "<p>Ya está en el bracket más alto.</p>";
    var down = "";
    if (fin.b >= 3 && fin.gc.length) down = "<p>Para bajar: en bracket 2 no puede haber Game Changers (" + fin.gc.map(esc).join(", ") + ")" + (fin.b >= 4 ? "; en bracket 3 máximo 3 y ninguno de maná rápido" : "") + ".</p>";
    var candHtml = cands.length ? '<p class="lbl" style="margin-top:10px">Game Changers en los colores del mazo (precio Card Kingdom)</p><ul class="br-cands">' + cands.sort(byPrice).slice(0, 12).map(function (c) { return brCard(d, c, opt[c.n.toLowerCase()]); }).join("") + "</ul>" : "";
    return {
      top: "<section>" + secH("Bracket", "reglas del " + esc(BRK.fecha || "")) + h + '<p class="grp-sub"><a href="#' + esc(d.id) + '-subir" data-scroll="br-up">Ver cómo subir de nivel ↓</a></p></section>',
      up: '<section id="br-up">' + secH("Subir de bracket", "actual: " + fin.b + " · " + esc(brName(fin.b))) + up + candHtml + down + "</section>"
    };
  }
  function setSync(t, bad) { var el = document.getElementById("sync"); if (el) { el.textContent = t; el.className = "sync" + (bad ? " bad" : ""); } }
  var pendingMsg = "", claudeMsg = ""; // claudeMsg: resultado de los cambios de Claude, se mantiene visible 2 min
  function flash(t) { var n = document.getElementById("cloud-msg"); if (n) n.textContent = t; else pendingMsg = t; }
  function wubrg(s) { s = String(s || "").toUpperCase(); return "WUBRG".split("").filter(function (c) { return s.indexOf(c) >= 0; }).join(""); }
  // Etiqueta de sesión: la de firebase-config.js (labels) si existe; si no, según el rol
  function roleLabel() {
    var em = user && user.email ? user.email.toLowerCase() : "", L = CFG.labels || {};
    for (var k in L) if (k.toLowerCase() === em) return L[k];
    return isOwner ? "Admin" : isAdmin ? "Editor" : "Solo lectura";
  }
  function authBar() {
    var el = document.getElementById("auth"); if (!el) return;
    if (!hasFb) { el.innerHTML = '<span class="sync">Modo local</span>'; return; }
    if (!user) { el.innerHTML = '<button class="btn" type="button" id="login">Entrar con Google</button>'; return; }
    el.innerHTML = '<span class="who">' + esc(roleLabel()) + " · " + esc(user.email) + "</span>" + (isAdmin ? '<span class="sync" id="sync">Sincronizado</span>' : "") + '<button class="btn" type="button" id="logout">Salir</button>';
  }
  function initFirebase() {
    firebase.initializeApp(CFG.config);
    var fs = firebase.firestore();
    stateRef = fs.collection("garrapatero").doc("estado");
    decksRef = fs.collection("garrapatero").doc("mazos");
    histCol = fs.collection("garrapatero_historial");
    var onErr = function () { flash("No se pudo leer la base de datos. Mostrando la última copia guardada en este navegador."); };
    stateRef.onSnapshot(function (snap) {
      if (snap.metadata.hasPendingWrites) return;
      if (snap.exists) { lastRemote.estado = snap.data().data; try { state = Object.assign(blank(), JSON.parse(snap.data().data || "{}")); cache(); } catch (e) {} }
      stateLoaded = true;
      render(true); applyPending();
    }, onErr);
    decksRef.onSnapshot(function (snap) {
      if (snap.metadata.hasPendingWrites) return;
      if (snap.exists) { lastRemote.mazos = snap.data().data; try { setDB(JSON.parse(snap.data().data)); cacheDB(); decksStatus = "ok"; } catch (e) {} }
      else { decksStatus = "missing"; setDB(clone(SEED)); maybeSeed(); }
      render(true); applyPending();
    }, onErr);
    firebase.auth().onAuthStateChanged(function (u) {
      user = u;
      var em = u && u.email ? u.email.toLowerCase() : "";
      isOwner = !!em && em === ADMIN;
      isAdmin = !!em && EDITORS.indexOf(em) >= 0;
      authBar(); maybeSeed(); render(true); applyPending();
    });
    document.getElementById("auth").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.id === "login") {
        var prov = new firebase.auth.GoogleAuthProvider();
        firebase.auth().signInWithPopup(prov).catch(function (err) {
          if (err && /popup/.test(err.code || "")) firebase.auth().signInWithRedirect(prov);
          else flash("No se pudo entrar: " + (err && err.code || "error"));
        });
      }
      if (b.id === "logout") firebase.auth().signOut();
    });
  }

  /* ---------- Consultas sobre mazos ---------- */
  function deckById(id) { for (var i = 0; i < DECKS.length; i++) if (DECKS[i].id === id) return DECKS[i]; return null; }
  function items(d) { var a = []; d.changes.forEach(function (g) { g.items.forEach(function (it) { a.push(it); }); }); return a; }
  function stOf(d, it) { var s = state.status[d.id]; return (s && s[it.in]) || it.st; }
  function setSt(d, name, v) { (state.status[d.id] = state.status[d.id] || {})[name] = v; save(); }
  function changeFor(d, name) { var r = null; items(d).forEach(function (it) { if (it.in === name) r = it; }); return r; }
  function owned(d, name) {
    var ch = changeFor(d, name);
    if (ch) return stOf(d, ch) !== "need";
    return d.cards.some(function (c) { return c.n === name && !c.basic; });
  }
  function seg(deckId, name, st) {
    return '<div class="seg" role="group" aria-label="Estado de ' + esc(name) + '">' +
      ["need", "have", "done"].map(function (k) {
        return '<button type="button" data-deck="' + esc(deckId) + '" data-card="' + esc(name) + '" data-st="' + k + '" aria-pressed="' + (st === k) + '">' + STATUS[k] + "</button>";
      }).join("") + "</div>";
  }
  function pips(c) { return '<span class="pips" aria-label="Colores">' + String(c || "").split("").map(function (x) { return '<i class="pip p' + x + '"></i>'; }).join("") + "</span>"; }
  // Valor del mazo: original (sin cambios), actual (con los cambios ya "En el mazo") y con todos los cambios
  function deckValues(d) {
    var final = d.cu > 0 ? d.cu : 0, priced = 0, n = 0;
    d.cards.forEach(function (c) { n += c.q || 1; if (c.usd >= 0) { final += (c.q || 1) * c.usd; priced += c.q || 1; } });
    var orig = final, actual = final;
    items(d).forEach(function (it) {
      var inP = it.usd > 0 ? it.usd : 0, outP = it.ousd > 0 ? it.ousd : 0;
      orig += outP - inP;
      if (stOf(d, it) !== "done") actual += outP - inP;
    });
    return priced ? { orig: orig, actual: actual, final: final, partial: priced < n } : null;
  }
  function valuesHtml(d) {
    var v = deckValues(d);
    if (!v) return '<div class="stats vals"><span class="stat">Valor del mazo: se calcula con la próxima actualización de precios</span></div>';
    return '<div class="stats vals"><span class="stat"><b>' + usd(v.orig) + '</b>valor original</span><span class="stat"><b>' + usd(v.actual) + '</b>valor actual</span><span class="stat"><b>' + usd(v.final) + "</b>con todos los cambios</span>" + (v.partial ? '<span class="stat">algunas cartas sin precio</span>' : "") + "</div>";
  }
  function progress(d) {
    var all = items(d), done = 0, need = 0, have = 0, cost = 0;
    all.forEach(function (it) { var s = stOf(d, it); if (s === "done") done++; else if (s === "have") have++; else { need++; if (it.usd > 0) cost += it.usd; } });
    return { total: all.length, done: done, have: have, need: need, cost: cost };
  }
  function inOtherDecks(d, name) { return DECKS.filter(function (o) { return o.id !== d.id && !o.wish && owned(o, name); }); }
  function sharedCards() {
    var map = {};
    DECKS.forEach(function (d) {
      if (d.wish) return;
      d.cards.forEach(function (c) { if (c.basic) return; (map[c.n] = map[c.n] || { n: c.n, s: c.s, decks: [] }).decks.push(d); });
    });
    return Object.keys(map).map(function (k) { return map[k]; }).filter(function (x) { return x.decks.length > 1; })
      .sort(function (a, b) { return b.decks.length - a.decks.length || a.n.localeCompare(b.n); });
  }
  function copiesOf(name) { var v = state.copies[name]; return typeof v === "number" ? v : 1; }

  /* ---------- Operaciones de edición ---------- */
  function addCard(d, c) {
    var ex = d.cards.filter(function (x) { return x.n === c.n; })[0];
    if (ex) { if (ex.basic || c.basic) ex.q = (ex.q || 1) + (c.q || 1); return; }
    var o = { n: c.n, s: c.s, g: c.g || "Otros", new: true };
    if (c.usd >= 0) o.usd = c.usd;
    if (c.q > 1) o.q = c.q;
    if (c.basic) o.basic = true;
    d.cards.push(o);
  }
  function takeCard(d, name) {
    for (var k = 0; k < d.cards.length; k++) if (d.cards[k].n === name) {
      var c = d.cards[k];
      if (c.q > 1) { c.q--; return { n: c.n, s: c.s, g: c.g, basic: c.basic, usd: c.usd }; }
      d.cards.splice(k, 1); return c;
    }
    return null;
  }
  function addChange(d, it, groupName) {
    var g = d.changes.filter(function (x) { return x.g === groupName; })[0];
    if (!g) { g = { g: groupName, d: "", items: [] }; d.changes.push(g); }
    g.items.push(it);
    if (!d.cards.some(function (c) { return c.n === it.in; })) addCard(d, { n: it.in, s: it.is, g: it.ig || "Otros", usd: it.usd });
    if (it.out) { var c = takeCard(d, it.out); if (c) { it.og = it.og || c.g; if (c.basic) it.ob = true; if (c.usd >= 0 && it.ousd == null) it.ousd = c.usd; } }
    (state.status[d.id] = state.status[d.id] || {})[it.in] = it.st;
  }
  function removeChange(d, name) {
    var found = null;
    d.changes.forEach(function (g) { var k = g.items.findIndex(function (x) { return x.in === name; }); if (k >= 0) { found = g.items.splice(k, 1)[0]; } });
    d.changes = d.changes.filter(function (g) { return g.items.length; });
    if (!found) return null;
    takeCard(d, found.in);
    if (found.out) addCard(d, { n: found.out, s: found.os, g: found.og || "Otros", basic: found.ob, usd: found.ousd });
    if (state.status[d.id]) delete state.status[d.id][name];
    return found;
  }
  function groupsOf(d) { return d.changes.map(function (g) { return g.g; }); }

  /* ---------- Scryfall ---------- */
  var SF = "https://api.scryfall.com/";
  // Consulta a Scryfall con tiempo límite (12 s) y hasta 2 reintentos si falla la red o hay límite de uso
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function sf(path, body, tries) {
    tries = tries == null ? 2 : tries;
    var opt = { headers: { Accept: "application/json" } };
    if (body) { opt.method = "POST"; opt.headers["Content-Type"] = "application/json"; opt.body = JSON.stringify(body); }
    var ctl = window.AbortController ? new AbortController() : null, to = setTimeout(function () { if (ctl) ctl.abort(); }, 12000);
    if (ctl) opt.signal = ctl.signal;
    return fetch(SF + path, opt).then(function (r) {
      clearTimeout(to);
      if (r.ok) return r.json();
      if ((r.status === 429 || r.status >= 500) && tries > 0) return wait(1200).then(function () { return sf(path, body, tries - 1); });
      return Promise.reject(r.status);
    }, function (err) {
      clearTimeout(to);
      if (tries > 0) return wait(900).then(function () { return sf(path, body, tries - 1); });
      return Promise.reject(err);
    });
  }
  function imgOf(c, size) {
    if (c.image_uris) return c.image_uris[size || "normal"];
    if (c.card_faces && c.card_faces[0].image_uris) return c.card_faces[0].image_uris[size || "normal"];
    return null;
  }
  function fromCard(c, extra) {
    var name = c.name.split(" // ")[0];
    var p = parseFloat(c.prices && c.prices.usd);
    var ck = ckPrice(name); if (ck != null) p = ck;
    return Object.assign({ n: name, s: slug(name), img: imgOf(c), usd: isNaN(p) ? -1 : p, g: groupOf(c.type_line), basic: /Basic Land/.test(c.type_line || ""), ci: (c.color_identity || []).join("") }, extra || {});
  }
  // Buscador: autocompletar → impresiones → eliges arte. mode: "card" | "token"
  function mountPicker(root, mode, cb) {
    root.innerHTML = '<input class="pk-q" type="search" placeholder="' + (mode === "token" ? "Busca un token: Beast, Treasure, Soldier…" : "Nombre de la carta (en inglés)") + '" autocomplete="off"><ul class="pk-sug"></ul><p class="pk-sel msg"></p><div class="pk-prints"></div>';
    var q = root.querySelector(".pk-q"), sug = root.querySelector(".pk-sug"), prints = root.querySelector(".pk-prints"), sel = root.querySelector(".pk-sel"), t;
    q.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); var f = sug.querySelector("button"); if (f) f.click(); else if (mode === "token") load(); } });
    q.addEventListener("input", function () {
      clearTimeout(t); var v = q.value.trim();
      if (v.length < 2) { sug.innerHTML = ""; return; }
      t = setTimeout(function () {
        if (mode === "token") { load(); return; }
        sf("cards/autocomplete?q=" + encodeURIComponent(v)).then(function (r) {
          sug.innerHTML = r.data.slice(0, 8).map(function (n) { return '<li><button type="button" data-n="' + esc(n) + '">' + esc(n) + "</button></li>"; }).join("");
        }).catch(function () {});
      }, 250);
    });
    sug.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; q.value = b.dataset.n; sug.innerHTML = ""; load(b.dataset.n); });
    function load(name) {
      var v = q.value.trim().replace(/"/g, "");
      var query = mode === "token" ? "t:token " + v : '!"' + name + '"';
      prints.innerHTML = '<p class="msg">Buscando…</p>'; sel.textContent = "";
      sf("cards/search?q=" + encodeURIComponent(query) + "&unique=" + (mode === "token" ? "art&include_extras=true" : "prints") + "&order=released").then(function (r) {
        var list = r.data.filter(function (c) { return imgOf(c); });
        var min = null;
        if (mode !== "token") list.forEach(function (c) { var p = parseFloat(c.prices && c.prices.usd); if (!isNaN(p) && (min === null || p < min)) min = p; });
        prints.innerHTML = '<p class="lbl">' + (mode === "token" ? "Elige el token" : "Elige la impresión (el precio es el de la más barata)") + "</p>" +
          list.slice(0, 48).map(function (c, i) { return '<button type="button" class="pk-pr" data-i="' + i + '" title="' + esc(c.name + " · " + c.set_name) + '"><img src="' + imgOf(c, "small") + '" alt="" loading="lazy"></button>'; }).join("");
        prints.onclick = function (e) { var b = e.target.closest(".pk-pr"); if (b) choose(+b.dataset.i, true); };
        if (list.length) choose(0, false); else prints.innerHTML = '<p class="msg">No encontré nada.</p>';
        function choose(i, explicit) {
          var c = list[i];
          prints.querySelectorAll(".pk-pr").forEach(function (x) { x.setAttribute("aria-pressed", String(+x.dataset.i === i)); });
          var r = fromCard(c, { explicit: explicit });
          if (mode === "token") {
            r.pt = c.power != null ? c.power + "/" + c.toughness : "";
            r.s = "tok-" + slug(r.n) + (c.power != null ? "-" + slug(c.power + "-" + c.toughness) : "") + "-" + c.set;
            r.explicit = true;
            sel.textContent = r.n + (r.pt ? " " + r.pt : "") + " · " + c.set_name;
          } else {
            if (ckPrice(r.n) == null && min !== null) r.usd = min;
            sel.textContent = r.n + " · " + c.set_name + " · " + usd(r.usd);
          }
          cb(r);
        }
      }).catch(function () { prints.innerHTML = '<p class="msg">No encontré nada.</p>'; });
    }
  }
  // Pega una lista ("1 Sol Ring", "Sol Ring", "2x Forest (M21) 270") y la convierte en cartas
  function parseList(text) {
    var out = [];
    String(text || "").split(/\r?\n/).forEach(function (l) {
      l = l.trim(); if (!l || /^(\/\/|#)/.test(l)) return;
      if (/^(commander|deck|mainboard|sideboard|maybeboard|companion)\s*:?$/i.test(l)) return;
      var m = l.match(/^(\d+)\s*x?\s+(.+)$/i), q = 1, n = l;
      if (m) { q = +m[1]; n = m[2]; }
      n = n.replace(/\s+\([A-Za-z0-9]{2,6}\).*$/, "").replace(/\s+\*[A-Z]\*$/, "").replace(/\s+#.*$/, "").trim();
      if (n) out.push({ q: q, name: n });
    });
    return out;
  }
  function lookupList(lines, onProgress) {
    var found = [], missing = [], chunks = [];
    for (var i = 0; i < lines.length; i += 75) chunks.push(lines.slice(i, i + 75));
    var p = Promise.resolve();
    chunks.forEach(function (ch, k) {
      p = p.then(function () {
        if (onProgress) onProgress(k + 1, chunks.length);
        return sf("cards/collection", { identifiers: ch.map(function (x) { return { name: x.name }; }) }, 4).then(function (r) {
          var byName = {};
          r.data.forEach(function (c) { byName[c.name.toLowerCase()] = c; byName[c.name.split(" // ")[0].toLowerCase()] = c; });
          ch.forEach(function (x) { var c = byName[x.name.toLowerCase()]; if (c) found.push(fromCard(c, { q: x.q })); else missing.push(x.name); });
          return new Promise(function (res) { setTimeout(res, 120); });
        });
      });
    });
    return p.then(function () { return { found: found, missing: missing }; });
  }
  function importInto(d, text, msgEl) {
    var lines = parseList(text);
    if (!lines.length) return Promise.resolve("");
    return lookupList(lines, function (k, n) { if (msgEl) msgEl.textContent = "Buscando cartas en Scryfall… " + k + "/" + n; }).then(function (r) {
      r.found.forEach(function (c) { if (c.n === d.commander) return; regImg(c); addCard(d, c); });
      return r.missing.length ? "No encontré: " + r.missing.join(", ") : "";
    });
  }

  /* ---------- Diálogos ---------- */
  var dlg = document.createElement("dialog"); dlg.id = "dlg"; dlg.className = "dlg"; document.body.appendChild(dlg);
  function openDlg(title, body, onOk, okLabel) {
    dlg.innerHTML = '<form class="dlg-f"><div class="dlg-h"><h2>' + esc(title) + '</h2><button class="x" type="button" data-close aria-label="Cerrar">×</button></div><div class="dlg-b">' + body +
      '</div><p class="msg dlg-err" aria-live="polite"></p><div class="row dlg-a"><button class="btn primary" type="submit">' + esc(okLabel || "Guardar") + '</button><button class="btn" type="button" data-close>Cancelar</button></div></form>';
    var f = dlg.querySelector("form"), err = dlg.querySelector(".dlg-err");
    dlg.querySelectorAll("[data-close]").forEach(function (b) { b.onclick = function () { dlg.close(); }; });
    f.onsubmit = function (e) {
      e.preventDefault();
      var r = onOk(f, err);
      if (r && r.then) {
        f.querySelector("[type=submit]").disabled = true;
        r.then(function (m) { f.querySelector("[type=submit]").disabled = false; if (m) err.textContent = m; else dlg.close(); });
      } else if (r) err.textContent = r; else dlg.close();
    };
    dlg.showModal();
    var first = dlg.querySelector("input,textarea,select"); if (first) first.focus();
    return f;
  }
  function fld(label, html) { return '<label class="fld"><span class="lbl">' + label + "</span>" + html + "</label>"; }
  function cardPreview(r) { return '<div class="pk-fixed">' + thumb(r.s, "") + "<b>" + esc(r.n) + "</b><small>" + usd(r.usd) + "</small></div>"; }
  function groupSelect(d, cur) {
    var gs = groupsOf(d);
    return '<select name="grp">' + gs.map(function (g) { return '<option' + (g === cur ? " selected" : "") + ">" + esc(g) + "</option>"; }).join("") + '<option value="__new"' + (gs.length ? "" : " selected") + '>Nuevo grupo…</option></select><input name="grpn" placeholder="Nombre del grupo (ej.: Maná, Remate, Protección)"' + (gs.length ? " hidden" : "") + ">";
  }
  function wireGroup(f) { var s = f.elements.grp; s.onchange = function () { f.elements.grpn.hidden = s.value !== "__new"; }; }
  function readGroup(f) { return f.elements.grp.value === "__new" ? (f.elements.grpn.value.trim() || "Cambios") : f.elements.grp.value; }
  // "Sale": escribe y aparecen sugerencias con las cartas del mazo
  function outSelect(d, exclude, cur) {
    return '<div class="out-pk"><input name="out" type="search" autocomplete="off" placeholder="Escribe la carta que sale (vacío = espacio libre)" value="' + esc(cur || "") + '"><ul class="pk-sug"></ul></div>';
  }
  function wireOut(f, d, exclude) {
    var q = f.elements.out, sug = f.querySelector(".out-pk .pk-sug");
    function norm(x) { return slug(x).replace(/-/g, " "); }
    function show() {
      var v = norm(q.value.trim());
      if (!v) { sug.innerHTML = ""; return; }
      var seen = {}, list = d.cards.filter(function (c) { if (c.n === exclude || seen[c.n]) return false; seen[c.n] = 1; return norm(c.n).indexOf(v) >= 0; })
        .sort(function (a, b) { return (norm(a.n).indexOf(v) === 0 ? 0 : 1) - (norm(b.n).indexOf(v) === 0 ? 0 : 1) || a.n.localeCompare(b.n); });
      sug.innerHTML = list.slice(0, 8).map(function (c) { return '<li><button type="button" data-n="' + esc(c.n) + '">' + esc(c.n) + (c.q ? " (×" + c.q + ")" : "") + ' <small>' + esc(c.g) + "</small></button></li>"; }).join("");
    }
    q.addEventListener("input", show);
    q.addEventListener("focus", show);
    q.addEventListener("keydown", function (e) { if (e.key === "Enter") { var b = sug.querySelector("button"); if (b) { e.preventDefault(); b.click(); } } });
    sug.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; q.value = b.dataset.n; sug.innerHTML = ""; });
  }

  // Cambio: entra una carta (buscada o ya elegida) y sale otra del mazo
  function dlgChange(d, pre, opts) {
    opts = opts || {};
    var pick = pre || null, editing = opts.edit;
    var body = fld("Entra", pre ? cardPreview(pre) : '<div class="pk"></div>') +
      fld("Sale", outSelect(d, pre && pre.n, editing && editing.out)) +
      fld("Grupo", groupSelect(d, opts.group)) +
      fld("Por qué", '<textarea name="why" rows="2" placeholder="Qué aporta al mazo">' + esc(editing ? editing.why : (pre && pre.why) || "") + "</textarea>") +
      (editing ? "" : fld("Estado", '<select name="st"><option value="need">Por conseguir</option><option value="have">Ya la tengo</option><option value="done">Ya está en el mazo</option></select>'));
    var f = openDlg(editing ? "Editar cambio" : "Nuevo cambio", body, function (f) {
      if (!pick) return "Busca y elige la carta que entra.";
      var group = readGroup(f), outName = f.elements.out.value.trim();
      if (outName && !(editing && outName === editing.out)) {
        var exact = d.cards.filter(function (c) { return c.n.toLowerCase() === outName.toLowerCase(); })[0];
        if (!exact) return "La carta que sale no está en el mazo. Elígela de las sugerencias.";
        outName = exact.n;
      }
      var outCard = outName ? d.cards.filter(function (c) { return c.n === outName; })[0] : null;
      var st = editing ? stOf(d, editing) : f.elements.st.value;
      if (editing) removeChange(d, editing.in);
      if (!editing && changeFor(d, pick.n)) return "Esa carta ya tiene un cambio en este mazo.";
      regImg(pick);
      var it = { in: pick.n, is: pick.s, out: outName || null, os: outCard ? outCard.s : null, why: f.elements.why.value.trim(), usd: pick.usd, st: st, ig: pick.g || "Otros" };
      addChange(d, it, group);
      if (opts.after) opts.after();
      save(); saveDecks(); render(true);
    }, editing ? "Guardar" : "Agregar cambio");
    wireGroup(f); wireOut(f, d, pre && pre.n);
    if (!pre) mountPicker(f.querySelector(".pk"), "card", function (r) { pick = r; });
    else if (!pre.g || pre.g === "Otros") {
      sf("cards/named?exact=" + encodeURIComponent(pre.n)).then(function (c) { pick.g = groupOf(c.type_line); }).catch(function () {});
    }
  }
  // Lista simple (posibles / sideboard / espontáneo)
  function dlgSimple(title, list, withDeck, deckId) {
    var pick = null;
    var body = fld("Carta", '<div class="pk"></div>') +
      (withDeck ? fld("Para el mazo", '<select name="deck">' + DECKS.map(function (d) { return '<option value="' + esc(d.id) + '"' + (d.id === deckId ? " selected" : "") + ">" + esc(d.title) + "</option>"; }).join("") + "</select>") : "") +
      fld("Nota", '<textarea name="why" rows="2" placeholder="Por qué te interesa"></textarea>');
    var f = openDlg(title, body, function (f) {
      if (!pick) return "Busca y elige una carta.";
      regImg(pick);
      var o = { n: pick.n, s: pick.s, why: f.elements.why.value.trim(), usd: pick.usd, g: pick.g };
      if (withDeck) o.deck = f.elements.deck.value;
      list.push(o); saveDecks(); render(true);
    }, "Agregar");
    mountPicker(f.querySelector(".pk"), "card", function (r) { pick = r; });
  }
  function dlgAddCards(d) {
    var pick = null;
    var body = fld("Buscar una carta", '<div class="pk"></div>') + fld("Cantidad", '<input name="q" type="number" min="1" max="99" value="1">') +
      fld("…o pega una lista", '<textarea name="list" rows="6" placeholder="1 Sol Ring&#10;1 Arcane Signet&#10;10 Forest"></textarea>') +
      '<p class="grp-sub">Las cartas se agregan al mazo completo. Para un cambio (entra una, sale otra) usa “Agregar cambio”.</p>';
    var f = openDlg("Agregar cartas al mazo", body, function (f, err) {
      var text = f.elements.list.value;
      if (pick) { regImg(pick); addCard(d, Object.assign({}, pick, { q: Math.max(1, +f.elements.q.value || 1) })); }
      if (!pick && !text.trim()) return "Busca una carta o pega una lista.";
      return importInto(d, text, err).then(function (m) { saveDecks(); render(true); return m; });
    }, "Agregar");
    mountPicker(f.querySelector(".pk"), "card", function (r) { pick = r; });
  }
  function dlgToken(d) {
    var pick = null;
    var body = fld("Token", '<div class="pk"></div>') + fld("Cuántos tener", '<input name="q" value="4">') + fld("Lo generan", '<input name="from" placeholder="Cartas separadas por coma">');
    var f = openDlg("Agregar token", body, function (f) {
      if (!pick) return "Busca y elige el token.";
      regImg(pick);
      d.tokens.push({ n: pick.n, s: pick.s, pt: pick.pt, q: f.elements.q.value.trim() || "1", from: f.elements.from.value.split(",").map(function (x) { return x.trim(); }).filter(Boolean) });
      saveDecks(); render(true);
    }, "Agregar");
    mountPicker(f.querySelector(".pk"), "token", function (r) { pick = r; });
  }
  function dlgDeck(d) {
    var isNew = !d, pick = null;
    d = d || { title: "", sub: "", colors: "", how: [], wish: false };
    var body = fld("Nombre del mazo", '<input name="title" required value="' + esc(d.title) + '" placeholder="Ej.: Dragones de Miirym">') +
      fld("Subtítulo", '<input name="sub" value="' + esc(d.sub) + '" placeholder="Ej.: Tres colores · copias de dragones">') +
      fld(isNew ? "Comandante" : "Cambiar comandante (opcional)", (isNew ? "" : '<p class="grp-sub">Actual: ' + esc(d.commander) + "</p>") + '<div class="pk"></div>') +
      fld("Colores", '<input name="colors" value="' + esc(d.colors) + '" placeholder="WUBRG" maxlength="5">') +
      fld("Cómo se juega (una idea por línea)", '<textarea name="how" rows="3">' + esc(d.how.join("\n")) + "</textarea>") +
      '<label class="chk"><input type="checkbox" name="wish"' + (d.wish ? " checked" : "") + "> Mazo por comprar (todavía no lo tengo)</label>" +
      (isNew ? fld("Lista del mazo (opcional)", '<textarea name="list" rows="6" placeholder="Pega la lista: 1 Sol Ring, 1 Command Tower…"></textarea>') :
        '<div class="row" style="margin-top:14px"><button class="btn" type="button" data-act="deck-left" data-deck="' + esc(d.id) + '">← Mover</button><button class="btn" type="button" data-act="deck-right" data-deck="' + esc(d.id) + '">Mover →</button>' + (isOwner ? '<button class="btn danger" type="button" data-act="deck-del" data-deck="' + esc(d.id) + '">Eliminar mazo</button>' : "") + "</div>");
    var f = openDlg(isNew ? "Nuevo mazo" : "Editar mazo", body, function (f, err) {
      var title = f.elements.title.value.trim();
      if (!title) return "Ponle nombre al mazo.";
      if (isNew && !pick) return "Busca y elige el comandante.";
      d.title = title; d.sub = f.elements.sub.value.trim();
      d.how = f.elements.how.value.split(/\n/).map(function (x) { return x.trim(); }).filter(Boolean);
      d.wish = f.elements.wish.checked;
      if (pick) { regImg(Object.assign({}, pick, { explicit: true })); d.commander = pick.n; d.cs = pick.s; if (!f.elements.colors.value.trim()) f.elements.colors.value = wubrg(pick.ci); }
      d.colors = wubrg(f.elements.colors.value);
      if (!isNew) { saveDecks(); render(true); return; }
      var base = slug(title) || "mazo", id = base, n = 2;
      while (deckById(id) || RESERVED[id]) id = base + "-" + n++;
      Object.assign(d, { id: id, cards: [], changes: [], tokens: [], optional: [], side: [] });
      DB.decks.push(d);
      return importInto(d, f.elements.list.value, err).then(function (m) {
        if (m) pendingMsg = m;
        saveDecks(); location.hash = id; render();
      });
    }, isNew ? "Crear mazo" : "Guardar");
    mountPicker(f.querySelector(".pk"), "card", function (r) { pick = r; if (!f.elements.colors.value.trim()) f.elements.colors.value = wubrg(r.ci); });
  }

  /* ---------- Visor de carta grande ---------- */
  // Si una imagen local no existe (cartas que salen, cartas nuevas), la trae de Scryfall por nombre
  document.addEventListener("error", function (e) {
    var img = e.target;
    if (!img || img.tagName !== "IMG" || img.dataset.fb) return;
    var host = img.closest("[data-zn]"), n = (host && host.dataset.zn) || img.getAttribute("alt") || "";
    n = n.replace(/^Token /, "");
    if (!n) return;
    img.dataset.fb = "1";
    var size = img.getAttribute("width") === "146" ? "small" : "normal";
    img.src = "https://api.scryfall.com/cards/named?format=image&version=" + size + "&exact=" + encodeURIComponent(n);
  }, true);
  var zoomDlg = document.createElement("dialog"); zoomDlg.className = "zoom"; document.body.appendChild(zoomDlg);
  var zoomList = [], zoomI = 0;
  function showZoom(i) {
    zoomI = (i + zoomList.length) % zoomList.length;
    var el = zoomList[zoomI], s = el.dataset.zoom, n = el.dataset.zn;
    zoomDlg.innerHTML = '<button type="button" class="z-x" aria-label="Cerrar">×</button>' +
      (zoomList.length > 1 ? '<button type="button" class="z-nav z-prev" aria-label="Anterior">‹</button><button type="button" class="z-nav z-next" aria-label="Siguiente">›</button>' : "") +
      '<figure><img src="' + bigSrc(s, n) + '" alt="' + esc(n) + '"><figcaption>' + esc(n) + (function () { var v = priceOf(n); return v != null ? ' <span class="zprice' + (v >= PRICEY ? " pricey" : "") + '">' + usd(v) + "</span>" : ""; })() + ' <a href="https://scryfall.com/search?q=' + encodeURIComponent('!"' + n + '"') + '" target="_blank" rel="noopener">Ver en Scryfall ↗</a></figcaption></figure>';
    var img = zoomDlg.querySelector("img");
    img.onerror = function () { if (img.dataset.f) return; img.dataset.f = "1"; img.src = "https://api.scryfall.com/cards/named?format=image&version=large&exact=" + encodeURIComponent(n); };
    if (!zoomDlg.open) zoomDlg.showModal();
  }
  document.addEventListener("click", function (e) {
    if (e.target.closest("button, input, label, a, select, textarea, dialog")) return;
    var el = e.target.closest("[data-zoom]"); if (!el) return;
    zoomList = [].slice.call(app.querySelectorAll("[data-zoom]"));
    showZoom(zoomList.indexOf(el));
  });
  zoomDlg.addEventListener("click", function (e) {
    if (e.target.closest(".z-prev")) return showZoom(zoomI - 1);
    if (e.target.closest(".z-next")) return showZoom(zoomI + 1);
    if (e.target.closest("a")) return;
    zoomDlg.close();
  });
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-scroll]"); if (!a) return;
    e.preventDefault(); var t = document.getElementById(a.dataset.scroll); if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  document.addEventListener("change", function (e) {
    var g = e.target.closest && e.target.closest("[data-got]"); if (!g || !isAdmin) return;
    var d = deckById(g.dataset.got); if (!d) return;
    var got = gotOf(d); if (g.checked) got[g.dataset.card] = 1; else delete got[g.dataset.card];
    save(); render(true);
  });
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-buyfinal]"); if (!b) return;
    buyFinal = !buyFinal; render(true);
  });
  document.addEventListener("change", function (e) {
    var cb = e.target.closest && e.target.closest("[data-brcombo]"); if (!cb || !isAdmin) return;
    var d = deckById(cb.dataset.brcombo); if (!d) return;
    if (cb.checked) d.combo = true; else delete d.combo;
    saveDecks(); render(true);
  });
  document.addEventListener("keydown", function (e) {
    if (!zoomDlg.open) return;
    if (e.key === "ArrowLeft") showZoom(zoomI - 1);
    if (e.key === "ArrowRight") showZoom(zoomI + 1);
  });

  /* ---------- Botones de edición ---------- */
  function act(a, attrs, label, cls) { return isAdmin ? '<button type="button" class="' + (cls || "ed") + '" data-act="' + a + '"' + attrs + ">" + label + "</button>" : ""; }
  function da(d, name) { return ' data-deck="' + esc(d.id) + '"' + (name != null ? ' data-card="' + esc(name) + '"' : ""); }
  function armed(b) {
    if (b.dataset.armed) return true;
    b.dataset.armed = "1"; var t = b.textContent; b.textContent = "¿Seguro?";
    setTimeout(function () { if (b.isConnected) { delete b.dataset.armed; b.textContent = t; } }, 3000);
    return false;
  }
  function findIn(list, name) { for (var i = 0; i < list.length; i++) if (list[i].n === name) return i; return -1; }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-act]"); if (!b || !isAdmin) return;
    var d = deckById(b.dataset.deck), name = b.dataset.card, a = b.dataset.act, i;
    switch (a) {
      case "new-deck": dlgDeck(null); break;
      case "edit-deck": dlgDeck(d); break;
      case "deck-left": case "deck-right":
        i = DECKS.indexOf(d); var j = a === "deck-left" ? i - 1 : i + 1;
        if (j < 0 || j >= DECKS.length) return;
        DECKS[i] = DECKS[j]; DECKS[j] = d; saveDecks(); render(true); break;
      case "deck-del":
        if (!isOwner || !armed(b)) return;
        DECKS.splice(DECKS.indexOf(d), 1);
        ["status", "notes", "tokens"].forEach(function (k) { delete state[k][d.id]; });
        dlg.close(); save(); saveDecks(); location.hash = "inicio"; render(); break;
      case "add-change": dlgChange(d, null, { group: b.dataset.group }); break;
      case "edit-change": { var it = changeFor(d, name); var g = d.changes.filter(function (x) { return x.items.indexOf(it) >= 0; })[0];
        dlgChange(d, { n: it.in, s: it.is, usd: it.usd, g: it.ig }, { edit: it, group: g && g.g }); break; }
      case "del-change": if (!armed(b)) return; removeChange(d, name); save(); saveDecks(); render(true); break;
      case "add-card": dlgAddCards(d); break;
      case "del-card":
        if (changeFor(d, name)) { flash(name + " es parte de un cambio: quítalo desde la sección de cambios."); return; }
        if (!armed(b)) return; takeCard(d, name); saveDecks(); render(true); break;
      case "add-opt": dlgSimple("Agregar posible", d.optional); break;
      case "buy-owned": d.wish = false; saveDecks(); location.hash = d.id; render(); break;
      case "br-opt":
        if (d.optional.some(function (o) { return o.n === name; })) return;
        sf("cards/named?exact=" + encodeURIComponent(name)).then(function (c) {
          var r = fromCard(c); regImg(r);
          d.optional.push({ n: r.n, s: r.s, why: "Game Changer: sube el bracket del mazo.", usd: r.usd, g: r.g });
          saveDecks(); render(true);
        }, function () { flash("No encontré " + name + " en Scryfall."); });
        break;
      case "add-side": dlgSimple("Agregar al sideboard", d.side); break;
      case "del-opt": case "del-side": {
        var L = a === "del-opt" ? d.optional : d.side; if (!armed(b)) return;
        i = findIn(L, name); if (i >= 0) L.splice(i, 1); saveDecks(); render(true); break; }
      case "opt-side": case "side-opt": {
        var A = a === "opt-side" ? d.optional : d.side, B = a === "opt-side" ? d.side : d.optional;
        i = findIn(A, name); if (i >= 0) B.push(A.splice(i, 1)[0]); saveDecks(); render(true); break; }
      case "opt-change": case "side-change": {
        var S = a === "opt-change" ? d.optional : d.side; i = findIn(S, name); if (i < 0) return;
        var o = S[i];
        dlgChange(d, { n: o.n, s: o.s, usd: o.usd, g: o.g, why: o.why }, { after: function () { var k = findIn(S, o.n); if (k >= 0) S.splice(k, 1); } }); break; }
      case "add-token": dlgToken(d); break;
      case "del-token": if (!armed(b)) return; i = findIn(d.tokens, name); if (i >= 0) d.tokens.splice(i, 1); saveDecks(); render(true); break;
      case "add-extra": dlgSimple("Agregar a Espontáneo", EXTRA, true, DECKS[0] && DECKS[0].id); break;
      case "del-extra": if (!armed(b)) return; i = findIn(EXTRA, name); if (i >= 0) EXTRA.splice(i, 1); saveDecks(); render(true); break;
      case "extra-opt": {
        i = findIn(EXTRA, name); if (i < 0) return; var x = EXTRA[i], dd = deckById(x.deck);
        if (!dd) { flash("Ese mazo ya no existe: edita la carta y elige otro."); return; }
        dd.optional.push({ n: x.n, s: x.s, why: x.why, usd: x.usd, g: x.g }); EXTRA.splice(i, 1); saveDecks(); render(true); break; }
    }
  });

  /* ---------- Vistas de invitado (solo lo que falta) ---------- */
  function guestNeed(d) { return items(d).filter(function (it) { return stOf(d, it) === "need"; }); }
  function guestRows(d) {
    var its = guestNeed(d);
    if (!its.length) return '<li class="empty">No le falta nada.</li>';
    return its.map(function (it) { return "<li" + zm(it.is, it.in) + ">" + thumb(it.is, "") + '<div class="pname"><b>' + esc(it.in) + "</b><small>" + usd(it.usd) + "</small></div></li>"; }).join("");
  }
  function guestCost(d) { return guestNeed(d).reduce(function (a, it) { return a + (it.usd > 0 ? it.usd : 0); }, 0); }
  function guestHome() {
    var cards = DECKS.map(function (d) {
      var n = guestNeed(d).length;
      return '<a class="deck-card" href="#' + d.id + '"><img src="' + src(d.cs) + '" alt="" width="420" height="585" loading="lazy">' +
        "<div>" + (d.wish ? '<span class="wish">Mazo por comprar</span>' : "") + "<h3>" + esc(d.title) + '</h3><p class="cmd">' + esc(d.commander) + pips(d.colors) + "</p>" +
        '<div class="kv"><span><b class="num">' + n + "</b> carta" + (n === 1 ? "" : "s") + ' por conseguir</span><span>Aprox. <b class="num">' + usd(guestCost(d)) + "</b></span></div></div></a>";
    }).join("");
    return '<section class="intro"><span class="tape">Archivo de Garrapatero</span><h1>Los mazos</h1><p class="lede">Mis mazos de Commander y las cartas que me faltan para terminarlos. Si tienes alguna para cambiar o vender, avísame.</p><p class="msg" id="cloud-msg" aria-live="polite"></p></section>' +
      '<section><div class="sec-h"><h2>Mazos</h2><span class="meta">' + DECKS.length + '</span></div><div class="deck-grid" style="margin-top:16px">' + cards + "</div></section>";
  }
  function guestDeck(d) {
    var its = guestNeed(d);
    return '<section class="deck-head"><div>' + (d.wish ? '<span class="wish">Mazo por comprar</span> ' : "") + '<span class="tape">' + esc(d.sub) + '</span><h1 style="margin-top:12px">' + esc(d.title) + '</h1><p class="lede" style="margin:8px 0 0">' + esc(d.commander) + pips(d.colors) + "</p>" +
      '<div class="stats"><span class="stat"><b class="num">' + its.length + '</b>por conseguir</span><span class="stat"><b>' + usd(guestCost(d)) + "</b> aprox.</span></div></div>" +
      '<figure class="art"' + zm(d.cs, d.commander) + '><img src="' + src(d.cs) + '" alt="' + esc(d.commander) + '" width="420" height="585"></figure></section>' +
      '<section><div class="sec-h"><h2>Lo que falta</h2><span class="meta">' + its.length + '</span></div><ul class="plist" style="margin-top:12px">' + guestRows(d) + "</ul></section>" +
      (function () { var fd = fullDeck(d); return '<section><div class="sec-h"><h2>Mazo completo</h2><span class="meta">' + fd.count + ' cartas</span></div>' + copyBtns(d) + '<p class="grp-sub">Toca una carta para verla grande. <b>Falta</b> marca las que todavía no tengo.</p>' + fd.html + "</section>"; })();
  }
  function guestPending() {
    var total = 0;
    var blocks = DECKS.map(function (d) {
      var its = guestNeed(d); if (!its.length) return ""; total += guestCost(d);
      return '<section><div class="sec-h"><h2><a href="#' + d.id + '" style="color:inherit;text-decoration:none">' + esc(d.title) + '</a></h2><span class="meta">' + its.length + ' cartas</span></div><ul class="plist" style="margin-top:12px">' + guestRows(d) + "</ul></section>";
    }).join("");
    return '<section class="intro"><span class="tape">Lista de compras</span><h1>Lo que falta</h1><p class="lede">Todas las cartas que me faltan, mazo por mazo. En total, aprox. <b>' + usd(total) + "</b>.</p></section>" + (blocks || '<p class="alert ok">No falta nada.</p>');
  }

  /* ---------- Vistas de administrador ---------- */
  function secH(title, meta, buttons) { return '<div class="sec-h"><h2>' + title + '</h2><span class="meta">' + meta + (buttons ? " " + buttons : "") + "</span></div>"; }

  function viewHome() {
    var cards = DECKS.map(function (d) {
      var p = progress(d), pct = p.total ? Math.round(p.done / p.total * 100) : 0;
      return '<a class="deck-card" href="#' + d.id + '"><img src="' + src(d.cs) + '" alt="" width="420" height="585" loading="lazy">' +
        "<div>" + (d.wish ? '<span class="wish">Mazo por comprar</span>' : "") + "<h3>" + esc(d.title) + '</h3><p class="cmd">' + esc(d.commander) + pips(d.colors) + "</p>" +
        '<div class="prog" role="img" aria-label="' + pct + '% de los cambios hechos"><span style="width:' + pct + '%"></span></div>' +
        '<div class="kv"><span><b class="num">' + p.done + "/" + p.total + "</b> cambios en el mazo</span>" +
        '<span><b class="num">' + p.need + '</b> por conseguir · <b class="num">' + p.have + "</b> por meter</span>" +
        '<span>Falta comprar <b class="num">' + usd(p.cost) + "</b></span>" + (function () { var v = deckValues(d); return v ? '<span>Valor actual <b class="num">' + usd(v.actual) + '</b> · con cambios <b class="num">' + usd(v.final) + "</b></span>" : ""; })() + "</div></div></a>";
    }).join("") + (isAdmin ? '<button type="button" class="deck-card add-deck" data-act="new-deck"><span>+</span>Nuevo mazo</button>' : "");
    var conflicts = sharedCards().filter(function (x) { return copiesOf(x.n) < x.decks.length; });
    var dupes = [];
    DECKS.forEach(function (d) { if (d.wish) return; items(d).forEach(function (it) { if (stOf(d, it) === "need") { var o = inOtherDecks(d, it.in); if (o.length) dupes.push({ d: d, it: it, o: o }); } }); });
    var al = "";
    if (dupes.length) al += '<div class="alert"><b>' + dupes.length + " carta" + (dupes.length > 1 ? "s" : "") + " por comprar ya las tienes en otro mazo</b> (" + dupes.slice(0, 4).map(function (x) { return esc(x.it.in); }).join(", ") + (dupes.length > 4 ? "…" : "") + '). Decide si las mueves o compras otra copia. <a href="#compartidas">Ver detalle</a></div>';
    if (conflicts.length) al += '<div class="alert"><b>' + conflicts.length + " carta" + (conflicts.length > 1 ? "s" : "") + ' están en varios mazos</b> y con las copias que marcaste no alcanzan para tenerlos armados a la vez. <a href="#compartidas">Revisar copias</a></div>';
    loadBR();
    DECKS.forEach(function (d) { var bn = bannedIn(d); if (bn.length) al += '<div class="alert"><b>' + esc(d.title) + " tiene una carta prohibida en Commander:</b> " + bn.map(esc).join(", ") + '. <a href="#' + d.id + '">Ver mazo</a></div>'; });
    if (!al) al = '<div class="alert ok">No hay cartas en conflicto entre mazos.</div>';
    return '<section class="intro"><span class="tape">Archivo personal</span><h1>Los mazos</h1><p class="lede">Cada mazo con sus cambios, lo que falta comprar y los tokens. Todo lo que marques o agregues se guarda ' + (hasFb ? "en la nube y lo ves igual desde cualquier dispositivo." : "en este navegador.") + '</p><p class="msg" id="cloud-msg" aria-live="polite"></p></section>' +
      '<section>' + secH("Mazos", DECKS.length + " en el archivo") + '<div class="deck-grid" style="margin-top:16px">' + cards + "</div></section>" +
      '<section>' + secH("Avisos", "") + '<div class="alerts" style="margin-top:14px">' + al + "</div></section>";
  }

  function pendingRows(d) {
    var rows = items(d).filter(function (it) { return stOf(d, it) !== "done"; }).map(function (it) {
      var o = stOf(d, it) === "need" ? inOtherDecks(d, it.in) : [];
      var flag = o.length ? '<span class="flag">Ya la tienes en ' + o.map(function (x) { return esc(x.title); }).join(" y ") + "</span>" : "";
      return "<li" + zm(it.is, it.in) + ">" + thumb(it.is, "") + '<div class="pname"><b>' + esc(it.in) + "</b><small>" + (it.out ? "por " + esc(it.out) : "espacio libre") + " · " + usd(it.usd) + "</small>" + flag + "</div>" + seg(d.id, it.in, stOf(d, it)) + "</li>";
    });
    return rows.length ? rows.join("") : '<li class="empty">Todo lo planeado ya está en el mazo.</li>';
  }
  function notesBlock(d) {
    var list = state.notes[d.id] || [];
    return '<div class="notes"><form class="note-form" data-deck="' + d.id + '"><label class="mono" for="note-' + d.id + '" style="flex-basis:100%;font-size:.76rem;text-transform:uppercase;letter-spacing:.06em;color:var(--muted)">Pendientes propios</label><input id="note-' + d.id + '" name="t" placeholder="Ej.: comprar fundas, pedir Ghalta a la tienda" autocomplete="off"><button class="btn primary" type="submit">Agregar</button></form>' +
      '<ul class="nlist">' + list.map(function (n, i) {
        return '<li class="' + (n.done ? "done" : "") + '"><label class="chk"><input type="checkbox" data-note="' + i + '" data-deck="' + d.id + '"' + (n.done ? " checked" : "") + "></label><span>" + esc(n.t) + '</span><button class="x" type="button" data-del="' + i + '" data-deck="' + d.id + '" aria-label="Borrar">×</button></li>';
      }).join("") + "</ul></div>";
  }
  function listCards(d, list, kind) {
    if (!list.length) return '<p class="grp-sub">' + (kind === "opt" ? "Cartas que podrían entrar más adelante." : "Cartas que tienes a un lado para este mazo.") + " Vacío por ahora.</p>";
    return '<div class="tgrid">' + list.map(function (o) {
      var btns = kind === "opt"
        ? act("opt-change", da(d, o.n), "Pasar a cambio") + act("opt-side", da(d, o.n), "A sideboard") + act("del-opt", da(d, o.n), "Quitar", "ed danger")
        : act("side-change", da(d, o.n), "Pasar a cambio") + act("side-opt", da(d, o.n), "A posibles") + act("del-side", da(d, o.n), "Quitar", "ed danger");
      return '<figure class="tk"' + zm(o.s, o.n) + '><img src="' + src(o.s) + '" alt="' + esc(o.n) + '" width="420" height="585" loading="lazy"><figcaption><b>' + esc(o.n) + "</b>" + (GC[o.n.toLowerCase()] ? '<span class="flag">Game Changer · ' + esc(GC[o.n.toLowerCase()].cat) + "</span>" : "") + (o.why ? "<span>" + esc(o.why) + "</span>" : "") + '<span class="price">' + usd(o.usd) + "</span>" + (isAdmin ? '<span class="edrow">' + btns + "</span>" : "") + "</figcaption></figure>";
    }).join("") + "</div>";
  }

  function viewDeck(d) {
    var p = progress(d);
    var head = '<section class="deck-head"><div>' + (d.wish ? '<span class="wish">Mazo por comprar' + (d.wishValue ? " · cartas sueltas " + usd(d.wishValue) : "") + "</span> " : "") + '<span class="tape">' + esc(d.sub || "Commander") + '</span><h1 style="margin-top:12px">' + esc(d.title) + '</h1><p class="lede" style="margin:8px 0 0">' + esc(d.commander) + pips(d.colors) + "</p>" +
      '<div class="stats"><span class="stat"><b class="num">' + p.total + '</b>cambios</span><span class="stat"><b class="num">' + p.done + '</b>en el mazo</span><span class="stat"><b class="num">' + p.have + '</b>por meter</span><span class="stat"><b class="num">' + p.need + '</b>por conseguir</span><span class="stat"><b>' + usd(p.cost) + "</b> por comprar</span></div>" + valuesHtml(d) +
      '<ul class="how">' + d.how.map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("") + "</ul>" +
      '<p class="msg" id="cloud-msg" aria-live="polite"></p>' + (isAdmin ? '<div class="row" style="margin-top:12px">' + act("edit-deck", da(d), "Editar mazo", "btn") + act("add-change", da(d), "+ Agregar cambio", "btn primary") +
        (d.wish ? (function () { var bp = buyProgress(d, false); return bp.done ? '<span class="btn" aria-disabled="true">Comprado completo ✓</span>' : '<a class="btn" href="#comprar-' + esc(d.id) + '">Versión comprador · ' + bp.gn + "/" + bp.n + "</a>"; })() : "") + "</div>" : "") + "</div>" +
      '<figure class="art"' + zm(d.cs, d.commander) + '><img src="' + src(d.cs) + '" alt="' + esc(d.commander) + '" width="420" height="585"></figure></section>';
    var pend = "<section>" + secH("Pendientes", (p.need + p.have) + " por resolver") + '<p class="grp-sub">Marca cada carta cuando la consigas y cuando la metas al mazo.</p><ul class="plist">' + pendingRows(d) + "</ul>" + notesBlock(d) + "</section>";
    var ch = d.changes.map(function (g) {
      return "<section>" + secH(esc(g.g), g.items.length + " cambio" + (g.items.length > 1 ? "s" : ""), act("add-change", da(d) + ' data-group="' + esc(g.g) + '"', "+ Cambio")) + '<p class="grp-sub">' + esc(g.d || "") + "</p>" +
        '<ol class="swaps">' + g.items.map(function (it) {
          var st = stOf(d, it);
          var out = it.out ? '<figure class="out"' + zm(it.os, it.out) + '><img src="' + src(it.os) + '" alt="' + esc(it.out) + '" width="420" height="585" loading="lazy"></figure>' : '<div class="free">espacio libre</div>';
          return '<li class="swap st-' + st + '"><div class="pair"><figure class="in"' + zm(it.is, it.in) + '><img src="' + src(it.is) + '" alt="' + esc(it.in) + '" width="420" height="585" loading="lazy"></figure><div class="arrow" aria-hidden="true"><span>entra</span><span>←</span><span>sale</span></div>' + out + "</div>" +
            '<div class="txt"><p class="names"><b>' + esc(it.in) + '</b> <span class="by">por</span> <span class="o">' + (it.out ? esc(it.out) : "espacio libre") + '</span></p><p class="why">' + esc(it.why) + '</p><div class="row">' + seg(d.id, it.in, st) + '<span class="price">' + usd(it.usd) + "</span></div>" +
            (isAdmin ? '<div class="edrow">' + act("edit-change", da(d, it.in), "Editar") + act("del-change", da(d, it.in), "Quitar cambio", "ed danger") + "</div>" : "") + "</div></li>";
        }).join("") + "</ol></section>";
    }).join("");
    if (!d.changes.length) ch = "<section>" + secH("Cambios", "0", act("add-change", da(d), "+ Cambio")) + '<p class="grp-sub">Todavía no hay cambios planeados. Un cambio es una carta que entra y otra que sale.</p></section>';
    var fd = fullDeck(d);
    var full = "<section>" + secH("Mazo completo", fd.count + " cartas", act("add-card", da(d), "+ Cartas")) + copyBtns(d) + '<p class="grp-sub">Con todos los cambios aplicados. Toca una carta para verla grande. Etiquetas: <b>Comprar</b> falta conseguirla, <b>Meter</b> ya la tienes pero no está en el mazo, <b>×2</b> también está en otro mazo.</p>' + fd.html + "</section>";
    var tk = state.tokens[d.id] || {};
    var toks = "<section>" + secH("Tokens", "para tener a mano", act("add-token", da(d), "+ Token")) + '<p class="grp-sub">Lo que genera el mazo y cuántos conviene tener.</p><div class="tgrid">' + d.tokens.map(function (t) {
      return '<figure class="tk"' + zm(t.s, t.n) + '><img src="' + src(t.s) + '" alt="Token ' + esc(t.n) + '" width="420" height="585" loading="lazy"><figcaption><b>' + esc(t.n) + (t.pt ? " " + esc(t.pt) : "") + ' <span class="qn">×' + esc(t.q) + "</span></b>" + ((t.from || []).length ? "<span>Lo genera " + esc(t.from.slice(0, 3).join(", ")) + (t.from.length > 3 ? " y más" : "") + "</span>" : "") +
        '<label class="chk"><input type="checkbox" data-token="' + esc(t.n) + '" data-deck="' + d.id + '"' + (tk[t.n] ? " checked" : "") + "> Ya los tengo</label>" + (isAdmin ? '<span class="edrow">' + act("del-token", da(d, t.n), "Quitar", "ed danger") + "</span>" : "") + "</figcaption></figure>";
    }).join("") + "</div></section>";
    var opt = "<section>" + secH("Posibles", d.optional.length + "", act("add-opt", da(d), "+ Posible")) + listCards(d, d.optional, "opt") + "</section>";
    var side = "<section>" + secH("Sideboard", d.side.length + "", act("add-side", da(d), "+ Sideboard")) + listCards(d, d.side, "side") + "</section>";
    var br = viewBracket(d);
    return head + br.top + pend + ch + full + br.up + toks + opt + side;
  }
  // Lista para Archidekt/Moxfield. final=true: con todos los cambios; false: sin lo que falta comprar
  function deckText(d, final) {
    var map = {}, order = [];
    function add(n, q) { if (!n) return; if (map[n] == null) { map[n] = 0; order.push(n); } map[n] += q; }
    d.cards.forEach(function (c) { add(c.n, c.q || 1); });
    if (!final) items(d).forEach(function (it) { if (stOf(d, it) !== "need") return; if (map[it.in] != null) map[it.in]--; add(it.out, 1); });
    var names = order.filter(function (n) { return map[n] > 0; }).sort(function (a, b) { return a.localeCompare(b); });
    return ["1x " + d.commander + " [Commander{top}]"].concat(names.map(function (n) { return map[n] + "x " + n; })).join("\n");
  }
  function copyBtns(d) {
    return '<div class="copyrow"><button type="button" class="ed" data-copylist="actual" data-deck="' + esc(d.id) + '">Copiar lista actual</button><button type="button" class="ed" data-copylist="final" data-deck="' + esc(d.id) + '">Copiar lista final</button>' +
      '<small>Para importar en Archidekt. <b>Actual</b>: sin lo que falta comprar. <b>Final</b>: con todos los cambios.</small></div>';
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-copylist]"); if (!b) return;
    var d = deckById(b.dataset.deck); if (!d) return;
    var txt = deckText(d, b.dataset.copylist === "final"), label = b.textContent;
    function done(ok) { b.textContent = ok ? "Copiado ✓" : "No se pudo copiar"; setTimeout(function () { b.textContent = label; }, 2000); }
    function legacy() { var t = document.createElement("textarea"); t.value = txt; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0"; document.body.appendChild(t); t.select(); var ok = false; try { ok = document.execCommand("copy"); } catch (err) {} document.body.removeChild(t); done(ok); }
    try { navigator.clipboard.writeText(txt).then(function () { done(true); }, legacy); } catch (err) { legacy(); }
  });
  function fullDeck(d) {
    var order = ["Criaturas", "Planeswalkers", "Instantáneos", "Conjuros", "Artefactos", "Encantamientos", "Tierras", "Otros"];
    var sharedSet = {};
    if (isAdmin) sharedCards().forEach(function (x) { if (x.decks.indexOf(d) >= 0) sharedSet[x.n] = x.decks.length; });
    var html = '<div class="dgroup"><h3>Comandante <span>1</span></h3><div class="mgrid">' + mini(d, { n: d.commander, s: d.cs }, 0, true) + "</div></div>";
    var count = 1;
    order.forEach(function (g) {
      var cs = d.cards.filter(function (c) { return (order.indexOf(c.g) >= 0 ? c.g : "Otros") === g; });
      if (!cs.length) return;
      var n = cs.reduce(function (a, c) { return a + (c.q || 1); }, 0); count += n;
      html += '<div class="dgroup"><h3>' + g + " <span>" + n + '</span></h3><div class="mgrid">' + cs.map(function (c) { return mini(d, c, sharedSet[c.n]); }).join("") + "</div></div>";
    });
    return { html: html, count: count };
  }
  function mini(d, c, shared, isCmd) {
    var ch = changeFor(d, c.n), b = "";
    if (ch) { var s = stOf(d, ch); if (s === "need") b = '<span class="badge need">' + (isAdmin ? "Comprar" : "Falta") + "</span>"; else if (s === "have" && isAdmin) b = '<span class="badge have">Meter</span>'; }
    var sh = shared ? '<span class="badge shared">×' + shared + "</span>" : "";
    var q = c.q ? '<span class="q">×' + c.q + "</span>" : "";
    var x = isAdmin && !isCmd ? '<button type="button" class="mini-x" data-act="del-card"' + da(d, c.n) + ' aria-label="Quitar ' + esc(c.n) + '">×</button>' : "";
    var pr = isCmd ? d.cu : c.usd, pz = pr >= 0 ? '<small class="mprice' + (pr >= PRICEY ? " pricey" : "") + '">' + usd(pr) + "</small>" : "";
    return '<figure class="m' + (pr >= PRICEY ? " is-pricey" : "") + '"' + zm(c.s, c.n) + '><div class="mi">' + thumb(c.s, esc(c.n)) + b + sh + q + x + "</div><figcaption>" + esc(c.n) + pz + "</figcaption></figure>";
  }

  /* ---------- Precios por carta y versión comprador ---------- */
  var PRICEY = 5; // desde este valor (USD) la carta se resalta como cara
  function priceOf(n) {
    var v = ckPrice(n); if (v != null) return v;
    for (var i = 0; i < DECKS.length; i++) {
      var d = DECKS[i];
      if (d.commander === n && d.cu >= 0) return d.cu;
      for (var k = 0; k < d.cards.length; k++) if (d.cards[k].n === n && d.cards[k].usd >= 0) return d.cards[k].usd;
      var it = changeFor(d, n); if (it && it.usd >= 0) return it.usd;
      var hit = null; items(d).forEach(function (x) { if (x.out === n && x.ousd >= 0) hit = x.ousd; }); if (hit != null) return hit;
      for (k = 0; k < d.optional.length; k++) if (d.optional[k].n === n && d.optional[k].usd >= 0) return d.optional[k].usd;
    }
    return null;
  }
  // Lista para comprar: "original" (sin cambios) o con todos los cambios. Incluye el comandante.
  function buyList(d, final) {
    var map = {}, order = [];
    function add(c, q) {
      var e = map[c.n];
      if (!e) { e = map[c.n] = { n: c.n, s: c.s, g: c.g || "Otros", q: 0, usd: c.usd, basic: !!c.basic }; order.push(c.n); }
      e.q += q; if (e.usd == null && c.usd >= 0) e.usd = c.usd;
    }
    d.cards.forEach(function (c) { add(c, c.q || 1); });
    if (!final) items(d).forEach(function (it) {
      var e = map[it.in]; if (e) e.q--;
      if (it.out) add({ n: it.out, s: it.os, g: it.og, usd: it.ousd, basic: it.ob }, 1);
    });
    var list = order.map(function (n) { return map[n]; }).filter(function (e) { return e.q > 0; });
    list.unshift({ n: d.commander, s: d.cs, g: "Comandante", q: 1, usd: d.cu, cmd: true });
    return list;
  }
  function gotOf(d) { return (state.got = state.got || {})[d.id] = state.got[d.id] || {}; }
  function buyProgress(d, final) {
    var list = buyList(d, final), got = gotOf(d), n = 0, gn = 0, gv = 0, fv = 0;
    list.forEach(function (e) { var v = e.usd >= 0 ? e.usd * e.q : 0; n += e.q; if (got[e.n]) { gn += e.q; gv += v; } else fv += v; });
    return { list: list, n: n, gn: gn, gv: gv, fv: fv, done: n > 0 && gn === n };
  }
  var buyFinal = false;
  function viewBuyer(d) {
    var p = buyProgress(d, buyFinal), got = gotOf(d), pct = p.n ? Math.round(p.gn / p.n * 100) : 0;
    var pend = p.list.filter(function (e) { return !got[e.n]; }).sort(function (a, b) { return (b.usd || 0) - (a.usd || 0); });
    var have = p.list.filter(function (e) { return got[e.n]; });
    function row(e, checked) {
      return '<li class="buy-row' + (e.usd >= PRICEY ? " pricey" : "") + '"' + zm(e.s, e.n) + ">" + thumb(e.s, "") +
        '<div class="pname"><b>' + esc(e.n) + (e.q > 1 ? " ×" + e.q : "") + "</b><small>" + esc(e.g) + " · " + usd(e.usd >= 0 ? e.usd * e.q : e.usd) + "</small></div>" +
        '<label class="chk"><input type="checkbox" data-got="' + esc(d.id) + '" data-card="' + esc(e.n) + '"' + (checked ? " checked" : "") + "> " + (checked ? "Conseguida" : "La conseguí") + "</label></li>";
    }
    var head = '<section class="intro"><span class="tape">Versión comprador</span><h1>' + esc(d.title) + '</h1><p class="lede">' + (buyFinal ? "Lista con todos los cambios." : "El mazo original, como viene, sin los cambios.") + " Marca cada carta cuando la consigas y desaparece de la lista.</p>" +
      '<div class="prog" role="img" aria-label="' + pct + '% conseguido"><span style="width:' + pct + '%"></span></div>' +
      '<div class="stats"><span class="stat"><b class="num">' + p.gn + "/" + p.n + '</b>cartas</span><span class="stat"><b>' + usd(p.gv) + '</b>conseguido</span><span class="stat"><b>' + usd(p.fv) + "</b>falta</span></div>" +
      '<div class="row" style="margin-top:12px"><a class="btn" href="#' + esc(d.id) + '">← Volver al mazo</a><button type="button" class="btn" data-buyfinal>' + (buyFinal ? "Ver lista original" : "Ver con todos los cambios") + "</button></div>" +
      '<p class="msg" id="cloud-msg" aria-live="polite"></p></section>';
    if (p.done) return head + '<section><div class="alert ok"><b>¡Mazo completo!</b> Ya conseguiste todas las cartas' + (buyFinal ? " de la versión con cambios" : "") + ". La versión comprador se desactiva." + (d.wish ? ' <button type="button" class="btn" data-act="buy-owned" data-deck="' + esc(d.id) + '">Quitar "Mazo por comprar"</button>' : "") + "</div></section>" +
      (have.length ? '<section><details><summary>Conseguidas (' + have.length + ")</summary><ul class=\"buy-list\">" + have.map(function (e) { return row(e, true); }).join("") + "</ul></details></section>" : "");
    return head + "<section>" + secH("Por conseguir", pend.length + "") + '<ul class="buy-list">' + pend.map(function (e) { return row(e, false); }).join("") + "</ul></section>" +
      (have.length ? '<section><details><summary>Ya conseguidas (' + have.length + ") · tócalas para desmarcar</summary><ul class=\"buy-list\">" + have.map(function (e) { return row(e, true); }).join("") + "</ul></details></section>" : "");
  }
  function viewPending() {
    var total = 0;
    var blocks = DECKS.filter(function (d) { return !d.wish; }).map(function (d) {
      var its = items(d).filter(function (it) { return stOf(d, it) !== "done"; });
      var notes = (state.notes[d.id] || []).filter(function (n) { return !n.done; });
      its.forEach(function (it) { if (stOf(d, it) === "need" && it.usd > 0) total += it.usd; });
      return '<section><div class="sec-h"><h2><a href="#' + d.id + '" style="color:inherit;text-decoration:none">' + esc(d.title) + '</a></h2><span class="meta">' + its.length + " cartas · " + notes.length + ' notas</span></div><ul class="plist" style="margin-top:12px">' + pendingRows(d) + "</ul>" +
        (notes.length ? '<ul class="nlist" style="margin-top:8px">' + notes.map(function (n) { return "<li><span>" + esc(n.t) + "</span></li>"; }).join("") + "</ul>" : "") + "</section>";
    }).join("");
    return '<section class="intro"><span class="tape">Lista de compras</span><h1>Pendientes</h1><p class="lede">Todo lo que falta, mazo por mazo. Lo que marques aquí se actualiza en la página de cada mazo. Falta comprar en total: <b>' + usd(total) + "</b>.</p></section>" + blocks;
  }

  function viewShared() {
    var only = state.onlyConflicts === true;
    var list = sharedCards();
    var rows = list.filter(function (x) { return !only || copiesOf(x.n) < x.decks.length; }).map(function (x) {
      var have = copiesOf(x.n), need = x.decks.length, okk = have >= need;
      return "<tr><td>" + thumb(x.s, "") + "</td><td>" + esc(x.n) + '</td><td><div class="chips">' + x.decks.map(function (d) { return '<a class="chip" href="#' + d.id + '">' + esc(d.title) + "</a>"; }).join("") + '</div></td><td><label class="sr" for="cp-' + esc(x.s) + '" style="position:absolute;left:-9999px">Copias de ' + esc(x.n) + '</label><input class="copies" id="cp-' + esc(x.s) + '" type="number" min="0" max="9" value="' + have + '" data-copies="' + esc(x.n) + '"></td><td>' + (okk ? '<span class="ok">Alcanza</span>' : '<span class="bad">Te falta' + (need - have > 1 ? "n " : " ") + (need - have) + "</span>") + "</td></tr>";
    }).join("");
    var dupes = [];
    DECKS.forEach(function (d) { if (d.wish) return; items(d).forEach(function (it) { if (stOf(d, it) === "need") { var o = inOtherDecks(d, it.in); if (o.length) dupes.push({ d: d, it: it, o: o }); } }); });
    var dl = dupes.length ? '<ul class="plist" style="margin-top:12px">' + dupes.map(function (x) {
      return "<li>" + thumb(x.it.is, "") + '<div class="pname"><b>' + esc(x.it.in) + "</b><small>Por conseguir para " + esc(x.d.title) + '</small><span class="flag">Ya la tienes en ' + x.o.map(function (o) { return esc(o.title); }).join(" y ") + "</span></div>" + seg(x.d.id, x.it.in, "need") + "</li>";
    }).join("") + "</ul>" : '<p class="alert ok" style="margin-top:12px">Nada de lo que falta comprar está ya en otro mazo.</p>';
    return '<section class="intro"><span class="tape">Cruce de mazos</span><h1>Cartas compartidas</h1><p class="lede">Cartas que están en más de un mazo. Pon cuántas copias tienes: si son menos que los mazos que la usan, no puedes tenerlos armados al mismo tiempo.</p></section>' +
      '<section><div class="sec-h"><h2>Antes de comprar</h2><span class="meta">' + dupes.length + '</span></div><p class="grp-sub">Cartas que te faltan en un mazo y que ya tienes en otro: puedes moverlas en vez de comprarlas.</p>' + dl + "</section>" +
      '<section><div class="sec-h"><h2>En varios mazos</h2><span class="meta">' + list.length + ' cartas</span></div><div class="filter"><label class="chk" style="margin-top:12px"><input type="checkbox" id="only-conf"' + (only ? " checked" : "") + '> Solo las que no alcanzan</label></div><div class="tbl-wrap"><table><thead><tr><th></th><th>Carta</th><th>Mazos</th><th>Copias que tengo</th><th>Estado</th></tr></thead><tbody>' + (rows || '<tr><td colspan="5" class="empty">Ninguna carta en conflicto.</td></tr>') + "</tbody></table></div></section>";
  }

  function viewBackup() {
    return '<section class="intro"><span class="tape">Respaldo</span><h1>Guardar y recuperar</h1><p class="lede">Copia de seguridad de los mazos y de tu progreso. Para recuperarla, pégala abajo. También sirve para cargar el respaldo de la versión anterior de la página.</p></section>' +
      '<section><div class="sec-h"><h2>Exportar</h2></div><label for="exp" style="position:absolute;left:-9999px">Respaldo</label><textarea id="exp" readonly style="margin-top:12px">' + esc(JSON.stringify({ v: 2, state: state, mazos: DB })) + '</textarea><div class="row" style="margin-top:8px"><button class="btn primary" id="copy" type="button">Copiar respaldo</button><span class="msg" id="copy-msg" aria-live="polite"></span></div></section>' +
      '<section><div class="sec-h"><h2>Importar</h2></div><label for="imp" style="position:absolute;left:-9999px">Pegar respaldo</label><textarea id="imp" placeholder="Pega aquí tu respaldo" style="margin-top:12px"></textarea><div class="row" style="margin-top:8px"><button class="btn primary" id="load" type="button">Cargar respaldo</button><button class="btn" id="reset" type="button">Borrar todo mi progreso</button><span class="msg" id="imp-msg" aria-live="polite"></span></div></section>';
  }

  function viewExtra() {
    var total = 0, got = 0;
    var cards = EXTRA.map(function (x) {
      var d = deckById(x.deck), ok = !!state.extra[x.n];
      if (ok) got++; else if (x.usd > 0) total += x.usd;
      return '<figure class="tk' + (ok ? " got" : "") + '"' + zm(x.s, x.n) + '><img src="' + src(x.s) + '" alt="' + esc(x.n) + '" width="420" height="585" loading="lazy"><figcaption><b>' + esc(x.n) + "</b><span>Para " + (d ? '<a href="#' + x.deck + '">' + esc(d.title) + "</a>" : "algún mazo") + ". " + esc(x.why || "") + '</span><span class="price">' + usd(x.usd) + '</span><label class="chk"><input type="checkbox" data-extra="' + esc(x.n) + '"' + (ok ? " checked" : "") + "> La conseguí</label>" +
        (isAdmin ? '<span class="edrow">' + act("extra-opt", ' data-card="' + esc(x.n) + '"', "Pasar a posibles del mazo") + act("del-extra", ' data-card="' + esc(x.n) + '"', "Quitar", "ed danger") + "</span>" : "") + "</figcaption></figure>";
    }).join("");
    var head = '<section class="intro"><span class="tape">Lista del vendedor</span><h1>Espontáneo</h1><p class="lede">' + (EXTRA.length ? "Cartas sueltas que podrían servir. Todavía no están en ningún mazo: cuando consigas una, decides qué sale. Llevas <b>" + got + " de " + EXTRA.length + "</b>; el resto suma <b>" + usd(total) + "</b>." : "Vacío por ahora. Aquí van las cartas sueltas que podrían servir, antes de decidir a qué mazo van.") + "</p>" + (isAdmin ? '<div class="row">' + act("add-extra", "", "+ Agregar carta", "btn primary") + "</div>" : "") + "</section>";
    return head + (EXTRA.length ? '<section><div class="tgrid">' + cards + "</div></section>" : "");
  }

  /* ---------- Historial (solo el dueño) ---------- */
  var histCache = null, histLoading = false, histUser = "", histDoc = "", histMsg = "";
  function fmtDate(ts) { try { var d = ts.toDate(); return d.toLocaleDateString("es-CO", { day: "numeric", month: "short" }) + " · " + d.toLocaleTimeString("es-CO", { hour: "numeric", minute: "2-digit" }); } catch (e) { return "—"; } }
  function loadHist() {
    if (!histCol || histLoading) return;
    histLoading = true;
    histCol.orderBy("at", "desc").limit(200).get().then(function (q) {
      histLoading = false;
      histCache = q.docs.map(function (x) { var v = x.data(); return { id: x.id, doc: v.doc, by: v.by, at: v.at, size: (v.data || "").length }; });
      if (current === "historial") render(true);
    }, function (err) { histLoading = false; histCache = []; flash("No se pudo leer el historial: " + (err && err.code || "error")); });
  }
  function viewHistory() {
    if (!hasFb) return '<section class="intro"><span class="tape">Historial</span><h1>Historial</h1><p class="lede">El historial funciona cuando la página está conectada a Firebase.</p></section>';
    if (!histCache) loadHist();
    var all = histCache || [];
    var users = []; all.forEach(function (h) { if (h.by && users.indexOf(h.by) < 0) users.push(h.by); });
    var list = all.filter(function (h) { return (!histUser || h.by === histUser) && (!histDoc || h.doc === histDoc); });
    var lastDay = "", rows = "";
    list.forEach(function (h) {
      var day = ""; try { day = h.at.toDate().toLocaleDateString("es-CO", { weekday: "long", day: "numeric", month: "long", year: "numeric" }); } catch (e) {}
      if (day !== lastDay) { rows += '<tr class="h-day"><td colspan="5">' + esc(day) + "</td></tr>"; lastDay = day; }
      var hora = ""; try { hora = h.at.toDate().toLocaleTimeString("es-CO", { hour: "numeric", minute: "2-digit" }); } catch (e) {}
      rows += "<tr><td>" + hora + "</td><td>" + esc(h.by || "—") + "</td><td>" + (h.doc === "mazos" ? "Mazos y listas" : "Progreso (estados, notas)") + "</td><td>" + Math.round(h.size / 1024) + ' KB</td><td><button type="button" class="ed danger" data-hist="' + esc(h.id) + '">Restaurar esta</button></td></tr>';
    });
    var filters = '<div class="row h-filters"><label class="fld"><span class="lbl">Usuario</span><select id="h-user"><option value="">Todos</option>' + users.map(function (u) { return "<option" + (u === histUser ? " selected" : "") + ">" + esc(u) + "</option>"; }).join("") + '</select></label>' +
      '<label class="fld"><span class="lbl">Qué</span><select id="h-doc"><option value="">Todo</option><option value="mazos"' + (histDoc === "mazos" ? " selected" : "") + '>Mazos y listas</option><option value="estado"' + (histDoc === "estado" ? " selected" : "") + ">Progreso</option></select></label></div>";
    return '<section class="intro"><span class="tape">Historial</span><h1>Versiones anteriores</h1><p class="lede">Cada fila es una copia de cómo estaba todo <b>justo antes</b> de que ese usuario hiciera cambios, a esa hora (como mucho una copia cada 10 minutos por persona y sesión). Si alguien daña algo, filtra por su usuario y restaura la fila de antes de su cambio. Restaurar también guarda una copia de lo actual, así que se puede deshacer.</p><p class="msg" id="cloud-msg" aria-live="polite">' + esc(histMsg) + '</p><div class="row"><button class="btn" type="button" id="hist-reload">Actualizar lista</button></div></section>' +
      "<section>" + filters + '<div class="tbl-wrap"><table class="h-tbl"><thead><tr><th>Hora</th><th>Antes del cambio de</th><th>Qué</th><th>Tamaño</th><th></th></tr></thead><tbody>' +
      (histCache === null ? '<tr><td colspan="5" class="empty">Cargando…</td></tr>' : rows || (all.length ? '<tr><td colspan="5" class="empty">Nada con esos filtros.</td></tr>' : "") || '<tr><td colspan="5" class="empty">Todavía no hay copias. Aparecen cuando alguien hace cambios.</td></tr>') + "</tbody></table></div></section>";
  }
  document.addEventListener("change", function (e) {
    if (e.target.id === "h-user") { histUser = e.target.value; render(true); }
    if (e.target.id === "h-doc") { histDoc = e.target.value; render(true); }
  });
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-hist], #hist-reload"); if (!b || !isOwner) return;
    if (b.id === "hist-reload") { histCache = null; render(true); return; }
    if (!armed(b)) return;
    b.disabled = true;
    histCol.doc(b.dataset.hist).get().then(function (x) {
      var v = x.data(); if (!v || !v.data) throw 0;
      var obj = JSON.parse(v.data);
      if (v.doc === "mazos") { lastHist.mazos = 0; setDB(obj); cacheDB(); return push(decksRef, DB); }
      lastHist.estado = 0; state = Object.assign(blank(), obj); cache(); return push(stateRef, state);
    }).then(function () { histCache = null; histMsg = "Versión restaurada. Si no era la que querías, la versión que acabas de reemplazar quedó como la primera de la lista."; render(true); }, function () { flash("No se pudo restaurar esa versión."); b.disabled = false; });
  });

  /* ---------- Router ---------- */
  var current = "inicio", armedReset = false;
  function views() {
    var dv = DECKS.map(function (d) { return { id: d.id, label: d.title }; });
    return isAdmin
      ? [{ id: "inicio", label: "Inicio" }].concat(dv, [{ id: "pendientes", label: "Pendientes" }, { id: "espontaneo", label: "Espontáneo" }, { id: "compartidas", label: "Compartidas" }, ].concat(isOwner ? [{ id: "respaldo", label: "Respaldo" }] : []), isOwner && hasFb ? [{ id: "historial", label: "Historial" }] : [])
      : [{ id: "inicio", label: "Inicio" }].concat(dv, [{ id: "pendientes", label: "Lo que falta" }]);
  }
  function render(keepScroll) {
    var VIEWS = views();
    var h = (location.hash || "").replace("#", "") || "inicio";
    var bd = /^comprar-/.test(h) ? deckById(h.slice(8)) : null;
    if (bd && !(isAdmin && bd.wish)) bd = null;
    if (!bd && !VIEWS.some(function (v) { return v.id === h; })) h = "inicio";
    var changed = h !== current; current = h;
    nav.innerHTML = VIEWS.map(function (v) { return '<a href="#' + v.id + '"' + (v.id === h ? ' aria-current="page"' : "") + ">" + esc(v.label) + "</a>"; }).join("");
    var d = deckById(h), y = window.scrollY;
    if (!isAdmin) app.innerHTML = d ? guestDeck(d) : h === "pendientes" ? guestPending() : guestHome();
    else app.innerHTML = bd ? viewBuyer(bd) : d ? viewDeck(d) : h === "pendientes" ? viewPending() : h === "espontaneo" ? viewExtra() : h === "compartidas" ? viewShared() : h === "respaldo" ? viewBackup() : h === "historial" ? viewHistory() : viewHome();
    document.title = (bd ? "Comprar " + bd.title + " · " : d ? d.title + " · " : h !== "inicio" ? VIEWS.filter(function (v) { return v.id === h; })[0].label + " · " : "") + "Garrapatero Decks";
    if (keepScroll && !changed) window.scrollTo(0, y); else if (changed) window.scrollTo(0, 0);
    if (pendingMsg) { var n = document.getElementById("cloud-msg"); if (n) { n.textContent = pendingMsg; pendingMsg = ""; } }
    if (claudeMsg) { var cm = document.getElementById("cloud-msg"); if (cm && !cm.textContent) cm.textContent = claudeMsg; }
  }

  /* ---------- Eventos de progreso ---------- */
  app.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b || !isAdmin || b.dataset.act) return;
    if (b.dataset.st && b.dataset.deck) { setSt(deckById(b.dataset.deck), b.dataset.card, b.dataset.st); render(true); return; }
    if (b.dataset.del != null) { var l = state.notes[b.dataset.deck] || []; l.splice(+b.dataset.del, 1); state.notes[b.dataset.deck] = l; save(); render(true); return; }
    if ((b.id === "copy" || b.id === "load" || b.id === "reset") && !isOwner) return;
    if (b.id === "copy") {
      var t = document.getElementById("exp"), m = document.getElementById("copy-msg");
      var fallback = function () { t.focus(); t.select(); m.textContent = "Texto seleccionado: cópialo con Ctrl+C o mantén presionado."; };
      try { navigator.clipboard.writeText(t.value).then(function () { m.textContent = "Copiado."; }, fallback); } catch (err) { fallback(); }
      return;
    }
    if (b.id === "load") {
      var msg = document.getElementById("imp-msg");
      try {
        var p = JSON.parse(document.getElementById("imp").value); if (!p || typeof p !== "object") throw 0;
        if (p.v === 2) { state = Object.assign(blank(), p.state || {}); setDB(p.mazos); saveDecks(); }
        else state = Object.assign(blank(), p);
        save(); render(); document.getElementById("imp-msg").textContent = "Respaldo cargado.";
      } catch (err) { msg.textContent = "Ese texto no es un respaldo válido. Copia el texto completo de Exportar."; msg.style.color = "var(--oxblood)"; }
      return;
    }
    if (b.id === "reset") {
      if (!armedReset) { armedReset = true; b.textContent = "Toca otra vez para confirmar"; setTimeout(function () { armedReset = false; if (b.isConnected) b.textContent = "Borrar todo mi progreso"; }, 4000); return; }
      armedReset = false; state = blank(); save(); render(); document.getElementById("imp-msg").textContent = "Progreso borrado.";
    }
  });
  app.addEventListener("change", function (e) {
    var t = e.target;
    if (!isAdmin) return;
    if (t.dataset.extra) { state.extra[t.dataset.extra] = t.checked; save(); render(true); return; }
    if (t.dataset.token) { var o = state.tokens[t.dataset.deck] = state.tokens[t.dataset.deck] || {}; o[t.dataset.token] = t.checked; save(); return; }
    if (t.dataset.note != null) { var l = state.notes[t.dataset.deck] || []; if (l[+t.dataset.note]) l[+t.dataset.note].done = t.checked; save(); render(true); return; }
    if (t.dataset.copies) { var v = Math.max(0, Math.min(9, parseInt(t.value, 10) || 0)); state.copies[t.dataset.copies] = v; save(); render(true); return; }
    if (t.id === "only-conf") { state.onlyConflicts = t.checked; save(); render(true); }
  });
  app.addEventListener("submit", function (e) {
    var f = e.target.closest("form.note-form"); if (!f || !isAdmin) return;
    e.preventDefault();
    var v = (f.elements.t.value || "").trim(); if (!v) return;
    (state.notes[f.dataset.deck] = state.notes[f.dataset.deck] || []).push({ t: v, done: false }); save(); render(true);
    var inp = document.getElementById("note-" + f.dataset.deck); if (inp) inp.focus();
  });
  window.addEventListener("hashchange", function () { render(); });
  authBar();
  render();
  if (hasFb) initFirebase();
})();
