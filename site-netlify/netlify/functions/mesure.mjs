// Compte les étapes du formulaire. Un objet par passage, rangé par jour : ni adresse IP, ni réponse, ni identifiant.
import { createHash, randomUUID, timingSafeEqual } from 'node:crypto';
import { getStore } from '@netlify/blobs';

const ETAPES = new Set(['besoin', 'q1', 'secteur', 'effectif', 'delai', 'coordonnees', 'ao', 'envoi', 'complement', 'whatsapp']);
// Empreinte de la clé du lien /statistiques/ : la clé elle-même n'est écrite nulle part dans le dépôt.
const EMPREINTE = '960c9ae19f564579449a40f30ecba5f3c81c629f34cf812a5214c4f9ea73491a';
const jour = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Africa/Douala' }).format(new Date());

export default async (req, context) => {
  // Les aperçus ont leur propre compteur, pour que les essais ne faussent pas les vrais chiffres.
  const store = getStore(context.deploy?.context === 'production' ? 'mesure' : 'mesure-essai');
  if (req.method === 'POST') {
    const origine = req.headers.get('origin');
    if (origine && new URL(origine).host !== new URL(req.url).host) return new Response(null, { status: 403 });
    const etape = (await req.text()).slice(0, 20);
    if (!ETAPES.has(etape)) return new Response(null, { status: 400 });
    await store.set(`${jour()}/${etape}/${randomUUID()}`, '1');
    return new Response(null, { status: 204 });
  }
  const cle = (req.headers.get('authorization') || '').replace('Bearer ', '');
  if (!timingSafeEqual(createHash('sha256').update(cle).digest(), Buffer.from(EMPREINTE, 'hex'))) return new Response(null, { status: 401 });
  const jours = {};
  for await (const page of store.list({ paginate: true })) {
    for (const { key } of page.blobs) {
      const [j, e] = key.split('/');
      jours[j] ??= {};
      jours[j][e] = (jours[j][e] || 0) + 1;
    }
  }
  return Response.json({ aujourdhui: jour(), jours }, { headers: { 'Cache-Control': 'no-store' } });
};

export const config = { path: '/api/mesure', method: ['GET', 'POST'], rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ['ip', 'domain'] } };
