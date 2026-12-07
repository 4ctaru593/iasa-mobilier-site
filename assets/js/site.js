// IASA Mobilier — script partagé (modules ES natifs, aucune dépendance)
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const DATA = JSON.parse($("#site-data")?.textContent || "{}");
export const waLink = (t) => `https://wa.me/${DATA.wa}?text=${encodeURIComponent(t)}`;

// ---------- Sélection « Ma demande » (localStorage iasa-sel) ----------
const KEY = "iasa-sel";
export const sel = {
  get() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } },
  set(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch {} render(); },
  has(s) { return this.get().some((x) => x.slug === s); },
  add(item, qty = 1) { const v = this.get(); const f = v.find((x) => x.slug === item.slug); if (f) f.qty += qty; else v.push({ ...item, qty }); this.set(v); },
  qty(s, q) { this.set(this.get().map((x) => (x.slug === s ? { ...x, qty: Math.max(1, q | 0) } : x))); },
  rm(s) { this.set(this.get().filter((x) => x.slug !== s)); },
  text() { return this.get().map((x) => `- ${x.name} × ${x.qty}`).join("\n"); },
};
window.iasaSel = sel;

function toast(msg) {
  const t = $("[data-toast]"); if (!t) return;
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2200);
}
export { toast };

function render() {
  const v = sel.get();
  const n = v.length;
  $$("[data-sel-count]").forEach((e) => { e.textContent = n || ""; e.dataset.n = n; });
  $$("[data-add]").forEach((b) => {
    const on = v.some((x) => x.slug === b.dataset.add);
    b.setAttribute("aria-pressed", on);
    if (b.dataset.labelOn) b.textContent = on ? b.dataset.labelOn : b.dataset.labelOff;
    else b.textContent = on ? "✓" : "+";
  });
  const list = $("[data-sel-list]");
  if (list) {
    list.innerHTML = v.length ? v.map((x) => `<li><img src="${x.img}" alt="" width="64" height="48"><div><a href="/collections/${x.slug}/">${x.name}</a><br><button class="rm" type="button" data-rm="${x.slug}">Retirer</button></div>
      <div class="qty"><button type="button" data-q="-1" data-s="${x.slug}" aria-label="Moins">−</button><input type="number" min="1" value="${x.qty}" data-qi="${x.slug}" aria-label="Quantité ${x.name}"><button type="button" data-q="1" data-s="${x.slug}" aria-label="Plus">+</button></div></li>`).join("")
      : `<li class="empty" style="display:block">Votre demande est vide. Ajoutez des collections avec le bouton « + », ou <a class="link" href="/simulateur/">utilisez le simulateur</a>.</li>`;
  }
  const w = $("[data-sel-wa]");
  if (w) w.href = waLink(`Bonjour IASA, je souhaite un devis pour :\n${sel.text() || "(sélection vide)"}`);
  document.dispatchEvent(new CustomEvent("sel:change"));
}

document.addEventListener("click", (e) => {
  const add = e.target.closest("[data-add]");
  if (add) {
    e.preventDefault();
    const s = add.dataset.add;
    if (sel.has(s)) { sel.rm(s); toast(`${add.dataset.name} retiré de votre demande`); }
    else { sel.add({ slug: s, name: add.dataset.name, img: add.dataset.img }); toast(`${add.dataset.name} ajouté à votre demande`); }
    return;
  }
  const q = e.target.closest("[data-q]");
  if (q) { const it = sel.get().find((x) => x.slug === q.dataset.s); if (it) sel.qty(it.slug, it.qty + +q.dataset.q); return; }
  const rm = e.target.closest("[data-rm]");
  if (rm) { sel.rm(rm.dataset.rm); return; }
  if (e.target.closest("[data-open-drawer]")) { openDrawer(); return; }
  if (e.target.closest("[data-close-drawer]")) { closeDrawer(); return; }
  const cp = e.target.closest("[data-copy]");
  if (cp) { navigator.clipboard?.writeText(cp.dataset.copy).then(() => toast("Lien copié"), () => toast(cp.dataset.copy)); }
});
document.addEventListener("change", (e) => { const i = e.target.closest("[data-qi]"); if (i) sel.qty(i.dataset.qi, +i.value); });
addEventListener("storage", (e) => { if (e.key === KEY) render(); });

