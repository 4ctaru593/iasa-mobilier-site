// Vérifie les liens internes et les images de toutes les pages HTML générées.
// Usage : node scripts/check-links.mjs
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const files = [];
(function walk(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) { if (!["node_modules", ".git", "scripts", "api"].includes(f.name)) walk(p); } else if (f.name.endsWith(".html")) files.push(p); } })(R);
const exists = (u) => { u = decodeURI(u.split(/[?#]/)[0]); if (u.startsWith("/api/")) return true; const p = path.join(R, u); return fs.existsSync(p) && (fs.statSync(p).isFile() || fs.existsSync(path.join(p, "index.html"))); };
let bad = 0, n = 0; const ids = new Map();
for (const f of files) {
  const html = fs.readFileSync(f, "utf8").replace(/<!--[\s\S]*?-->/g, "");
  for (const m of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) { n++; if (!exists(m[1])) { bad++; console.log("CASSÉ", path.relative(R, f), m[1]); } }
  for (const m of html.matchAll(/srcset="([^"]+)"/g)) for (const part of m[1].split(",")) { const u = part.trim().split(" ")[0]; n++; if (!exists(u)) { bad++; console.log("CASSÉ", path.relative(R, f), u); } }
  const h1 = (html.match(/<h1[\s>]/g) || []).length; if (h1 !== 1) console.log("H1", h1, path.relative(R, f));
  const t = html.match(/<title>([^<]*)/)?.[1]; if (ids.has(t)) console.log("TITRE DOUBLON", t); ids.set(t, f);
}
console.log(`${files.length} pages, ${n} liens/images vérifiés, ${bad} cassé(s).`);
process.exit(bad ? 1 : 0);
