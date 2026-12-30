// Prüft die Fachdaten eines Bereichs: node tools/pruefe.mjs rumpf|arm|bein|allgemein
import fs from 'node:fs';
const wer = process.argv[2]; const { objekte, ua } = JSON.parse(fs.readFileSync('tools/daten/objektnamen.json', 'utf8')); const namen = new Set(objekte);
const datei = async (p) => (fs.existsSync(p) ? import('../' + p + '?' + Date.now()) : null);
const f = [], w = []; const alt = await datei('src/daten/kopf-hals.js') ?? {}; const khIds = new Set(Object.values(alt).flat().flatMap((x) => (x?.id ? [x.id] : [])));
const alle = new Map(), belegt = new Map(); const laedt = {};
for (const b of ['rumpf', 'arm', 'bein', 'allgemein']) { const d = await datei(`src/daten/${b}.js`).catch((e) => { (b === wer ? f : w).push(`${b}.js lädt nicht: ${e.message}`); return null; }); if (d) laedt[b] = d[b]; }
const erlaubt = new Set('id la de en grp b o ohneNetz bei teilt lage gelenkart qualitaet segment ursprung ansatz begrenzung loch verlauf ziel inhalt zufluss bau teile aeste baender verbindung einzug ab innervation versorgung versorgt bewegung funktion motorisch sensibel ausfall klinik merke syn aus knochen struktur inn uo ao nurFI nurName mitte pos kurve blick kern'.split(' '));
const texte = 'lage gelenkart qualitaet segment ursprung ansatz begrenzung loch verlauf ziel inhalt zufluss bau teile aeste baender verbindung einzug ab innervation versorgung versorgt bewegung funktion motorisch sensibel ausfall klinik'.split(' ');
for (const b of Object.keys(laedt)) if (!laedt[b]) { (b === wer ? f : w).push(`${b}.js: export const ${b} fehlt`); delete laedt[b]; }
for (const [b, d] of Object.entries(laedt)) for (const [sys, l] of Object.entries(d)) for (const s of l) {
  const id = s.id ?? s.teilt, m = (t) => { if (b === wer) f.push(`${id}: ${t}`); };
  if (alle.has(id)) m(`Kennung doppelt (auch in ${alle.get(id)})`); alle.set(id, b);
  for (const k of Object.keys(s)) if (!erlaubt.has(k)) m(`unbekanntes Feld ${k}`);
  if (!Array.isArray(s.b) || !s.b.every((x) => ['rumpf', 'arm', 'bein', 'allgemein'].includes(x))) m('b fehlt oder ungültig');
  if (s.teilt) { if (!khIds.has(s.teilt)) m('teilt: gibt es im Bereich Kopf-Hals nicht'); } else {
    if (khIds.has(s.id)) m('gibt es schon im Bereich Kopf-Hals, bitte teilt verwenden');
    for (const k of ['id', 'la', 'de', 'en', 'grp']) if (!s[k]) m(`${k} fehlt`); if (!/^[a-z0-9-]+$/.test(s.id)) m('Kennung ungültig'); if (!texte.some((k) => s[k])) m('kein Inhalt');
    if (sys === 'muskeln') { for (const k of ['inn', 'innervation', 'funktion', ...(s.nurFI || s.nurName ? [] : ['ursprung', 'ansatz', 'ausfall'])]) if (!s[k]) m(`${k} fehlt`); }
    if (sys === 'arterien' && !s.aus) m('aus fehlt');
    if (sys === 'dermatome') { if (!s.lage) m('lage fehlt'); } else if (sys === 'wege') { if (!s.bei && !s.pos) m('bei fehlt'); for (const k of ['inhalt', 'struktur', 'knochen']) if (!Array.isArray(s[k])) m(`${k} muss eine Liste sein`); } else if (!s.o?.length && !s.ohneNetz && !s.kurve) m('o oder ohneNetz fehlt');
  }
  if (sys === 'muskeln' && s.funktion && !(Array.isArray(s.funktion) && s.funktion.every((x) => /^[^:]+: .+/.test(x)))) m('funktion muss eine Liste „Gelenk: Bewegung“ sein');
  for (const o of s.o ?? []) { if (!namen.has(o)) m(`Objekt gibt es nicht: ${o}`); if (belegt.has(o)) m(`Objekt doppelt: ${o} (auch ${belegt.get(o)})`); belegt.set(o, id); }
  for (const [k, z] of [['uo', 'U'], ['ao', 'A']]) for (const o of s[k] ?? []) { const [, n, art] = o.match(/^(.*?)(?:\.([oe])(?:\*|\d*))?$/); if (!ua[n]?.includes(art ? { o: 'U', e: 'A' }[art] : z)) m(`${k}: Fläche gibt es nicht: ${o}`); }
}
const kennt = (id) => alle.has(id) || khIds.has(id);
const wo = (id) => (Object.keys(laedt).length < 3 ? w : f).push(id);
for (const l of Object.values(laedt[wer] ?? {})) for (const s of l) { for (const id of [...(s.struktur ?? []), ...(s.knochen ?? [])]) if (!kennt(id)) wo(`${s.id}: verweist auf unbekannt ${id}`); for (const [, id] of JSON.stringify(s).matchAll(/\[\[([a-z0-9-]+)\|/g)) if (!kennt(id)) wo(`${s.id ?? s.teilt}: Verweis unbekannt ${id}`); }
const t = await datei(`src/themen/${wer}.js`).catch((e) => { f.push(`themen/${wer}.js lädt nicht: ${e.message}`); return null; }); const themen = t ? Object.values(t).find(Array.isArray) : [];
for (const x of themen) {
  for (const k of ['id', 'titel', 'la', 'kurz', 'b', 'teile']) if (!x[k]) f.push(`Thema ${x.id}: ${k} fehlt`);
  for (const id of x.modell?.ids ?? []) if (!kennt(id)) wo(`Thema ${x.id} Modell: ${id}`);
  for (const [, id] of JSON.stringify(x.teile).matchAll(/\[\[([a-z0-9-]+)\|/g)) if (!kennt(id)) wo(`Thema ${x.id}: Verweis unbekannt ${id}`);
  for (const y of x.teile) { if (!['text', 'merke', 'klinik', 'tabelle', 'weg', 'liste', 'zeichnung', 'bild', 'roentgen'].includes(y.art)) f.push(`Thema ${x.id}: Teil ${y.art}`); if (y.art === 'tabelle') for (const z of y.zeilen) if (z.length !== y.kopf.length || !z.every((c) => c && c.length)) f.push(`Thema ${x.id}, ${y.titel}: Zeile unvollständig: ${z[0]}`); if (y.art === 'weg' && (!y.sys || y.schritte.some((z) => z.length !== 2))) f.push(`Thema ${x.id}: Weg ${y.titel}`); }
}
const d = laedt[wer] ?? {}; console.log(`${wer}:`, Object.entries(d).map(([k, l]) => `${k} ${l.length}`).join(', '), '| Themen', themen.length);
if (w.length) console.log(`Hinweise (${w.length}), z. B. weil andere Dateien noch fehlen:\n` + w.slice(0, 60).join('\n')); if (f.length) { console.log(`FEHLER (${f.length}):\n` + f.slice(0, 80).join('\n')); process.exit(1); } console.log('Keine Fehler.');
