// Éléments communs à toutes les pages : tête, barre, menu, pied.
import { readFileSync } from 'node:fs';

const bloc = (nom) => readFileSync(new URL(`../pages/blocs/${nom}.html`, import.meta.url), 'utf8');
export const LOGO = bloc('logo-iasa');
export const MAIL = 'contact@iasa-cameroun.com';
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const FLECHE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';

const NAV = [['/actiu/', 'ACTIU'], ['/ofifran/', 'Ofifran'], ['/#services', 'Services'], ['/#secteurs', 'Secteurs'], ['/simulateur/', 'Simulateur']];

const nav = (page) => NAV.map(([h, t]) => {
  // Sur l'accueil, les ancres restent dans la page pour que la barre suive le défilement.
  const lien = page.chemin === '/' ? h.replace('/#', '#') : h;
  return `<a href="${lien}"${h === page.rubrique ? ' aria-current="page"' : ''}>${t}</a>`;
}).join('');

export function entete(page) {
  return `<div class="prog" id="prog" aria-hidden="true"></div>
<a class="saut" href="#contenu">Aller au contenu</a>
<header class="bar${page.chemin === '/' ? '' : ' on'}" id="bar"><div class="wrap">
  <a class="logo" href="/" aria-label="IASA, accueil">${LOGO}<small>Distributeur officiel<br>ACTIU au Cameroun</small></a>
  <nav aria-label="Navigation principale">${nav(page)}</nav>
  <button class="idx-b" id="idxb" aria-expanded="false" aria-controls="index"><i><b></b><b></b></i>Menu</button>
  <a class="btn cta-d" href="/#demande">Demander une étude <span class="cnt" data-count hidden>0</span></a>
</div></header>
<div class="index" id="index" role="dialog" aria-modal="true" aria-label="Menu" hidden>
 <div class="top"><span class="logo">${LOGO}</span><button class="x" id="idxx" aria-label="Fermer le menu">×</button></div>
 <div class="body"><div><h4>Le mobilier</h4><ul class="ilist">
   <li><a href="/actiu/">ACTIU<small>57 collections</small></a></li>
   <li><a href="/actiu/#materiaux">Matériaux et finitions</a></li>
   <li><a href="/actiu/#cabines">Cabines insonorisées</a></li>
   <li><a href="/ofifran/">Ofifran<small>20 collections, sur mesure</small></a></li>
  </ul></div><div><h4>Votre projet</h4><ul class="ilist">
   <li><a href="/#services">Nos services</a></li>
   <li><a href="/#etapes">Les trois étapes</a></li>
   <li><a href="/#secteurs">Votre secteur</a></li>
   <li><a href="/simulateur/">Simulateur</a></li>
   <li><a href="/#demande">Demander une étude</a></li>
  </ul></div></div>
</div>`;
}

export function pied(logoOfifran) {
  return `<footer><div class="wrap">
  <div class="fg">
   <div>${LOGO}<p>Mobilier professionnel et aménagement intérieur au Cameroun.</p>
    <div class="flog"><a href="/actiu/"><img src="/img/logos/actiu-blanc.svg" alt="ACTIU" width="98" height="18"></a><a href="/ofifran/"><img class="inv" src="${logoOfifran}" alt="Ofifran" width="92" height="25"></a></div></div>
   <div><h4>Mobilier</h4><a href="/actiu/">Collections ACTIU</a><a href="/ofifran/">Collections Ofifran</a><a href="/actiu/#materiaux">Matériaux</a><a href="/actiu/#cabines">Cabines insonorisées</a><a href="/simulateur/">Simulateur</a></div>
   <div><h4>Contact</h4><a href="tel:+237699946913">+237 699 946 913</a><a href="tel:+237699964700">+237 699 964 700</a><a href="mailto:${MAIL}">${MAIL}</a><a href="/#demande">Demander une étude</a><a href="/confidentialite/">Vos données</a></div>
  </div>
  <div class="fb"><span>© 2026 IASA Cameroun SA, 273, rue Prince de Galles, Akwa, BP 682 Douala. ACTIU® est une marque d'ACTIU Berbegal y Formas, S.A. Ofifran est une marque de son propriétaire. Photos produits : ACTIU et Ofifran. Photos d'illustration : Ninthgrid, via Unsplash.</span><a href="https://novatique.online" target="_blank" rel="noopener">Site réalisé par Novatique</a></div>
 </div></footer>`;
}

export function tete({ titre, description, image = '/img/partage.jpg', chemin, css = 'site', plus = '' }, site) {
  const abs = (u) => (u.startsWith('http') ? u : site + u);
  return `<!DOCTYPE html>
<html lang="fr"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titre)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="noindex,nofollow">
<meta property="og:type" content="website"><meta property="og:locale" content="fr_FR"><meta property="og:site_name" content="IASA Cameroun">
<meta property="og:title" content="${esc(titre)}"><meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${abs(chemin)}"><meta property="og:image" content="${esc(abs(image))}"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#12110F"><link rel="icon" href="/img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/archivo-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/${css}.css"><link rel="stylesheet" href="/assets/commun.css">${plus}
</head>
`;
}
