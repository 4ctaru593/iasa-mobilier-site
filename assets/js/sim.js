// Simulateur de programme d'équipement (brief §6.7). Règles indicatives.
import D from "./sim-data.js";
import { sel, waLink, toast } from "./site.js";

const $ = (s, r = document) => r.querySelector(s);
const ORG = {
  presentiel: { nom: "présentiel", postes: 1.0, salle: 18, cabine: 25, lounge: 0.05 },
  hybride: { nom: "hybride", postes: 0.7, salle: 14, cabine: 15, lounge: 0.1 },
  flexible: { nom: "flexible", postes: 0.55, salle: 12, cabine: 12, lounge: 0.15 },
};
const K0 = { dir: 60, salles: 1, cabines: 1, cabinesAjout: 0, lounge: 1, attente: 0.1, casiers: false };
const K = {
  admin: { dir: 20, salles: 1.3, attente: 0.2 }, hotel: { lounge: 3, salles: 1.5, cabines: 0.6 }, sante: { attente: 0.6, lounge: 0.5 },
  telecom: { cabines: 1.8 }, auto: { lounge: 2.5, attente: 0.3 }, industrie: { cabines: 1.2, cabinesAjout: 2, casiers: true },
  banque: { attente: 0.3, dir: 40 }, edu: { salles: 1.2, cabines: 0.6 },
};
// Collection proposée pour chaque ligne, par secteur
const C0 = { postes: "vital-pro", sieges: "stay", salles: "trama", chaises: "urban-plus", cabines: "qyos", lounge: "noom-10-20", attente: "avant", auditorium: "spacio", casiers: "taquillas", caissons: "bucks", direction: "arkitek", fauteuils: "tnk-500" };
const C = {
  admin: { chaises: "noom-60", attente: "passport", fauteuils: "tnk-500" },
  hotel: { lounge: "meetia", attente: "bend", salles: "talent", chaises: "whass" },
  sante: { attente: "transit", chaises: "spacio" },
  telecom: { sieges: "trim", chaises: "urban", lounge: "longo-lounge", postes: "vital-pro" },
  auto: { lounge: "longo-lounge", attente: "smara", postes: "prisma", fauteuils: "cron", salles: "tabula", chaises: "urban" },
  industrie: { sieges: "trim", salles: "talent", chaises: "spacio", attente: "spacio" },
  banque: { postes: "ofimat-plus", chaises: "noom-30", attente: "avant", lounge: "uma" },
  edu: { postes: "talent", salles: "trama", chaises: "whass", lounge: "tabula" },
};
const LBL = { postes: "Postes de travail", sieges: "Sièges de travail", salles: "Salles de réunion (tables)", chaises: "Chaises de réunion", cabines: "Cabines insonorisées", lounge: "Places lounge", attente: "Places d'attente", auditorium: "Places d'auditorium", casiers: "Casiers", caissons: "Caissons", direction: "Bureaux de direction", fauteuils: "Fauteuils de direction" };

export function compute({ secteur, effectif, org, cabines, auditorium = 0 }) {
  const o = ORG[org] || ORG.hybride, k = { ...K0, ...(K[secteur] || {}) }, e = Math.max(1, effectif);
  const r = {};
  r.postes = Math.ceil(e * o.postes);
  r.sieges = r.postes;
  r.salles = Math.ceil((e / o.salle) * k.salles);
  r.chaises = r.salles * 8;
  r.cabinesAuto = Math.ceil((e / o.cabine) * k.cabines) + k.cabinesAjout;
  r.cabines = Number.isFinite(cabines) && cabines >= 0 ? cabines : r.cabinesAuto;
  r.lounge = Math.max(2, Math.ceil(e * o.lounge * k.lounge));
  r.attente = Math.ceil(e * k.attente);
  r.auditorium = Math.round((auditorium || 0) / 10) * 10;
  if (org === "flexible" || k.casiers) r.casiers = e; else r.caissons = r.postes;
  r.direction = Math.max(1, Math.round(e / k.dir));
  r.fauteuils = r.direction;
  r.surfMin = r.postes * 10 + r.auditorium * 1;
  r.surfMax = r.postes * 12 + Math.round(r.auditorium * 1.3);
  const cols = { ...C0, ...(C[secteur] || {}) };
  r.lignes = Object.keys(LBL).filter((x) => r[x] > 0).map((x) => ({ cle: x, label: LBL[x], q: r[x], slug: cols[x], nom: D.noms[cols[x]] }));
  return r;
}

