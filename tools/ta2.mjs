// Gleicht lateinische Namen mit der Terminologia Anatomica 2 ab: node tools/ta2.mjs <TA2.csv> <objs.json>
import fs from 'node:fs';
import { strukturen } from '../src/daten/index.js';
const norm = (s) => s.toLowerCase().replace(/\(.*?\)|\[.*?\]/g, '').replace(/\b(arteria|musculus|nervus|vena|ligamentum|glandula|glandulae|arteriae|venae|nervi|musculi|nodi lymphoidei|nodus lymphoideus|a|m|n|v|lig|gl|aa|vv|nn|mm|ligg)\b\.?/g, '').replace(/[^a-z]+/g, ' ').replace(/oe/g, 'e').replace(/ae\b/g, 'ae').trim();
const zeilen = fs.readFileSync(process.argv[2], 'utf8').split(/\r?\n/).map((z) => z.replace(/^"|"$/g, '').split(';')).filter((z) => z.length > 3);
const la = new Set(zeilen.map((z) => norm(z[2])));
const enLa = new Map(zeilen.map((z) => [z[1].toLowerCase().replace(/[()]/g, ''), z[2]]));
const ohne = [];
for (const s of strukturen) if (!la.has(norm(s.la))) ohne.push(`${s.la}  <=> TA2 zu „${s.en}“: ${enLa.get(s.en.toLowerCase()) ?? '-'}`);
console.log(`${strukturen.length - ohne.length} von ${strukturen.length} Namen stehen so in der TA2. Abweichend:`); console.log(ohne.join('\n'));
if (process.argv[3]) {
  const n = new Set(JSON.parse(fs.readFileSync(process.argv[3], 'utf8')).objs.map((o) => o.name));
  const weg = strukturen.flatMap((s) => (s.o ?? []).filter((o) => !o.startsWith('@') && !n.has(o) && !(n.has(o + '.l') && n.has(o + '.r'))).map((o) => `${s.id}: ${o}`));
  console.log('Objekte, die im Modell fehlen:', weg.length ? '\n' + weg.join('\n') : 'keine');
}
