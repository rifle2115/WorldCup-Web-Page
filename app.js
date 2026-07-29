/* =====================================================================
   FIFA WORLD CUP 26 — APPLICATION
   ===================================================================== */
(function () {
"use strict";

const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[c]));

/* ---------------------------------------------------------------
   FLAGS
   --------------------------------------------------------------- */
/* flagcdn only serves a fixed ladder of widths — 20/40/80/160/320/…
   Asking for anything else (w52, w132) returns a 404. */
const FLAG_W = { "f-sm":[40,80], "f-md":[80,160], "f-lg":[160,320], "f-xl":[160,320] };
function flag(code, cls = "f-sm") {
  const t = TEAMS[code]; if (!t) return "";
  const [w1, w2] = FLAG_W[cls] || FLAG_W["f-sm"];
  return `<img class="flag ${cls}" alt="${esc(t.n)}"
    src="https://flagcdn.com/w${w1}/${t.iso}.png"
    srcset="https://flagcdn.com/w${w2}/${t.iso}.png 2x">`;
}

/* ---------------------------------------------------------------
   STANDINGS — computed from the match results, never hand-typed
   --------------------------------------------------------------- */
function tableFor(group) {
  const rows = {};
  Object.keys(TEAMS).filter(c => TEAMS[c].g === group).forEach(c => {
    rows[c] = { code:c, p:0, w:0, d:0, l:0, gf:0, ga:0, pts:0 };
  });
  GROUP_MATCHES[group].forEach(([, h, hg, a, ag]) => {
    const H = rows[h], A = rows[a];
    H.p++; A.p++; H.gf += hg; H.ga += ag; A.gf += ag; A.ga += hg;
    if (hg > ag)      { H.w++; A.l++; H.pts += 3; }
    else if (hg < ag) { A.w++; H.l++; A.pts += 3; }
    else              { H.d++; A.d++; H.pts++; A.pts++; }
  });
  return Object.values(rows).sort(cmp);
}
const gd = r => r.gf - r.ga;
function cmp(a, b) {
  return b.pts - a.pts || gd(b) - gd(a) || b.gf - a.gf || a.code.localeCompare(b.code);
}

const GROUP_LETTERS = Object.keys(GROUP_MATCHES);
const TABLES = {};
GROUP_LETTERS.forEach(g => TABLES[g] = tableFor(g));

/* eight best third-placed teams */
const THIRDS = GROUP_LETTERS.map(g => Object.assign({ g }, TABLES[g][2])).sort(cmp);
const BEST_THIRDS = THIRDS.slice(0, 8).map(r => r.code);
const finishPos = code => TABLES[TEAMS[code].g].findIndex(r => r.code === code) + 1;
const qualified = code => finishPos(code) <= 2 || BEST_THIRDS.includes(code);

/* integrity check: the 32 knockout entrants must equal the computed qualifiers */
(function verify() {
  const inR32 = new Set();
  BRACKET.R32.forEach(m => { inR32.add(m[1]); inR32.add(m[3]); });
  const computed = new Set(Object.keys(TEAMS).filter(qualified));
  const missing = [...computed].filter(c => !inR32.has(c));
  const extra   = [...inR32].filter(c => !computed.has(c));
  if (missing.length || extra.length)
    console.warn("Bracket/standings mismatch →", { missing, extra });
})();

/* ---------------------------------------------------------------
   PLAYERS
   --------------------------------------------------------------- */
const OUTFIELD = ["PAC","SHO","PAS","DRI","DEF","PHY"];
const KEEPER   = ["DIV","HAN","KIC","REF","SPD","POS"];

/* GK, DF, MF, FW are the broad Wikipedia categories used when a player
   has no FC 26 entry; everything else is EA's own position label. */
const UNIT = { GK:"GK",
               CB:"DEF", LB:"DEF", RB:"DEF", LWB:"DEF", RWB:"DEF", DF:"DEF",
               CDM:"MID", CM:"MID", CAM:"MID", LM:"MID", RM:"MID", MF:"MID",
               LW:"FWD", RW:"FWD", CF:"FWD", ST:"FWD", FW:"FWD" };

/* EA's own item tiers, plus Lightning for the elite */
function tier(r) {
  if (r >= 85) return ["t-lightning", "LIGHTNING"];
  if (r >= 75) return ["t-gold",      "GOLD"];
  if (r >= 65) return ["t-silver",    "SILVER"];
  return          ["t-bronze",    "BRONZE"];
}

/* "Kylian Mbappé" → MBAPPÉ · "Son Heung-min" → SON · "Kevin De Bruyne" → DE BRUYNE
   Nobiliary particles stay attached; collisions are resolved per squad. */
const PARTICLES = new Set(["de","del","della","der","den","di","da","dos","das","do","van","von",
                           "la","le","el","al","ben","bin","mac","mc","ter","ten","af","av","san"]);
