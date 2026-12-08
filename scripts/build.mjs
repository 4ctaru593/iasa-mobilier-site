// Génère toutes les pages HTML du site à partir de data/*.json.
// Usage : node scripts/build.mjs   (aucune dépendance)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const J = (f) => JSON.parse(fs.readFileSync(path.join(R, "data", f), "utf8"));
const SITE = J("site.json");
const COLS = J("collections.json");
const PH = J("photos.json");
const UNIV = J("univers.json");
const SECT = J("secteurs.json");
const MAT = J("materiaux.json");
const BY = Object.fromEntries(COLS.map((c) => [c.slug, c]));
const UBY = Object.fromEntries(UNIV.map((u) => [u.cle, u]));
const VERSION = Date.now().toString(36);
const pages = [];

// ---------- utilitaires ----------
const esc = (s = "") => String(s).replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[m]);
const abs = (p) => SITE.SITE_URL.replace(/\/$/, "") + p;
const wa = (text) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
function write(rel, html) {
  const f = path.join(R, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
}
function dims(w, h, max) {
  const k = Math.min(1, max / Math.max(w, h));
  return [Math.round(w * k), Math.round(h * k)];
}
function photo(slug, n) {
  const p = PH.photos[slug].find((x) => x.n === n) || PH.photos[slug][0];
  const [bw, bh] = dims(p.w, p.h, 1500);
  const [sw, sh] = dims(p.w, p.h, 720);
  return { n: p.n, big: `/img/c/${slug}-${p.n}.webp`, small: `/img/c/${slug}-${p.n}-s.webp`, bw, bh, sw, sh };
}
function img(slug, n, alt, { sizes = "(max-width:760px) 100vw, 50vw", cls = "", eager = false, small = false } = {}) {
  const p = photo(slug, n);
  const src = small ? p.small : p.big;
  const [w, h] = small ? [p.sw, p.sh] : [p.bw, p.bh];
  return `<img src="${src}" srcset="${p.small} ${p.sw}w, ${p.big} ${p.bw}w" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${cls ? ` class="${cls}"` : ""} ${eager ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"'}>`;
}
const cover = (c) => c.cover || 1;
const second = (c) => {
  const list = PH.photos[c.slug];
  const alt = list.find((p) => p.n !== cover(c));
  return alt ? alt.n : cover(c);
};
const nphotos = (c) => PH.photos[c.slug].length;
const hasCut = (s) => PH.cuts.includes(s);
const sectorsFor = (slug) => SECT.filter((s) => s.collections.includes(slug));
const TOTAL_PHOTOS = Object.values(PH.photos).reduce((a, b) => a + b.length, 0);

const I = {
  wa: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
};

// ---------- gabarit ----------
function head({ title, desc, url, og, jsonld = [], noindex = false, preload = "" }) {
  const ogImg = abs(og || "/assets/img/og-defaut.png");
  const robots = !SITE.SITE_LIVE || noindex ? `<meta name="robots" content="noindex, nofollow">` : "";
  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${robots}
<link rel="canonical" href="${abs(url)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="fr_FR">
<meta property="og:site_name" content="${esc(SITE.nom)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${abs(url)}">
<meta property="og:image" content="${ogImg}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#161514">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/assets/img/favicon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/archivo-var.woff2" as="font" type="font/woff2" crossorigin>
${preload}
<link rel="stylesheet" href="/assets/css/site.css?v=${VERSION}">
${jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join("\n")}
<script>document.documentElement.classList.add("js")</script>
<!-- Vercel Web Analytics : désactivé. Pour l'activer (après accord) : <script defer src="/_vercel/insights/script.js"></script> -->
</head>`;
}

function header(active) {
  const mega = UNIV.map((u) => `<li><a href="/univers/${u.cle}/"><img src="/img/c/sec-${u.cle}-s.webp" alt="" width="74" height="46" loading="lazy"><span><b>${esc(u.nom)}</b><small>${COLS.filter((c) => c.univers === u.cle).length} collections</small></span></a></li>`).join("");
  const sect = SECT.map((s) => `<li><a href="/secteurs/${s.cle}/"><span><b>${esc(s.nom)}</b></span></a></li>`).join("");
  const cur = (k) => (active === k ? ' aria-current="page"' : "");
  return `<a class="skip" href="#contenu">Aller au contenu</a>
<header class="top">
 <div class="wrap">
  <a class="logo" href="/" aria-label="IASA Mobilier, accueil"><img src="/assets/img/iasa-mobilier-mot.svg" alt="IASA Mobilier" width="108" height="45"></a>
  <nav aria-label="Navigation principale" style="display:contents">
  <ul class="nav" id="nav">
   <li class="has-mega"><button class="navbtn" aria-expanded="false" aria-controls="mega-col">Collections</button>
    <ul class="mega" id="mega-col">${mega}<li class="all" style="grid-column:1/-1"><a class="all" href="/collections/"${cur("collections")}>Voir les ${COLS.length} collections →</a></li></ul></li>
   <li class="has-mega"><button class="navbtn" aria-expanded="false" aria-controls="mega-sec">Secteurs</button>
    <ul class="mega" id="mega-sec" style="grid-template-columns:repeat(2,1fr);width:min(520px,80vw);left:-60px">${sect}</ul></li>
   <li><a href="/services/"${cur("services")}>Services</a></li>
   <li><a href="/materiaux/"${cur("materiaux")}>Matériaux</a></li>
   <li><a href="/cabines-insonorisees/"${cur("cabines")}>Cabines</a></li>
   <li><a href="/simulateur/"${cur("simulateur")}>Simulateur</a></li>
  </ul>
  </nav>
  <div class="top-actions">
   <button class="btn ghost sm selbtn" type="button" data-open-drawer aria-haspopup="dialog"><span class="lbl">Ma demande</span><span class="sr">, articles :</span><span class="count" data-sel-count data-n="0"></span><svg class="ico-m" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h10"/></svg></button>
   <a class="btn or sm hide-m" href="/demande/">Demander une étude</a>
   <button class="burger" type="button" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="nav"><span></span></button>
  </div>
 </div>
</header>`;
}

function footer() {
  return `<footer class="foot">
 <div class="wrap">
  <div class="cols">
   <div>
    <img class="logo" src="/assets/img/iasa-mobilier-horizontal-negatif.svg" alt="IASA Mobilier" width="130" height="68" loading="lazy">
    <p>${esc(SITE.positionnement)}.<br>${esc(SITE.statut)}.</p>
   </div>
   <div><h2>Collections</h2><ul>${UNIV.map((u) => `<li><a href="/univers/${u.cle}/">${esc(u.nom)}</a></li>`).join("")}</ul></div>
   <div><h2>Secteurs</h2><ul>${SECT.map((s) => `<li><a href="/secteurs/${s.cle}/">${esc(s.nom)}</a></li>`).join("")}</ul></div>
   <div><h2>Nous joindre</h2><ul>
    <li><a href="${wa("Bonjour IASA, j'ai un projet d'aménagement.")}" rel="noopener">WhatsApp ${esc(SITE.telephone)}</a></li>
    <li><a href="tel:${SITE.telephone.replace(/\s/g, "")}">${esc(SITE.telephone)}</a></li>
    <li><a href="mailto:${SITE.email}">${esc(SITE.email)}</a></li>
    <li>${esc(SITE.adresse)}</li>
    <li><a href="/demande/">Demander une étude</a></li>
    <li><a href="/services/">Nos services</a></li>
   </ul></div>
  </div>
  <div class="legal">
   <span>© ${new Date().getFullYear()} ${esc(SITE.raison_sociale)} · <a href="/mentions-legales/">Mentions légales</a></span>
   <span>${esc(SITE.mention_actiu)}</span>
  </div>
 </div>
</footer>
<a class="wa-float" href="${wa("Bonjour IASA, j'ai une question sur votre mobilier.")}" rel="noopener" aria-label="Écrire sur WhatsApp">${I.wa}</a>
<div class="drawer" id="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-t" hidden>
 <div class="scrim" data-close-drawer></div>
 <div class="panel">
  <header><h2 id="drawer-t" class="h">Ma demande</h2><button class="x" type="button" data-close-drawer aria-label="Fermer">×</button></header>
  <ul class="items" data-sel-list></ul>
  <footer>
   <a class="btn or" href="/demande/">Recevoir l'étude pour cette sélection</a>
   <a class="btn wa" data-sel-wa href="${wa("Bonjour IASA")}" rel="noopener">${I.wa} Envoyer sur WhatsApp</a>
  </footer>
 </div>
</div>
<div class="toast" role="status" aria-live="polite" data-toast></div>
<script type="application/json" id="site-data">${JSON.stringify({ wa: SITE.whatsapp, email: SITE.email, endpoint: SITE.form_endpoint })}</script>
<script type="module" src="/assets/js/site.js"></script>`;
}

function page({ url, title, desc, body, active, og, jsonld, scripts = "", noindex = false, file, preload }) {
  const html = `${head({ title, desc, url, og, jsonld, noindex, preload })}
<body>
${header(active)}
<main id="contenu">
${body}
</main>
${footer()}
${scripts}
</body>
</html>
`;
  const rel = file || (url === "/" ? "index.html" : url.replace(/^\//, "") + "index.html");
  write(rel, html);
  if (!noindex) pages.push(url);
}

const crumbs = (items) => `<nav class="crumbs wrap" aria-label="Fil d'Ariane"><ol>${items.map(([t, u], i) => (i === items.length - 1 ? `<li aria-current="page">${esc(t)}</li>` : `<li><a href="${u}">${esc(t)}</a></li>`)).join("")}</ol></nav>`;
const crumbLD = (items) => ({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map(([t, u], i) => ({ "@type": "ListItem", position: i + 1, name: t, item: abs(u) })) });

function card(c, i) {
  const u = UBY[c.univers];
  const q = [c.nom, c.design, c.description, u.nom].join(" ").toLowerCase();
  return `<article class="card" data-u="${c.univers}" data-i="${i}" data-n="${nphotos(c)}" data-name="${esc(c.nom)}" data-q="${esc(q)}">
 <div class="ph"><span class="badge">${esc(u.court)}</span>${img(c.slug, cover(c), `${c.nom}, ACTIU`, { small: true, sizes: "(max-width:600px) 100vw, 320px" })}${img(c.slug, second(c), "", { small: true, sizes: "(max-width:600px) 100vw, 320px" })}</div>
 <div class="body"><div><h3><a href="/collections/${c.slug}/">${esc(c.nom)}</a></h3><p class="meta">${esc(c.design)} · ${nphotos(c)} photos</p></div>
 ${addBtn(c, true)}</div>
</article>`;
}
function addBtn(c, round = false) {
  const data = `data-add="${c.slug}" data-name="${esc(c.nom)}" data-img="${photo(c.slug, cover(c)).small}"`;
  return round
    ? `<button class="add" type="button" ${data} aria-pressed="false" aria-label="Ajouter ${esc(c.nom)} à ma demande">+</button>`
    : `<button class="btn or" type="button" ${data} aria-pressed="false" data-label-on="Dans ma demande ✓" data-label-off="Ajouter à ma demande">Ajouter à ma demande</button>`;
}
const cards = (list) => `<div class="cards">${list.map((c) => card(c, COLS.indexOf(c))).join("")}</div>`;
const chips = (slugs) => `<div class="chips">${slugs.map((s) => `<a class="chip" href="/collections/${s}/">${esc(BY[s].nom)}</a>`).join("")}</div>`;
const split = (t) => `<span class="split" data-split>${esc(t)}</span>`;

const ctaBand = (h, sub, prefill = "") => `<section class="sec dark"><div class="wrap cta-band"><div><p class="kicker">Votre projet</p><h2>${esc(h)}</h2>${sub ? `<p class="lead" style="margin-top:18px">${esc(sub)}</p>` : ""}</div>
<div class="btns"><a class="btn" href="/demande/${prefill}">Demander une étude</a><a class="btn wa" href="${wa("Bonjour IASA, " + h)}" rel="noopener">${I.wa} Écrire sur WhatsApp</a></div></div></section>`;

const asks = () => `<section class="sec dark" id="demande-bloc"><div class="wrap">
 <div class="head"><div><p class="kicker">Nous écrire</p><h2>Décrivez votre projet.<br>Nous revenons avec un plan.</h2></div></div>
 <div class="asks">
  <a class="ask" href="/demande/?type=amenagement"><b>Un projet d'aménagement</b><span>Nouveaux locaux, rénovation ou extension. Nous relevons, dessinons et équipons.</span><i>Décrire mon projet →</i></a>
  <a class="ask" href="/demande/?type=appel-offres"><b>Un appel d'offres</b><span>Transmettez votre DAO : nous chiffrons le mobilier livré et posé.</span><i>Transmettre un DAO →</i></a>
  <a class="ask" href="/demande/?type=echantillons"><b>Des échantillons ou un rendez-vous</b><span>Voir les finitions et les matériaux avant de décider. Nous venons à vous.</span><i>Demander un rendez-vous →</i></a>
 </div>
 <div class="btns" style="margin-top:36px"><a class="btn or" href="/demande/">Demander une étude ${I.arrow}</a><a class="btn wa" href="${wa("Bonjour IASA, j'ai un projet d'aménagement.")}" rel="noopener">${I.wa} Écrire sur WhatsApp</a></div>
</div></section>`;

// ---------- données d'ambiance ----------
const SECTOR_IMG = { admin: ["cron", 2], hotel: ["bend", 3], sante: ["avant", 1], telecom: ["link", 4], auto: ["longo-lounge", 1], industrie: ["folia", 1], banque: ["uma", 1], edu: ["talent", 2] };
const ROOMS = [
  ["L'accueil", "Le hall dit qui vous êtes avant le premier mot.", "noom-10-20", 3, ["noom-10-20", "bend", "meetia", "eidos"]],
  ["Le plateau", "Des postes nets, des sièges réglables, des rangements à portée de main.", "vital-plus", 1, ["vital-pro", "stay", "trim", "armarios"]],
  ["La cabine", "Un lieu calme pour appeler, se concentrer ou recevoir.", "qyos", 1, ["qyos", "folia", "link"]],
  ["La salle de réunion", "Des tables qui accueillent dix personnes, des chaises qui tiennent trois heures.", "urban-plus", 3, ["urban-plus", "noom-60", "trama"]],
  ["Le bureau de direction", "Du bois, de l'aluminium, un fauteuil qui pose une fonction.", "arkitek", 2, ["arkitek", "tnk-500", "credenza"]],
  ["La salle du conseil", "La pièce où se prennent les décisions.", "cron", 2, ["cron", "karbon", "uma"]],
];

// =================================================================
// PAGES
// =================================================================

// ---------- Accueil ----------
{
  const manif = "IASA aménage, conçoit et équipe les espaces professionnels au Cameroun : hôtels, hôpitaux, télécoms, concessions automobiles, industries, ministères. Plan architectural, équipement et vente du mobilier qu'ACTIU fabrique en Espagne depuis plus de cinquante ans.";
  const roomsHtml = ROOMS.map(([t, s, sl, n, list], i) => `<section class="sec${i % 2 ? " band" : ""}" aria-labelledby="room-${i}"><div class="wrap">
  <div class="sector" style="grid-template-columns:${i % 2 ? "1fr 1.1fr" : "1.1fr 1fr"}">
   <div class="reveal"${i % 2 ? ' style="order:2"' : ""} data-cursor>${img(sl, n, `${t} : mobilier ${BY[sl].nom} ACTIU`, { sizes: "(max-width:860px) 100vw, 55vw" })}</div>
   <div><p class="room-tag"><b>0${i + 1}</b> Pièce ${i + 1} sur 6 · L'étage témoin</p><h2 class="h2" id="room-${i}">${split(t)}</h2><p class="lead" style="margin:20px 0">${esc(s)}</p>${chips(list)}<a class="link" href="/collections/${sl}/">Voir ${esc(BY[sl].nom)}</a></div>
  </div></div></section>`).join("");

  const sectTabs = `<div class="tabs" role="tablist" aria-label="Secteurs">${SECT.map((s, i) => `<button role="tab" id="tab-s-${s.cle}" aria-controls="pan-s-${s.cle}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(s.court)}</button>`).join("")}</div>
  ${SECT.map((s, i) => `<div role="tabpanel" id="pan-s-${s.cle}" aria-labelledby="tab-s-${s.cle}"${i ? " hidden" : ""} tabindex="0"><div class="sector">
   ${img(SECTOR_IMG[s.cle][0], SECTOR_IMG[s.cle][1], `Espace équipé pour le secteur ${s.nom}`, { sizes: "(max-width:860px) 100vw, 55vw" })}
   <div><h3 class="h3">${esc(s.nom)}</h3><p style="margin-top:14px">${esc(s.accroche)}</p>
   <ul class="sp">${s.espaces.map((e) => `<li>${esc(e)}</li>`).join("")}</ul>
   <p class="small mut" style="margin:0">Collections recommandées</p>${chips(s.collections)}
   <div class="btns"><a class="btn" href="/simulateur/?secteur=${s.cle}">Simuler pour ce secteur</a><a class="btn ghost" href="/secteurs/${s.cle}/">Voir la page ${esc(s.court)}</a></div></div>
  </div></div>`).join("")}`;

  const matTabs = `<div class="tabs" role="tablist" aria-label="Familles de matériaux">${MAT.map((m, i) => `<button role="tab" id="tab-m-${m.cle}" aria-controls="pan-m-${m.cle}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(m.nom)}</button>`).join("")}</div>
  ${MAT.map((m, i) => `<div role="tabpanel" id="pan-m-${m.cle}" aria-labelledby="tab-m-${m.cle}"${i ? " hidden" : ""} tabindex="0"><div class="mat">
   ${img(...m.image.match(/^(.*)-(\d+)$/).slice(1).map((x, k) => (k ? +x : x)), m.nom, { sizes: "(max-width:860px) 100vw, 45vw" })}
   <div><p class="lead" style="margin-bottom:18px">${esc(m.intro)}</p><dl>${m.items.slice(0, 4).map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("")}</dl><a class="link" href="/materiaux/#${m.cle}">Toute la famille ${esc(m.nom.toLowerCase())}</a></div>
  </div></div>`).join("")}`;

  const LOOK = [["longo-lounge", 4, "lounge"], ["vital-plus", 3, "desks"], ["noom-30", 2, "conf"], ["qyos", 2, "acoustic"], ["bend", 3, "lounge"], ["armarios", 4, "storage"], ["wing", 4, "multi"], ["meetia", 2, "lounge"], ["link", 2, "acoustic"], ["prisma", 3, "desks"], ["tubbe", 1, "storage"], ["spacio", 1, "multi"]];
  const look = `<div class="tabs" role="group" aria-label="Filtrer les inspirations"><button class="fchip" aria-pressed="true" data-look="">Tout</button>${[...new Set(LOOK.map((l) => l[2]))].map((u) => `<button class="fchip" aria-pressed="false" data-look="${u}">${esc(UBY[u].court)}</button>`).join("")}</div>
  <div class="look" data-lookbook>${LOOK.map(([s, n, u]) => `<a href="/collections/${s}/" data-u="${u}" data-cursor>${img(s, n, `Ambiance ${BY[s].nom}`, { small: true, sizes: "(max-width:600px) 100vw, 33vw" })}<span>${esc(BY[s].nom)}</span></a>`).join("")}</div>`;

  const body = `
<section class="hero">
 ${img("noom-10-20", 3, "Hall d'accueil aménagé avec des fauteuils Noom ACTIU et un mur végétal", { eager: true, sizes: "(orientation:portrait) 175vh, 100vw" })}
 <div class="wrap">
  <p class="badge"><i></i>${esc(SITE.statut)} · Akwa, Douala</p>
  <h1>${split("Mobilier professionnel pour les entreprises au Cameroun")}</h1>
  <p class="lead">Nous aménageons, dessinons et équipons vos espaces avec les 57 collections du fabricant espagnol ACTIU. Du plan à l'installation, un seul interlocuteur.</p>
  <!-- OFFRE A VALIDER : accroche « plan d'implantation 2D offert pour tout projet de plus de X postes » -->
  <div class="btns"><a class="btn" href="/demande/">Demander une étude ${I.arrow}</a><a class="btn wa" href="${wa("Bonjour IASA, je souhaite aménager nos bureaux.")}" rel="noopener">${I.wa} Écrire sur WhatsApp</a></div>
 </div>
 <p class="room">Entrée · L'accueil</p>
</section>

<section class="sec"><div class="wrap">
 <p class="kicker">Ce que nous faisons</p>
 <p class="manifesto" data-manifesto>${esc(manif)}</p>
 <div class="stats"><div><b>${COLS.length}</b><span>collections ACTIU</span></div><div><b>${SECT.length}</b><span>secteurs équipés</span></div><div><b>${TOTAL_PHOTOS}</b><span>photos de projets</span></div><div><b>50+</b><span>ans de fabrication ACTIU</span></div></div>
</div></section>

<section class="sec band" id="services"><div class="wrap">
 <div class="head"><div><p class="kicker">Trois façons de travailler avec nous</p><h2>${split("Du plan à la pose.")}</h2></div><p class="lead">Vous pouvez nous confier tout le projet, ou seulement une partie.</p></div>
 <div class="grid g3">
  <div class="offer"><span class="num">01</span><h3 class="h3">Plan architectural et design d'espace</h3><p>Nous relevons vos locaux. Nous dessinons le plan en 2D, puis la maquette 3D. Nous choisissons avec vous les gammes, les matériaux et les coloris.</p><a class="link" href="/services/#plan">En savoir plus</a></div>
  <div class="offer dark"><span class="num">02</span><h3 class="h3">Équipement clé en main</h3><p>Nous commandons à l'usine ACTIU en Espagne, nous gérons le transport, le dédouanement, la livraison et l'installation. Vous recevez un prix livré et posé.</p><a class="btn" href="/demande/?service=plan-equipement">Demander une étude</a></div>
  <div class="offer"><span class="num">03</span><h3 class="h3">Vente de mobilier professionnel</h3><p>Vous choisissez dans le catalogue. Nous chiffrons, livrons et installons.</p><a class="link" href="/collections/">Parcourir les collections</a></div>
 </div>
 <ol class="steps"><li><b>Relevé</b><p>Nous mesurons vos locaux sur place.</p></li><li><b>Plan</b><p>Plan d'implantation 2D, puis 3D.</p></li><li><b>Finitions</b><p>Matériaux et coloris choisis sur échantillons.</p></li><li><b>Import</b><p>Fabrication en Espagne, transport, dédouanement.</p></li><li><b>Installation</b><p>Livraison et pose par nos équipes.</p></li></ol>
</div></section>

<div class="marquee" aria-hidden="true"><div>${COLS.slice(0, 24).map((c) => `<span>${esc(c.nom.split(",")[0])}</span>`).join("")}</div><div>${COLS.slice(0, 24).map((c) => `<span>${esc(c.nom.split(",")[0])}</span>`).join("")}</div></div>

<section class="sec-tight"><div class="wrap"><p class="kicker">Visite de l'étage témoin</p><h2 class="h2" style="max-width:16ch">${split("Traversez un étage équipé, de l'accueil au conseil.")}</h2></div></section>
${roomsHtml}

<section class="sec"><div class="wrap">
 <div class="head"><div><p class="kicker">Le catalogue</p><h2>${split("Neuf univers, une même usine.")}</h2></div><a class="btn ghost" href="/collections/">Les ${COLS.length} collections</a></div>
 <div class="tiles">${UNIV.map((u) => `<a class="tile" href="/univers/${u.cle}/"><img src="/img/c/sec-${u.cle}-s.webp" srcset="/img/c/sec-${u.cle}-s.webp 900w, /img/c/sec-${u.cle}.webp 1800w" sizes="(max-width:520px) 100vw, 33vw" width="900" height="560" alt="Gamme ${esc(u.nom)} ACTIU" loading="lazy"><span class="cap"><b>${esc(u.nom)}</b><span>${COLS.filter((c) => c.univers === u.cle).length} collections</span></span></a>`).join("")}</div>
</div></section>

<section class="sec dark"><div class="wrap cab-split">
 <div><p class="kicker">Produit vedette</p><h2>${split("Le calme, posé au milieu de l'atelier ou de l'open space.")}</h2>
 <p class="lead" style="margin:22px 0">Les cabines Qyos s'installent sans travaux : parois vitrées, ventilation et éclairage LED intégrés, connectivité, panneaux pré-assemblés.</p>
 <div class="btns"><a class="btn" href="/cabines-insonorisees/">Découvrir les cabines</a><a class="btn ghost" href="/demande/?produit=qyos">Demander une cabine</a></div></div>
 <div class="reveal" data-cursor>${img("qyos", 1, "Cabine insonorisée Qyos dans un open space", { sizes: "(max-width:860px) 100vw, 50vw" })}</div>
</div></section>

<section class="sec" id="secteurs"><div class="wrap">
 <div class="head"><div><p class="kicker">Secteurs</p><h2>${split("Votre secteur, vos espaces.")}</h2></div></div>
 ${sectTabs}
</div></section>

<section class="sec band"><div class="wrap">
 <div class="head"><div><p class="kicker">Matériaux</p><h2>${split("Des matériaux choisis pour durer.")}</h2></div><p class="lead">Chaleur, humidité, usage intensif : nous choisissons les finitions avec vous, échantillons en main.</p></div>
 ${matTabs}
</div></section>

<section class="sec"><div class="wrap cab-split">
 <div><p class="kicker">Simulateur</p><h2>${split("Combien de postes, de salles, de cabines ?")}</h2>
 <p class="lead" style="margin:22px 0">Indiquez votre secteur et votre effectif. Le simulateur propose un programme d'équipement et une surface indicative, que vous pouvez nous envoyer en un clic.</p>
 <a class="btn" href="/simulateur/">Ouvrir le simulateur ${I.arrow}</a></div>
 <div class="plan" aria-hidden="true"><svg viewBox="0 0 600 380"><rect x="10" y="10" width="580" height="360" fill="#F7F4EE" stroke="#1F1B16" stroke-width="3"/><g fill="#CFCAC2">${Array.from({ length: 24 }, (_, i) => `<rect x="${40 + (i % 6) * 52}" y="${40 + Math.floor(i / 6) * 70}" width="40" height="26"/>`).join("")}</g><rect x="380" y="40" width="180" height="120" fill="none" stroke="#1F1B16" stroke-width="2"/><rect x="420" y="80" width="100" height="40" fill="#E2602A"/><g fill="#E2602A">${[0, 1, 2].map((i) => `<rect x="${380 + i * 64}" y="200" width="50" height="50"/>`).join("")}</g><rect x="380" y="280" width="180" height="70" fill="#EFE9DF" stroke="#1F1B16"/></svg></div>
</div></section>

<section class="sec band"><div class="wrap">
 <div class="head"><div><p class="kicker">Inspirations</p><h2>${split("Des espaces déjà équipés.")}</h2></div><p class="lead">Photos de projets ACTIU. Les photos de nos chantiers au Cameroun viendront s'ajouter ici.</p></div>
 ${look}
</div></section>

<section class="sec"><div class="wrap">
 <div class="head"><div><p class="kicker">Le fabricant</p><h2>${split("ACTIU, fabricant espagnol depuis 1968.")}</h2></div><p class="lead">IASA est le distributeur officiel d'ACTIU au Cameroun. Ce qu'ACTIU dit de lui-même, dans sa présentation officielle :</p></div>
 <div class="stats" style="margin-top:0;border:0;padding:0">
  <div><b>96</b><span>pays où ACTIU est présent</span></div>
  <div><b>120</b><span>showrooms dans le monde</span></div>
  <div><b>35 000</b><span>références de produits</span></div>
  <div><b>LEED</b><span>Platinum pour son parc industriel</span></div>
 </div>
 <p class="small mut" style="margin-top:30px">Source : présentation ACTIU (français), 2025. Usine et siège à Castalla, Alicante (Espagne). Certifications de bâtiment LEED™ Platinum et WELL™ Platinum.</p>
</div></section>

${asks()}`;

  const h0 = photo("noom-10-20", 3);
  page({
    preload: `<link rel="preload" as="image" imagesrcset="${h0.small} ${h0.sw}w, ${h0.big} ${h0.bw}w" imagesizes="(orientation:portrait) 175vh, 100vw" fetchpriority="high">`,
    url: "/",
    title: "Mobilier professionnel pour les entreprises au Cameroun · IASA, distributeur officiel ACTIU",
    desc: "IASA aménage, dessine et équipe vos bureaux au Cameroun avec le mobilier espagnol ACTIU : plan, import, livraison et installation. Douala et Yaoundé.",
    body,
    jsonld: [{ "@context": "https://schema.org", "@type": "LocalBusiness", name: SITE.nom, legalName: SITE.raison_sociale, description: SITE.positionnement, url: SITE.SITE_URL, telephone: SITE.telephone, email: SITE.email, logo: abs("/assets/img/iasa-mobilier-horizontal.svg"), image: abs("/assets/img/og-defaut.png"), address: { "@type": "PostalAddress", streetAddress: "273 rue Prince de Galles, Akwa", postOfficeBoxNumber: "682", addressLocality: "Douala", addressCountry: "CM" }, areaServed: "CM" }],
  });
}

// ---------- Catalogue ----------
{
  const counts = Object.fromEntries(UNIV.map((u) => [u.cle, COLS.filter((c) => c.univers === u.cle).length]));
  const body = `${crumbs([["Accueil", "/"], ["Collections", "/collections/"]])}
<section class="ptitle"><div class="wrap"><p class="kicker">Catalogue ACTIU Workplace 2024</p><h1>${split(`${COLS.length} collections pour équiper chaque pièce.`)}</h1><p class="lead">Filtrez par univers, cherchez un nom ou un designer, ajoutez à votre demande. Nous chiffrons livré et posé.</p></div></section>
<div class="filters" data-filters><div class="wrap">
 <div class="chiprow" role="group" aria-label="Filtrer par univers"><button class="fchip" type="button" data-u="" aria-pressed="true">Tout <small>${COLS.length}</small></button>${UNIV.map((u) => `<button class="fchip" type="button" data-u="${u.cle}" aria-pressed="false">${esc(u.court)} <small>${counts[u.cle]}</small></button>`).join("")}</div>
 <label class="sr" for="q">Rechercher</label><input class="search" id="q" type="search" placeholder="Rechercher : nom, designer, usage…" autocomplete="off">
 <label class="sr" for="tri">Trier</label><select class="sort" id="tri"><option value="cat">Ordre du catalogue</option><option value="az">De A à Z</option><option value="ph">Nombre de photos</option></select>
 <span class="rescount" aria-live="polite" data-rescount>${COLS.length} collections</span>
</div></div>
<section class="sec-tight"><div class="wrap" data-catalogue>${cards(COLS)}<p class="lead" data-empty hidden style="margin-top:30px">Aucune collection ne correspond. Essayez un autre mot, ou <a class="link" href="/demande/">décrivez-nous votre besoin</a>.</p></div></section>
${ctaBand("Vous ne savez pas quoi choisir ?", "Décrivez vos espaces, nous proposons les gammes.")}`;
  page({ url: "/collections/", title: `Catalogue : ${COLS.length} collections de mobilier ACTIU · IASA Cameroun`, desc: `Bureaux, sièges, lounge, cabines insonorisées, rangement : les ${COLS.length} collections ACTIU distribuées au Cameroun par IASA. Filtrez et demandez un devis.`, body, active: "collections", jsonld: [crumbLD([["Accueil", "/"], ["Collections", "/collections/"]])] });
}

// ---------- Pages produit ----------
COLS.forEach((c, idx) => {
  const u = UBY[c.univers];
  const list = PH.photos[c.slug];
  const url = `/collections/${c.slug}/`;
  const cr = [["Accueil", "/"], ["Collections", "/collections/"], [u.nom, `/univers/${u.cle}/`], [c.nom, url]];
  const sects = sectorsFor(c.slug);
  const fam = COLS.filter((x) => x.univers === c.univers && x.slug !== c.slug).slice(0, 4);
  const prev = COLS[(idx - 1 + COLS.length) % COLS.length], next = COLS[(idx + 1) % COLS.length];
  const mats = MAT.filter((m) => m.collections.includes(c.slug));
  const ordered = [cover(c), ...list.map((p) => p.n).filter((n) => n !== cover(c))];
  const gal = ordered.map((n, i) => {
    const p = photo(c.slug, n);
    const srcs = `src="${p.big}" srcset="${p.small} ${p.sw}w, ${p.big} ${p.bw}w"`;
    // Seule la 1re photo est chargée d'emblée ; les autres le sont à la demande (site.js).
    return `<img ${i === 0 ? srcs : `data-src="${p.big}" data-srcset="${p.small} ${p.sw}w, ${p.big} ${p.bw}w"`} sizes="(max-width:960px) 92vw, 58vw" width="${p.bw}" height="${p.bh}" alt="${esc(c.nom)} ACTIU, photo ${i + 1} sur ${ordered.length}"${i === 0 ? ' class="on" fetchpriority="high"' : ""} data-full="${p.big}" decoding="async">`;
  }).join("");
  const thumbs = ordered.map((n, i) => `<button type="button" data-go="${i}" aria-label="Photo ${i + 1}"${i === 0 ? ' aria-current="true"' : ""}><img src="${photo(c.slug, n).small}" alt="" width="84" height="62" loading="lazy"></button>`).join("");
  const shareText = `${c.nom} (ACTIU) chez IASA Cameroun : ${abs(url)}`;
  const body = `${crumbs(cr)}
<section class="wrap prod">
 <div class="gal" data-gallery>
  <div class="stage" data-stage aria-roledescription="carrousel" aria-label="Photos ${esc(c.nom)}">${gal}
   <button class="nav-b prev" type="button" data-prev aria-label="Photo précédente">‹</button><button class="nav-b next" type="button" data-next aria-label="Photo suivante">›</button>
   <span class="ctr" data-ctr aria-live="polite">1 / ${ordered.length}</span><button class="zoom" type="button" data-zoom>Agrandir</button>
  </div>
  <div class="thumbs" data-thumbs>${thumbs}</div>
 </div>
 <div class="info">
  <a class="uni" href="/univers/${u.cle}/">${esc(u.nom)}</a>
  <h1>${esc(c.nom)}</h1>
  <p class="by">Design ${esc(c.design)} · fabriqué par ACTIU en Espagne · ${list.length} photos</p>
  <p class="lead">${esc(c.description)}</p>
  ${hasCut(c.slug) ? `<img class="cut" src="/img/c/cut-${c.slug}.webp" alt="${esc(c.nom)} : visuel du produit seul" width="210" height="175" loading="lazy">` : ""}
  ${c.points.length ? `<h2>Points clés</h2><ul class="kp">${c.points.map((p) => `<li>${esc(p.charAt(0).toUpperCase() + p.slice(1))}</li>`).join("")}</ul>` : ""}
  ${mats.length ? `<h2>Matériaux de la famille</h2><div class="chips">${mats.map((m) => `<a class="chip" href="/materiaux/#${m.cle}">${esc(m.nom)}</a>`).join("")}</div>` : ""}
  ${sects.length ? `<h2>Idéal pour</h2><div class="chips">${sects.map((s) => `<a class="chip" href="/secteurs/${s.cle}/">${esc(s.nom)}</a>`).join("")}</div>` : ""}
  <div class="btns" style="margin-top:24px">${addBtn(c)}<a class="btn ghost" href="/demande/?produit=${c.slug}">Demander un devis</a></div>
  <p style="margin-top:14px"><a class="link" href="/demande/?produit=${c.slug}&amp;fiche=1">Fiche technique sur demande</a></p>
  <p class="note">Coloris, finitions et dimensions exactes confirmés sur devis et sur échantillons.</p>
  <div class="share"><span class="mut">Partager :</span><a href="https://wa.me/?text=${encodeURIComponent(shareText)}" rel="noopener">WhatsApp</a><a href="mailto:?subject=${encodeURIComponent(c.nom + " · ACTIU")}&amp;body=${encodeURIComponent(shareText)}">E-mail</a><button type="button" data-copy="${abs(url)}">Copier le lien</button></div>
 </div>
</section>
<section class="sec-tight"><div class="wrap"><h2 class="h3" style="margin-bottom:20px">Toutes les photos</h2><div class="mosaic" data-mosaic>${ordered.map((n, i) => `<button type="button" data-open="${i}" aria-label="Agrandir la photo ${i + 1}"><img src="${photo(c.slug, n).small}" alt="" width="${photo(c.slug, n).sw}" height="${photo(c.slug, n).sh}" loading="lazy"></button>`).join("")}</div></div></section>
${fam.length ? `<section class="sec-tight band"><div class="wrap"><div class="head"><h2 class="h3">Dans la même famille</h2><a class="link" href="/univers/${u.cle}/">Tout l'univers ${esc(u.nom.toLowerCase())}</a></div>${cards(fam)}
<nav class="pn" aria-label="Collections voisines"><a href="/collections/${prev.slug}/" rel="prev"><small>← Précédente</small>${esc(prev.nom)}</a><a href="/collections/${next.slug}/" rel="next" style="text-align:right"><small>Suivante →</small>${esc(next.nom)}</a></nav></div></section>` : ""}
${ctaBand(`Un projet avec ${c.nom} ?`, "Dites-nous combien de pièces et où. Nous revenons avec un prix livré et posé.", `?produit=${c.slug}`)}
<div class="lb" data-lb role="dialog" aria-modal="true" aria-label="Photos en plein écran"><img alt=""><button class="lb-x" type="button" aria-label="Fermer">×</button><button class="lb-p" type="button" aria-label="Précédente">‹</button><button class="lb-n" type="button" aria-label="Suivante">›</button><span class="lb-c"></span></div>`;
  const p0 = photo(c.slug, cover(c));
  page({
    url, title: `${c.nom} · ${u.nom} ACTIU au Cameroun · IASA`,
    desc: `${c.description} Collection ${c.nom} (design ${c.design}), distribuée au Cameroun par IASA : devis livré et posé.`.slice(0, 300),
    og: `/img/og/${c.slug}.jpg`, body, active: "collections",
    preload: `<link rel="preload" as="image" imagesrcset="${p0.small} ${p0.sw}w, ${p0.big} ${p0.bw}w" imagesizes="(max-width:960px) 92vw, 58vw" fetchpriority="high">`,
    jsonld: [crumbLD(cr), { "@context": "https://schema.org", "@type": "Product", name: c.nom, description: c.description, brand: { "@type": "Brand", name: "ACTIU" }, manufacturer: { "@type": "Organization", name: "ACTIU Berbegal y Formas, S.A." }, category: u.nom, image: ordered.slice(0, 4).map((n) => abs(photo(c.slug, n).big)), url: abs(url) }],
  });
});

// ---------- Univers ----------
UNIV.forEach((u) => {
  const list = COLS.filter((c) => c.univers === u.cle);
  const mats = MAT.filter((m) => m.collections.some((s) => list.find((c) => c.slug === s)));
  const url = `/univers/${u.cle}/`;
  const cr = [["Accueil", "/"], ["Collections", "/collections/"], [u.nom, url]];
  const body = `${crumbs(cr)}
<section class="ptitle"><div class="wrap"><p class="kicker">Univers · ${list.length} collections</p><h1>${split(u.nom)}</h1><p class="lead">${esc(u.texte)}</p></div></section>
<div class="wrap"><img class="reveal" src="/img/c/sec-${u.cle}.webp" srcset="/img/c/sec-${u.cle}-s.webp 900w, /img/c/sec-${u.cle}.webp 1800w" sizes="100vw" width="1800" height="1120" alt="Gamme ${esc(u.nom)} ACTIU" style="border-radius:6px;width:100%;aspect-ratio:21/9;object-fit:cover;background:#fff"></div>
<section class="sec"><div class="wrap">${cards(list)}</div></section>
${mats.length ? `<section class="sec-tight band"><div class="wrap"><h2 class="h3" style="margin-bottom:16px">Matériaux de la famille</h2><div class="chips">${mats.map((m) => `<a class="chip" href="/materiaux/#${m.cle}">${esc(m.nom)}</a>`).join("")}</div></div></section>` : ""}
${ctaBand(`Un projet ${u.court.toLowerCase()} ?`, "Envoyez-nous votre plan ou votre effectif. Nous proposons les gammes adaptées.")}`;
  page({ url, title: `${u.nom} ACTIU au Cameroun · ${list.length} collections · IASA`, desc: `${u.texte} ${list.length} collections ACTIU distribuées au Cameroun par IASA.`, body, active: "collections", jsonld: [crumbLD(cr)] });
});

// ---------- Secteurs ----------
const SIM_PRESET = { admin: 80, hotel: 40, sante: 60, telecom: 150, auto: 25, industrie: 60, banque: 120, edu: 50 };
SECT.forEach((s) => {
  const url = `/secteurs/${s.cle}/`;
  const cr = [["Accueil", "/"], ["Secteurs", "/#secteurs"], [s.nom, url]];
  const body = `${crumbs(cr)}
<section class="ptitle"><div class="wrap sector">
 <div><p class="kicker">Secteur · ${esc(s.nom)}</p><h1 class="h2" style="font-size:clamp(38px,5vw,76px)">${split(s.titre)}</h1><p class="lead">${esc(s.accroche)}</p>
 <div class="btns" style="margin-top:28px"><a class="btn or" href="/demande/?secteur=${s.cle}">Demander une étude</a><a class="btn wa" href="${wa(`Bonjour IASA, je vous écris pour un projet (${s.nom}).`)}" rel="noopener">${I.wa} WhatsApp</a></div></div>
 <div class="reveal">${img(SECTOR_IMG[s.cle][0], SECTOR_IMG[s.cle][1], `Espace équipé : ${s.nom}`, { eager: true, sizes: "(max-width:860px) 100vw, 45vw" })}</div>
</div></section>
<section class="sec band"><div class="wrap"><div class="head"><div><p class="kicker">Les espaces que nous équipons</p><h2>${split("Pièce par pièce.")}</h2></div></div>
 <ol class="steps" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr));margin-top:0">${s.espaces.map((e) => `<li><b>${esc(e)}</b></li>`).join("")}</ol></div></section>
