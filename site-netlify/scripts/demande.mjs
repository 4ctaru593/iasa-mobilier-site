// Demande « une question à la fois » : page /demande/ et bloc question 1 en bas des autres pages.
import { esc, FLECHE, MAIL } from './gabarit.mjs';

const TEL = ['+237 699 946 913', '+237 699 964 700'];
const WA = '237699946913';

// [valeur envoyée à IASA, clé d'adresse, texte affiché, précision]
export const BESOINS = [
  ['Aménagement', 'amenagement', 'Aménager des espaces', 'Plan et équipement'],
  ['Plan', 'plan', 'Un plan seulement', ''],
  ['Achat de mobilier', 'achat', 'Acheter du mobilier', ''],
  ['Cabines insonorisées', 'cabines', 'Des cabines insonorisées', ''],
  ["Appel d'offres", 'ao', "Répondre à un appel d'offres", 'DAO en pièce jointe ou référence'],
];
const SECTEURS = [
  ['Administration', 'admin', 'Ministères et administrations'], ['Hôtellerie', 'hotel', 'Hôtels'], ['Santé', 'sante', 'Hôpitaux et cliniques'],
  ['Télécoms', 'telecom', 'Télécoms et technologies'], ['Automobile', 'auto', 'Concessionnaires automobiles'], ['Industrie', 'industrie', 'Industries'],
  ['Banque et assurance', 'banque', 'Banques et assurances'], ['Éducation', 'edu', 'Écoles et universités'], ['Autre secteur', 'autre', 'Autre'],
];
const EFFECTIFS = [['Moins de 20 pers.', 'moins-20', 'Moins de 20'], ['20 à 50 pers.', '20-50', '20 à 50'], ['50 à 150 pers.', '50-150', '50 à 150'], ['Plus de 150 pers.', 'plus-150', 'Plus de 150'], ['Effectif à préciser', 'inconnu', 'Je ne sais pas encore']];
const DELAIS = [['Moins de 3 mois', 'moins-3', 'Moins de 3 mois'], ['3 à 6 mois', '3-6', '3 à 6 mois'], ['Plus de 6 mois', 'plus-6', 'Plus de 6 mois'], ['Se renseigne', 'info', 'Je me renseigne']];
const ESPACES = ['Bureaux et open space', 'Direction', 'Salles de réunion', 'Accueil et lounge', "Salle d'attente", 'Auditorium', 'Cabines insonorisées', 'Rangement et casiers', 'Formation', 'Cafétéria'];
const VILLES = ['Douala', 'Yaoundé', 'Garoua', 'Bafoussam', 'Kribi', 'Limbé', 'Autre ville au Cameroun', 'Hors Cameroun'];
// Tranches de la version d'origine du site, à faire valider par IASA.
const BUDGETS = ['Moins de 10 millions FCFA', '10 à 50 millions FCFA', '50 à 150 millions FCFA', 'Plus de 150 millions FCFA'];

const opts = (l) => `<option value="">Choisir</option>${l.map((v) => `<option>${v}</option>`).join('')}`;
const ecran = (nom, titre, choix) => `<fieldset class="qe" data-e="${nom}">
   <legend tabindex="-1"><span class="qn"></span>${titre}</legend>
   <div class="qr${choix.length > 6 ? ' q2' : ''}">
    ${choix.map(([v, k, t, d]) => `<label><input type="radio" name="${nom}" value="${esc(v)}" data-k="${k}"><span>${t}${d ? `<small>${d}</small>` : ''}</span></label>`).join('\n    ')}
   </div>
   <p class="qerr" role="alert"></p>
   <div class="qnav"><button class="btn ghost" type="button" data-retour>Retour</button><button class="btn" type="button" data-suite>Continuer ${FLECHE}</button></div>
  </fieldset>`;
const champ = (label, input, { aide = '', oblige = false, classe = '' } = {}) => `<label class="qf${classe ? ` ${classe}` : ''}"><span>${label}${oblige ? ' <i>*</i>' : ''}</span>${input}${aide ? `<small>${aide}</small>` : ''}<em class="qerr" role="alert"></em></label>`;
const FICHIERS = '.pdf,.doc,.docx,.xls,.xlsx,.zip,image/*';