function surname(full) {
  const w = full.trim().split(/\s+/);
  if (w.length === 1) return w[0];
  if (w.length === 2 && /^[A-ZÀ-Ý][a-zà-ÿ]+-[a-zà-ÿ]+$/.test(w[1])) return w[0];   // Korean order
  const rest = w.slice(1);
  if (rest.length === 1) return rest[0];
  const i = rest.findIndex(x => PARTICLES.has(x.toLowerCase().replace(/\./g, "")));
  return i >= 0 ? rest.slice(i).join(" ") : rest[rest.length - 1];
}
/* [ name, position, overall, age, club, "PAC,SHO,PAS,DRI,DEF,PHY", estimated? ] */
function squadOf(code) {
  const raw = SQUADS[code] || [];
  const list = raw.map(p => ({
    full:p[0], pos:p[1], rating:p[2], age:p[3], club:p[4], code,
    attrs:String(p[5] || "").split(",").map(Number),
    est:!!p[6],
    wiki:WIKI[p[0]] || p[0],
    display:DISPLAY[p[0]] || surname(p[0])
  }));
  const seen = {};
  list.forEach(p => (seen[p.display] = (seen[p.display] || 0) + 1));
  list.forEach(p => {
    if (seen[p.display] > 1) {
      const w = p.full.split(/\s+/);
      p.display = w[0][0] + ". " + surname(p.full);
    }
  });
  const seen2 = {};
  list.forEach(p => (seen2[p.display] = (seen2[p.display] || 0) + 1));
  list.forEach(p => { if (seen2[p.display] > 1) p.display = p.full; });
  return list;
}
const teamOverall = code => {
  const s = squadOf(code).map(p => p.rating).sort((a, b) => b - a).slice(0, 11);
  return s.length ? Math.round(s.reduce((a, b) => a + b, 0) / s.length) : 0;
};

/* ---------------------------------------------------------------
   PORTRAITS — Wikipedia lookup, cached in localStorage
   --------------------------------------------------------------- */
const CACHE_KEY = "wc26.portraits.v3";
let portraits = {};
try { portraits = JSON.parse(localStorage.getItem(CACHE_KEY) || "{}"); } catch (e) {}
let saveTimer;
function persist() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(portraits)); } catch (e) {}
  }, 400);
}
/* One MediaWiki call resolves a whole squad. Requesting them one at a
   time gets the client rate-limited (HTTP 429) very quickly. */
async function fetchThumbs(titles) {
  const out = {};
  for (let i = 0; i < titles.length; i += 45) {
    const chunk = titles.slice(i, i + 45);
    const url = "https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1" +
                "&prop=pageimages&piprop=thumbnail&pithumbsize=400&titles=" +
                encodeURIComponent(chunk.join("|"));
    const res = await fetch(url);
    if (!res.ok) throw new Error("wiki " + res.status);
    const j = await res.json();
    const norm = {}; (j.query.normalized || []).forEach(n => norm[n.to] = n.from);
    const red  = {}; (j.query.redirects  || []).forEach(r => red[r.to] = norm[r.from] || r.from);
    chunk.forEach(t => out[t] = null);
    Object.values((j.query && j.query.pages) || {}).forEach(p => {
      const orig = red[p.title] || norm[p.title] || p.title;
      if (orig in out) out[orig] = p.thumbnail ? p.thumbnail.source : null;
    });
  }
  return out;
}

function paint(p, token) {
  const slot = document.getElementById("photo-" + p.uid);
  if (!slot) return;
  const url = portraits[p.wiki];
  if (!url) { slot.classList.remove("loading"); return; }
  const img = new Image();
  img.alt = p.full;
  img.onload  = () => { if (token === renderToken && slot.isConnected) {
                          slot.classList.remove("loading"); slot.replaceChildren(img); } };
  img.onerror = () => slot.classList.remove("loading");
  img.src = url;
}

async function hydratePortraits(players, token) {
  const need = [...new Set(players.filter(p => !(p.wiki in portraits)).map(p => p.wiki))];
  if (need.length) {
    try {
      Object.assign(portraits, await fetchThumbs(need));
      persist();
    } catch (e) {
      /* offline or throttled — keep silhouettes and leave the cache untouched
         so the next visit retries rather than caching a false negative */
      $$(".pc-photo.loading").forEach(el => el.classList.remove("loading"));
      return;
    }
  }
  if (token !== renderToken) return;
  players.forEach(p => paint(p, token));
}
let renderToken = 0;

const SILHOUETTE = `<svg class="pc-silhouette" viewBox="0 0 100 120" fill="currentColor" aria-hidden="true">
  <circle cx="50" cy="34" r="21"/>
  <path d="M50 60c-19 0-34 12-38 30-1 6-2 14-2 30h80c0-16-1-24-2-30-4-18-19-30-38-30Z"/></svg>`;

/* ---------------------------------------------------------------
   PLAYER CARD
   --------------------------------------------------------------- */
let uidSeq = 0;
function playerCard(p, i = 0) {
  const [cls, label] = tier(p.rating);
  const labels = p.pos === "GK" ? KEEPER : OUTFIELD;
  const a = p.attrs;
  p.uid = ++uidSeq;
  const st = k => `<div class="pc-st"><b>${a[k]}</b><span>${labels[k]}</span></div>`;
  const cached = portraits[p.wiki];
  const photo = cached
    ? `<img src="${esc(cached)}" alt="${esc(p.full)}">`
    : SILHOUETTE;
  return `
  <div class="pcard ${cls}${p.est ? " is-est" : ""}" style="animation-delay:${Math.min(i * 22, 380)}ms"
       data-player='${esc(JSON.stringify({ full:p.full, pos:p.pos, rating:p.rating, age:p.age, club:p.club, wiki:p.wiki, code:p.code, display:p.display, attrs:p.attrs, est:p.est }))}'>
    <div class="pc-frame">
      <div class="pc-body">
        <div class="pc-plate"></div>
        <div class="pc-gloss"></div>
        <div class="pc-head">
          <div class="pc-id">
            <div class="pc-rat">${p.rating}</div>
            <div class="pc-pos">${p.pos}</div>
            <div class="pc-rule"></div>
            ${flag(p.code, "f-sm")}
            <div class="pc-club">${esc(p.club)}</div>
          </div>
          <div class="pc-photo ${cached === undefined ? "loading" : ""}" id="photo-${p.uid}">${photo}</div>
        </div>
        <div class="pc-name">${esc(p.display)}</div>
        <div class="pc-stats">
          <div class="pc-col">${st(0)}${st(1)}${st(2)}</div>
          <div class="pc-div"></div>
          <div class="pc-col">${st(3)}${st(4)}${st(5)}</div>
        </div>
        <span class="pc-tier">${label}${p.est ? " · EST" : ""}</span>
        <div class="pc-sheen"></div>
      </div>
    </div>
  </div>`;
}