<section class="sec"><div class="wrap"><div class="head"><div><p class="kicker">Collections recommandées</p><h2>${split("Ce que nous proposons.")}</h2></div></div>${cards(s.collections.map((x) => BY[x]))}</div></section>
<section class="sec band"><div class="wrap cab-split"><div><p class="kicker">Programme type</p><h2>${split(`Pour ${SIM_PRESET[s.cle]} personnes, en hybride.`)}</h2><p class="lead" style="margin:20px 0">Estimation indicative calculée par notre simulateur. Changez l'effectif et l'organisation pour l'adapter à votre site.</p><a class="btn" href="/simulateur/?secteur=${s.cle}&amp;effectif=${SIM_PRESET[s.cle]}&amp;org=hybride">Ajuster dans le simulateur</a></div>
 <div data-sim-preview data-secteur="${s.cle}" data-effectif="${SIM_PRESET[s.cle]}" data-org="hybride" aria-live="polite"></div></div></section>
${ctaBand(`Un projet : ${s.nom.toLowerCase()} ?`, "Nous relevons vos locaux, dessinons le plan et chiffrons le mobilier livré et posé.", `?secteur=${s.cle}`)}`;
  page({ url, title: `${s.titre} · IASA, distributeur officiel ACTIU`, desc: `${s.accroche}`.slice(0, 300), body, jsonld: [crumbLD(cr)], scripts: `<script type="module" src="/assets/js/sim.js"></script>` });
});

// ---------- Services ----------
page({
  url: "/services/", active: "services",
  title: "Services : plan, équipement clé en main, vente de mobilier · IASA Cameroun",
  desc: "Relevé, plan 2D et 3D, import depuis l'usine ACTIU en Espagne, dédouanement, livraison et installation au Cameroun. Un seul interlocuteur.",
  body: `${crumbs([["Accueil", "/"], ["Services", "/services/"]])}
