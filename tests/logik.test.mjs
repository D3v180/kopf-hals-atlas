import test from 'node:test';
import assert from 'node:assert/strict';
import { suche } from '../src/logik/suche.js';
import { bewerte, faellig, karten, stapel, TAG } from '../src/logik/srs.js';
import { neueFrage, fragearten, vertraegt } from '../src/logik/quiz.js';
import { oeffneSpeicher } from '../src/logik/speicher.js';
import { nachId, strukturen } from '../src/daten/index.js';

const erste = (q) => suche(q)[0]?.id;
test('Suche findet Schreibweisen, Abkürzungen, Umlaute und Synonyme', () => {
  for (const q of ['Gl. parotis', 'Ohrspeicheldrüse', 'ohrspeicheldruese', 'Ohrspeicheldruse', 'parotid', 'glandula parotidea', 'Stensen-Gang']) assert.equal(erste(q), 'gl-parotidea', q);
  assert.equal(erste('arteria carotis interna'), 'a-carotis-interna');
  assert.equal(erste('A.carotis interna'), 'a-carotis-interna');
  assert.equal(erste('glandula thyreoidea'), 'gl-thyroidea');
  assert.equal(erste('vena iugularis interna'), 'v-jugularis-interna');
  assert.equal(erste('nervus vagus'), 'n-vagus');
  assert.equal(erste('musculus masseter'), 'm-masseter');
});
test('Suche verträgt leere und sinnlose Eingaben', () => {
  for (const q of ['', '   ', '...', '(', 'xyzqq', '\\']) assert.ok(Array.isArray(suche(q)), q);
  assert.equal(suche('xyzqq').length, 0);
});
test('Suche findet auch über die Klinik', () => assert.ok(suche('Horner').some((s) => s.id === 'truncus-sympathicus')));

test('Wiederholungsplan: gut verlängert, nochmal setzt zurück', () => {
  const t = 1e12; let k = bewerte(undefined, 'gut', t);
  assert.equal(k.faellig, t + TAG);
  const k2 = bewerte(k, 'gut', k.faellig); assert.ok(k2.abstand > k.abstand);
  const k3 = bewerte(k2, 'nochmal', k2.faellig); assert.ok(k3.faellig - k2.faellig < TAG / 24);
  assert.ok(bewerte(k2, 'leicht', 0).abstand > bewerte(k2, 'gut', 0).abstand);
  assert.ok(bewerte(k2, 'schwer', 0).abstand <= bewerte(k2, 'gut', 0).abstand);
  let x; for (let i = 0; i < 60; i++) x = bewerte(x, 'leicht', 0); assert.ok(Number.isFinite(x.abstand) && x.abstand <= 365);
});
test('Karten: eindeutig, Vorder- und Rückseite gefüllt', () => {
  assert.equal(new Set(karten.map((k) => k.id)).size, karten.length);
  for (const k of karten) assert.ok(k.frage && k.antwort && nachId.has(k.struktur), k.id);
});
test('Stapel: fällige zuerst, neue begrenzt, Systemfilter wirkt', () => {
  const t = 1e12, a = karten.find((k) => k.sys === 'nerven');
  const st = { [a.id]: { faellig: t - 1, abstand: 1, leicht: 2.3, n: 1 } };
  const s = stapel(st, { systeme: ['nerven'], neu: 5 }, t);
  assert.equal(s[0].id, a.id); assert.equal(s.length, 6); assert.ok(s.every((k) => k.sys === 'nerven'));
  assert.ok(faellig(st[a.id], t)); assert.ok(!faellig({ faellig: t + 1 }, t));
});

test('Quiz: vier verschiedene Antworten, genau eine richtig, alle Fragearten', () => {
  for (const art of Object.keys(fragearten)) for (let i = 0; i < 150; i++) {
    const f = neueFrage({ arten: [art] });
    assert.ok(f, art); assert.ok(nachId.has(f.struktur));
    if (art === 'finden') { assert.equal(f.optionen, undefined); continue; }
    assert.equal(f.optionen.length, 4, `${art} ${f.struktur}`);
    assert.equal(new Set(f.optionen).size, 4); assert.ok(f.optionen.includes(f.richtig));
  }
});
test('Quiz: mehrdeutige Antworten schließen sich aus', () => {
  assert.ok(!vertraegt('N. glossopharyngeus (IX)', 'Plexus pharyngeus (IX, X)'));
  assert.ok(!vertraegt('Arcus aortae', 'Rechts Truncus brachiocephalicus, links Arcus aortae'));
  assert.ok(!vertraegt('N. mandibularis (V3)', 'Venter anterior: V3, Venter posterior: VII'));
  assert.ok(!vertraegt('Rr. ventrales C1 (über XII)', 'N. hypoglossus (XII)'));
  assert.ok(!vertraegt('N. suboccipitalis (C1)', 'Rr. dorsales der Spinalnerven'));
  assert.ok(vertraegt('N. facialis (VII)', 'N. mandibularis (V3)'));
  assert.ok(vertraegt('A. carotis interna', 'A. carotis externa'));
});
test('Quiz: Foramenfragen bieten kein zweites richtiges Loch an', () => {
  for (let i = 0; i < 300; i++) {
    const f = neueFrage({ arten: ['loch'] });
    for (const o of f.optionen) if (o !== f.richtig) assert.ok(!strukturen.find((s) => s.pos && s.la === o).struktur.includes(f.struktur), `${f.struktur}: ${o}`);
  }
});
test('Quiz wiederholt nicht sofort und respektiert den Systemfilter', () => {
  for (let i = 0; i < 80; i++) assert.equal(nachId.get(neueFrage({ arten: ['benennen'], systeme: ['venen'] }).struktur).sys, 'venen');
  const zuletzt = ['v-facialis']; for (let i = 0; i < 200; i++) assert.notEqual(neueFrage({ arten: ['benennen'], systeme: ['venen'], zuletzt }).struktur, 'v-facialis');
});

test('Speicher übersteht gesperrten, vollen und beschädigten Browserspeicher', () => {
  const gesperrt = oeffneSpeicher({ getItem() { throw new Error('gesperrt'); }, setItem() { throw new Error('gesperrt'); } });
  gesperrt.setze('karten', { a: 1 }); assert.deepEqual(gesperrt.hole('karten', {}), { a: 1 }); assert.equal(gesperrt.dauerhaft, false);
  const kaputt = oeffneSpeicher({ getItem: () => '{kaputt', setItem() {} }); assert.deepEqual(kaputt.hole('karten', {}), {});
  const falsch = oeffneSpeicher({ getItem: () => '[]', setItem() {} }); assert.deepEqual(falsch.hole('karten', {}), {});
  assert.deepEqual(oeffneSpeicher(undefined).hole('x', 3), 3);
});
