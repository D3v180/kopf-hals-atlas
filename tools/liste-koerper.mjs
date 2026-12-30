// Exportliste für Rumpf, Arm und Bein: node tools/liste-koerper.mjs <objs.json> <ziel.json>
import fs from 'node:fs';
import { strukturen, paketVon, nachId } from '../src/daten/index.js';
const objs = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')).objs;
const namen = (l) => l.flatMap((o) => (o.startsWith('@') ? [...new Set(objs.filter((x) => x.type === 'MESH' && x.cols.includes(o.slice(1))).map((x) => x.name.replace(/\.[lr]$/, '')))] : [o]));
const liste = strukturen.filter(paketVon).map((s) => ({ id: s.id, sys: s.sys, paket: paketVon(s), o: namen(s.voll ?? s.o ?? []), uo: s.uo ?? [], ao: s.ao ?? [] }));
// Vereinfachter Schädel als Umgebung, wenn der Bereich Kopf und Hals nicht gewählt ist.
const kopf = strukturen.filter((s) => s.sys === 'knochen' && s.b.length === 1 && s.b[0] === 'kopf-hals' && !['vomer', 'concha-nasalis-inferior', 'os-ethmoidale'].includes(s.id));
liste.push({ id: 'schaedel', sys: 'knochen', paket: 'skelett', o: namen(kopf.flatMap((s) => s.o ?? [])), uo: [], ao: [] });
fs.writeFileSync(process.argv[3], JSON.stringify(liste)); const p = {}; for (const s of liste) p[s.paket] = (p[s.paket] ?? 0) + 1; console.log(p, 'Schädel aus', kopf.map((s) => s.id).join(', '));