<section class="ptitle"><div class="wrap"><p class="kicker">${esc(SITE.positionnement)}</p><h1>${split("Nous relevons. Nous dessinons. Nous installons.")}</h1><p class="lead">Trois offres, un seul interlocuteur du premier relevé à la dernière vis.</p></div></section>
<section class="sec-tight" id="plan"><div class="wrap cab-split"><div class="reveal">${img("prisma", 3, "Plateau de bureaux aménagé, gamme Prisma ACTIU", { sizes: "(max-width:860px) 100vw, 50vw" })}</div>
<div><p class="room-tag"><b>01</b></p><h2 class="h2">Plan architectural et design d'espace</h2><ul class="kp" style="list-style:none;padding:0;margin:24px 0"><li>Relevé de vos locaux, sur place.</li><li>Plan d'implantation en 2D : postes, salles, circulations.</li><li>Maquette 3D pour valider l'ambiance.</li><li>Choix des gammes, matériaux et coloris, échantillons en main.</li></ul><!-- OFFRE A VALIDER : relevé ou plan 2D offert au-delà de X postes ? --><a class="btn" href="/demande/?service=plan">Demander un plan</a></div></div></section>
<section class="sec-tight dark" id="cle-en-main"><div class="wrap cab-split"><div><p class="room-tag"><b>02</b></p><h2 class="h2">Équipement clé en main</h2><ul class="kp" style="list-style:none;padding:0;margin:24px 0"><li>Commande à l'usine ACTIU en Espagne.</li><li>Transport maritime et dédouanement.</li><li>Livraison sur votre site, à Douala, Yaoundé ou ailleurs.</li><li>Installation par nos équipes.</li><li><b>Un prix livré et posé</b>, sans surprise à l'arrivée.</li></ul><a class="btn" href="/demande/?service=plan-equipement">Demander une étude</a></div>
<div class="reveal">${img("ofimat-plus", 2, "Bureaux équipés de mobilier Ofimat Plus ACTIU", { sizes: "(max-width:860px) 100vw, 50vw" })}</div></div></section>
<section class="sec-tight" id="vente"><div class="wrap cab-split"><div class="reveal">${img("noom-30", 2, "Cafétéria équipée de chaises Noom ACTIU", { sizes: "(max-width:860px) 100vw, 50vw" })}</div>
<div><p class="room-tag"><b>03</b></p><h2 class="h2">Vente de mobilier professionnel</h2><p class="lead" style="margin:24px 0">Vous savez ce qu'il vous faut ? Choisissez dans le catalogue, ajoutez à votre demande. Nous chiffrons, livrons et installons.</p><a class="btn" href="/collections/">Parcourir les collections</a></div></div></section>
<section class="sec band" id="appels-offres"><div class="wrap"><div class="head"><div><p class="kicker">Marchés publics</p><h2>${split("Vous lancez un appel d'offres ?")}</h2></div><p class="lead">Transmettez-nous votre DAO. Nous répondons avec les références ACTIU, les fiches produit et un prix livré et posé.</p></div><a class="btn or" href="/demande/?type=appel-offres">Transmettre un DAO</a></div></section>
${asks()}`,
});

// ---------- Matériaux ----------
page({
  url: "/materiaux/", active: "materiaux",
  title: "Matériaux et finitions du mobilier ACTIU · IASA Cameroun",
  desc: "Mélaminé, stratifié, bois, compact, maille respirante, cuir, métal : les matériaux ACTIU expliqués simplement, et les collections qui les utilisent.",
  body: `${crumbs([["Accueil", "/"], ["Matériaux", "/materiaux/"]])}
