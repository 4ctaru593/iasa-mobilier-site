// Formulaire de demande en 3 étapes (brief §6.8)
import { sel, waLink } from "./site.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const f = $("[data-form]");
if (f) {
  const DATA = JSON.parse($("#site-data").textContent);
  const steps = $$("[data-step]", f), prog = $$("[data-progress] li", f);
  const prevB = $("[data-prev-step]", f), nextB = $("[data-next-step]", f), sub = $("[data-submit]", f), err = $("[data-form-err]", f);
  let cur = 0;

  // Pré-remplissage depuis l'URL
  const q = new URLSearchParams(location.search);
  const typeMap = { amenagement: "nouveaux-locaux", "appel-offres": "appel-offres", echantillons: "echantillons" };
  if (q.get("type")) f.type_projet.value = typeMap[q.get("type")] || f.type_projet.value;
  if (q.get("secteur")) { const r = f.querySelector(`[name=secteur][value="${q.get("secteur")}"]`); if (r) r.checked = true; }
  if (q.get("service")) { const r = f.querySelector(`[name=service][value="${q.get("service")}"]`); if (r) r.checked = true; }
  if (q.get("produit")) {
    const b = document.querySelector(`[data-add="${q.get("produit")}"]`);
    const s = q.get("produit");
    if (!sel.has(s)) {
      const name = s.replace(/-/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());
      sel.add({ slug: s, name: b?.dataset.name || name, img: b?.dataset.img || `/img/c/${s}-1-s.webp` });
    }
    if (q.get("fiche")) f.message.value = `Merci de m'envoyer la fiche technique de la collection ${s}.\n`;
  }
  let progText = "";
  try { const p = JSON.parse(localStorage.getItem("iasa-prog") || "null"); if (p && q.get("from") === "simulateur") { progText = p.text; if (!f.effectif.value) f.effectif.value = p.effectif; } } catch {}

  const syncSel = () => {
    f.selection.value = sel.text();
    f.programme.value = progText;
    const wrap = $("[data-sel-recap]", f), ul = $("[data-sel-recap-list]", f);
    const v = sel.get();
    wrap.hidden = !v.length;
    ul.innerHTML = v.map((x) => `<li><span>${x.name}</span><b>× ${x.qty}</b></li>`).join("");
  };
  document.addEventListener("sel:change", syncSel); syncSel();

  // Validation
  const fieldErr = (el, msg) => {
    const box = el.closest(".fld") || el.closest(".check") || el.parentElement;
    box.classList.toggle("bad", !!msg);
    let e = box.querySelector(":scope > .err");
    if (msg) { if (!e) { e = document.createElement("p"); e.className = "err"; e.id = "err-" + (el.name || Math.random().toString(36).slice(2)); box.append(e); } e.textContent = msg; el.setAttribute("aria-describedby", e.id); el.setAttribute("aria-invalid", "true"); }
    else { e?.remove(); el.removeAttribute("aria-invalid"); }
  };
  const validate = (i) => {
    let first = null;
    const scope = steps[i];
    const groups = new Set();
    $$("input,select,textarea", scope).forEach((el) => {
      if (el.type === "radio") { if (el.required) groups.add(el.name); return; }
      let msg = "";
      if (el.required && el.type === "checkbox" && !el.checked) msg = "Merci de cocher cette case.";
      else if (el.required && !el.value.trim()) msg = "Ce champ est obligatoire.";
      else if (el.type === "tel" && el.value && !/^[+0-9 ().-]{8,20}$/.test(el.value)) msg = "Numéro de téléphone invalide.";
      else if (el.type === "email" && el.value && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value)) msg = "Adresse e-mail invalide.";
      else if (el.type === "file" && el.files[0] && el.files[0].size > 8 * 1024 * 1024) msg = "Fichier trop lourd : 8 Mo maximum.";
      if (el.type !== "hidden" && !el.closest(".hp")) fieldErr(el, msg);
      if (msg && !first) first = el;
    });
    groups.forEach((n) => {
      const r = $$(`[name="${n}"]`, scope), ok = r.some((x) => x.checked), fs = r[0].closest("fieldset");
      fs.classList.toggle("bad", !ok);
      let e = fs.querySelector(":scope > .err");
      if (!ok) { if (!e) { e = document.createElement("p"); e.className = "err"; fs.append(e); } e.textContent = "Merci de choisir une option."; if (!first) first = r[0]; } else e?.remove();
    });
    if (first) { first.focus(); err.hidden = false; err.textContent = "Certains champs sont à compléter."; } else err.hidden = true;
    return !first;
  };

  const summary = () => {
    const fd = new FormData(f), g = (k) => fd.getAll(k).filter(Boolean).join(", ");
    const secteur = f.querySelector("[name=secteur]:checked")?.nextElementSibling.textContent || "";
    const service = f.querySelector("[name=service]:checked")?.nextElementSibling.textContent || "";
    return [
      `Organisation : ${g("organisation")}`, `Secteur : ${secteur}`, `Ville : ${g("ville")}`, `Projet : ${f.type_projet.selectedOptions[0].text}`,
      `Service : ${service}`, g("espaces[]") && `Espaces : ${g("espaces[]")}`, g("effectif") && `Effectif : ${g("effectif")}`, g("surface") && `Surface : ${g("surface")} m²`,
      `Échéance : ${g("echeance")}`, `Budget : ${g("budget")}`, g("message") && `Message : ${g("message")}`,
      sel.get().length && `Sélection :\n${sel.text()}`, progText && progText,
      `Contact : ${g("nom")}${g("fonction") ? ", " + g("fonction") : ""} · ${g("telephone")}${g("email") ? " · " + g("email") : ""}`, g("canal") && `Rappel préféré : ${g("canal")}`,
    ].filter(Boolean).join("\n");
  };

  const show = (i) => {
    cur = i;
    steps.forEach((s, j) => (s.hidden = j !== i));
    prog.forEach((p, j) => { p.classList.toggle("on", j <= i); if (j === i) p.setAttribute("aria-current", "step"); else p.removeAttribute("aria-current"); });
    prevB.hidden = i === 0; nextB.hidden = i === steps.length - 1; sub.hidden = i !== steps.length - 1;
    if (i === steps.length - 1) { $("[data-recap-wrap]", f).hidden = false; $("[data-recap]", f).textContent = summary(); }
  };
  nextB.addEventListener("click", () => { if (validate(cur)) { show(cur + 1); steps[cur].querySelector("input,select")?.focus(); f.scrollIntoView({ block: "start" }); } });
  prevB.addEventListener("click", () => show(cur - 1));
  f.addEventListener("input", () => { if (cur === steps.length - 1) $("[data-recap]", f).textContent = summary(); });
  show(0);

  const fallback = (text) => {
    const wa = waLink(`Bonjour IASA, voici ma demande :\n${text}`);
    const mail = `mailto:${DATA.email}?subject=${encodeURIComponent("Demande d'étude · site IASA")}&body=${encodeURIComponent(text)}`;
    return { wa, mail };
  };

  f.addEventListener("submit", async (e) => {
    e.preventDefault();
    for (let i = 0; i < steps.length; i++) if (!validate(i)) { show(i); validate(i); return; }
    syncSel();
    const text = summary(), links = fallback(text);
    sub.disabled = true; sub.textContent = "Envoi…";
    let ok = false;
    try {
      const r = await fetch(f.action, { method: "POST", body: new FormData(f), headers: { Accept: "application/json" } });
      ok = r.ok;
    } catch {}
    sub.disabled = false; sub.textContent = "Envoyer ma demande";
    if (ok) {
      f.hidden = true;
      const box = $("[data-ok]"); box.hidden = false;
      $("[data-ok-wa]", box).href = links.wa; $("[data-ok-mail]", box).href = links.mail;
      box.focus();
      sel.set([]); try { localStorage.removeItem("iasa-prog"); } catch {}
    } else {
      err.hidden = false;
      err.innerHTML = `L'envoi n'a pas abouti. Votre demande n'est pas perdue : envoyez-la en un clic <a class="link" href="${links.wa}" rel="noopener">par WhatsApp</a> ou <a class="link" href="${links.mail}">par e-mail</a>.`;
      err.focus?.(); err.scrollIntoView({ block: "center" });
    }
  });
}
