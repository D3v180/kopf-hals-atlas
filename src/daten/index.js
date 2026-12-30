import * as kh from './kopf-hals.js';
import { allgemein } from './allgemein.js';
import { rumpf } from './rumpf.js';
import { arm } from './arm.js';
import { bein } from './bein.js';
import { kurven } from './kurven.js';
import { orte, orteMitte } from './orte.js';

// Themenbereiche der Startseite. kasten = Ausschnitt der Standardansicht in m (x, unten, oben).
export const bereiche = [
  { id: 'kopf-hals', name: 'Kopf und Hals', la: 'Caput et collum', gruppe: 'Kopf und Hals', kurz: 'Schädel, Hirnnerven, Gefäße, Drüsen, Muskeln und Sinnesorgane.' },
  { id: 'allgemein', name: 'Allgemeine Anatomie', la: 'Anatomia generalis', gruppe: 'Bewegungsapparat', kurz: 'Körperregionen, Knochen-, Gelenk- und Muskellehre, Nerven-, Kreislauf- und Lymphsystem.', kasten: [0.36, 0, 1.72] },
  { id: 'rumpf', name: 'Rumpf', la: 'Truncus', gruppe: 'Bewegungsapparat', kurz: 'Wirbelsäule, Thorax, Rücken- und Bauchwand, Leistenkanal, Brust.', kasten: [0.2, 0.84, 1.48] },
  { id: 'arm', name: 'Obere Extremität', la: 'Membrum superius', gruppe: 'Bewegungsapparat', kurz: 'Schulter, Arm und Hand mit Plexus brachialis und Leitungsbahnen.', kasten: [0.36, 0.62, 1.48] },
  { id: 'bein', name: 'Untere Extremität', la: 'Membrum inferius', gruppe: 'Bewegungsapparat', kurz: 'Becken, Bein und Fuß mit Plexus lumbosacralis und Leitungsbahnen.', kasten: [0.2, 0, 1.04] },
];
export const bereichNachId = new Map(bereiche.map((b) => [b.id, b]));

// Reihenfolge = Reihenfolge in der Oberfläche. farbe = Farbe im Modell und in der Legende. aus = Listenname in den Bereichsdateien.
const kopf = [
  { id: 'regionen', name: 'Körperregionen', la: 'Regiones corporis', farbe: '#d9a98a' },
  { id: 'knochen', name: 'Knochen und Knorpel', la: 'Systema skeletale', farbe: '#e6d8b8' },
  { id: 'gelenke', name: 'Gelenke und Bänder', la: 'Systema articulare', farbe: '#9fc3c4' },
  { id: 'muskeln', name: 'Muskeln', la: 'Systema musculare', farbe: '#b4584d' },
  { id: 'hilfs', name: 'Faszien, Bursen, Sehnenscheiden', la: 'Fasciae, bursae, vaginae', farbe: '#a9b7d6' },
  { id: 'arterien', name: 'Arterien', la: 'Arteriae', farbe: '#e5443b' },
  { id: 'venen', name: 'Venen', la: 'Venae', farbe: '#4f86d9' },
  { id: 'lymphe', name: 'Lymphsystem', la: 'Systema lymphoideum', farbe: '#79b86a' },
  { id: 'nerven', name: 'Nerven', la: 'Systema nervosum periphericum', farbe: '#f2c53d' },
  { id: 'dermatome', name: 'Dermatome (Kennpunkte)', la: 'Dermatomata', farbe: '#c9a2ee' },
  { id: 'druesen', name: 'Drüsen', la: 'Glandulae', farbe: '#e59a5c' },
  { id: 'organe', name: 'Organe und Sinne', la: 'Viscera et organa sensuum', farbe: '#d58fa6' },
  { id: 'gehirn', name: 'Gehirn (Übersicht)', la: 'Encephalon', farbe: '#c9aea6' },
  { id: 'foramina', name: 'Foramina und Durchtritte', la: 'Foramina et canales', farbe: '#59d0c2', aus: 'wege' },
];
const weitere = { allgemein, rumpf, arm, bein };