<section class="ptitle"><div class="wrap"><p class="kicker">Matériaux</p><h1>${split("Des matériaux choisis pour durer.")}</h1><p class="lead">Chaleur, humidité, usage intensif : chaque matériau a son usage. Nous les choisissons avec vous, échantillons en main.</p></div></section>
${MAT.map((m, i) => `<section class="sec-tight${i % 2 ? " band" : ""}" id="${m.cle}"><div class="wrap mat">
 <div class="reveal">${img(...m.image.match(/^(.*)-(\d+)$/).slice(1).map((x, k) => (k ? +x : x)), m.nom, { sizes: "(max-width:860px) 100vw, 45vw" })}</div>
 <div><p class="room-tag"><b>0${i + 1}</b></p><h2 class="h2">${esc(m.nom)}</h2><p class="lead" style="margin:16px 0 22px">${esc(m.intro)}</p>
 <dl>${m.items.map(([a, b]) => `<dt${m.a_valider === a ? ' class="a-valider"' : ""}>${esc(a)}${m.a_valider === a ? " <!-- A VALIDER -->" : ""}</dt><dd>${esc(b)}</dd>`).join("")}</dl>
 <p class="small mut" style="margin:18px 0 0">Collections concernées</p>${chips(m.collections)}</div>
</div></section>`).join("")}
${ctaBand("Voir et toucher les finitions ?", "Nous vous apportons les échantillons sur rendez-vous.", "?type=echantillons")}`,
});

// ---------- Cabines ----------
{
  const q = BY.qyos;
  const acc = ["folia", "360", "link", "badminton"];
  page({
    url: "/cabines-insonorisees/", active: "cabines",
    title: "Cabines insonorisées Qyos au Cameroun · usines, centres d'appels, hôpitaux · IASA",
    desc: "Cabines Qyos ACTIU : parois vitrées, ventilation, LED, connectivité, montage rapide. Pour l'atelier, le centre d'appels, l'hôpital ou la banque.",
    og: "/img/og/qyos.jpg",
    body: `<div class="dark">${crumbs([["Accueil", "/"], ["Cabines insonorisées", "/cabines-insonorisees/"]])}