const coordonnees = `<address class="qc">
  <h2>Nous joindre directement</h2>
  <a class="btn" href="https://wa.me/${WA}" target="_blank" rel="noopener">Écrire sur WhatsApp</a>
  <p>${TEL.map((t) => `<a href="tel:${t.replace(/ /g, '')}">${t}</a>`).join('<br>')}</p>
  <p><a href="mailto:${MAIL}">${MAIL}</a></p>
  <p>273, rue Prince de Galles, Akwa<br>BP 682 Douala<br><a class="qlien" href="https://www.google.com/maps/search/?api=1&amp;query=273+rue+Prince+de+Galles+Akwa+Douala" target="_blank" rel="noopener">Ouvrir dans Google Maps</a></p>
 </address>`;

export const pageDemande = () => `<section class="qp"><div class="wrap">
 <h1>Demander une étude ou un devis</h1>
 <div class="qg">
 <div class="qcadre">
 <form id="demande" name="demande-etude" method="POST" action="/merci/" enctype="multipart/form-data" data-netlify="true" netlify-honeypot="bot-field">
  <input type="hidden" name="form-name" value="demande-etude">
  <p hidden><label>Ne pas remplir : <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
  <input type="hidden" name="repondre">
  <input type="hidden" name="subject" value="Demande reçue sur le site IASA (%{submissionId})">
  <input type="hidden" name="reference">
  <input type="hidden" name="etape">
  <input type="hidden" name="profil">
  ${ecran('besoin', 'De quoi avez-vous besoin ?', BESOINS)}
  ${ecran('secteur', 'Quel est votre secteur ?', SECTEURS)}
  ${ecran('effectif', 'Pour combien de personnes ?', EFFECTIFS)}
  ${ecran('delai', "C'est pour quand ?", DELAIS)}
  <fieldset class="qe" data-e="ao">
   <legend tabindex="-1"><span class="qn"></span>Votre appel d'offres</legend>
   <p class="qaide">Joignez le DAO ou indiquez sa référence. L'un des deux suffit.</p>
   ${champ('Le DAO', `<input type="file" name="dao" accept="${FICHIERS}">`, { aide: 'PDF, Word, Excel, ZIP ou image, 4 Mo maximum' })}
   ${champ('ou sa référence', '<input name="reference_dao" autocomplete="off">')}
   ${champ('Date limite de dépôt', '<input type="date" name="date_limite">', { oblige: true })}
  </fieldset>
  <fieldset class="qe" data-e="final">
   <legend tabindex="-1"><span class="qn"></span><span class="qt">Où vous envoyer notre réponse ?</span></legend>
   <div class="qrec" id="recap"></div>
   ${champ('<span id="lsoc">Société ou institution</span>', '<input name="societe" autocomplete="organization" required>', { oblige: true })}
   ${champ('Votre nom', '<input name="nom" autocomplete="name" required>', { oblige: true })}
   ${champ('Téléphone ou WhatsApp', '<input name="telephone" type="tel" autocomplete="tel" required>', { oblige: true, aide: "6XX XX XX XX, ou avec l'indicatif du pays hors Cameroun" })}
   <div id="mail-ao">${champ('E-mail', '<input name="email" type="email" autocomplete="email">', { classe: 'qmail' })}</div>
   <label class="qok"><input type="checkbox" name="accord" value="oui" required><span>J'accepte qu'IASA utilise ces informations pour me recontacter au sujet de ce projet. <a href="/confidentialite/" target="_blank">En savoir plus</a> <i>*</i></span></label>
   <p class="qerr" id="eok" role="alert"></p>
   <div class="qnav"><button class="btn ghost" type="button" data-retour>Retour</button><button class="btn" type="submit" id="envoi">Envoyer ma demande ${FLECHE}</button></div>
  </fieldset>
  <div class="qpanne" id="panne" tabindex="-1" hidden>
   <h2>L'envoi n'a pas abouti</h2>
   <p>Vos réponses sont toujours là. Réessayez, ou envoyez-les par WhatsApp : le message est déjà écrit.</p>
   <div class="qb"><button class="btn lt" type="button" id="encore">Réessayer</button><button class="btn lt ghost" type="button" id="sansf" hidden>Envoyer sans le fichier</button><a class="btn lt ghost" target="_blank" rel="noopener" data-wam>Envoyer par WhatsApp</a><a class="btn lt ghost" data-mam>Envoyer par e-mail</a></div>
  </div>
  <div class="qbien" id="bien" tabindex="-1" hidden>
   <h2>Votre demande est bien arrivée.</h2>
   <p>Votre référence : <b id="ref"></b></p>
   <p id="lourd" hidden></p>
   <div class="qb"><a class="btn lt" target="_blank" rel="noopener" data-wam>Envoyer aussi par WhatsApp</a><a class="btn lt ghost" data-mam>Envoyer aussi par e-mail</a></div>
  </div>
  <fieldset class="qe" data-e="plus">
   <legend tabindex="-1">Aidez-nous à préparer une réponse plus précise</legend>
   <p class="qaide">Tout est facultatif. Votre demande est déjà enregistrée.</p>
   <div id="mail-plus"></div>
   <div class="q22">
    ${champ('Ville', `<select name="ville">${opts(VILLES)}</select>`)}
    ${champ('Surface (m²)', '<input name="surface" inputmode="numeric">')}
   </div>
   <div class="qf" role="group" aria-label="Espaces à équiper"><span>Espaces à équiper</span><div class="qesp">${ESPACES.map((v) => `<label><input type="checkbox" name="espaces" value="${esc(v)}"><span>${v}</span></label>`).join('')}</div></div>
   ${champ('Budget indicatif', `<select name="budget">${opts(BUDGETS)}</select>`)}
   ${champ('Plan des locaux', `<input type="file" name="plan" accept="${FICHIERS}">`, { aide: 'PDF ou image, 4 Mo maximum' })}
   ${champ('Message', '<textarea name="message" rows="4"></textarea>')}
   <p class="qerr" id="eplus" role="alert"></p>
   <div class="qnav"><button class="btn" type="submit" id="envoi2">Compléter mon dossier ${FLECHE}</button></div>
  </fieldset>
  <input type="hidden" name="marque"><input type="hidden" name="selection"><input type="hidden" name="simulateur"><input type="hidden" name="fichier_non_joint">
  <div class="qbien" id="fini" tabindex="-1" hidden><h2>C'est ajouté à votre dossier.</h2><p>Référence : <b id="ref2"></b></p><p id="lourd2" hidden></p></div>
  <p class="qneuf" id="neuf" hidden><button type="button">Faire une autre demande</button></p>
 </form>
 </div>
 ${coordonnees}
 </div>
</div></section>
<nav class="qbar" aria-label="Contact direct"><a href="https://wa.me/${WA}" target="_blank" rel="noopener">WhatsApp</a><a href="tel:${TEL[0].replace(/ /g, '')}">Appeler</a><a href="mailto:${MAIL}">E-mail</a></nav>`;

// Question 1 en liens : le clic ouvre /demande/ à l'écran suivant, même sans JavaScript.
export const question1 = (params = '') => `<div class="q1"><h2>De quoi avez-vous besoin ?</h2><div class="q1r">${BESOINS.map(([, k, t, d]) => `<a href="/demande/?besoin=${k}${params ? `&amp;${params}` : ''}"><span>${t}${d ? `<small>${d}</small>` : ''}</span>${FLECHE}</a>`).join('')}</div></div>`;
export const blocQuestion = (titre, texte, params) => `<section class="q1s"><div class="wrap"><div class="q1t"><p class="q1h">${titre}</p><p>${texte}</p><p class="q1c"><a href="https://wa.me/${WA}" target="_blank" rel="noopener">WhatsApp</a><a href="tel:${TEL[0].replace(/ /g, '')}">${TEL[0]}</a></p></div>${question1(params)}</div></section>`;
