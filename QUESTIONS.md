# Questions ouvertes — site IASA Mobilier

Chaque point est balisé `<!-- A VALIDER -->` ou `<!-- OFFRE A VALIDER -->` dans le code (rechercher « VALIDER »).

## Réglées le 07/12/2026
- Titre : « Distributeur officiel ACTIU au Cameroun » (pas « exclusif »). Accord écrit ACTIU, photos incluses.
- Logo : nouveau logo « Le module » (iasa minuscule, carré orange).
- Site séparé de iasa-cameroun.com, aucun lien croisé.
- Showroom non opérationnel : aucune adresse affichée ; l'entrée « Voir les matériaux » devient « Échantillons ou rendez-vous ».

## À trancher avant la mise en ligne
1. **WhatsApp définitif** (+237 699 946 913, repris du brief). E-mail contact@iasa.cm validé par David le 08/12/2026 ; il reçoit aussi les demandes. → `data/site.json`, `api/demande.php`, variable `DEST_EMAIL` sur Vercel.
2. **Offre d'entrée** : relevé ou plan 2D offert ? À partir de combien de postes ? Emplacement prévu dans le héro et la page Services.
3. **Tranches de budget** du formulaire : < 10 M, 10–50 M, 50–150 M, > 150 M FCFA (proposition du brief). → `data/site.json`.
4. **Fauteuils d'auditorium fixes** : IASA peut-elle en fournir via ACTIU ? Le catalogue 2024 n'en contient pas. → `data/materiaux.json`.
5. **Références de chantiers** IASA au Cameroun, avec photos et accord des clients. C'est la faiblesse commerciale n°1 du site.
6. **Mentions légales** : RCCM, NIU, capital, directeur de la publication.
7. **Domaine** `iasamobilier.cm` : réservé ? Chez qui ?
8. **Version anglaise** : v1 ou plus tard ?
9. **Boîte d'envoi Hostinger** (FROM_EMAIL dans `api/demande.php`) et domaine vérifié chez Resend pour Vercel.

## Écarts assumés par rapport au brief
- Pages du catalogue : la page de fin de chaque collection est **incluse** (et non exclue) : c'est ce qui donne les 305 photos annoncées. Avec la page exclue, on n'en obtient que 239.
- Détourés : 56 sur 57 collections (Whass lounge n'a pas de vignette dans l'index). L'index en contient plus, mais plusieurs vignettes désignent la même collection (armoires, casiers, crédences).
- `scripts/build.mjs` génère **toutes** les pages (pas seulement les fiches produit), pour que l'en-tête et le pied soient identiques partout.
- Ajout de `api/demande.php` + `.htaccess` pour Hostinger, qui n'exécute pas les fonctions Vercel.
- Pas de `styleguide.html` : les composants sont visibles sur les pages elles-mêmes.
- Pas de maquette 3D dans le simulateur (bonus facultatif du brief).
- Faits sur ACTIU (96 pays, 120 showrooms, 35 000 références, LEED/WELL Platinum, 1968) : tirés de `Presentacion_ACTIU_FR.pdf`.