const table = (r) => `<table class="prog"><caption class="sr">Programme d'équipement</caption><thead><tr><th scope="col">Qté</th><th scope="col">Poste</th><th scope="col">Collection proposée</th></tr></thead><tbody>
${r.lignes.map((l) => `<tr><td class="q">${l.q}</td><td>${l.label}</td><td><a href="/collections/${l.slug}/">${l.nom}</a></td></tr>`).join("")}</tbody></table>`;

export function text(r, p) {
  const s = D.secteurs.find((x) => x.cle === p.secteur);
  return `Programme indicatif (simulateur IASA)\nSecteur : ${s?.nom}\nEffectif : ${p.effectif} personnes, organisation ${ORG[p.org].nom}\n` +
    r.lignes.map((l) => `- ${l.q} × ${l.label} (${l.nom})`).join("\n") +
    `\nSurface indicative : ${r.surfMin} à ${r.surfMax} m²` + (p.plateaux ? `\nFinitions : plateaux ${p.plateaux}, assises ${p.assises}` : "");
}

function plan(r) {
  const W = 800, H = 480, pad = 24;
  const g = [];
  g.push(`<rect x="4" y="4" width="${W - 8}" height="${H - 8}" fill="#F7F4EE" stroke="#1F1B16" stroke-width="4"/>`);
  // zone plateau à gauche
  const zw = 470, zh = H - pad * 2;
  const maxSym = 96, per = Math.max(1, Math.ceil(r.postes / maxSym)), n = Math.ceil(r.postes / per);
  const cols = Math.ceil(Math.sqrt(n * (zw / zh))), rows = Math.ceil(n / cols);
  const cw = zw / cols, ch = Math.min(zh / rows, cw * 0.9);
  for (let i = 0; i < n; i++) { const x = pad + (i % cols) * cw, y = pad + Math.floor(i / cols) * ch; g.push(`<rect x="${(x + cw * 0.12).toFixed(1)}" y="${(y + ch * 0.18).toFixed(1)}" width="${(cw * 0.76).toFixed(1)}" height="${(ch * 0.5).toFixed(1)}" fill="#CFCAC2"/><circle cx="${(x + cw / 2).toFixed(1)}" cy="${(y + ch * 0.82).toFixed(1)}" r="${Math.min(cw, ch) * 0.1}" fill="#9C978F"/>`); }
  g.push(`<text x="${pad}" y="${H - 8}" font-size="13" fill="#5E554A" font-family="Archivo,sans-serif">Plateau : ${r.postes} postes${per > 1 ? ` (1 symbole = ${per} postes)` : ""}</text>`);
  // colonne droite : salles, cabines, direction, lounge
  const x0 = 520, cw2 = W - x0 - pad;
  let y = pad;
  const salles = Math.min(r.salles, 4);
  for (let i = 0; i < salles; i++) { const sw = (cw2 - 10 * (salles - 1)) / salles; g.push(`<rect x="${x0 + i * (sw + 10)}" y="${y}" width="${sw}" height="90" fill="none" stroke="#1F1B16" stroke-width="2"/><rect x="${x0 + i * (sw + 10) + sw * 0.2}" y="${y + 30}" width="${sw * 0.6}" height="30" fill="#E2602A"/>`); }
  g.push(`<text x="${x0}" y="${y + 106}" font-size="13" fill="#5E554A" font-family="Archivo,sans-serif">${r.salles} salle${r.salles > 1 ? "s" : ""} de réunion</text>`);
  y += 124;
  const cab = Math.min(r.cabines, 10);
  for (let i = 0; i < cab; i++) g.push(`<rect x="${x0 + (i % 5) * 52}" y="${y + Math.floor(i / 5) * 52}" width="42" height="42" fill="#E2602A"/>`);
  g.push(`<text x="${x0}" y="${y + (cab > 5 ? 116 : 64)}" font-size="13" fill="#5E554A" font-family="Archivo,sans-serif">${r.cabines} cabine${r.cabines > 1 ? "s" : ""}</text>`);
  y += cab > 5 ? 134 : 82;
  const dir = Math.min(r.direction, 4);
  for (let i = 0; i < dir; i++) g.push(`<rect x="${x0 + i * 66}" y="${y}" width="56" height="56" fill="#EFE9DF" stroke="#1F1B16"/><rect x="${x0 + i * 66 + 12}" y="${y + 18}" width="32" height="16" fill="#3A342D"/>`);
  g.push(`<text x="${x0}" y="${y + 72}" font-size="13" fill="#5E554A" font-family="Archivo,sans-serif">${r.direction} bureau${r.direction > 1 ? "x" : ""} de direction</text>`);
  y += 90;
  if (y < H - 40) { const lg = Math.min(r.lounge, 8); for (let i = 0; i < lg; i++) g.push(`<circle cx="${x0 + 14 + i * 32}" cy="${y + 14}" r="12" fill="#5E554A"/>`); g.push(`<text x="${x0}" y="${y + 44}" font-size="13" fill="#5E554A" font-family="Archivo,sans-serif">Lounge : ${r.lounge} places</text>`); }
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Plan schématique vu de dessus">${g.join("")}</svg>`;
}

