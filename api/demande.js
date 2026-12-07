// Fonction Vercel (Node) : reçoit le formulaire et l'envoie par e-mail via Resend.
// Variables d'environnement : RESEND_API_KEY, DEST_EMAIL, RESEND_FROM (facultatif).
// Version Hostinger équivalente : api/demande.php
const MAX = 8 * 1024 * 1024;
const FIELDS = [
  ["organisation", "Organisation"], ["secteur", "Secteur"], ["ville", "Ville"], ["type_projet", "Type de projet"],
  ["service", "Service"], ["espaces[]", "Espaces"], ["effectif", "Effectif"], ["surface", "Surface (m²)"],
  ["echeance", "Échéance"], ["budget", "Budget"], ["message", "Message"], ["selection", "Sélection"],
  ["programme", "Programme (simulateur)"], ["nom", "Nom"], ["fonction", "Fonction"], ["telephone", "Téléphone"],
  ["email", "E-mail"], ["canal", "Rappel préféré"], ["accord", "Accord de recontact"],
];
const wantsJson = (req) => (req.headers.get("accept") || "").includes("application/json");
const reply = (req, ok, msg, status) =>
  wantsJson(req)
    ? Response.json({ ok, message: msg }, { status: status || (ok ? 200 : 400) })
    : new Response(null, { status: 303, headers: { Location: ok ? "/merci/" : "/demande/?erreur=1" } });

export async function POST(req) {
  let fd;
  try { fd = await req.formData(); } catch { return reply(req, false, "Formulaire illisible."); }
  if ((fd.get("site_web") || "").toString().trim()) return reply(req, true, "ok"); // piège anti-spam
  const v = (k) => fd.getAll(k).map(String).filter(Boolean).join(", ").slice(0, 5000);
  if (!v("organisation") || !v("nom") || !v("telephone") || !v("accord")) return reply(req, false, "Champs obligatoires manquants.");
  if (!/^[+0-9 ().-]{8,20}$/.test(v("telephone"))) return reply(req, false, "Téléphone invalide.");

  const text = FIELDS.map(([k, l]) => (v(k) ? `${l} : ${v(k)}` : "")).filter(Boolean).join("\n");
  const attachments = [];
  const file = fd.get("piece_jointe");
  if (file && typeof file === "object" && file.size > 0) {
    if (file.size > MAX) return reply(req, false, "Pièce jointe trop lourde (8 Mo max).");
    const buf = Buffer.from(await file.arrayBuffer());
    attachments.push({ filename: (file.name || "piece-jointe").replace(/[^\w.\- ]/g, "_"), content: buf.toString("base64") });
  }
  const { RESEND_API_KEY, DEST_EMAIL, RESEND_FROM } = process.env;
  if (!RESEND_API_KEY || !DEST_EMAIL) return reply(req, false, "Envoi non configuré.", 503);
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: RESEND_FROM || "Site IASA <onboarding@resend.dev>",
      to: DEST_EMAIL.split(",").map((s) => s.trim()),
      reply_to: v("email") || undefined,
      subject: `Demande d'étude · ${v("organisation")} · ${v("secteur") || "secteur ?"}`,
      text,
      attachments,
    }),
  }).catch(() => null);
  if (!r || !r.ok) return reply(req, false, "Échec de l'envoi.", 502);
  return reply(req, true, "Demande envoyée.");
}
export function GET() { return new Response("Méthode non autorisée", { status: 405 }); }
