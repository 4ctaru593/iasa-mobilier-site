// Contenu des pages. Chaque fonction reçoit { ofi, photo, logoOfifran } et renvoie le corps de la page.
import { readFileSync } from 'node:fs';
import { esc, FLECHE, MAIL } from './gabarit.mjs';

const bloc = (nom) => readFileSync(new URL(`../pages/blocs/${nom}.html`, import.meta.url), 'utf8');
const tete = (sur, titre, texte, id = '') => `<div class="svhd"${id ? ` id="${id}"` : ''}><div><p class="lbl">${sur}</p><h2 class="sh">${titre}</h2></div><p class="svlead">${texte}</p></div>`;

const ETAPES = [
  ['Plan et études', "Nous relevons vos locaux, puis nous dessinons l'implantation en 2D et en 3D. Vous choisissez les gammes, les matières et les coloris sur plan.", ['Relevé sur site', 'Plan 2D et maquette 3D', 'Planche de finitions']],
  ['Devis et bon de commande', 'Le devis est détaillé ligne par ligne, transport, dédouanement et pose compris. Le bon de commande fige les références et les quantités.', ['Prix livré et posé', 'Fiches techniques et certificats du fabricant', "Dossier pour vos appels d'offres"]],
  ['Livraison et aménagement', "Le mobilier arrive d'Espagne, passe la douane et se monte chez vous. Nous réglons les postes et nous faisons la réception avec vous.", ['Import et dédouanement', 'Montage sur site', 'Réception poste par poste']],
];

const carteOfi = (c, ctx, i = 0) => {
  const [a, b] = ctx.photo(c.slug);
  const nom = `Ofifran ${c.nom}`;
  return `<article class="cc rv" style="--d:${i % 4}"><a class="ph" href="/ofifran/${c.slug}/"><img loading="lazy" src="${a.s}" alt="${esc(c.nom)}, ${esc(c.type.toLowerCase())} Ofifran">${b ? `<img class="b" loading="lazy" src="${b.s}" alt="">` : ''}</a><div class="lb2"><div><h3><a href="/ofifran/${c.slug}/">${esc(c.nom)}</a></h3><p>${esc(c.type)}</p></div><button type="button" class="pl" data-add="${esc(nom)}" aria-pressed="false" aria-label="Ajouter ${esc(nom)} à ma sélection"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button></div></article>`;
};

const ergonomie = `<section class="sec ergo" id="ergonomie" aria-label="Mobilier ergonomique"><div class="wrap">
 ${tete('Ergonomie', 'Ergonomique, preuves à l\'appui', "Un siège ergonomique se règle à la personne qui l'occupe et répond à une norme. Voici ce qu'il faut demander, et où le trouver dans nos collections.")}
 <div class="ergg">
  <article class="rv"><h3>Des sièges qui se règlent</h3><p>Hauteur, assise, dossier et soutien lombaire. Sur Efit, le soutien lombaire suit le dos quand on bouge.</p><p class="norme"><b>EN 1335</b> norme européenne des sièges de travail, certificats publiés par ACTIU pour Stay</p><a class="more" href="/collections/stay/">Voir Stay</a></article>
  <article class="rv" style="--d:1"><h3>Des bureaux à la bonne hauteur</h3><p>Mobility monte et descend, par vérin à gaz ou moteur électrique, pour alterner travail assis et debout.</p><p class="norme"><b>EN 527</b> norme européenne des tables de travail, certificats publiés par ACTIU pour Vital Pro</p><a class="more" href="/collections/mobility/">Voir Mobility</a></article>
  <article class="rv" style="--d:2"><h3>Des fauteuils de direction réglables</h3><p>Le fauteuil Channel d'Ofifran existe en trois hauteurs de dossier, avec mécanisme synchronisé et réglage en hauteur.</p><p class="norme"><b>ISO 9001 et 14001</b> certifications déclarées par Ofifran</p><a class="more" href="/ofifran/channel/">Voir Channel</a></article>
 </div></div></section>`;