<section class="ptitle"><div class="wrap cab-split"><div><p class="kicker">Cabines insonorisées Qyos</p><h1 class="h2" style="font-size:clamp(38px,5.4vw,84px)">${split("Le calme, posé au milieu de l'atelier ou de l'open space.")}</h1><p class="lead">Une pièce dans la pièce, montée en quelques heures, sans travaux. Formats Qyos 100, 150, 200 et 400.</p>
<div class="btns" style="margin-top:28px"><a class="btn" href="/demande/?produit=qyos">Demander une cabine pour mon site</a>${addBtn(q).replace('class="btn or"', 'class="btn ghost"')}</div></div>
<div class="reveal">${img("qyos", 1, "Cabine Qyos dans un espace de bureaux", { eager: true, sizes: "(max-width:860px) 100vw, 50vw" })}</div></div></section>
<section class="sec-tight"><div class="wrap"><h2 class="h3" style="margin-bottom:20px">Ce qui est intégré</h2><ul class="feat">
 <li><b>Parois vitrées</b><span>On voit dedans, on n'entend rien de dehors.</span></li>
 <li><b>Ventilation</b><span>Air renouvelé en continu.</span></li>
 <li><b>Éclairage LED</b><span>Intégré au plafond de la cabine.</span></li>
 <li><b>Connectivité</b><span>Prises et branchements pour travailler.</span></li>
 <li><b>Panneaux pré-assemblés</b><span>Montage rapide, démontage possible.</span></li>
 <li><b>Qyos 100 déplaçable</b><span>Levage et transport intégrés.</span></li>
