import test from 'node:test';
import assert from 'node:assert/strict';
import { strukturen, nachId, systeme, kurven, felder, bereiche, paketVon, paketeFuer } from '../src/daten/index.js';

test('genügend Strukturen und eindeutige Kennungen', () => {
  assert.ok(strukturen.length >= 1000, `nur ${strukturen.length}`);
  assert.equal(nachId.size, strukturen.length);
});

test('Pflichtfelder und mindestens ein inhaltliches Feld', () => {
  for (const s of strukturen) {
    for (const f of ['id', 'la', 'de', 'en', 'grp']) assert.ok(s[f], `${s.id}: ${f} fehlt`);
    assert.ok(felder.some(([f]) => s[f]), `${s.id}: kein Inhalt`);
    assert.match(s.id, /^[a-z0-9-]+$/);
  }
});

test('nur bekannte Felder, damit nichts unbemerkt verschwindet', () => {
  const bekannt = new Set([...felder.map(([f]) => f), 'id', 'nr', 'la', 'de', 'en', 'grp', 'o', 'syn', 'inn', 'aus', 'klinik', 'merke', 'kurve', 'nurLinks', 'sys', 'farbe', 'b', 'grp2', 'voll', 'marke', 'ohneNetz', 'nurFI', 'nurName', 'uo', 'ao', 'bei', 'schema', 'pos', 'mitte', 'knochen', 'struktur']);
  for (const s of strukturen) for (const f of Object.keys(s)) assert.ok(bekannt.has(f), `${s.id}: unbekanntes Feld ${f}`);
});

test('jede Struktur hat eine Geometriequelle und kein Objekt wird doppelt benutzt', () => {
  const belegt = new Map(), voll = new Map();
  for (const s of strukturen) {
    assert.ok(s.o?.length || s.kurve || s.pos || s.voll?.length || s.ohneNetz, `${s.id}: im Modell nicht zu finden`);
    if (s.kurve) assert.ok(kurven[s.kurve], `${s.id}: Kurve fehlt`);
    if (s.b.includes('kopf-hals')) for (const o of s.o ?? []) { assert.ok(!belegt.has(o), `${o}: ${belegt.get(o)} und ${s.id}`); belegt.set(o, s.id); }
    if (s.b.some((b) => b !== 'kopf-hals')) for (const o of s.voll ?? s.o ?? []) { assert.ok(!voll.has(o), `${o}: ${voll.get(o)} und ${s.id}`); voll.set(o, s.id); }
  }
});

test('jeder Themenbereich hat Strukturen, Themen und seine 3D-Pakete', async () => {
  const { themen } = await import('../src/themen/index.js'); const fs = await import('node:fs'); const namen = new Set(bereiche.map((b) => b.id));
  for (const s of strukturen) { assert.ok(s.b.length, s.id); for (const b of s.b) assert.ok(namen.has(b), `${s.id}: ${b}`); }
  for (const b of bereiche) {
    assert.ok(strukturen.filter((s) => s.b.includes(b.id)).length > 80, b.id); assert.ok(themen.filter((t) => t.b.includes(b.id)).length >= 8, `${b.id}: Themen`);
    for (const p of paketeFuer(new Set([b.id]))) assert.ok(fs.existsSync(p === 'kopf' ? 'dist/modell.js' : `dist/modell-${p}.js`), p);
  }
});

test('Querverweise der Foramina gibt es', () => {
  for (const f of systeme.find((s) => s.id === 'foramina').liste) if (f.knochen || f.struktur) for (const id of [...(f.knochen ?? []), ...(f.struktur ?? [])]) assert.ok(nachId.has(id), `${f.id} -> ${id}`);
});