export function accueil(ctx) {
  const { ofi, photo, logoOfifran } = ctx;
  const parSlug = (s) => ofi.collections.find((c) => c.slug === s);
  return `${bloc('visite')}
<section class="mani" id="manifeste" aria-label="Qui nous sommes"><div class="wrap">
  <p class="big" id="manitx">Meubles professionnels ergonomiques, distribués par IASA au Cameroun. ACTIU les conçoit et les fabrique en Espagne depuis 1968. IASA dessine vos espaces, commande le mobilier, le livre et l'installe.</p>
</div></section>

<section class="duo" id="marques" aria-label="Nos deux marques">
  <a class="duoc" href="/actiu/"><img class="bg" src="/img/s4.webp" alt="Salle de réunion meublée en ACTIU" loading="lazy">
   <div><img class="lg" src="/img/logos/actiu-blanc.svg" alt="ACTIU" width="174" height="32"><h2>L'étage entier</h2><p>Postes de travail, sièges, cabines insonorisées, accueil, formation. Du mobilier de série, normé et suivi dans la durée.</p><span class="vbtn pri">Voir les 57 collections ${FLECHE}</span></div></a>
  <a class="duoc" href="/ofifran/"><img class="bg" src="${photo('tola')[0].g}" alt="Bureau de direction Tola d'Ofifran" loading="lazy">
   <div><img class="lg inv" src="${logoOfifran}" alt="Ofifran" width="150" height="42"><h2>Le bureau du dirigeant</h2><p>Tables de conseil sur mesure, bureaux en noyer, fauteuils en cuir, salons. L'ébénisterie qu'ACTIU ne propose pas.</p><span class="vbtn sec">Voir les 20 collections ${FLECHE}</span></div></a>
</section>

<section class="sec svc" id="services" aria-label="Nos services"><div class="wrap">
  ${tete('Nos services', 'Un projet, un interlocuteur', "Vous pouvez nous confier tout le projet ou seulement une partie. Dans les trois cas, c'est IASA qui répond de la commande à la pose.")}
  <div class="svgrid">
   <article class="svc1 rv"><h3>Plan architectural et design d'espace</h3><p>Pour savoir ce qui tient dans vos locaux avant de commander. Vous validez un plan coté et une maquette 3D.</p><ul><li>Relevé de vos locaux</li><li>Implantation et circulation</li><li>Matières et coloris</li></ul><a class="btn ghost" href="#demande" data-svc="Plan architectural et design d'espace">Demander un plan</a></article>
   <article class="svc1 rv" style="--d:1"><h3>Aménagement sur mesure des espaces</h3><p>Le projet complet : plan, mobilier et pose. Les tables de conseil, les bureaux de direction et les comptoirs peuvent être fabriqués à vos dimensions.</p><ul><li>Auditoriums, salles de conseil, accueil</li><li>Fabrication à vos dimensions chez Ofifran</li><li>Import, dédouanement et montage</li></ul><a class="btn" href="#demande" data-svc="Aménagement sur mesure des espaces">Demander une étude</a></article>
   <article class="svc1 rv" style="--d:2"><h3>Vente de mobilier ACTIU certifié UE</h3><p>Vous connaissez vos besoins ? Choisissez dans les 57 collections. ACTIU publie ses certificats selon les normes européennes, modèle par modèle.</p><ul><li>Bureaux et sièges de travail</li><li>Cabines insonorisées et cloisons</li><li>Accueil, attente et rangement</li></ul><a class="btn ghost" href="/actiu/#collections" data-svc="Vente de mobilier">Voir le catalogue</a></article>
  </div>
  <ol class="etapes" id="etapes" aria-label="Déroulé d'un projet en trois étapes">
   ${ETAPES.map(([t, d, l], i) => `<li class="rv" style="--d:${i}"><span class="no" aria-hidden="true">${i + 1}</span><h3>${t}</h3><p>${d}</p><ul>${l.map((x) => `<li>${x}</li>`).join('')}</ul></li>`).join('\n   ')}
  </ol>
</div></section>

${bloc('univers')}

<section class="sec bois" id="ofifran" aria-label="Ofifran, l'offre complémentaire"><div class="wrap">
  <div class="svhd"><div><img class="lg" src="${logoOfifran}" alt="Ofifran" width="150" height="42"><h2 class="sh">Ce qu'on ne trouve pas chez ACTIU</h2></div><p class="svlead">Ofifran fabrique à Valence, en Espagne, depuis 1990. Nous n'avons gardé que ses collections sans équivalent chez ACTIU : bois, cuir, marqueterie et pièces sur mesure.</p></div>
  <div class="tm"><a class="tmi" href="/ofifran/tailor-made/"><img loading="lazy" src="${photo('tailor-made')[0].g}" alt="Table de conseil sur mesure Ofifran"></a><div><h3>Une table de conseil à la taille de votre salle</h3><p>${esc(parSlug('tailor-made').texte)}</p><ul class="pts">${parSlug('tailor-made').points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul><a class="btn" href="/ofifran/tailor-made/">Voir les formes possibles ${FLECHE}</a></div></div>
  <div class="cgrid">${['tola', 'artmoble', 'channel', 'niu'].map((s, i) => carteOfi(parSlug(s), ctx, i)).join('')}</div>
  <p class="suite"><a class="more" href="/ofifran/">Voir les 20 collections Ofifran</a></p>
</div></section>

${ergonomie}
${bloc('secteurs')}

<section class="simt night" aria-label="Simulateur d'aménagement"><div class="wrap"><div><h2>Combien de postes, de salles et de cabines pour votre effectif ?</h2><p>Indiquez votre secteur et le nombre de personnes. Le simulateur dessine un étage type, liste le mobilier et l'ajoute à votre demande.</p><a class="btn lt" href="/simulateur/">Ouvrir le simulateur ${FLECHE}</a></div></div></section>

${bloc('demande')}`;
}

