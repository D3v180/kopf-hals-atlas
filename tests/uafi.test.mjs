import test from 'node:test';
import assert from 'node:assert/strict';
import { strukturen, nachId } from '../src/daten/index.js';
import { setzeBereiche, aktive, aktiv, gewaehlt, imModell, nimmDazu } from '../src/logik/bereich.js';
import { muskeln, teileVon, teile, frageZu, neueRunde, antwortVon, orteVertraeglich, funktionVertraeglich, gruppen } from '../src/logik/uafi.js';
import { vertraegt, neueFrage } from '../src/logik/quiz.js';
import { stapel } from '../src/logik/srs.js';
import { suche } from '../src/logik/suche.js';

test('Bereichswahl: ein oder mehrere Bereiche bestimmen die Inhalte', () => {
  setzeBereiche(['arm']); assert.ok(gewaehlt()); assert.ok(aktive().every((s) => s.b.includes('arm'))); const n = aktive().length;
  setzeBereiche(['arm', 'bein']); assert.ok(aktive().length > n); assert.ok(aktive().some((s) => s.id === 'femur')); assert.ok(!aktive().some((s) => s.id === 'mandibula'));
  assert.equal(nimmDazu(nachId.get('mandibula')), 'Kopf und Hals'); assert.ok(aktiv.has('kopf-hals') && aktiv.has('arm')); assert.equal(nimmDazu(nachId.get('mandibula')), null);
  setzeBereiche(['gibt-es-nicht']); assert.ok(aktiv.size >= 1, 'unbekannte Bereiche dürfen die Auswahl nicht leeren');
});

test('UAFI: jede Kombination aus Muskel und Merkmal ergibt eine eindeutige Frage', () => {
  setzeBereiche(['kopf-hals', 'rumpf', 'arm', 'bein']); const verträglich = { ursprung: orteVertraeglich, ansatz: orteVertraeglich, funktion: funktionVertraeglich, innervation: vertraegt };
  assert.ok(muskeln().length > 150);
  for (const s of muskeln()) for (const t of teileVon(s)) {
    const f = frageZu(s, t); assert.ok(f, `${s.id}: ${t}`); assert.equal(new Set(f.optionen).size, 4); assert.ok(f.optionen.includes(f.richtig)); assert.equal(f.richtig, antwortVon(s, t));
    for (const o of f.optionen) { assert.ok(o.trim()); assert.ok(!/\[\[|undefined/.test(o), o); if (o !== f.richtig) assert.ok(verträglich[t](o, f.richtig), `${s.id} ${t}: ${o}`); }
  }
});

test('UAFI: Vorgaben der Stoffliste werden eingehalten', () => {
  setzeBereiche(['rumpf', 'arm', 'bein']);
  // Am Fuß und bei Thenar und Hypothenar nur Funktion und Innervation, autochthone Rückenmuskeln gar nicht.
  for (const s of muskeln().filter((x) => x.nurFI)) assert.deepEqual(teileVon(s), ['funktion', 'innervation'], s.id);
  for (const id of ['m-abductor-hallucis', 'm-abductor-pollicis-brevis']) assert.ok(nachId.get(id)?.nurFI, id);
  assert.ok(!muskeln().some((s) => /iliocostalis|longissimus|multifid/.test(s.id))); assert.ok(muskeln().some((s) => s.id === 'm-rectus-capitis-posterior-major'));
  for (const s of strukturen) if (s.sys === 'muskeln' && !s.b.includes('kopf-hals') && !s.nurName) { assert.ok(s.inn && s.funktion, s.id); if (!s.nurFI) assert.ok(s.ursprung && s.ansatz, s.id); }
});

test('UAFI: Runde nach Muskeln, gemischt, nach Gruppe und Schwäche', () => {
  setzeBereiche(['arm']); const r = neueRunde({ anzahl: 3 }); assert.equal(new Set(r.map((f) => f.muskel)).size, 3); assert.ok(r.length >= 6);
  const g = [...gruppen().keys()][0]; assert.ok(neueRunde({ gruppen: [g], anzahl: 5 }).every((f) => gruppen().get(g).some((s) => s.id === f.muskel)));
  assert.ok(neueRunde({ teile: ['innervation'], anzahl: 5, modus: 'gemischt' }).every((f) => f.teil === 'innervation'));
  const schwach = muskeln()[7]; const stand = {}; for (const s of muskeln()) for (const t of teileVon(s)) stand[`${s.id}:${t}`] = s === schwach ? [0, 3, 0] : [3, 3, 1];
  let n = 0; for (let i = 0; i < 40; i++) if (neueRunde({ anzahl: 3, stand })[0].muskel === schwach.id) n++; assert.ok(n > 35, `nur ${n} von 40`);
  setzeBereiche(['allgemein']); assert.deepEqual(neueRunde({}), []); assert.equal(Object.keys(teile).length, 4);
});

test('UAFI: teilweise richtige Falschantworten sind ausgeschlossen', () => {
  assert.ok(!vertraegt('Plexus lumbalis', 'N. femoralis')); assert.ok(!vertraegt('N. ischiadicus', 'N. tibialis')); assert.ok(vertraegt('N. radialis', 'N. ulnaris'));
  assert.ok(!funktionVertraeglich('Ellenbogengelenk: Flexion', 'Ellenbogengelenk: Flexion, Supination')); assert.ok(funktionVertraeglich('Ellenbogengelenk: Flexion', 'Ellenbogengelenk: Extension'));
  setzeBereiche(['arm']); for (let i = 0; i < 60; i++) assert.ok(!frageZu(nachId.get('m-brachialis'), 'innervation').optionen.includes('N. radialis'));
});

test('Suche findet Strukturen in allen Bereichen', () => { for (const [q, id] of [['bizeps', 'm-biceps-brachii'], ['kreuzband', 'lig-cruciatum-anterius'], ['karpaltunnel', 'canalis-carpi'], ['zwerchfell', 'diaphragma']]) assert.ok(suche(q).slice(0, 6).some((s) => s.id === id), `${q}: ${suche(q).slice(0, 6).map((s) => s.id)}`); });

test('Bildfragen und Bildkarten gibt es nur zu Strukturen, die im geladenen Modell sichtbar sind', () => {
  setzeBereiche(['rumpf']); const phr = nachId.get('n-phrenicus'); assert.ok(!imModell(phr)); assert.ok(imModell(nachId.get('m-trapezius')));
  assert.ok(!stapel({}, { arten: ['bild'], neu: 2000 }).some((c) => !imModell(nachId.get(c.struktur)))); assert.ok(stapel({}, { arten: ['fakt'], neu: 2000 }).some((c) => c.struktur === 'n-phrenicus'));
  for (let i = 0; i < 150; i++) { const f = neueFrage({ arten: ['benennen', 'finden'], systeme: ['nerven', 'lymphe'] }); assert.ok(imModell(nachId.get(f.struktur)), f.struktur); }
  setzeBereiche(['kopf-hals', 'rumpf']); assert.ok(imModell(phr));
});
