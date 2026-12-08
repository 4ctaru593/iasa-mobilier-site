# Site IASA Mobilier (IASA × ACTIU)

Site statique en HTML, CSS et JavaScript natif. Aucune dépendance npm. Les pages HTML générées sont versionnées : l'hébergeur sert le dossier tel quel.

## Structure
- `data/*.json` : contenus (collections, secteurs, univers, matériaux, réglages du site).
- `scripts/extract-catalogue.py` : extrait les photos du PDF ACTIU (`pip install pymupdf pillow`, puis `python3 -I scripts/extract-catalogue.py catalogue.pdf .`).
- `scripts/build.mjs` : génère toutes les pages (`node scripts/build.mjs`).
- `scripts/check-links.mjs` : vérifie liens, images, h1 et titres (`node scripts/check-links.mjs`).
- `api/demande.js` : envoi du formulaire sur **Vercel** (Resend). `api/demande.php` : même chose sur **Hostinger**.
- `assets/` : CSS, JS, police Archivo auto-hébergée, logo et icônes. `img/c/` : photos (WebP 720 et 1 500 px).

Après toute modification de `data/` ou de `scripts/build.mjs` : relancer `node scripts/build.mjs`, puis `node scripts/check-links.mjs`.

## Déploiement de test sur Vercel (5 étapes)
1. Pousser ce dossier sur un dépôt GitHub privé (ou `vercel deploy` depuis le dossier).
2. Sur Vercel : *Add New Project*, importer le dépôt. Framework Preset : **Other**. Build Command : vide. Output Directory : `.`.
3. Variables d'environnement : `RESEND_API_KEY`, `DEST_EMAIL` (plusieurs adresses séparées par des virgules), `RESEND_FROM` (adresse d'un domaine vérifié chez Resend).
4. Déployer. Le site reste en `noindex` tant que `SITE_LIVE` vaut `false` dans `data/site.json`.
5. Tester le formulaire de bout en bout (avec pièce jointe) et l'aperçu WhatsApp d'une page produit.

## Passage en production sur Hostinger
1. Dans `data/site.json` : `SITE_URL` = `https://iasamobilier.cm` (actuellement l’URL Vercel de test), `SITE_LIVE` = `true`, puis `node scripts/build.mjs`.
2. Dans `api/demande.php` : renseigner `DEST_EMAIL` et `FROM_EMAIL` (boîte créée dans hPanel sur le domaine).
3. Envoyer par FTP ou par le gestionnaire de fichiers le contenu du dossier dans `public_html/`, **sans** `scripts/`, `data/`, `api/demande.js`, `vercel.json`, `.vercelignore`.
4. Vérifier que `.htaccess` est bien présent (fichier caché) : il gère la page 404, l'URL `/api/demande` et le cache.
5. Activer le SSL dans hPanel, puis soumettre `sitemap.xml` à Google Search Console.

## Mise en ligne réelle (indexation)
Une seule ligne : `"SITE_LIVE": true` dans `data/site.json`, puis reconstruire. Cela retire le `noindex` et ouvre `robots.txt`.

## Vérifications faites (07/12/2026)
- 84 pages, 10 828 liens et images vérifiés, 0 cassé ; un seul h1 par page ; titres uniques.
- Parcours testés : produit → ajouter → demande → envoi ; simulateur → demande ; filtres du catalogue dans l'URL ; menu mobile ; tiroir au clavier (Échap).
- Aucun débordement horizontal à 360, 390, 768, 1 024, 1 440 et 1 920 px sur les pages types ; aucune erreur JavaScript.
- Lighthouse mobile (serveur local sans compression) : accueil 97 performance / 100 accessibilité, LCP 2,5 s ; page produit 96 / 100, LCP 2,8 s. À remesurer sur Vercel (compression active).
- Accueil : environ 245 Ko au premier affichage sur mobile.