export function actiu() {
  return `<section class="ph1"><img class="bg" src="/img/s7.webp" alt="Lounge meublé en ACTIU"><div class="wrap"><img class="lg" src="/img/logos/actiu-blanc.svg" alt="ACTIU" width="218" height="40"><h1>Le mobilier de tout un étage</h1><p>57 collections fabriquées à Castalla, en Espagne, du poste de travail à la cabine insonorisée. IASA en est le distributeur officiel au Cameroun.</p></div></section>
<div style="height:clamp(56px,7vw,104px)"></div>
${bloc('catalogue')}
<div class="mq" aria-hidden="true"><div class="tr" id="mqtr"></div></div>
${ergonomie}
${bloc('materiaux')}
${bloc('cabines')}
${bloc('look')}
${bloc('fabricant')}
${appel('Un projet avec ACTIU ?', 'Ajoutez les modèles qui vous intéressent, puis envoyez votre sélection. IASA chiffre, livre et installe.')}
${bloc('fiche')}`;
}

const appel = (t, p, lien = '/#demande') => `<section class="appel night"><div class="wrap"><div><h2>${t}</h2><p>${p}</p></div><a class="btn lt" href="${lien}">Demander une étude ${FLECHE}</a></div></section>`;

export function ofifran(ctx) {
  const { ofi, photo, logoOfifran } = ctx;
  return `<section class="ph1 bois1"><img class="bg" src="${photo('freeport')[0].g}" alt="Salle de réunion Freeport d'Ofifran"><div class="wrap"><img class="lg inv" src="${logoOfifran}" alt="Ofifran" width="190" height="53"><h1>Bois, cuir et pièces sur mesure</h1><p>Ofifran fabrique du mobilier de direction à Valence, en Espagne, depuis 1990. Ces 20 collections complètent ACTIU sans le doubler.</p></div></section>
<section class="sec"><div class="wrap">
 ${tete("Pourquoi deux marques", "ACTIU équipe l'étage, Ofifran la direction", "Ofifran fabrique aussi des postes de travail et des chaises polyvalentes. Nous ne les présentons pas : ACTIU couvre déjà ce besoin.")}
 <table class="cmp"><thead><tr><th scope="col">Votre besoin</th><th scope="col">ACTIU</th><th scope="col">Ofifran</th></tr></thead><tbody>
  <tr><th scope="row">Postes de travail, open space</th><td data-m="ACTIU"><b>Oui</b></td><td data-m="Ofifran">Non présenté</td></tr>
  <tr><th scope="row">Cabines insonorisées, formation, rangement</th><td data-m="ACTIU"><b>Oui</b></td><td data-m="Ofifran">Non présenté</td></tr>
  <tr><th scope="row">Bureau de direction</th><td data-m="ACTIU">Contemporain, piètement aluminium</td><td data-m="Ofifran"><b>Bois plaqué, classique ou Art déco</b></td></tr>
  <tr><th scope="row">Table de conseil</th><td data-m="ACTIU">Arkitek, piètement aluminium</td><td data-m="Ofifran"><b>Forme et dimensions à la demande</b></td></tr>
  <tr><th scope="row">Banque d'accueil</th><td data-m="ACTIU">Comptoirs assortis aux postes</td><td data-m="Ofifran"><b>Comptoirs en bois et pierre frittée</b></td></tr>
  <tr><th scope="row">Fauteuils et salons</th><td data-m="ACTIU">Assises modulaires et contemporaines</td><td data-m="Ofifran"><b>Cuir, hêtre et noyer</b></td></tr>
 </tbody></table>
</div></section>
<nav class="ancres" aria-label="Familles Ofifran"><div class="wrap">${ofi.familles.map((f) => `<a class="chip" href="#${f.cle}">${esc(f.nom)}<small>${ofi.collections.filter((c) => c.famille === f.cle).length}</small></a>`).join('')}</div></nav>
${ofi.familles.map((f) => {
    const L = ofi.collections.filter((c) => c.famille === f.cle);
    if (f.cle === 'sur-mesure') {
      const c = L[0];
      const P = photo(c.slug);
      return `<section class="fam bois" id="${f.cle}"><div class="wrap"><div class="svhd"><h2 class="sh">${esc(f.nom)}</h2><p class="svlead">${esc(f.phrase)}</p></div>
 <div class="tm"><a class="tmi" href="/ofifran/${c.slug}/"><img loading="lazy" src="${P[1].g}" alt="Salle de conseil avec table sur mesure Ofifran"></a><div><p class="mt">${esc(c.texte)}</p><ul class="pts">${c.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul><a class="btn" href="/?ofifran=${c.slug}#demande">Demander une étude ${FLECHE}</a></div></div>
 <div class="formes">${[['En U ou en V', 2], ['Fer à cheval', 3], ['En O', 4], ['Tonneau', 5], ['Rectangle', 6]].map(([t, i]) => `<figure><img loading="lazy" src="${P[i].s}" alt="Table de conseil, forme : ${t.toLowerCase()}"><figcaption>${t}</figcaption></figure>`).join('')}</div></div></section>`;
    }
    if (L.length === 1) {
      const [c] = L;
      return `<section class="fam" id="${f.cle}"><div class="wrap"><div class="svhd"><h2 class="sh">${esc(f.nom)}</h2><p class="svlead">${esc(f.phrase)}</p></div>
 <div class="tm seul"><a class="tmi" href="/ofifran/${c.slug}/"><img loading="lazy" src="${photo(c.slug)[0].g}" alt="${esc(c.type)} ${esc(c.nom)} d'Ofifran"></a><div><h3>${esc(c.nom)}</h3><p>${esc(c.texte)}</p><ul class="pts">${c.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul><a class="btn" href="/ofifran/${c.slug}/">Voir ${esc(c.nom)} ${FLECHE}</a></div></div></div></section>`;
    }
    return `<section class="fam" id="${f.cle}"><div class="wrap"><div class="svhd"><h2 class="sh">${esc(f.nom)}</h2><p class="svlead">${esc(f.phrase)}</p></div><div class="cgrid n${L.length}">${L.map((c, i) => carteOfi(c, ctx, i)).join('')}</div></div></section>`;
  }).join('\n')}
<section class="sec svc" id="services-ofifran"><div class="wrap">
 ${tete("Services d'Ofifran", 'Ce que la marque ajoute au projet', "Trois services du fabricant qu'IASA mobilise pour vous.")}
 <div class="ergg">
  <article class="rv"><h3>Fabrication à vos dimensions</h3><p>Les collections de bureaux se modifient en dimensions et en finitions, et les tables de conseil partent d'une page blanche.</p></article>
  <article class="rv" style="--d:1"><h3>Configurateur en ligne</h3><p>Vous essayez les bois, les cuirs et les piètements à l'écran avant de figer le devis.</p><a class="more" href="https://www.ofifran.com/en/" target="_blank" rel="noopener">Site d'Ofifran</a></article>
  <article class="rv" style="--d:2"><h3>Fichiers pour les architectes</h3><p>Ofifran met à disposition des fiches techniques et des fichiers 3D pour intégrer le mobilier à vos plans.</p></article>
 </div>
 <p class="src">Certifications déclarées par Ofifran : ISO 9001, ISO 14001, ISO 14006 et ISO 14064.</p>
</div></section>
${appel('Une salle du conseil, un cabinet, un hall ?', 'Donnez-nous les dimensions de la pièce. IASA étudie la solution avec le fabricant et vous remet un devis livré et posé.')}`;
}

export const simulateur = () => `<div class="night simh"><div class="wrap"><h1 id="qline">Cent vingt personnes, ministères et administrations. <span>À quoi ressemblent vos espaces ?</span></h1></div></div>
${bloc('simulateur')}`;

export function ficheOfifran(c, ctx) {
  const { ofi, photo } = ctx;
  const P = photo(c.slug);
  const fam = ofi.familles.find((f) => f.cle === c.famille);
  const N = esc(c.nom);
  const k = ofi.collections.indexOf(c);
  const T = ofi.collections.length;
  const memes = ofi.collections.filter((x) => x !== c && x.famille === c.famille);
  const voisins = [...memes, ...ofi.collections.filter((x) => x !== c && !memes.includes(x))].slice(0, 4);
  const [av, ap] = [ofi.collections[(k + T - 1) % T], ofi.collections[(k + 1) % T]];
  return `<div class="wrap"><nav class="crumb" aria-label="Fil d'Ariane"><a href="/">Accueil</a><span>/</span><a href="/ofifran/">Ofifran</a><span>/</span><a href="/ofifran/#${c.famille}">${esc(fam.nom)}</a><span>/</span><b>${N}</b></nav>
<div class="top">
 <div class="gal"><div class="gm" id="gm">${P.map((p, i) => `<img ${i ? 'data-src' : 'src'}="${p.g}" alt="${N} Ofifran, photo ${i + 1}"${i ? '' : ' class="on"'}>`).join('')}
  <button class="gn p" type="button" id="gp" aria-label="Photo précédente"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 5l-7 7 7 7"/></svg></button><button class="gn n" type="button" id="gx" aria-label="Photo suivante"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5l7 7-7 7"/></svg></button>
  <span class="gc" id="gc">1 / ${P.length}</span><button class="gz" type="button" id="gz">Agrandir</button></div>
  <div class="gt" id="gt">${P.map((p, i) => `<button type="button" data-i="${i}" aria-label="Photo ${i + 1}" aria-current="${!i}"><img loading="lazy" src="${p.s}" alt=""></button>`).join('')}</div></div>
 <div class="info">
  <p class="lbl">${esc(c.type)}</p><h1>${N}</h1>
  <p class="ds">Design <b>${esc(c.designer)}</b> · fabriqué par Ofifran en Espagne</p>
  <p class="desc">${esc(c.resume)}</p><p class="desc2">${esc(c.texte)}</p>
  <div class="blk"><h3>Caractéristiques</h3><ul class="spec">${c.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></div>
  <div class="acts"><button class="btn" type="button" id="add" aria-pressed="false">Ajouter à ma demande</button>
   <div class="row"><a class="btn ghost" href="/?ofifran=${c.slug}#demande">Demander un devis</a><a class="btn ghost" href="${c.source}" target="_blank" rel="noopener">Fiche Ofifran ↗</a></div></div>
  <div class="share">Partager : <a id="wa" target="_blank" rel="noopener">WhatsApp</a><a id="ml">E-mail</a><button type="button" id="cp">Copier le lien</button></div>
  <p class="ds" style="margin-top:18px">Dimensions, essences et garnitures confirmées sur devis.</p>
 </div></div></div>
<section class="all"><div class="wrap"><h2>Toutes les photos ${N}</h2><div class="grid" id="grid">${P.map((p, i) => `<button type="button" data-i="${i}"><img loading="lazy" src="${p.s}" alt="${N}, photo du fabricant Ofifran"></button>`).join('')}</div></div></section>
<section class="rel"><div class="wrap"><h2>À voir aussi chez Ofifran</h2><div class="rgrid">${voisins.map((v) => `<a class="rc" href="/ofifran/${v.slug}/"><div class="ph"><img loading="lazy" src="${photo(v.slug)[0].s}" alt="${esc(v.nom)}"></div><b>${esc(v.nom)}</b><small>${esc(v.type)}</small></a>`).join('')}</div>
<p class="pn"><a href="/ofifran/${av.slug}/">← ${esc(av.nom)}</a><a href="/ofifran/${ap.slug}/">${esc(ap.nom)} →</a></p></div></section>
<section class="cta"><div class="wrap"><div><h2>Un projet avec ${N} ?</h2><p>IASA établit le plan, chiffre le mobilier livré et posé, puis suit la fabrication avec Ofifran.</p></div><a class="btn" href="/?ofifran=${c.slug}#demande">Demander une étude</a></div></section>`;
}

const simple = (t, corps) => `<section class="sec simple"><div class="wrap"><h1>${t}</h1>${corps}</div></section>`;
export const merci = () => simple('Votre demande est partie', `<p>Un conseiller IASA vous recontacte pour préciser le projet. Si c'est urgent, appelez le <a href="tel:+237699946913">+237 699 946 913</a>.</p><p><a class="btn" href="/">Retour à l'accueil</a></p>`);
export const introuvable = () => simple("Cette page n'existe pas", '<p>Le lien est peut-être ancien. Le mobilier est rangé par marque.</p><p class="liens"><a class="btn" href="/actiu/">Collections ACTIU</a><a class="btn ghost" href="/ofifran/">Collections Ofifran</a></p>');
export const confidentialite = () => simple('Vos données', `<p>Le formulaire de demande enregistre ce que vous y écrivez : votre organisation, votre projet, vos coordonnées et, si vous en joignez un, votre fichier.</p>
<p>Ces informations servent à vous recontacter au sujet de ce projet. Elles sont envoyées à IASA Cameroun SA, à l'adresse ${MAIL}, et conservées par Netlify, qui héberge ce site et traite le formulaire.</p>
<p>Votre sélection de modèles reste dans votre navigateur tant que vous n'envoyez pas de demande. Ce site n'utilise ni publicité ni outil de mesure d'audience.</p>
<p>Pour consulter, corriger ou supprimer vos données, écrivez à <a href="mailto:${MAIL}">${MAIL}</a>.</p>`);
