// Éléments communs à toutes les pages : tête, barre, menu, pied.
import { readFileSync } from 'node:fs';

const bloc = (nom) => readFileSync(new URL(`../pages/blocs/${nom}.html`, import.meta.url), 'utf8');
export const LOGO = bloc('logo-iasa');
export const MAIL = 'contact@iasa-cameroun.com';
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const FLECHE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';

const MEGA = bloc('mega');
const NAV = [['/ofifran/', 'Ofifran'], ['/#services', 'Services'], ['/#materiaux', 'Matériaux'], ['/#secteurs', 'Secteurs'], ['/#simulateur', 'Simulateur']];

// Sur l'accueil, les ancres restent dans la page pour que la barre suive le défilement.
const lien = (page, h) => (page.chemin === '/' ? h.replace('/#', '#') : h);
const nav = (page) => NAV.map(([h, t]) => `<a href="${lien(page, h)}"${h === page.rubrique ? ' aria-current="page"' : ''}>${t}</a>`).join('');

export function entete(page) {
  // Les fiches n'embarquent pas le catalogue : « Collections » y est un simple lien.
  const collections = page.fiche
    ? `<a href="/#collections"${page.rubrique === '/#collections' ? ' aria-current="page"' : ''}>Collections</a>`
    : '<button class="nv-col" id="nvc" type="button" aria-expanded="false" aria-controls="mega">Collections <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 4l4 4 4-4"/></svg></button>';
  const menu = [['/#services', 'Nos services', 'Plan + équipement'], ['/#collections', 'Toutes les collections', '57 collections'], ['/ofifran/', 'Ofifran', '20 collections'], ['/#materiaux', 'Matériaux et finitions'], ['/#cabines', 'Cabines insonorisées', 'Qyos'], ['/#secteurs', 'Votre secteur', '8 secteurs'], ['/#simulateur', "Simulateur d'aménagement", 'Plan et 3D'], ['/#inspirations', 'Inspirations', '305 photos'], ['/#fabricant', 'Le fabricant ACTIU'], ['/#demande', 'Demander une étude']];
  return `<div class="prog" id="prog" aria-hidden="true"></div>
<a class="saut" href="#contenu">Aller au contenu</a>
<header class="bar${page.chemin === '/' ? '' : ' on'}" id="bar"><div class="wrap">
  <a class="logo" href="/" aria-label="IASA, accueil">${LOGO}<small>Distributeur officiel<br>ACTIU au Cameroun</small></a>
  <nav aria-label="Navigation principale">${collections}${nav(page)}</nav>
  <button class="idx-b" id="idxb" aria-expanded="false" aria-controls="index"><i><b></b><b></b></i>Menu</button>
  <a class="btn cta-d" href="${lien(page, '/#demande')}"><span class="lg-t">Demander une étude</span><span class="ct-t">Devis</span> <span class="cnt" data-count hidden>0</span></a>
</div></header>
<div class="index" id="index" role="dialog" aria-modal="true" aria-label="Menu" hidden>
 <div class="top"><span class="logo">${LOGO}</span><button class="x" id="idxx" aria-label="Fermer le menu">×</button></div>
 <div class="body"><div><h4>Le site</h4><ul class="ilist">
${menu.map(([h, t, s]) => `   <li><a href="${lien(page, h)}">${t}${s ? `<small>${s}</small>` : ''}</a></li>`).join('\n')}
  </ul></div></div>
</div>${page.fiche ? '' : `\n${MEGA}`}`;
}

export function pied(logoOfifran) {
  return `<footer><div class="wrap">
  <div class="fg">
   <div>${LOGO}<p>ACTIU et Ofifran conçoivent et fabriquent leur mobilier en Espagne. IASA CAMEROUN SA les distribue au Cameroun.</p>
    <div class="flog"><a href="/#collections"><img src="/img/logos/actiu-blanc.svg" alt="ACTIU" width="98" height="18"></a><a href="/ofifran/"><img class="inv" src="${logoOfifran}" alt="Ofifran" width="92" height="25"></a></div></div>
   <div><h4>IASA</h4><a href="/#services">Services</a><a href="/#collections">Collections ACTIU</a><a href="/ofifran/">Collections Ofifran</a><a href="/#materiaux">Matériaux</a><a href="/#cabines">Cabines insonorisées</a><a href="/#secteurs">Secteurs</a><a href="/#simulateur">Simulateur</a></div>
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