// ---------- Aperçu (pages secteur) ----------
document.querySelectorAll("[data-sim-preview]").forEach((el) => {
  const p = { secteur: el.dataset.secteur, effectif: +el.dataset.effectif, org: el.dataset.org };
  const r = compute(p);
  el.innerHTML = table(r) + `<p class="small mut" style="margin-top:12px">Surface indicative : ${r.surfMin} à ${r.surfMax} m². Estimation fondée sur des ratios usuels, à confirmer après relevé.</p>`;
});

// ---------- Page simulateur ----------
const root = $("[data-sim]");
if (root) {
  const f = $("[data-sim-form]", root), out = $("[data-sim-out]", root), pl = $("[data-sim-plan]", root);
  const range = f.effectif, effOut = $("[data-eff-out]", f), cabIn = f.cabines, cabAuto = $("[data-cab-auto]", f);
  const toEff = (v) => Math.round(10 * Math.pow(100, v / 1000));
  const toV = (e) => Math.round((1000 * Math.log(Math.max(10, Math.min(1000, e)) / 10)) / Math.log(100));
  let cabTouched = false;
  const q = new URLSearchParams(location.search);
  if (q.get("secteur")) { const r = f.querySelector(`[name=secteur][value="${q.get("secteur")}"]`); if (r) r.checked = true; }
  if (q.get("org")) { const r = f.querySelector(`[name=org][value="${q.get("org")}"]`); if (r) r.checked = true; }
  range.value = toV(+q.get("effectif") || 80);
  let state, res;
  const upd = () => {
    const eff = toEff(+range.value);
    effOut.textContent = eff;
    range.setAttribute("aria-valuetext", `${eff} personnes`);
    state = { secteur: f.secteur.value, effectif: eff, org: f.org.value, auditorium: +f.auditorium.value || 0, plateaux: f.plateaux.value, assises: f.assises.value };
    const auto = compute({ ...state }).cabinesAuto;
    if (!cabTouched) cabIn.value = auto;
    cabAuto.textContent = `calcul automatique : ${auto}`;
    res = compute({ ...state, cabines: cabIn.value === "" ? undefined : +cabIn.value });
    out.innerHTML = table(res) + `<div class="surf"><div><span class="small mut">Surface indicative</span><b>${res.surfMin} – ${res.surfMax} m²</b></div><div><span class="small mut">Finitions</span><b style="font-size:20px">Plateaux ${state.plateaux.toLowerCase()} · assises ${state.assises.toLowerCase()}</b></div></div>`;
    pl.innerHTML = plan(res);
    $("[data-sim-wa]", root).href = waLink(`Bonjour IASA, voici mon programme :\n${text(res, state)}`);
  };
  f.addEventListener("input", (e) => { if (e.target === cabIn) cabTouched = cabIn.value !== ""; upd(); });
  f.addEventListener("submit", (e) => e.preventDefault());
  upd();
  $("[data-sim-send]", root).addEventListener("click", () => {
    res.lignes.forEach((l) => {
      const cur = sel.get().find((x) => x.slug === l.slug);
      if (cur) sel.qty(l.slug, Math.max(cur.qty, l.q)); else sel.add({ slug: l.slug, name: l.nom, img: D.img[l.slug] }, l.q);
    });
    try { localStorage.setItem("iasa-prog", JSON.stringify({ text: text(res, state), secteur: state.secteur, effectif: state.effectif })); } catch {}
    toast("Programme ajouté à votre demande");
    location.href = `/demande/?secteur=${state.secteur}&from=simulateur`;
  });
}