</ul><p class="small mut" style="margin-top:20px">Performances acoustiques détaillées sur la fiche technique, transmise sur demande.</p></div></section>
<section class="sec-tight"><div class="wrap"><h2 class="h2" style="margin-bottom:30px">${split("Où les installer.")}</h2><div class="uses">
 <div class="use"><b>Dans l'usine</b><span>Un poste de contremaître au calme, au milieu de l'atelier.</span></div>
 <div class="use"><b>En salle de contrôle</b><span>Un espace isolé pour surveiller et décider.</span></div>
 <div class="use"><b>En centre d'appels</b><span>Des cabines d'appel pour les conversations sensibles.</span></div>
 <div class="use"><b>À l'hôpital</b><span>Un bureau de consultation ou d'entretien, sans travaux.</span></div>
 <div class="use"><b>En banque</b><span>Une cabine de visio pour les rendez-vous à distance.</span></div>
 <div class="use"><b>En open space</b><span>Un lieu pour téléphoner sans déranger le plateau.</span></div>
</div></div></section>
<section class="sec-tight"><div class="wrap"><h2 class="h3" style="margin-bottom:20px">Qyos en images</h2><div class="mosaic">${PH.photos.qyos.map((p) => `<a href="/collections/qyos/" style="display:block;aspect-ratio:4/3;overflow:hidden;border-radius:4px"><img src="${photo("qyos", p.n).small}" alt="Cabine Qyos, photo ${p.n}" width="${photo("qyos", p.n).sw}" height="${photo("qyos", p.n).sh}" loading="lazy" style="width:100%;height:100%;object-fit:cover"></a>`).join("")}</div></div></section>
</div>
<section class="sec"><div class="wrap"><div class="head"><div><p class="kicker">Compléments acoustiques</p><h2>${split("Moins de bruit, sans cabine.")}</h2></div><p class="lead">Panneaux, cloisons et fauteuils qui absorbent le bruit d'un plateau.</p></div>${cards(acc.map((s) => BY[s]))}</div></section>
${ctaBand("Une cabine pour votre site ?", "Dites-nous combien de cabines et pour quel usage. Nous chiffrons livré et monté.", "?produit=qyos")}`,
  });
}

// ---------- Simulateur ----------
page({
  url: "/simulateur/", active: "simulateur",
  title: "Simulateur d'aménagement de bureaux · programme d'équipement · IASA Cameroun",
  desc: "Indiquez votre secteur et votre effectif : postes, salles de réunion, cabines, lounge, surface indicative. Envoyez le programme à IASA en un clic.",
  scripts: `<script type="module" src="/assets/js/sim.js"></script>`,
  body: `${crumbs([["Accueil", "/"], ["Simulateur", "/simulateur/"]])}
