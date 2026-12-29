// Schreibt die Exportliste für Blender: node tools/liste.mjs <objs.json> <ziel.json>
import fs from 'node:fs';
import { strukturen, kurven } from '../src/daten/index.js';
const objs = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')).objs;
const ausSammlung = (name) => [...new Set(objs.filter((o) => o.type === 'MESH' && o.cols.includes(name)).map((o) => o.name.replace(/\.[lr]$/, '')))];
const liste = strukturen.filter((s) => !s.pos).map((s) => ({ id: s.id, sys: s.sys, o: (s.o ?? []).flatMap((o) => (o.startsWith('@') ? ausSammlung(o.slice(1)) : [o])), kurve: s.kurve ? kurven[s.kurve] : null }));
fs.writeFileSync(process.argv[3], JSON.stringify(liste));
console.log(liste.length, 'Strukturen');