/* ---------------------------------------------------------------
   KNOCKOUT BRACKET
   --------------------------------------------------------------- */
const ROUND_META = {
  R32:["ROUND OF 32","28 JUN – 3 JUL"], R16:["ROUND OF 16","4 – 7 JUL"],
  QF: ["QUARTER-FINALS","9 – 11 JUL"],  SF: ["SEMI-FINALS","14 – 15 JUL"],
  F:  ["FINAL","19 JUL · NEW YORK"]
};
const ROUND_ORDER = ["R32","R16","QF","SF"];
let bracketFrom = "R16";

/* winner of a tie, respecting penalty shoot-outs */
function winnerOf(m) {
  const [, a, ag, b, bg, , , note] = m;
  if (ag !== bg) return ag > bg ? a : b;
  const p = note && note.match(/(\d+)\s*[–-]\s*(\d+)/);
  return p ? (+p[1] > +p[2] ? a : b) : null;
}

function shield(code, isWin, big) {
  const t = TEAMS[code];
  const w = big ? 320 : 160;
  return `<span class="shield ${isWin ? "win" : "lose"}" data-team="${code}" title="${esc(t.n)}">
    <img src="https://flagcdn.com/w${w}/${t.iso}.png" alt="${esc(t.n)}"></span>`;
}

function tieEl(m, big) {
  const [id, a, ag, b, bg, v, date, note] = m;
  const w = winnerOf(m);
  const ven = VENUES[v] || ["", ""];
  return `<div class="tie" id="${id}">
    <div class="tie-score">${ag}–${bg}${note ? `<small>${esc(note)}</small>` : ""}</div>
    <div class="tie-teams">${shield(a, w === a, big)}${shield(b, w === b, big)}</div>
    <div class="tie-meta">${esc(date)} · ${esc(ven[1])}</div>
  </div>`;
}

/* SVG of the FIFA World Cup trophy */
/* The trophy: globe cradled by two figures spiralling up from a
   malachite-banded base. Drawn from the real thing's proportions —
   Commons has no cleanly isolated photo that is free to use. */
const TROPHY = `
<svg viewBox="0 0 120 214" aria-hidden="true">
  <defs>
    <linearGradient id="tgA" x1=".1" y1="0" x2=".9" y2="1">
      <stop offset="0%" stop-color="#FFF6D2"/><stop offset="24%" stop-color="#F6CB5A"/>
      <stop offset="60%" stop-color="#D89E17"/><stop offset="100%" stop-color="#7E560C"/>
    </linearGradient>
    <linearGradient id="tgB" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#9A6D0E"/><stop offset="26%" stop-color="#FBE59B"/>
      <stop offset="52%" stop-color="#E3A81E"/><stop offset="100%" stop-color="#8A5E0B"/>
    </linearGradient>
    <linearGradient id="tgC" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#8A5E0B"/><stop offset="42%" stop-color="#E8B227"/>
      <stop offset="74%" stop-color="#FFF0B4"/><stop offset="100%" stop-color="#A2740F"/>
    </linearGradient>
    <radialGradient id="tgG" cx=".36" cy=".3" r=".8">
      <stop offset="0%" stop-color="#FFFBE6"/><stop offset="38%" stop-color="#F4C64C"/>
      <stop offset="100%" stop-color="#96690D"/>
    </radialGradient>
    <linearGradient id="tgM" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#0B5233"/><stop offset="35%" stop-color="#2E9E68"/>
      <stop offset="70%" stop-color="#10633C"/><stop offset="100%" stop-color="#063D25"/>
    </linearGradient>
  </defs>

  <!-- base: gold plinth with two malachite rings -->
  <ellipse cx="60" cy="209" rx="26" ry="4.5" fill="#7E560C" opacity=".55"/>
  <rect x="34" y="199" width="52" height="11" rx="2.5" fill="url(#tgA)"/>
  <rect x="36.5" y="188" width="47" height="11" fill="url(#tgM)"/>
  <rect x="36.5" y="184" width="47" height="4.5" fill="url(#tgA)"/>
  <rect x="38" y="173" width="44" height="11" fill="url(#tgM)"/>
  <rect x="40" y="166" width="40" height="7.5" rx="2" fill="url(#tgA)"/>

  <!-- the body: one continuous mass, narrow at the waist, flaring up
       into the two figures whose arms close around the globe -->
  <path fill="url(#tgB)" d="M54 166c-2-17-6-33-11-48-6-19-9-36-3-51 3-8 8-14 15-17l5 4c-6 4-10 10-11 18-2 12 2 24 5 37 4 16 7 36 6 57z"/>
  <path fill="url(#tgC)" d="M66 166c2-17 6-33 11-48 6-19 9-36 3-51-3-8-8-14-15-17l-5 4c6 4 10 10 11 18 2 12-2 24-5 37-4 16-7 36-6 57z"/>
  <!-- central spine where the two figures meet -->
  <path fill="url(#tgA)" d="M57 166c-1-20 0-40 3-58 3 18 4 38 3 58z" opacity=".9"/>
  <!-- shoulders lifting into the globe -->
  <path fill="url(#tgB)" d="M47 74c-3-11-2-22 4-31 2 7 6 13 11 17-6 3-11 8-15 14z"/>
  <path fill="url(#tgC)" d="M73 74c3-11 2-22-4-31-2 7-6 13-11 17 6 3 11 8 15 14z"/>

  <!-- globe -->
  <circle cx="60" cy="40" r="19" fill="url(#tgG)"/>
  <g fill="none" stroke="#7E560C" stroke-opacity=".32" stroke-width="1.1">
    <ellipse cx="60" cy="40" rx="19" ry="7"/>
    <ellipse cx="60" cy="40" rx="19" ry="14"/>
    <ellipse cx="60" cy="40" rx="8" ry="19"/>
    <circle cx="60" cy="40" r="19"/>
  </g>
  <!-- spiral striations down the body -->
  <g fill="none" stroke="#8A5E0B" stroke-opacity=".3" stroke-width="1" stroke-linecap="round">
    <path d="M52 154c-2-22-4-44-2-64 1-11 4-20 9-26"/>
    <path d="M68 154c2-22 4-44 2-64-1-11-4-20-9-26"/>
  </g>
</svg>`;