<section class="ptitle"><div class="wrap"><p class="kicker">Simulateur</p><h1>${split("Votre programme d'équipement en une minute.")}</h1><p class="lead">Choisissez un secteur, un effectif et une organisation. Le programme se met à jour tout seul.</p></div></section>
<section class="sec-tight"><div class="wrap sim" data-sim>
 <form data-sim-form>
  <fieldset><legend>Secteur</legend><div class="pills">${SECT.map((s, i) => `<label><input type="radio" name="secteur" value="${s.cle}"${i === 0 ? " checked" : ""}><span>${esc(s.court)}</span></label>`).join("")}</div></fieldset>
  <div class="fld"><label for="eff">Effectif : <output class="out-big" for="eff" data-eff-out>80</output> personnes</label><input id="eff" name="effectif" type="range" min="0" max="1000" step="1" value="0" data-log aria-describedby="eff-h"><p class="hint" id="eff-h">De 10 à 1 000 personnes.</p></div>
  <fieldset><legend>Organisation</legend><div class="pills">
   <label><input type="radio" name="org" value="presentiel"><span>Présentiel</span></label><label><input type="radio" name="org" value="hybride" checked><span>Hybride</span></label><label><input type="radio" name="org" value="flexible"><span>Flexible</span></label></div></fieldset>
  <div class="fld"><label for="cab">Cabines insonorisées</label><div class="numin"><input id="cab" name="cabines" type="number" min="0" max="200" inputmode="numeric"><span class="hint" data-cab-auto></span></div></div>
  <div class="fld"><label for="aud">Places d'auditorium</label><div class="numin"><input id="aud" name="auditorium" type="number" min="0" max="2000" step="10" value="0" inputmode="numeric"><span class="hint">par 10</span></div></div>
  <fieldset><legend>Finition des plateaux</legend><div class="pills"><label><input type="radio" name="plateaux" value="Mélaminé" checked><span>Mélaminé</span></label><label><input type="radio" name="plateaux" value="Stratifié"><span>Stratifié</span></label><label><input type="radio" name="plateaux" value="Bois"><span>Bois</span></label></div></fieldset>
  <fieldset><legend>Finition des assises</legend><div class="pills"><label><input type="radio" name="assises" value="Maille" checked><span>Maille</span></label><label><input type="radio" name="assises" value="Tissu"><span>Tissu</span></label><label><input type="radio" name="assises" value="Cuir"><span>Cuir</span></label></div></fieldset>
 </form>
 <div>
  <div aria-live="polite" data-sim-out></div>
  <div class="plan" data-sim-plan aria-hidden="true"></div>
  <p class="disclaim">Estimation indicative fondée sur des ratios d'aménagement usuels. Les quantités définitives sont arrêtées après le relevé de vos locaux.</p>
  <div class="btns"><button class="btn or" type="button" data-sim-send>Envoyer ce programme dans ma demande</button><a class="btn wa" data-sim-wa href="#" rel="noopener">${I.wa} Envoyer sur WhatsApp</a></div>
 </div>
</div></section>`,
});

// ---------- Demande ----------
{
  const pills = (name, items, type = "radio", req = false) => `<div class="pills">${items.map(([v, t]) => `<label><input type="${type}" name="${name}" value="${esc(v)}"${req ? " required" : ""}><span>${esc(t)}</span></label>`).join("")}</div>`;
  const ESP = ["Postes de travail", "Bureaux de direction", "Salles de réunion", "Salle du conseil", "Accueil et attente", "Lounge", "Cabines insonorisées", "Formation", "Auditorium", "Cafétéria", "Rangement et archives", "Vestiaires et casiers"];
  page({
    url: "/demande/",
    title: "Demander une étude d'aménagement · IASA, mobilier ACTIU au Cameroun",
    desc: "Décrivez votre projet en trois étapes : organisation, besoin, coordonnées. Joignez un plan ou un DAO. Réponse par WhatsApp, appel ou e-mail.",
    body: `${crumbs([["Accueil", "/"], ["Demande", "/demande/"]])}
