// Télécharge les photos et le logo d'Ofifran depuis leur site et les convertit en WebP.
// Une photo introuvable n'arrête pas la construction : la page garde alors l'adresse d'origine chez Ofifran.
import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const LOGO = '2021/10/LogoOfifran-Gris.svg';
const PARALLELE = 6;

async function telecharger(url) {
  let derniere;
  for (let essai = 0; essai < 3; essai++) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(30_000), headers: { Accept: 'image/*' } });
      if (r.status === 404) throw Object.assign(new Error('404'), { definitif: true });
      if (!r.ok) throw new Error(String(r.status));
      return Buffer.from(await r.arrayBuffer());
    } catch (e) {
      derniere = e;
      if (e.definitif) break;
      await new Promise((ok) => setTimeout(ok, 800 * (essai + 1)));
    }
  }
  throw derniere;
}

async function photo({ url, nom, cache, sortie }) {
  const grand = `${nom}.webp`;
  const petit = `${nom}-s.webp`;
  if (!existsSync(path.join(cache, petit))) {
    const source = await telecharger(url);
    const image = sharp(source).rotate().flatten({ background: '#ffffff' });
    await image.clone().resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).webp({ quality: 78 }).toFile(path.join(cache, grand));
    await image.clone().resize({ width: 720, height: 900, fit: 'inside', withoutEnlargement: true }).webp({ quality: 74 }).toFile(path.join(cache, petit));
  }
  await copyFile(path.join(cache, grand), path.join(sortie, grand));
  await copyFile(path.join(cache, petit), path.join(sortie, petit));
  return { g: `/img/o/${grand}`, s: `/img/o/${petit}` };
}

/** Renvoie { images: Map(slug → [{g, s}]), logo, manquantes }. */
export async function imagesOfifran(donnees, { cache, dist }) {
  const sortie = path.join(dist, 'img/o');
  await mkdir(cache, { recursive: true });
  await mkdir(sortie, { recursive: true });

  const taches = donnees.collections.flatMap((c) =>
    c.images.map((rel, i) => ({ slug: c.slug, i, url: donnees.base + rel, nom: `${c.slug}-${i}` })));
  const images = new Map(donnees.collections.map((c) => [c.slug, []]));
  const manquantes = [];
  // Si le site d'Ofifran est injoignable, inutile d'attendre chaque photo : on teste le logo d'abord.
  let joignable = true;
  let logo = donnees.base + LOGO;
  try {
    const f = path.join(cache, 'logo-ofifran.svg');
    if (!existsSync(f)) await writeFile(f, await telecharger(logo));
    await writeFile(path.join(dist, 'img/logos/ofifran.svg'), await readFile(f));
    logo = '/img/logos/ofifran.svg';
  } catch (e) {
    joignable = false;
    console.warn(`Ofifran injoignable (${e.message}) : photos servies depuis leur site.`);
  }

  const file = [...taches];
  await Promise.all(Array.from({ length: PARALLELE }, async () => {
    for (let t; (t = file.shift()); ) {
      let r = { g: t.url, s: t.url };
      if (joignable) {
        try {
          r = await photo({ ...t, cache, sortie });
        } catch (e) {
          manquantes.push(`${t.nom} (${e.message})`);
        }
      }
      images.get(t.slug)[t.i] = r;
    }
  }));
  if (!joignable) manquantes.push(`toutes (${taches.length})`);
  return { images, logo, manquantes };
}