// ---------- Tiroir ----------
let lastFocus;
const drawer = $("#drawer");
function openDrawer() {
  lastFocus = document.activeElement;
  drawer.hidden = false; drawer.classList.add("open"); document.body.style.overflow = "hidden";
  $(".x", drawer).focus();
}
function closeDrawer() {
  drawer.classList.remove("open"); drawer.hidden = true; document.body.style.overflow = "";
  lastFocus?.focus();
}
function trap(container, e) {
  const f = $$('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])', container).filter((x) => x.offsetParent !== null);
  if (!f.length) return;
  if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
  else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
}
document.addEventListener("keydown", (e) => {
  if (drawer?.classList.contains("open")) {
    if (e.key === "Escape") closeDrawer();
    if (e.key === "Tab") trap(drawer, e);
  }
});

// ---------- Menu ----------
const burger = $(".burger"), nav = $("#nav");
burger?.addEventListener("click", () => {
  const o = nav.classList.toggle("open");
  burger.setAttribute("aria-expanded", o);
  burger.setAttribute("aria-label", o ? "Fermer le menu" : "Ouvrir le menu");
  document.body.style.overflow = o ? "hidden" : "";
});
$$(".has-mega > .navbtn").forEach((b) => {
  b.addEventListener("click", () => {
    const li = b.parentElement, o = !li.classList.contains("open");
    $$(".has-mega.open").forEach((x) => { x.classList.remove("open"); x.firstElementChild.setAttribute("aria-expanded", "false"); });
    li.classList.toggle("open", o); b.setAttribute("aria-expanded", o);
  });
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") $$(".has-mega.open").forEach((x) => { x.classList.remove("open"); x.firstElementChild.setAttribute("aria-expanded", "false"); x.firstElementChild.focus(); });
});
document.addEventListener("click", (e) => { if (!e.target.closest(".has-mega")) $$(".has-mega.open").forEach((x) => { x.classList.remove("open"); x.firstElementChild.setAttribute("aria-expanded", "false"); }); });

// ---------- Onglets (ARIA tabs) ----------
$$('[role="tablist"]').forEach((tl) => {
  const tabs = $$('[role="tab"]', tl);
  const show = (t, focus) => {
    tabs.forEach((x) => { const on = x === t; x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute("aria-controls")).hidden = !on; });
    if (focus) t.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => show(t));
    t.addEventListener("keydown", (e) => {
      const k = { ArrowRight: 1, ArrowLeft: -1, Home: -i, End: tabs.length - 1 - i }[e.key];
      if (k !== undefined) { e.preventDefault(); show(tabs[(i + k + tabs.length) % tabs.length], true); }
    });
  });
});

// ---------- Apparitions (titres mot par mot, images par le bas) ----------
$$("[data-split]").forEach((el) => {
  el.innerHTML = el.textContent.split(/\s+/).map((w, i) => `<span class="wd"><span style="transition-delay:${Math.min(i * 45, 600)}ms">${w}</span></span>`).join(" ");
});
if (!RM && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { rootMargin: "0px 0px -8% 0px" });
  $$("[data-split],.reveal").forEach((e) => io.observe(e));
} else $$("[data-split],.reveal").forEach((e) => e.classList.add("in"));

// Manifeste : les mots s'allument au défilement
const man = $("[data-manifesto]");
if (man) {
  man.innerHTML = man.textContent.split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(" ");
  const ws = $$(".w", man);
  if (RM) ws.forEach((w) => w.classList.add("on"));
  else {
    const upd = () => {
      const r = man.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35)));
      const k = Math.round(p * ws.length);
      ws.forEach((w, i) => w.classList.toggle("on", i < k));
    };
    addEventListener("scroll", upd, { passive: true }); upd();
  }
}

// ---------- Curseur « Voir » (ordinateur uniquement) ----------
if (!RM && matchMedia("(hover:hover) and (pointer:fine)").matches) {
  const c = document.createElement("div"); c.className = "cursor"; c.textContent = "Voir"; c.setAttribute("aria-hidden", "true");
  document.body.append(c);
  addEventListener("mousemove", (e) => { c.style.left = e.clientX + "px"; c.style.top = e.clientY + "px"; }, { passive: true });
  document.addEventListener("mouseover", (e) => c.classList.toggle("on", !!e.target.closest("[data-cursor], .card .ph, .mosaic button, .tile")));
}

// ---------- Lookbook ----------
$$("[data-look]").forEach((b) => b.addEventListener("click", () => {
  $$("[data-look]").forEach((x) => x.setAttribute("aria-pressed", x === b));
  $$("[data-lookbook] a").forEach((a) => (a.hidden = !!b.dataset.look && a.dataset.u !== b.dataset.look));
}));

