// Construit le site dans dist/ : copie statique/, génère les pages, récupère les photos d'Ofifran.
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { imagesOfifran } from './images-ofifran.mjs';
import { entete, pied, tete } from './gabarit.mjs';
import * as P from './pages.mjs';

const RACINE = fileURLToPath(new URL('..', import.meta.url));
const DIST = path.join(RACINE, 'dist');
const SITE = process.env.URL || 'https://iasa-mobilier.netlify.app';

await rm(DIST, { recursive: true, force: true });
await cp(path.join(RACINE, 'statique'), DIST, { recursive: true });

const ofi = JSON.parse(await readFile(path.join(RACINE, 'donnees/ofifran.json'), 'utf8'));
const { images, logo, manquantes } = await imagesOfifran(ofi, { cache: path.join(RACINE, 'node_modules/.cache/ofifran'), dist: DIST });
const ctx = { ofi, photo: (slug) => images.get(slug), logoOfifran: logo };

async function ecrire(chemin, html) {
  const f = chemin.endsWith('.html') ? path.join(DIST, chemin) : path.join(DIST, chemin, 'index.html');
  await mkdir(path.dirname(f), { recursive: true });
  await writeFile(f, html);
}

// Noms et vignettes Ofifran pour la sélection et le formulaire
await writeFile(path.join(DIST, 'assets/ofifran.js'),
  `window.OFIFRAN=${JSON.stringify(ofi.collections.map((c) => ({ s: c.slug, n: c.nom, t: c.type, i: ctx.photo(c.slug)[0].s })))};\n`);

const SCRIPTS = '<script src="/assets/ofifran.js" defer></script>\n<script src="/assets/site.js" defer></script>';
const TROIS = '<script src="/assets/three.min.js" defer></script>\n';
const page = (m, corps, scripts = SCRIPTS) => ecrire(m.chemin, `${tete(m, SITE)}<body class="${m.classe || ''}">
${entete(m)}
<main id="contenu">
${corps}
</main>
${pied(logo)}
<a class="pill" id="pill" href="/#demande">Ma sélection <span class="cnt" data-count>0</span></a>
${scripts}
</body></html>
`);

const LD = `<script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org', '@type': 'LocalBusiness', name: 'IASA Cameroun SA', description: 'Mobilier professionnel ACTIU et Ofifran, plan et aménagement intérieur.',
  address: { '@type': 'PostalAddress', streetAddress: '273, rue Prince de Galles, Akwa', addressLocality: 'Douala', postOfficeBoxNumber: '682', addressCountry: 'CM' },
  telephone: '+237699946913', email: 'contact@iasa-cameroun.com', areaServed: 'CM', brand: [{ '@type': 'Brand', name: 'ACTIU' }, { '@type': 'Brand', name: 'Ofifran' }],
})}</script>`;

await page({ chemin: '/', titre: 'IASA | Mobilier professionnel sur mesure au Cameroun', description: "Mobilier professionnel ACTIU et Ofifran pour vos projets d'architecture intérieure au Cameroun, de la conception à la livraison.", plus: LD }, P.accueil(ctx));
await page({ chemin: '/actiu/', rubrique: '/actiu/', titre: 'Mobilier ACTIU au Cameroun, 57 collections | IASA', description: 'Bureaux, sièges, cabines insonorisées, accueil et rangement ACTIU, distribués au Cameroun par IASA.', image: '/img/s7.webp' }, P.actiu(ctx));
await page({ chemin: '/ofifran/', rubrique: '/ofifran/', titre: 'Mobilier de direction Ofifran au Cameroun | IASA', description: 'Tables de conseil sur mesure, bureaux en bois, fauteuils en cuir et salons Ofifran, proposés au Cameroun par IASA.', image: ctx.photo('tola')[0].g }, P.ofifran(ctx));
await page({ chemin: '/simulateur/', rubrique: '/simulateur/', classe: 'psim', titre: "Simulateur d'aménagement de bureaux | IASA", description: 'Calculez les postes, les salles et les cabines pour votre effectif, puis visitez un étage type en 3D.' }, P.simulateur(), TROIS + SCRIPTS);
await page({ chemin: '/merci/', titre: 'Demande envoyée | IASA', description: 'Votre demande est partie.' }, P.merci());
await page({ chemin: '/confidentialite/', titre: 'Vos données | IASA', description: 'Ce que le formulaire enregistre et à quoi cela sert.' }, P.confidentialite());
await page({ chemin: '/404.html', titre: 'Page introuvable | IASA', description: "Cette page n'existe pas." }, P.introuvable());

// Fiches produit : même gabarit pour ACTIU et Ofifran
const fiche = (m, corps, donnees) => ecrire(m.chemin, `${tete({ ...m, css: 'fiche' }, SITE)}<body>
${entete(m).replace(/<div class="prog"[^\n]*\n/, '')}
<main id="contenu">
${corps}
</main>
${pied(logo)}
<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Photo agrandie"><img id="lbi" alt=""><button class="x" type="button" id="lbx" aria-label="Fermer">×</button><button class="gn p" type="button" id="lbp" aria-label="Précédente"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 5l-7 7 7 7"/></svg></button><button class="gn n" type="button" id="lbn" aria-label="Suivante"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5l7 7-7 7"/></svg></button></div>
<div class="toast" id="toast" role="status"></div>
<script>window.FICHE=${JSON.stringify(donnees).replace(/</g, '\\u003c')}</script>
<script src="/assets/fiche.js" defer></script>
</body></html>
`);

for (const c of ofi.collections) {
  const ph = ctx.photo(c.slug);
  await fiche({ chemin: `/ofifran/${c.slug}/`, rubrique: '/ofifran/', titre: `${c.nom}, ${c.type.toLowerCase()} Ofifran | IASA`, description: c.resume, image: ph[0].g },
    P.ficheOfifran(c, ctx), { nom: `Ofifran ${c.nom}`, titre: c.nom, marque: 'Ofifran', photos: ph.map((p) => p.g) });
}

const dossier = path.join(RACINE, 'pages/collections');
const fiches = (await readdir(dossier)).filter((f) => f.endsWith('.html'));
for (const f of fiches) {
  const t = await readFile(path.join(dossier, f), 'utf8');
  const fin = t.indexOf('\n');
  const m = JSON.parse(t.slice(4, fin - 3));
  const slug = f.slice(0, -5);
  await fiche({ chemin: `/collections/${slug}/`, rubrique: '/actiu/', titre: `${m.nom}, ${m.famille.toLowerCase()} ACTIU | IASA`, description: m.description, image: `/img/c/${m.photos[0]}.webp` },
    t.slice(fin + 1), { nom: m.nom, titre: m.nom, marque: 'ACTIU', photos: m.photos.map((p) => `/img/c/${p}.webp`) });
}

console.log(`${7 + ofi.collections.length + fiches.length} pages construites.`);
if (manquantes.length) console.warn(`Photos Ofifran non récupérées : ${manquantes.join(', ')}`);