// Führt die Bereiche zusammen. Mit „teilt“ übernimmt ein Bereich eine Struktur aus Kopf-Hals: o bleibt der Ausschnitt dort, voll ist die vollständige Darstellung.
export const systeme = kopf.map(({ aus, ...s }) => {
  const liste = (kh[s.id] ?? []).map((e) => ({ ...e, b: ['kopf-hals'] })); const da = new Map(liste.map((e) => [e.id, e]));
  for (const d of Object.values(weitere)) for (const e of d[aus ?? s.id] ?? []) {
    if (!e.teilt) { const pos = orte[e.id] ?? orteMitte[e.id]; liste.push(pos ? { ...e, pos, mitte: e.id in orteMitte } : { ...e }); continue; }
    const { teilt, b, grp, o, ...text } = e; const z = da.get(teilt); if (!z) throw new Error(`teilt: ${teilt} fehlt im System ${s.id}`);
    Object.assign(z, text, { b: ['kopf-hals', ...b], grp2: grp ?? z.grp, voll: o });
  }
  return { ...s, liste: liste.map((e) => ({ ...e, sys: s.id, farbe: s.farbe, schema: Boolean(e.kurve), marke: Boolean(e.pos) })) };
});
export const strukturen = systeme.flatMap((s) => s.liste);
export const nachId = new Map(strukturen.map((s) => [s.id, s]));
export const systemNachId = new Map(systeme.map((s) => [s.id, s]));
export { kurven };

// 3D-Paket einer Struktur außerhalb von Kopf-Hals: alle Knochen gemeinsam, sonst nach Bereichen getrennt.
const neu = (s) => s.b.filter((b) => b !== 'kopf-hals').sort();
export const paketVon = (s) => (!neu(s).length || s.marke || s.ohneNetz || ['dermatome', 'foramina'].includes(s.sys) || !(s.voll ?? s.o)?.length ? null : s.sys === 'knochen' ? 'skelett' : neu(s).join('-'));
export function paketeFuer(aktiv) {
  const p = new Set(aktiv.has('kopf-hals') ? ['kopf'] : []); if ([...aktiv].some((b) => b !== 'kopf-hals')) p.add('skelett');
  for (const s of strukturen) if (s.b.some((b) => b !== 'kopf-hals' && aktiv.has(b)) && paketVon(s)) p.add(paketVon(s));
  return [...p];
}

// Beschriftung und Reihenfolge der Textfelder im Steckbrief.
export const felder = [
  ['lage', 'Lage'], ['gelenkart', 'Gelenkart'], ['qualitaet', 'Faserqualität'], ['kern', 'Kerngebiet'], ['segment', 'Segmente'], ['ursprung', 'Ursprung'], ['ansatz', 'Ansatz'], ['begrenzung', 'Begrenzung'],
  ['loch', 'Durchtritt'], ['verlauf', 'Verlauf'], ['ziel', 'Führt nach'], ['inhalt', 'Inhalt'], ['zufluss', 'Zufluss'], ['bau', 'Aufbau'], ['teile', 'Anteile'], ['aeste', 'Äste'], ['baender', 'Bänder'],
  ['verbindung', 'Verbindungen'], ['ausfuehrung', 'Ausführungsgang'], ['einzug', 'Einzugsgebiet'], ['ab', 'Mündet in'], ['abfluss', 'Abfluss'],
  ['innervation', 'Innervation'], ['versorgung', 'Blutversorgung'], ['versorgt', 'Versorgungsgebiet'], ['bewegung', 'Bewegungsumfang'], ['funktion', 'Funktion'], ['motorisch', 'Motorisch'], ['sensibel', 'Sensibel'], ['ausfall', 'Funktionsausfall'],
];