/* ---------------------------------------------------------------
   Optional trophy photo: drop an image at wc26/trophy.png (or .jpg /
   .webp). The white studio background is flood-filled away from the
   edges and the result auto-cropped, so it sits cleanly on the blue.
   If no file is present the drawn SVG above is used instead.
   --------------------------------------------------------------- */
/* opts.eatShadow — also flood through neutral grey of any brightness.
   Safe when the subject is fully saturated (the gold/green trophy), so
   its soft drop shadow is removed too. Must stay off for artwork that
   contains black or grey (a logo), which would otherwise be eaten. */
function keyOutBackground(img, opts) {
  opts = opts || {};
  const w = img.naturalWidth, h = img.naturalHeight;
  if (!w || !h) return null;
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const ctx = c.getContext("2d", { willReadFrequently:true });
  ctx.drawImage(img, 0, 0);
  let d;
  try { d = ctx.getImageData(0, 0, w, h); } catch (e) { return null; }  /* tainted */
  const a = d.data, n = w * h;
  const bright = k => (a[k * 4] + a[k * 4 + 1] + a[k * 4 + 2]) / 3;
  const sat = k => {
    const r = a[k*4], g = a[k*4+1], b = a[k*4+2];
    return Math.max(r, g, b) - Math.min(r, g, b);
  };
  const isBg = opts.eatShadow
    ? k => sat(k) <= 26 && bright(k) >= 55
    : k => a[k*4] > 225 && a[k*4+1] > 225 && a[k*4+2] > 225;

  /* flood fill the background inward from the border so white
     highlights on the trophy itself are never punched through */
  const seen = new Uint8Array(n), q = [];
  const push = (x, y) => { const k = y * w + x; if (!seen[k] && isBg(k)) { seen[k] = 1; q.push(k); } };
  for (let x = 0; x < w; x++) { push(x, 0); push(x, h - 1); }
  for (let y = 0; y < h; y++) { push(0, y); push(w - 1, y); }
  for (let i = 0; i < q.length; i++) {
    const k = q[i], x = k % w, y = (k / w) | 0;
    if (x > 0) push(x - 1, y);
    if (x < w - 1) push(x + 1, y);
    if (y > 0) push(x, y - 1);
    if (y < h - 1) push(x, y + 1);
  }

  let minX = w, minY = h, maxX = 0, maxY = 0, kept = 0;
  for (let k = 0; k < n; k++) {
    if (seen[k]) { a[k * 4 + 3] = 0; continue; }
    kept++;
    const x = k % w, y = (k / w) | 0;
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
    /* soften the halo left by anti-aliased edge pixels */
    const b = bright(k), s = sat(k);
    const edge = (x > 0 && seen[k - 1]) || (x < w - 1 && seen[k + 1]) ||
                 (y > 0 && seen[k - w]) || (y < h - 1 && seen[k + w]);
    if (!edge) continue;
    if (opts.eatShadow) {
      /* fade out whatever neutral shadow the flood stopped against */
      if (s <= 40) a[k * 4 + 3] = Math.round(255 * Math.min(1, Math.max(0, (s - 12) / 28)));
    } else if (b > 212) {
      a[k * 4 + 3] = Math.round(255 * Math.max(0, (255 - b) / 43));
    }
  }
  /* opts.invertNeutral — flip only the black/white parts so dark artwork
     reads on a dark background. Saturated colour (the gold trophy in the
     emblem) is left exactly as it is. */
  if (opts.invertNeutral) {
    for (let k = 0; k < n; k++) {
      if (!a[k * 4 + 3]) continue;
      if (sat(k) > 34) continue;
      a[k * 4]     = 255 - a[k * 4];
      a[k * 4 + 1] = 255 - a[k * 4 + 1];
      a[k * 4 + 2] = 255 - a[k * 4 + 2];
    }
  }

  if (!kept) return null;
  ctx.putImageData(d, 0, 0);

  const pad = 2;
  minX = Math.max(0, minX - pad); minY = Math.max(0, minY - pad);
  maxX = Math.min(w - 1, maxX + pad); maxY = Math.min(h - 1, maxY + pad);
  const cw = maxX - minX + 1, ch = maxY - minY + 1;
  const out = document.createElement("canvas");
  out.width = cw; out.height = ch;
  out.getContext("2d").drawImage(c, minX, minY, cw, ch, 0, 0, cw, ch);
  return out.toDataURL("image/png");
}

const TROPHY_KEY = "wc26.trophy.v1";
let trophyURL = null;
try { trophyURL = localStorage.getItem(TROPHY_KEY) || null; } catch (e) {}