test('alle zwölf Hirnnerven sind vorhanden', () => {
  assert.deepEqual(strukturen.filter((s) => s.nr).map((s) => s.nr), ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII']);
});

test('Themenseiten verweisen nur auf vorhandene Strukturen und haben vollständige Tabellen', async () => {
  const { themen } = await import('../src/themen/index.js');
  const n = nachId; const { zeichnungen } = await import('../src/zeichnungen/index.js'); const alleThemen = new Set(themen.map((t) => t.id));
  assert.equal(new Set(themen.map((t) => t.id)).size, themen.length);
  for (const t of themen) {
    for (const [, id] of JSON.stringify(t.teile).matchAll(/\[\[([a-z0-9-]+)\|/g)) assert.ok(n.has(id), `${t.id}: ${id}`);
    for (const [, id] of JSON.stringify(t.teile).matchAll(/\[\[thema:([a-z0-9-]+)\|/g)) assert.ok(alleThemen.has(id), `${t.id}: Thema ${id}`);
    for (const x of t.teile) { if (x.art === 'zeichnung') assert.ok(zeichnungen[x.bild], `${t.id}: Zeichnung ${x.bild}`); if (x.art === 'roentgen') for (const id of x.ids) assert.equal(n.get(id)?.sys, 'knochen', `${t.id}: ${id}`); }
    for (const id of t.modell?.ids ?? []) assert.ok(n.has(id), `${t.id} Modell: ${id}`);
    for (const x of t.teile) if (x.art === 'tabelle') { assert.ok(x.zeilen.length, `${t.id}: ${x.titel} leer`); for (const z of x.zeilen) { assert.equal(z.length, x.kopf.length, `${t.id}: ${x.titel}`); assert.ok(z.every((c) => c && c.length), `${t.id}: ${x.titel}: ${z[0]}`); } }
  }
});

async function liesPaket(datei) {
  const fs = await import('node:fs'); const zlib = await import('node:zlib');
  const { NodeIO } = await import('@gltf-transform/core'); const { ALL_EXTENSIONS } = await import('@gltf-transform/extensions'); const { MeshoptDecoder } = await import('meshoptimizer'); await MeshoptDecoder.ready;
  const roh = fs.readFileSync(datei, 'utf8').match(/="([A-Za-z0-9+/=]+)"/)[1];
  const doc = await new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder }).readBinary(new Uint8Array(zlib.gunzipSync(Buffer.from(roh, 'base64')))); const aus = [];
  for (const n of doc.getRoot().listNodes()) {
    if (!n.getMesh()) continue; const m = n.getWorldMatrix(), lo = [9, 9, 9], hi = [-9, -9, -9], v = [];
    for (const p of n.getMesh().listPrimitives()) { const a = p.getAttribute('POSITION'); for (let i = 0; i < a.getCount(); i++) { a.getElement(i, v); for (let k = 0; k < 3; k++) { const w = v[k] * m[k * 5] + m[12 + k]; lo[k] = Math.min(lo[k], w); hi[k] = Math.max(hi[k], w); } } }
    aus.push({ name: n.getName(), lo, hi });
  }
  return aus;
}

test('Kopfmodell: jede Seite liegt auf der richtigen Körperhälfte und nichts ragt aus dem Schädel', async () => {
  for (const { name, lo, hi } of await liesPaket('dist/modell.js')) {
    const mitte = (lo[0] + hi[0]) / 2;
    if (name.endsWith('__l')) assert.ok(mitte > 0, `${name} liegt rechts`); if (name.endsWith('__r')) assert.ok(mitte < 0, `${name} liegt links`);
    assert.ok(hi[1] < 1.712, `${name} ragt aus dem Kopf: ${hi[1]}`);
  }
});

test('Körpermodell: jede Struktur hat ihr Netz im richtigen Paket, links gespeichert und innerhalb des Körpers', async () => {
  const pakete = new Map(); for (const s of strukturen) { const p = paketVon(s); if (p) pakete.set(p, [...(pakete.get(p) ?? []), s]); }
  for (const [p, liste] of pakete) {
    const netze = await liesPaket(`dist/modell-${p}.js`); const da = new Set(netze.map((n) => n.name.split('__')[0]));
    for (const s of liste) { assert.ok(da.has(s.id), `${p}: ${s.id} fehlt`); }
    for (const { name, lo, hi } of netze) {
      if (/__[sl]$/.test(name)) assert.ok((lo[0] + hi[0]) / 2 > 0, `${name} liegt rechts`); if (name.endsWith('__r')) assert.ok((lo[0] + hi[0]) / 2 < 0, `${name} liegt links`);
      assert.ok(lo[1] > -0.01 && hi[1] < 1.72 && Math.max(-lo[0], hi[0]) < 0.36, `${name} liegt außerhalb: ${lo} ${hi}`);
    }
  }
});

test('Ursprung liegt an Arm und Bein näher am Rumpf als der Ansatz', async () => {
  // Muskeln, die vom Rumpf quer zum Schultergürtel ziehen oder deren Ansatz höher liegt, sind ausgenommen.
  const quer = new Set(['m-serratus-anterior', 'm-trapezius', 'm-latissimus-dorsi', 'm-pectoralis-major', 'm-pectoralis-minor', 'm-subclavius', 'm-rhomboideus-major', 'm-rhomboideus-minor', 'm-levator-scapulae', 'm-teres-major', 'm-teres-minor', 'm-infraspinatus', 'm-subscapularis', 'm-supraspinatus', 'm-obturatorius-internus', 'm-obturatorius-externus', 'm-quadratus-femoris', 'm-gemellus-superior', 'm-gemellus-inferior', 'm-piriformis', 'm-popliteus', 'm-pectineus', 'm-sternocleidomastoideus']);
  for (const p of ['arm', 'arm-rumpf', 'bein', 'bein-rumpf']) {
    const netze = await liesPaket(`dist/modell-${p}.js`); const hoehe = (id, art) => { const l = netze.filter((n) => n.name.startsWith(`${id}__${art}__`)); return l.length ? l.reduce((a, n) => a + (n.lo[1] + n.hi[1]) / 2, 0) / l.length : null; };
    for (const s of strukturen.filter((x) => x.sys === 'muskeln' && paketVon(x) === p && !quer.has(x.id))) { const u = hoehe(s.id, 'u'), a = hoehe(s.id, 'a'); if (u !== null && a !== null) assert.ok(u > a - 0.004, `${s.id}: Ursprung ${u.toFixed(3)} liegt tiefer als Ansatz ${a.toFixed(3)}`); }
  }
});

test('Muskeln zwischen Rumpf und Schulter: Ursprung und Ansatz sind nicht vertauscht', async () => {
  // Achse 0 = seitlich (größer: weiter außen), 1 = Höhe, 2 = Tiefe (größer: weiter vorn). Vorzeichen: 1 = der Ursprung hat den größeren Wert.
  const soll = { 'arm-rumpf': { 'm-trapezius': [1, 1], 'm-levator-scapulae': [1, 1], 'm-serratus-anterior': [2, 1], 'm-pectoralis-minor': [1, -1], 'm-pectoralis-major': [0, -1] }, rumpf: { 'm-obliquus-externus-abdominis': [1, 1], 'm-obliquus-internus-abdominis': [1, -1] }, arm: { 'm-supraspinatus': [0, -1], 'm-infraspinatus': [0, -1], 'm-subscapularis': [0, -1], 'm-teres-minor': [0, -1] } };
  for (const [p, liste] of Object.entries(soll)) {
    const netze = await liesPaket(`dist/modell-${p}.js`); const mitte = (id, art, k) => { const n = netze.find((x) => x.name === `${id}__${art}__s`); assert.ok(n, `${id}: Fläche ${art} fehlt`); return (n.lo[k] + n.hi[k]) / 2; };
    for (const [id, [k, vz]] of Object.entries(liste)) assert.ok((mitte(id, 'u', k) - mitte(id, 'a', k)) * vz > 0.01, `${id}: Ursprung und Ansatz vertauscht`);
  }
});