<section class="ptitle"><div class="wrap"><p class="kicker">Demande d'étude</p><h1>${split("Décrivez votre projet. Nous revenons avec un plan.")}</h1><p class="lead">Trois étapes, deux minutes. Vous pouvez aussi <a class="link" href="${wa("Bonjour IASA, je souhaite une étude d'aménagement.")}" rel="noopener">nous écrire sur WhatsApp</a>.</p></div></section>
<section class="sec-tight"><div class="wrap">
<form class="form" method="post" action="${SITE.form_endpoint}" enctype="multipart/form-data" data-form novalidate>
 <ol class="progress" aria-label="Étapes" data-progress><li class="on">1. Votre organisation</li><li>2. Votre besoin</li><li>3. Vos coordonnées</li></ol>
 <div class="alert" data-form-err role="alert" hidden></div>
 <div class="hp" aria-hidden="true"><label>Ne pas remplir <input type="text" name="site_web" tabindex="-1" autocomplete="off"></label></div>
 <input type="hidden" name="selection" data-sel-field>
 <input type="hidden" name="programme" data-prog-field>

 <fieldset class="step" data-step="1"><legend class="sr">Votre organisation</legend>
  <div class="fld"><label for="f-org">Société ou institution <span class="req">*</span></label><input id="f-org" name="organisation" type="text" required autocomplete="organization"></div>
  <fieldset class="fld"><legend>Secteur <span class="req">*</span></legend>${pills("secteur", SECT.map((s) => [s.cle, s.court]).concat([["autre", "Autre"]]), "radio", true)}</fieldset>
  <div class="row2"><div class="fld"><label for="f-ville">Ville</label><select id="f-ville" name="ville">${SITE.villes.map((v) => `<option>${esc(v)}</option>`).join("")}</select></div>
  <div class="fld"><label for="f-type">Type de projet</label><select id="f-type" name="type_projet"><option value="nouveaux-locaux">Nouveaux locaux</option><option value="renouvellement">Renouvellement du mobilier</option><option value="extension">Extension</option><option value="appel-offres">Appel d'offres (DAO)</option><option value="echantillons">Voir des échantillons / rendez-vous</option></select></div></div>
 </fieldset>

 <fieldset class="step" data-step="2"><legend class="sr">Votre besoin</legend>
  <fieldset class="fld"><legend>Service attendu <span class="req">*</span></legend>${pills("service", [["plan-equipement", "Plan + équipement"], ["plan", "Plan seul"], ["achat", "Achat de mobilier"]], "radio", true)}</fieldset>
  <fieldset class="fld"><legend>Espaces à équiper</legend>${pills("espaces[]", ESP.map((e) => [e, e]), "checkbox")}</fieldset>
  <div class="row2"><div class="fld"><label for="f-eff">Effectif</label><input id="f-eff" name="effectif" type="number" min="1" inputmode="numeric"></div><div class="fld"><label for="f-surf">Surface (m²)</label><input id="f-surf" name="surface" type="number" min="1" inputmode="numeric"></div></div>
  <div class="row2"><div class="fld"><label for="f-ech">Échéance</label><select id="f-ech" name="echeance"><option>Moins de 3 mois</option><option>3 à 6 mois</option><option>6 à 12 mois</option><option>Plus de 12 mois</option><option>Je ne sais pas</option></select></div>
  <div class="fld"><label for="f-bud">Budget indicatif <!-- A VALIDER : tranches --></label><select id="f-bud" name="budget">${SITE.budgets.map((b) => `<option>${esc(b)}</option>`).join("")}</select></div></div>
  <div class="fld"><label for="f-msg">Message</label><textarea id="f-msg" name="message" placeholder="Décrivez vos locaux, vos contraintes, vos délais…"></textarea></div>
  <div class="fld"><label for="f-pj">Plan ou DAO (PDF ou image, 8 Mo max)</label><input id="f-pj" name="piece_jointe" type="file" accept=".pdf,image/*"><p class="hint">Facultatif.</p></div>
  <div class="fld" data-sel-recap hidden><span class="lbl">Votre sélection</span><ul class="selrecap" data-sel-recap-list></ul></div>
 </fieldset>

 <fieldset class="step" data-step="3"><legend class="sr">Vos coordonnées</legend>
  <div class="row2"><div class="fld"><label for="f-nom">Nom <span class="req">*</span></label><input id="f-nom" name="nom" type="text" required autocomplete="name"></div><div class="fld"><label for="f-fn">Fonction</label><input id="f-fn" name="fonction" type="text" autocomplete="organization-title"></div></div>
  <div class="row2"><div class="fld"><label for="f-tel">Téléphone <span class="req">*</span></label><input id="f-tel" name="telephone" type="tel" required autocomplete="tel" placeholder="6XX XX XX XX" pattern="[+0-9 ().-]{8,20}"><p class="hint">Format camerounais ou international.</p></div><div class="fld"><label for="f-mail">E-mail</label><input id="f-mail" name="email" type="email" autocomplete="email"></div></div>
  <fieldset class="fld"><legend>Comment préférez-vous être rappelé ?</legend>${pills("canal", [["WhatsApp", "WhatsApp"], ["Appel", "Appel"], ["E-mail", "E-mail"]])}</fieldset>
  <label class="check"><input type="checkbox" name="accord" value="oui" required> <span>J'accepte qu'IASA me recontacte au sujet de cette demande. <span class="req">*</span></span></label>
  <div class="fld" data-recap-wrap hidden><span class="lbl">Récapitulatif</span><div class="recap" data-recap></div></div>
 </fieldset>

 <div class="form-nav"><button class="btn ghost" type="button" data-prev-step hidden>← Retour</button><button class="btn" type="button" data-next-step hidden>Continuer →</button><button class="btn or" type="submit" data-submit>Envoyer ma demande</button></div>
</form>
<div class="okbox" data-ok hidden tabindex="-1"><p class="kicker">Demande envoyée</p><h2 class="h2">Merci. Nous revenons vers vous rapidement.</h2><p class="lead" style="margin:18px 0">Pour aller plus vite, envoyez aussi votre demande sur WhatsApp ou par e-mail :</p><div class="btns"><a class="btn wa" data-ok-wa href="#" rel="noopener">${I.wa} Envoyer aussi par WhatsApp</a><a class="btn ghost" data-ok-mail href="#">Envoyer aussi par e-mail</a></div></div>
</div></section>`,
    scripts: `<script type="module" src="/assets/js/form.js"></script>`,
  });
}

// ---------- Merci, mentions, 404 ----------
page({ url: "/merci/", noindex: true, title: "Merci · demande reçue · IASA Mobilier", desc: "Votre demande a bien été reçue.", body: `<section class="ptitle"><div class="wrap"><p class="kicker">Demande reçue</p><h1>${split("Merci. Nous revenons vers vous rapidement.")}</h1><p class="lead">Pour aller plus vite, écrivez-nous aussi sur WhatsApp.</p><div class="btns" style="margin-top:28px"><a class="btn wa" href="${wa("Bonjour IASA, je viens d'envoyer une demande d'étude depuis votre site.")}" rel="noopener">${I.wa} Écrire sur WhatsApp</a><a class="btn ghost" href="/collections/">Revenir aux collections</a></div></div></section>` });
page({
  url: "/mentions-legales/", title: "Mentions légales · IASA Mobilier", desc: "Mentions légales, données personnelles et crédits du site IASA Mobilier.",
  body: `${crumbs([["Accueil", "/"], ["Mentions légales", "/mentions-legales/"]])}<section class="ptitle"><div class="wrap prose"><h1 class="h2">Mentions légales</h1>
<h2>Éditeur</h2><p>${esc(SITE.raison_sociale)}, ${esc(SITE.adresse)}, Cameroun.<br>Téléphone : ${esc(SITE.telephone)} · E-mail : ${esc(SITE.email)}<br><!-- A VALIDER : RCCM, NIU, capital social, directeur de la publication --><span class="pill-note">RCCM, NIU et directeur de la publication à compléter</span></p>
<h2>Réalisation et maintenance</h2><p>Novatique.</p>
<h2>Hébergement</h2><p><!-- A VALIDER : hébergeur final -->Vercel Inc. (démonstration), puis Hostinger (production).</p>
<h2>Marques et photographies</h2><p>${esc(SITE.mention_actiu)} IASA Cameroun SA est distributeur officiel ACTIU au Cameroun. Les photographies de produits sont reproduites avec l'autorisation d'ACTIU.</p>
<h2>Données personnelles</h2><p>Les informations envoyées par le formulaire de demande servent uniquement à répondre à votre demande. Elles ne sont ni vendues ni cédées. Vous pouvez demander leur consultation ou leur suppression en écrivant à ${esc(SITE.email)}.</p>
<h2>Mesure d'audience</h2><p>Ce site n'utilise aucun traceur publicitaire ni outil de mesure d'audience tiers.</p></div></section>`,
});
page({ url: "/404", file: "404.html", noindex: true, title: "Page introuvable · IASA Mobilier", desc: "Cette page n'existe pas.", body: `<section class="ptitle"><div class="wrap"><p class="kicker">Erreur 404</p><h1>${split("Cette pièce n'existe pas.")}</h1><p class="lead">La page demandée a été déplacée ou n'a jamais existé.</p><div class="btns" style="margin-top:28px"><a class="btn" href="/">Retour à l'accueil</a><a class="btn ghost" href="/collections/">Voir les collections</a></div></div></section>` });

// ---------- sitemap, robots, données JS ----------
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((u) => `<url><loc>${abs(u)}</loc></url>`).join("\n")}\n</urlset>\n`);
write("robots.txt", SITE.SITE_LIVE ? `User-agent: *\nAllow: /\nSitemap: ${abs("/sitemap.xml")}\n` : `# Site en démonstration : indexation bloquée (SITE_LIVE=false dans data/site.json)\nUser-agent: *\nDisallow: /\n`);
// Données compactes pour le simulateur
const simData = { secteurs: SECT.map((s) => ({ cle: s.cle, nom: s.nom, collections: s.collections })), noms: Object.fromEntries(COLS.map((c) => [c.slug, c.nom])), img: Object.fromEntries(COLS.map((c) => [c.slug, photo(c.slug, cover(c)).small])) };
write("assets/js/sim-data.js", `export default ${JSON.stringify(simData)};\n`);
console.log(`OK : ${pages.length} pages indexables + merci/404 · ${COLS.length} produits · ${TOTAL_PHOTOS} photos · version ${VERSION}`);
