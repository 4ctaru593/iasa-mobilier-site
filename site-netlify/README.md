# Site IASA (Netlify)

Deux marques : ACTIU (57 collections) et Ofifran (20 collections sans équivalent chez ACTIU).

- `statique/` : fichiers copiés tels quels (photos ACTIU, styles, scripts).
- `pages/blocs/` et `scripts/pages.mjs` : contenu des pages.
- `pages/collections/` : fiches ACTIU. La première ligne contient le nom, la famille et les photos.
- `donnees/ofifran.json` : fiches Ofifran, avec l'adresse d'origine de chaque photo.
- `scripts/` : construction. `npm install`, puis `npm run build` écrit le site dans `dist/`.

Pendant la construction, les photos et le logo d'Ofifran sont téléchargés depuis ofifran.com et convertis en WebP. Si une photo manque, la page garde l'adresse d'origine et la construction l'écrit dans son journal.

## Formulaire

Le formulaire `demande-etude` passe par Netlify Forms. Il ne fonctionne que sur Netlify.
Dans Netlify : activer la détection des formulaires, puis ajouter une notification par e-mail vers contact@iasa-cameroun.com. Netlify envoie à cette adresse un message de confirmation à valider.

## Avant la mise en production

- Retirer `noindex` dans `scripts/gabarit.mjs`.
- Ajouter le RCCM et le NIU d'IASA dans le pied de page.
