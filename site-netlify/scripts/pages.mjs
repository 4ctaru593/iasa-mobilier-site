// Contenu des pages. Chaque fonction reçoit { ofi, photo, logoOfifran } et renvoie le corps de la page.
import { readFileSync } from 'node:fs';
import { esc, FLECHE, MAIL } from './gabarit.mjs';
import { blocQuestion, question1 } from './demande.mjs';

const bloc = (nom) => readFileSync(new URL(`../pages/blocs/${nom}.html`, import.meta.url), 'utf8');
const tete = (sur, titre, texte, id = '') => `<div class="svhd"${id ? ` id="${id}"` : ''}><div><p class="lbl">${sur}</p><h2 class="sh">${titre}</h2></div><p class="svlead">${texte}</p></div>`;

const ETAPES = [
  ['Plan et études', 'Relevé de vos locaux, plan 2D, maquette 3D, matériaux et coloris'],
  ['Devis et bon de commande', 'Prix livré et posé, puis commande aux usines en Espagne'],
  ['Livraison et aménagement', 'Import, dédouanement, montage et réception sur site'],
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

const service = ([n, titre, texte, points, bouton, href], i) => `<article class="svc1 rv"${i ? ` style="--d:${i}"` : ''}><span class="n">0${n}</span><h3>${titre}</h3><p>${texte}</p><ul>${points.map((x) => `<li>${x}</li>`).join('')}</ul><a class="btn${i === 1 ? '' : ' ghost'}" href="${href}">${bouton}</a></article>`;

const SERVICES = [
  [1, "Plan architectural et design d'espace", "Relevé de vos locaux, plan d'implantation 2D, maquette 3D, choix des gammes ACTIU, des matériaux et des coloris. Vous validez avant la moindre commande.", ['Relevé sur site', "Plan d'implantation et circulation", 'Maquette 3D et planche de finitions'], 'Demander un plan', '/demande/?besoin=plan'],
  [2, 'Aménagement sur mesure des espaces', "Commande à l'usine en Espagne, transport, dédouanement, livraison et installation. Un prix livré et posé.", ['Import et dédouanement gérés par IASA', 'Livraison et montage sur site', "Dossier technique pour vos appels d'offres"], 'Plan et équipement', '/demande/?besoin=amenagement'],
  [3, 'Vente de mobilier ACTIU certifié UE', "Vous savez déjà ce qu'il vous faut ? Choisissez dans les 57 collections ACTIU. IASA les chiffre, les livre et les installe.", ['Bureaux, chaises, rangements', 'Cabines insonorisées et cloisons', "Mobilier d'accueil, d'attente et d'auditorium"], 'Voir le catalogue', '#collections'],
];

// Chaque profil trouve sa réponse et son action sans traverser le catalogue.
const PROFILS = `<section class="profils" id="profils" aria-label="Choisir votre profil"><div class="wrap">
  ${tete('Votre projet', 'Par où commencer ?', 'Une entreprise, un ministère et un architecte ne posent pas les mêmes questions. Choisissez votre situation, le formulaire se règle en conséquence.')}
  <div class="pgr">
   <article class="rv"><h3>Vous équipez une entreprise</h3><p>Siège, agence, hôtel, clinique ou usine : il vous faut un prix complet et un seul responsable.</p><ul><li>Mobilier fabriqué par ACTIU, livré et installé par IASA</li><li>Un devis livré et posé, dédouanement compris</li><li>Une première estimation avec le simulateur</li></ul><a class="btn" href="/demande/?profil=entreprise">Demander un devis</a><a class="more" href="#simulateur">Estimer mes besoins</a></article>
   <article class="rv" style="--d:1"><h3>Vous préparez un marché public</h3><p>Ministère, administration ou établissement public : il vous faut un dossier vérifiable.</p><ul><li>Fiches techniques modèle par modèle</li><li>Normes EN 1335 et EN 527, certificats du fabricant</li><li>DAO à joindre directement au formulaire</li></ul><a class="btn" href="/demande/?profil=institution&amp;besoin=ao">Transmettre un DAO</a><a class="more" href="#ergonomie">Voir les normes</a></article>
   <article class="rv" style="--d:2"><h3>Vous êtes architecte d'intérieur</h3><p>Le projet reste le vôtre. Il vous faut des gammes, des finitions et du sur mesure.</p><ul><li>57 collections ACTIU et leurs matériaux</li><li>20 collections Ofifran, dont le sur mesure</li><li>Une sélection à composer et à faire chiffrer</li></ul><a class="btn" href="/demande/?profil=architecte&amp;besoin=achat">Faire chiffrer une sélection</a><a class="more" href="#collections">Parcourir les collections</a></article>
  </div></div></section>`;

// Même ordre de lecture que la version iasa-actiu : visite, présentation, services, secteurs, catalogue, matériaux, cabines, simulateur, inspirations, fabricant, demande.
export function accueil(ctx) {
  const { ofi, photo, logoOfifran } = ctx;
  const parSlug = (s) => ofi.collections.find((c) => c.slug === s);
  const mesure = parSlug('tailor-made');
  return `${bloc('visite')}
${PROFILS}
<section class="mani" id="manifeste" aria-label="Qui nous sommes"><div class="wrap">
  <p class="lbl">IASA × ACTIU</p>
  <p class="big" id="manitx">Meubles professionnels ergonomiques, conçus et fabriqués en Espagne par ACTIU depuis 1968, distribués au Cameroun par IASA. ACTIU signe le mobilier de vos auditoriums, de vos bureaux et de vos salles de conseil. IASA vous le fournit, de l'étude du projet à l'installation.</p>
  <div class="row">
   <div><b class="tnum" data-to="57">0</b><span>collections ACTIU, du poste opératif à la salle du conseil</span></div>
   <div><b class="tnum" data-to="305">0</b><span>photos issues du catalogue ACTIU Workplace</span></div>
   <div><b>8</b><span>secteurs : hôtels, santé, télécoms, automobile, industrie, administrations…</span></div>
  </div>
</div></section>

<section class="sec svc" id="services" aria-label="Nos services"><div class="wrap">
  ${tete('Mobilier ACTIU · accompagnement IASA', 'Du projet architectural au mobilier qui donne vie à vos espaces', "ACTIU conçoit et fabrique le mobilier. IASA le distribue au Cameroun et suit votre projet, du relevé des locaux à l'installation.")}
  <div class="svgrid">
   ${SERVICES.map(service).join('\n   ')}
  </div>
  <ol class="steps" id="etapes" aria-label="Déroulé d'un projet en trois étapes">
   ${ETAPES.map(([t, d]) => `<li><b>${t}</b><span>${d}</span></li>`).join('\n   ')}
  </ol>
</div></section>

${bloc('secteurs')}
${bloc('univers')}
${bloc('catalogue')}
<div class="mq" aria-hidden="true"><div class="tr" id="mqtr"></div></div>

<section class="sec ofi" id="ofifran" aria-label="Ofifran, l'offre complémentaire"><div class="wrap">
  <div class="svhd"><div><p class="lbl">Offre complémentaire</p><h2 class="sh">Ofifran, pour la direction et le sur mesure</h2></div><p class="svlead">Ofifran conçoit et fabrique à Valence, en Espagne. IASA distribue au Cameroun les 20 collections qui complètent ACTIU : bureaux en bois, tables de conseil sur mesure, fauteuils en cuir et salons.</p></div>
  <div class="tm"><a class="tmi" href="/ofifran/tailor-made/"><img loading="lazy" src="${photo('tailor-made')[0].g}" alt="Table de conseil sur mesure Ofifran"></a><div><img class="lg" src="${logoOfifran}" alt="Ofifran" width="150" height="42"><h3>Une table de conseil à la taille de votre salle</h3><p>${esc(mesure.texte)}</p><ul class="pts">${mesure.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul><a class="btn" href="/ofifran/tailor-made/">Voir les formes possibles ${FLECHE}</a></div></div>
  <div class="cgrid">${['tola', 'artmoble', 'channel', 'niu'].map((s, i) => carteOfi(parSlug(s), ctx, i)).join('')}</div>
  <div class="cmore"><a class="btn ghost" href="/ofifran/">Voir les 20 collections Ofifran</a></div>
</div></section>

${bloc('materiaux')}
${ergonomie}
${bloc('cabines')}
<div class="quiet night" style="padding-bottom:0"><div class="wrap"><h2 id="qline">Cent vingt personnes, ministères et administrations. <span>À quoi ressemblent vos espaces ?</span></h2></div></div>
${bloc('simulateur')}
${bloc('look')}
${bloc('fabricant')}
${bloc('demande').replace('<!--question1-->', question1())}
${bloc('fiche')}`;
}

export function ofifran(ctx) {
  const { ofi, photo, logoOfifran } = ctx;
  return `<section class="ph1"><img class="bg" src="${photo('freeport')[0].g}" alt="Salle de réunion Freeport d'Ofifran"><div class="wrap"><img class="lg inv" src="${logoOfifran}" alt="Ofifran" width="190" height="53"><h1>Bois, cuir et pièces sur mesure</h1><p>Ofifran fabrique du mobilier de direction à Valence, en Espagne, depuis 1990. Ces 20 collections complètent ACTIU sans le doubler. IASA les distribue au Cameroun.</p></div></section>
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
      return `<section class="fam" id="${f.cle}"><div class="wrap"><div class="svhd"><h2 class="sh">${esc(f.nom)}</h2><p class="svlead">${esc(f.phrase)}</p></div>
 <div class="tm"><a class="tmi" href="/ofifran/${c.slug}/"><img loading="lazy" src="${P[1].g}" alt="Salle de conseil avec table sur mesure Ofifran"></a><div><p class="mt">${esc(c.texte)}</p><ul class="pts">${c.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul><a class="btn" href="/demande/?ofifran=${c.slug}">Demander une étude ${FLECHE}</a></div></div>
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
${blocQuestion('Une salle du conseil, un cabinet, un hall ?', 'Donnez-nous les dimensions de la pièce. IASA étudie la solution avec le fabricant et vous remet un devis livré et posé.', 'marque=ofifran')}`;
}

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
   <div class="row"><a class="btn ghost" href="/demande/?ofifran=${c.slug}">Demander un devis</a><a class="btn ghost" href="${c.source}" target="_blank" rel="noopener">Fiche Ofifran ↗</a></div></div>
  <div class="share">Partager : <a id="wa" target="_blank" rel="noopener">WhatsApp</a><a id="ml">E-mail</a><button type="button" id="cp">Copier le lien</button></div>
  <p class="ds" style="margin-top:18px">Dimensions, essences et garnitures confirmées sur devis.</p>
 </div></div></div>
<section class="all"><div class="wrap"><h2>Toutes les photos ${N}</h2><div class="grid" id="grid">${P.map((p, i) => `<button type="button" data-i="${i}"><img loading="lazy" src="${p.s}" alt="${N}, photo du fabricant Ofifran"></button>`).join('')}</div></div></section>
<section class="rel"><div class="wrap"><h2>À voir aussi chez Ofifran</h2><div class="rgrid">${voisins.map((v) => `<a class="rc" href="/ofifran/${v.slug}/"><div class="ph"><img loading="lazy" src="${photo(v.slug)[0].s}" alt="${esc(v.nom)}"></div><b>${esc(v.nom)}</b><small>${esc(v.type)}</small></a>`).join('')}</div>
<p class="pn"><a href="/ofifran/${av.slug}/">← ${esc(av.nom)}</a><a href="/ofifran/${ap.slug}/">${esc(ap.nom)} →</a></p></div></section>`;
}

const simple = (t, corps) => `<section class="sec simple"><div class="wrap"><h1>${t}</h1>${corps}</div></section>`;
export const merci = () => simple('Votre demande est partie', `<p>Un conseiller IASA vous recontacte pour préciser le projet. Si c'est urgent, appelez le <a href="tel:+237699946913">+237 699 946 913</a>.</p><p><a class="btn" href="/">Retour à l'accueil</a></p>`);
export const introuvable = () => simple("Cette page n'existe pas", '<p>Le lien est peut-être ancien. Le mobilier est rangé par marque.</p><p class="liens"><a class="btn" href="/#collections">Collections ACTIU</a><a class="btn ghost" href="/ofifran/">Collections Ofifran</a></p>');
export const confidentialite = () => simple('Vos données', `<p>Le formulaire de demande enregistre ce que vous y écrivez : votre organisation, votre projet, vos coordonnées et, si vous en joignez un, votre fichier.</p>
<p>Ces informations servent à vous recontacter au sujet de ce projet. Elles sont envoyées à IASA Cameroun SA, à l'adresse ${MAIL}, et conservées par Netlify, qui héberge ce site et traite le formulaire.</p>
<p>Votre sélection de modèles et vos réponses aux premières questions restent dans votre navigateur tant que vous n'envoyez pas de demande. Votre nom et votre téléphone ne quittent la page qu'à l'envoi. Ce site n'utilise ni publicité ni cookie.</p>
<p>Nous comptons combien de fois chaque étape du formulaire est atteinte, pour l'améliorer. Ce compte ne contient ni adresse IP, ni réponse, ni identifiant : il ne permet pas de vous reconnaître.</p>
<p>Pour consulter, corriger ou supprimer vos données, écrivez à <a href="mailto:${MAIL}">${MAIL}</a>.</p>`);
export const statistiques = () => simple('Étapes du formulaire', `<p id="etat" role="status">Chargement…</p>
<div id="table" hidden><p><label>Période <select id="periode"><option value="7">7 derniers jours</option><option value="30" selected>30 derniers jours</option><option value="0">Depuis le début</option></select></label></p>
<table class="stats"><thead><tr><th scope="col">Étape</th><th scope="col">Passages</th></tr></thead><tbody id="lignes"></tbody></table>
<p>Chaque étape compte une fois par demande. Un écran sauté, parce que la réponse était déjà connue, n'est pas compté.</p></div>`);