// ---------- Catalogue filtrable ----------
const cat = $("[data-catalogue]");
if (cat) {
  const grid = $(".cards", cat), items = $$(".card", grid);
  const q = $("#q"), tri = $("#tri"), chips = $$(".fchip[data-u]"), cnt = $("[data-rescount]"), empty = $("[data-empty]");
  const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const st = new URLSearchParams(location.search);
  let u = st.get("univers") || "";
  q.value = st.get("q") || ""; tri.value = st.get("tri") || "cat";
  const apply = (push = true) => {
    const term = norm(q.value.trim());
    let n = 0;
    items.forEach((it) => { const ok = (!u || it.dataset.u === u) && (!term || norm(it.dataset.q).includes(term)); it.hidden = !ok; if (ok) n++; });
    const key = { cat: (a) => +a.dataset.i, az: (a) => a.dataset.name, ph: (a) => -a.dataset.n }[tri.value];
    items.slice().sort((a, b) => (key(a) > key(b) ? 1 : key(a) < key(b) ? -1 : +a.dataset.i - +b.dataset.i)).forEach((x) => grid.append(x));
    chips.forEach((c) => c.setAttribute("aria-pressed", c.dataset.u === u));
    cnt.textContent = `${n} collection${n > 1 ? "s" : ""}`; empty.hidden = n > 0;
    if (push) {
      const p = new URLSearchParams(); if (u) p.set("univers", u); if (q.value.trim()) p.set("q", q.value.trim()); if (tri.value !== "cat") p.set("tri", tri.value);
      history.replaceState(null, "", location.pathname + (p.toString() ? "?" + p : ""));
    }
  };
  chips.forEach((c) => c.addEventListener("click", () => { u = c.dataset.u; apply(); }));
  q.addEventListener("input", () => apply()); tri.addEventListener("change", () => apply());
  apply(false);
}

// ---------- Galerie produit + plein écran ----------
const gal = $("[data-gallery]");
if (gal) {
  const imgs = $$("[data-stage] img", gal), th = $$("[data-thumbs] button", gal), ctr = $("[data-ctr]", gal);
  let i = 0;
  const go = (k) => {
    i = (k + imgs.length) % imgs.length;
    const load = (im) => { if (im && im.dataset.src) { im.srcset = im.dataset.srcset; im.src = im.dataset.src; delete im.dataset.src; } };
    load(imgs[i]); load(imgs[(i + 1) % imgs.length]);
    imgs.forEach((im, j) => im.classList.toggle("on", j === i));
    th.forEach((b, j) => b.setAttribute("aria-current", j === i));
    th[i]?.scrollIntoView({ block: "nearest", inline: "nearest" });
    ctr.textContent = `${i + 1} / ${imgs.length}`;
  };
  $("[data-prev]", gal).onclick = () => go(i - 1);
  $("[data-next]", gal).onclick = () => go(i + 1);
  th.forEach((b, j) => (b.onclick = () => go(j)));
  addEventListener("load", () => setTimeout(() => { const im = imgs[1]; if (im?.dataset.src) { im.srcset = im.dataset.srcset; im.src = im.dataset.src; delete im.dataset.src; } }, 800));
  const stage = $("[data-stage]", gal);
  let x0 = null;
  stage.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  stage.addEventListener("touchend", (e) => { if (x0 === null) return; const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 40) go(i + (d < 0 ? 1 : -1)); x0 = null; });
  stage.tabIndex = 0;
  stage.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") go(i + 1); if (e.key === "ArrowLeft") go(i - 1); });

  const lb = $("[data-lb]"), lbi = $("img", lb), lbc = $(".lb-c", lb);
  let li = 0, back;
  const lgo = (k) => { li = (k + imgs.length) % imgs.length; lbi.src = imgs[li].dataset.full; lbi.alt = imgs[li].alt; lbc.textContent = `${li + 1} / ${imgs.length}`; };
  const open = (k) => { back = document.activeElement; lgo(k); lb.classList.add("open"); document.body.style.overflow = "hidden"; $(".lb-x", lb).focus(); };
  const close = () => { lb.classList.remove("open"); document.body.style.overflow = ""; back?.focus(); };
  $("[data-zoom]", gal).onclick = () => open(i);
  $$("[data-mosaic] [data-open]").forEach((b) => (b.onclick = () => open(+b.dataset.open)));
  $(".lb-x", lb).onclick = close; $(".lb-p", lb).onclick = () => lgo(li - 1); $(".lb-n", lb).onclick = () => lgo(li + 1);
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close(); if (e.key === "ArrowRight") lgo(li + 1); if (e.key === "ArrowLeft") lgo(li - 1); if (e.key === "Tab") trap(lb, e);
  });
}

render();