function mountTrophy() {
  const wrap = $(".trophy-wrap");
  if (!wrap) return;
  if (trophyURL) {
    const old = wrap.querySelector("svg, .trophy-photo");
    if (old) old.replaceWith(trophyImg()); else wrap.appendChild(trophyImg());
    wrap.classList.add("has-photo");
    return;
  }
  const names = ["trophy.png", "trophy.jpg", "trophy.jpeg", "trophy.webp"];
  let i = 0;
  const attempt = () => {
    if (i >= names.length) return;                      /* keep the SVG */
    const img = new Image();
    img.onload = () => {
      const url = keyOutBackground(img, { eatShadow:true });
      if (url) { trophyURL = url; mountTrophy(); } else { i++; attempt(); }
    };
    img.onerror = () => { i++; attempt(); };
    img.src = names[i];
  };
  attempt();
}

/* Brand mark: swap the drawn trophy glyph for wc26/logo.* if present.
   Conservative keying — the emblem contains solid black. */
function mountLogo() {
  const brand = $(".brand");
  if (!brand || brand.dataset.logo) return;
  const names = ["logo.png", "logo.jpg", "logo.jpeg", "logo.webp", "logo.svg"];
  let i = 0;
  const attempt = () => {
    if (i >= names.length) return;
    const img = new Image();
    img.onload = () => {
      const url = names[i].endsWith(".svg") ? names[i] : keyOutBackground(img);
      if (!url) { i++; attempt(); return; }
      const el = new Image();
      el.src = url;
      el.alt = "World Cup 26";
      el.className = "brand-logo";
      brand.querySelector("svg, .brand-logo")?.replaceWith(el);
      brand.dataset.logo = "1";
    };
    img.onerror = () => { i++; attempt(); };
    img.src = names[i];
  };
  attempt();
}
function trophyImg() {
  const el = new Image();
  el.src = trophyURL;
  el.alt = "FIFA World Cup trophy";
  el.className = "trophy-photo";
  el.title = "Drop or paste another image to replace · double-click to reset";
  el.addEventListener("dblclick", () => {
    trophyURL = null;
    try { localStorage.removeItem(TROPHY_KEY); } catch (e) {}
    renderBracket();
  });
  return el;
}

/* Drop or paste a trophy photo anywhere on the page: the white studio
   background is keyed out, the result cropped, and it is remembered. */
