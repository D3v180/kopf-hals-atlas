import test from 'node:test';
import assert from 'node:assert/strict';
import { strukturen, nachId, systeme, kurven, felder } from '../src/daten/index.js';

test('genügend Strukturen und eindeutige Kennungen', () => {
  assert.ok(strukturen.length >= 230, `nur ${strukturen.length}`);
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
  const bekannt = new Set([...felder.map(([f]) => f), 'id', 'nr', 'la', 'de', 'en', 'grp', 'o', 'syn', 'inn', 'aus', 'klinik', 'merke', 'kurve', 'nurLinks', 'sys', 'farbe', 'schema', 'pos', 'mitte', 'knochen', 'struktur']);
  for (const s of strukturen) for (const f of Object.keys(s)) assert.ok(bekannt.has(f), `${s.id}: unbekanntes Feld ${f}`);
});

test('jede Struktur hat genau eine Geometriequelle und kein Objekt wird doppelt benutzt', () => {
  const belegt = new Map();
  for (const s of strukturen) {
    const quellen = [s.o?.length, s.kurve, s.pos].filter(Boolean).length;
    assert.equal(quellen, 1, s.id);
    if (s.kurve) assert.ok(kurven[s.kurve], `${s.id}: Kurve fehlt`);
    for (const o of s.o ?? []) { assert.ok(!belegt.has(o), `${o}: ${belegt.get(o)} und ${s.id}`); belegt.set(o, s.id); }
  }
});

test('Querverweise der Foramina gibt es', () => {
  for (const f of systeme.find((s) => s.id === 'foramina').liste) for (const id of [...f.knochen, ...f.struktur]) assert.ok(nachId.has(id), `${f.id} -> ${id}`);
});

test('alle zwölf Hirnnerven sind vorhanden', () => {
  assert.deepEqual(strukturen.filter((s) => s.nr).map((s) => s.nr), ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII']);
});

test('Themenseiten verweisen nur auf vorhandene Strukturen und haben vollständige Tabellen', async () => {
  const { themen } = await import('../src/themen.js');
  const { nachId: n } = await import('../src/daten/index.js');
  assert.equal(new Set(themen.map((t) => t.id)).size, themen.length);
  for (const t of themen) {
    for (const [, id] of JSON.stringify(t.teile).matchAll(/\[\[([a-z0-9-]+)\|/g)) assert.ok(n.has(id), `${t.id}: ${id}`);
    for (const id of t.modell?.ids ?? []) assert.ok(n.has(id), `${t.id} Modell: ${id}`);
    for (const x of t.teile) if (x.art === 'tabelle') { assert.ok(x.zeilen.length, `${t.id}: ${x.titel} leer`); for (const z of x.zeilen) { assert.equal(z.length, x.kopf.length, `${t.id}: ${x.titel}`); assert.ok(z.every((c) => c && c.length), `${t.id}: ${x.titel}: ${z[0]}`); } }
  }
});

test('Modell: jede Seite liegt auf der richtigen Körperhälfte und nichts ragt aus dem Schädel', async () => {
  const fs = await import('node:fs'); const zlib = await import('node:zlib');
  const { NodeIO } = await import('@gltf-transform/core'); const { ALL_EXTENSIONS } = await import('@gltf-transform/extensions'); const { MeshoptDecoder } = await import('meshoptimizer');
  await MeshoptDecoder.ready;
  const roh = fs.readFileSync('dist/modell.js', 'utf8').match(/KH_MODELL="([^"]+)"/)[1];
  const doc = await new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder }).readBinary(new Uint8Array(zlib.gunzipSync(Buffer.from(roh, 'base64'))));
  for (const n of doc.getRoot().listNodes()) {
    if (!n.getMesh()) continue; const name = n.getName(), m = n.getWorldMatrix(); const [lo, hi] = [[9, 9], [-9, -9]]; const v = [];
    for (const p of n.getMesh().listPrimitives()) { const a = p.getAttribute('POSITION'); for (let i = 0; i < a.getCount(); i++) { a.getElement(i, v); const x = v[0] * m[0] + m[12], y = v[1] * m[5] + m[13]; lo[0] = Math.min(lo[0], x); hi[0] = Math.max(hi[0], x); lo[1] = Math.min(lo[1], y); hi[1] = Math.max(hi[1], y); } }
    const mitte = (lo[0] + hi[0]) / 2;
    if (name.endsWith('__l')) assert.ok(mitte > 0, `${name} liegt rechts`); if (name.endsWith('__r')) assert.ok(mitte < 0, `${name} liegt links`);
    assert.ok(hi[1] < 1.712, `${name} ragt aus dem Kopf: ${hi[1]}`);
  }
});