function acceptTrophyImage(file) {
  if (!file || !/^image\//.test(file.type)) return;
  const fr = new FileReader();
  fr.onload = () => {
    const img = new Image();
    img.onload = () => {
      const url = keyOutBackground(img);          /* data URLs never taint */
      if (!url) return flash("Could not read that image");
      trophyURL = url;
      try { localStorage.setItem(TROPHY_KEY, url); }
      catch (e) { flash("Image applied (too large to remember)"); }
      mountTrophy();
      flash("Trophy image applied");
    };
    img.onerror = () => flash("Could not read that image");
    img.src = fr.result;
  };
  fr.readAsDataURL(file);
}
function flash(msg) {
  let t = $("#flash");
  if (!t) { t = document.createElement("div"); t.id = "flash"; document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(flash._t);
  flash._t = setTimeout(() => t.classList.remove("show"), 2600);
}
document.addEventListener("dragover", e => { e.preventDefault(); document.body.classList.add("dropping"); });
document.addEventListener("dragleave", e => { if (!e.relatedTarget) document.body.classList.remove("dropping"); });
document.addEventListener("drop", e => {
  e.preventDefault();
  document.body.classList.remove("dropping");
  acceptTrophyImage(e.dataTransfer && e.dataTransfer.files[0]);
});
document.addEventListener("paste", e => {
  const items = [...((e.clipboardData && e.clipboardData.items) || [])];
  const it = items.find(i => i.type && i.type.startsWith("image/"));
  if (it) acceptTrophyImage(it.getAsFile());
});

function renderBracket() {
  const rounds = ROUND_ORDER.slice(ROUND_ORDER.indexOf(bracketFrom));
  const half = (k, side) => {
    const all = BRACKET[k], n = all.length / 2;
    return side === "left" ? all.slice(0, n) : all.slice(n);
  };
  const colHTML = (k, side) => `
    <div class="col" data-round="${k}">
      <div class="col-head">
        <div class="col-title">${ROUND_META[k][0]}</div>
        <div class="col-sub">${ROUND_META[k][1]}</div>
      </div>
      <div class="col-ties">${half(k, side).map(m => tieEl(m)).join("")}</div>
    </div>`;

  const f = BRACKET.F[0], tp = BRACKET.TP[0];
  const fw = winnerOf(f);
  const centre = `
    <div class="centre">
      <div class="final-title">FINAL</div>
      <div class="final-date">${esc(f[6])} · ${esc((VENUES[f[5]] || [""])[1])}</div>
      <div class="final-score">${f[2]}–${f[4]}</div>
      ${f[7] ? `<div class="final-note">${esc(f[7])}</div>` : ""}
      <div class="final-teams">${shield(f[1], fw === f[1], true)}${shield(f[3], fw === f[3], true)}</div>
      <div class="trophy-wrap">
        <div class="trophy-rays"></div>
        <div class="trophy-glow"></div>
        ${TROPHY}
      </div>
      <div class="champ-name">${esc(TEAMS[CHAMPION].n.toUpperCase())}</div>
      <div class="champ-label">WORLD CHAMPIONS</div>
      <button class="champ-btn" data-team="${CHAMPION}">VIEW SQUAD</button>
      <div class="third">
        <div class="third-label">THIRD PLACE</div>
        ${tieEl(tp)}
      </div>
    </div>`;

  $("#bracket").innerHTML =
    `<div class="side left">${rounds.map(k => colHTML(k, "left")).join("")}</div>` +
    centre +
    `<div class="side right">${rounds.map(k => colHTML(k, "right")).join("")}</div>`;
  mountTrophy();
  requestAnimationFrame(drawLinks);
}

/* connectors: left half flows inward to the right, right half mirrors it */
function drawLinks() {
  const wrap = $("#bracket");
  if (!wrap || !wrap.children.length) return;
  $("#bracketLinks")?.remove();
  if (window.matchMedia("(max-width:900px)").matches) return;

  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.id = "bracketLinks";
  Object.assign(svg.style, { position:"absolute", left:0, top:0, width:wrap.scrollWidth + "px",
    height:wrap.scrollHeight + "px", pointerEvents:"none", zIndex:0, overflow:"visible" });
  const base = wrap.getBoundingClientRect();
  const box = el => {
    const b = el.getBoundingClientRect();
    return { l:b.left - base.left, r:b.right - base.left, y:b.top - base.top + b.height / 2 };
  };
  const line = (ax, ay, bx, by) => {
    const mid = (ax + bx) / 2;
    const p = document.createElementNS(NS, "path");
    p.setAttribute("d", `M${ax} ${ay} H${mid} V${by} H${bx}`);
    p.setAttribute("fill", "none");
    p.setAttribute("stroke", "rgba(255,255,255,.28)");
    p.setAttribute("stroke-width", "1");
    svg.appendChild(p);
  };

  ["left", "right"].forEach(name => {
    const side = $(".side." + name, wrap);
    if (!side) return;
    const cols = $$(".col", side);
    for (let c = 0; c < cols.length - 1; c++) {
      const from = $$(".tie", cols[c]).map(box), to = $$(".tie", cols[c + 1]).map(box);
      from.forEach((a, i) => {
        const b = to[Math.floor(i / 2)];
        if (!b) return;
        name === "left" ? line(a.r, a.y, b.l, b.y) : line(a.l, a.y, b.r, b.y);
      });
    }
    /* last round into the final */
    const finalTeams = $(".final-teams");
    const last = $$(".tie", cols[cols.length - 1]).map(box)[0];
    if (finalTeams && last) {
      const f = box(finalTeams);
      name === "left" ? line(last.r, last.y, f.l, f.y) : line(last.l, last.y, f.r, f.y);
    }
  });
  wrap.appendChild(svg);
}

function renderAwards() {
  $("#awards").innerHTML = AWARDS.map(a => `
    <div class="award" data-team="${a.c}">
      <div class="at">${esc(a.t.toUpperCase())}</div>
      <div class="ap">${esc(a.p)}</div>
      <div class="ad">${flag(a.c)}<span>${esc(TEAMS[a.c].n)} · ${esc(a.d)}</span></div>
    </div>`).join("");
}

/* ---------------------------------------------------------------
   GROUPS
   --------------------------------------------------------------- */
function renderGroups() {
  $("#groupsGrid").innerHTML = GROUP_LETTERS.map(g => {
    const rows = TABLES[g].map((r, i) => {
      const pos = i + 1;
      const through = pos <= 2 || BEST_THIRDS.includes(r.code);
      return `<tr class="p${pos} ${through ? "" : "out"}">
        <td class="team"><span class="tcell" data-team="${r.code}">
          <i class="rank"></i>${flag(r.code)}<span class="tn">${esc(TEAMS[r.code].n)}</span></span></td>
        <td>${r.p}</td><td>${r.w}</td><td>${r.d}</td><td>${r.l}</td>
        <td>${r.gf}:${r.ga}</td><td>${gd(r) > 0 ? "+" + gd(r) : gd(r)}</td><td>${r.pts}</td>
      </tr>`;
    }).join("");

    const fixtures = [1, 2, 3].map(md => {
      const day = GROUP_MATCHES[g].filter(m => m[0] === md);
      const dates = [...new Set(day.map(m => m[6]))].join(" / ");
      return `
      <div class="md-label">MATCHDAY ${md} · ${esc(dates)}</div>
      ${day.map(([, h, hg, a, ag, v]) => `
        <div class="fx" title="${esc((VENUES[v] || [""])[0])}">
          <span class="side2 a" data-team="${h}"><span class="${hg >= ag ? "w" : "l"}">${esc(TEAMS[h].n)}</span>${flag(h)}</span>
          <span class="sc">${hg} – ${ag}</span>
          <span class="side2 b" data-team="${a}">${flag(a)}<span class="${ag >= hg ? "w" : "l"}">${esc(TEAMS[a].n)}</span></span>
        </div>`).join("")}`;
    }).join("");

    return `<div class="group-card" data-group="${g}">
      <div class="gc-head">
        <div class="gc-letter">${g}</div>
        <div class="gc-title">GROUP ${g}</div>
        <div class="gc-tabs">
          <button class="on" data-gview="table">TABLE</button>
          <button data-gview="fixtures">RESULTS</button>
        </div>
      </div>
      <table class="gt">
        <thead><tr><th>TEAM</th><th>P</th><th>W</th><th>D</th><th>L</th><th>GOALS</th><th>GD</th><th>PTS</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <div class="gc-fixtures">${fixtures}</div>
    </div>`;
  }).join("");
}

/* ---------------------------------------------------------------
   TEAMS
   --------------------------------------------------------------- */
const CONFS = ["ALL","UEFA","CONMEBOL","CAF","AFC","CONCACAF","OFC"];
let confFilter = "ALL";

function outcomeOf(code) {
  if (code === CHAMPION) return "Champions";
  if (BRACKET.F[0].includes(code)) return "Runners-up";
  const tp = BRACKET.TP[0];
  if (tp.includes(code)) return (tp[2] > tp[4] ? tp[1] : tp[3]) === code ? "Third place" : "Fourth place";
  for (const k of ["SF","QF","R16","R32"]) {
    const m = BRACKET[k].find(x => x[1] === code || x[3] === code);
    if (m) return "Eliminated · " + ROUND_META[k][0].toLowerCase().replace("round of", "round of");
  }
  return "Group stage";
}
function renderFilters() {
  $("#confFilters").innerHTML = CONFS.map(c => {
    const n = c === "ALL" ? 48 : Object.values(TEAMS).filter(t => t.cf === c).length;
    return `<button class="chip ${c === confFilter ? "on" : ""}" data-conf="${c}">${c} <span style="opacity:.55">${n}</span></button>`;
  }).join("");
}
function renderTeams() {
  const list = Object.keys(TEAMS)
    .filter(c => confFilter === "ALL" || TEAMS[c].cf === confFilter)
    .sort((a, b) => teamOverall(b) - teamOverall(a));
  $("#teamsGrid").innerHTML = list.map(code => {
    const t = TEAMS[code];
    return `<div class="team-tile" data-team="${code}">
      <span class="tt-accent" style="background:${t.c1}"></span>
      ${code === CHAMPION ? `<span class="tt-tag">CHAMPIONS</span>` : ""}
      <div class="tt-row">
        ${flag(code, "f-md")}
        <div style="min-width:0">
          <div class="tt-name">${esc(t.n)}</div>
          <div class="tt-sub">GROUP ${t.g} · ${t.cf}</div>
        </div>
        <div class="tt-ovr"><b>${teamOverall(code)}</b><span>OVR</span></div>
      </div>
      <div class="tt-result">${esc(outcomeOf(code))}</div>
    </div>`;
  }).join("");
}

/* ---------------------------------------------------------------
   TEAM MODAL
   --------------------------------------------------------------- */
let modalTeam = null, unitFilter = "ALL", sortBy = "rating";

function runOf(code) {
  const out = [];
  const g = TEAMS[code].g;
  GROUP_MATCHES[g].forEach(([md, h, hg, a, ag]) => {
    if (h !== code && a !== code) return;
    const home = h === code, own = home ? hg : ag, opp = home ? ag : hg;
    out.push({ round:"MATCHDAY " + md, vs:home ? a : h, own, opp,
               res:own > opp ? "w" : own < opp ? "l" : "d" });
  });
  ["R32","R16","QF","SF","TP","F"].forEach(k => {
    (BRACKET[k] || []).forEach(m => {
      const [, h, hg, a, ag] = m;
      if (h !== code && a !== code) return;
      const home = h === code, own = home ? hg : ag, opp = home ? ag : hg;
      const label = k === "TP" ? "THIRD PLACE" : ROUND_META[k][0];
      out.push({ round:label, vs:home ? a : h, own, opp, res:own > opp ? "w" : "l" });
    });
  });
  return out;
}

function openTeam(code) {
  modalTeam = code; unitFilter = "ALL"; sortBy = "rating";
  const t = TEAMS[code], sq = squadOf(code);
  if (!sq.length) { console.error("No squad data for " + code); return; }
  const row = TABLES[t.g].find(r => r.code === code);
  const pos = finishPos(code);
  const ord = ["1st","2nd","3rd","4th"][pos - 1];
  const best = sq.slice().sort((a, b) => b.rating - a.rating)[0];
  const avgAge = (sq.reduce((s, p) => s + p.age, 0) / sq.length).toFixed(1);

  const run = runOf(code).map(r => `
    <div class="run-item ${r.res}">
      <div class="run-r">${esc(r.round)}</div>
      <div class="run-m">${flag(r.vs)}<span>${esc(TEAMS[r.vs].n)}</span></div>
      <div class="run-s">${r.own} – ${r.opp}</div>
    </div>`).join("");

  $("#modalInner").innerHTML = `
    <div class="team-hero" style="--tc1:${t.c1}">
      <div class="hero-tint"></div>
      <div class="hero-in">
        ${flag(code, "f-xl")}
        <div class="hero-name">
          <h2>${esc(t.n)}</h2>
          <div class="hero-meta">
            <span class="pill">GROUP ${t.g} · ${ord}</span>
            <span class="pill">${t.cf}</span>
            <span class="pill">FIFA RANK ${t.r}</span>
            <span class="pill${code === CHAMPION ? " gold" : ""}">${esc(outcomeOf(code).toUpperCase())}</span>
          </div>
        </div>
        <div class="hero-stats">
          <div class="hs"><b>${teamOverall(code)}</b><span>SQUAD OVR</span></div>
          <div class="hs"><b>${best.rating}</b><span>TOP RATED</span></div>
          <div class="hs"><b>${avgAge}</b><span>AVG AGE</span></div>
          <div class="hs"><b>${row.pts}</b><span>GROUP PTS</span></div>
        </div>
      </div>
    </div>
    <div class="run-strip">${run}</div>
    <div class="squad-wrap">
      <div class="squad-head">
        <div>
          <h3>SQUAD</h3>
          <p>${esc(best.full)} — ${best.rating} rated ${best.pos}, ${esc(best.club)}</p>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <div class="seg" id="unitSeg">
            ${["ALL","GK","DEF","MID","FWD"].map(u =>
              `<button class="${u === "ALL" ? "on" : ""}" data-unit="${u}">${u}</button>`).join("")}
          </div>
          <div class="seg" id="sortSeg">
            <button class="on" data-sort="rating">RATING</button>
            <button data-sort="age">AGE</button>
          </div>
        </div>
      </div>
      <div class="cards-grid" id="cardsGrid"></div>
    </div>`;

  renderCards();
  $("#modalRoot").classList.add("open");
  $("#modalRoot").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function renderCards() {
  const token = ++renderToken;
  const sq = squadOf(modalTeam)
    .filter(p => unitFilter === "ALL" || UNIT[p.pos] === unitFilter)
    .sort((a, b) => sortBy === "age" ? a.age - b.age || b.rating - a.rating : b.rating - a.rating);
  $("#cardsGrid").innerHTML = sq.map((p, i) => playerCard(p, i)).join("");
  hydratePortraits(sq.filter(p => !(p.wiki in portraits)), token);
}

function closeTeam() {
  renderToken++;
  $("#modalRoot").classList.remove("open");
  $("#modalRoot").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

/* ---------------------------------------------------------------
   ZOOM
   --------------------------------------------------------------- */
function openZoom(el) {
  const p = JSON.parse(el.dataset.player);
  $("#cardZoomInner").innerHTML = playerCard(p);
  $("#cardZoom").classList.add("open");
  if (!(p.wiki in portraits)) hydratePortraits([p], renderToken);
}
function closeZoom() { $("#cardZoom").classList.remove("open"); }

/* subtle tilt */
document.addEventListener("mousemove", e => {
  const card = e.target.closest(".pcard");
  $$(".pcard[data-tilt]").forEach(c => {
    if (c !== card) { c.style.transform = ""; c.removeAttribute("data-tilt"); }
  });
  if (!card || card.closest("#cardZoom")) return;
  const b = card.getBoundingClientRect();
  const x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
  card.setAttribute("data-tilt", "");
  card.style.transform = `perspective(760px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateY(-4px) scale(1.03)`;
});

/* ---------------------------------------------------------------
   SEARCH
   --------------------------------------------------------------- */
const INDEX = [];
Object.keys(TEAMS).forEach(code => {
  INDEX.push({ kind:0, label:TEAMS[code].n, meta:`${TEAMS[code].cf} · Group ${TEAMS[code].g}`,
               code, rating:teamOverall(code) });
  squadOf(code).forEach(p => INDEX.push({
    kind:1, label:p.full, meta:`${p.pos} · ${p.club} · ${TEAMS[code].n}`, code, rating:p.rating }));
});
function runSearch(q) {
  const box = $("#searchResults");
  q = q.trim().toLowerCase();
  if (q.length < 2) { box.classList.remove("open"); return; }
  const hits = INDEX.filter(x => x.label.toLowerCase().includes(q))
                    .sort((a, b) => a.kind - b.kind || b.rating - a.rating).slice(0, 12);
  box.innerHTML = hits.length ? hits.map(h => `
    <div class="sr-item" data-team="${h.code}">${flag(h.code)}
      <div style="min-width:0"><div class="sr-name">${esc(h.label)}</div><div class="sr-meta">${esc(h.meta)}</div></div>
      <div class="sr-rating">${h.rating}</div></div>`).join("")
    : `<div class="sr-empty">No match</div>`;
  box.classList.add("open");
}

/* ---------------------------------------------------------------
   NAV + EVENTS
   --------------------------------------------------------------- */
function go(view) {
  $$(".view").forEach(v => v.classList.toggle("active", v.id === "view-" + view));
  $$(".tab").forEach(t => t.classList.toggle("active", t.dataset.view === view));
  window.scrollTo({ top:0 });
  if (view === "knockout") requestAnimationFrame(drawLinks);
}

document.addEventListener("click", e => {
  const tab = e.target.closest(".tab");
  if (tab) return go(tab.dataset.view);

  if (e.target.closest("#cardZoom .pcard")) return closeZoom();
  const card = e.target.closest(".pcard");
  if (card) return openZoom(card);

  const from = e.target.closest("[data-from]");
  if (from) {
    bracketFrom = from.dataset.from;
    $$("#roundSeg button").forEach(b => b.classList.toggle("on", b === from));
    return renderBracket();
  }
  const gv = e.target.closest("[data-gview]");
  if (gv) {
    const cardEl = gv.closest(".group-card");
    cardEl.classList.toggle("show-fx", gv.dataset.gview === "fixtures");
    $$("[data-gview]", cardEl).forEach(b => b.classList.toggle("on", b === gv));
    return;
  }
  const conf = e.target.closest("[data-conf]");
  if (conf) { confFilter = conf.dataset.conf; renderFilters(); renderTeams(); return; }

  const unit = e.target.closest("[data-unit]");
  if (unit) {
    unitFilter = unit.dataset.unit;
    $$("#unitSeg button").forEach(b => b.classList.toggle("on", b === unit));
    return renderCards();
  }
  const sort = e.target.closest("[data-sort]");
  if (sort) {
    sortBy = sort.dataset.sort;
    $$("#sortSeg button").forEach(b => b.classList.toggle("on", b === sort));
    return renderCards();
  }
  const team = e.target.closest("[data-team]");
  if (team) { $("#searchResults").classList.remove("open"); return openTeam(team.dataset.team); }

  if (!e.target.closest(".search-wrap")) $("#searchResults").classList.remove("open");
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    if ($("#cardZoom").classList.contains("open")) return closeZoom();
    if ($("#modalRoot").classList.contains("open")) return closeTeam();
    $("#searchResults").classList.remove("open");
  }
  if (e.key === "/" && document.activeElement !== $("#globalSearch")) {
    e.preventDefault(); $("#globalSearch").focus();
  }
});

$("#globalSearch").addEventListener("input", e => runSearch(e.target.value));
window.addEventListener("resize", () => { clearTimeout(window.__rz); window.__rz = setTimeout(drawLinks, 150); });

/* ---------------------------------------------------------------
   BOOT
   --------------------------------------------------------------- */
mountLogo();
renderBracket();
renderAwards();
renderGroups();
renderFilters();
renderTeams();

window.App = { go, openTeam, closeTeam, closeZoom,
               _debug:{ TABLES, BEST_THIRDS, squadOf, teamOverall, portraits, keyOutBackground, mountTrophy } };
})();
