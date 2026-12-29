import { knochen, gelenke } from './knochen.js';
import { muskeln } from './muskeln.js';
import { arterien, venen, lymphe } from './gefaesse.js';
import { nerven } from './nerven.js';
import { druesen, organe, gehirn } from './organe.js';
import { foramina } from './foramina.js';
import { kurven } from './kurven.js';

// Reihenfolge = Reihenfolge in der Oberfläche. farbe = Farbe im Modell und in der Legende.
export const systeme = [
  { id: 'knochen', name: 'Knochen und Knorpel', la: 'Systema skeletale', farbe: '#e6d8b8', liste: knochen },
  { id: 'gelenke', name: 'Gelenke und Bänder', la: 'Systema articulare', farbe: '#9fc3c4', liste: gelenke },
  { id: 'muskeln', name: 'Muskeln', la: 'Systema musculare', farbe: '#b4584d', liste: muskeln },
  { id: 'arterien', name: 'Arterien', la: 'Arteriae', farbe: '#e5443b', liste: arterien },
  { id: 'venen', name: 'Venen', la: 'Venae', farbe: '#4f86d9', liste: venen },
  { id: 'lymphe', name: 'Lymphsystem', la: 'Systema lymphoideum', farbe: '#79b86a', liste: lymphe },
  { id: 'nerven', name: 'Nerven', la: 'Systema nervosum periphericum', farbe: '#f2c53d', liste: nerven },
  { id: 'druesen', name: 'Drüsen', la: 'Glandulae', farbe: '#e59a5c', liste: druesen },
  { id: 'organe', name: 'Organe und Sinne', la: 'Viscera et organa sensuum', farbe: '#d58fa6', liste: organe },
  { id: 'gehirn', name: 'Gehirn (Übersicht)', la: 'Encephalon', farbe: '#c9aea6', liste: gehirn },
  { id: 'foramina', name: 'Foramina', la: 'Foramina cranii', farbe: '#59d0c2', liste: foramina },
];

export const strukturen = systeme.flatMap((s) => s.liste.map((e) => ({ ...e, sys: s.id, farbe: s.farbe, schema: Boolean(e.kurve) })));
export const nachId = new Map(strukturen.map((s) => [s.id, s]));
export const systemNachId = new Map(systeme.map((s) => [s.id, s]));
export { kurven };

// Beschriftung und Reihenfolge der Textfelder im Steckbrief.
export const felder = [
  ['lage', 'Lage'], ['qualitaet', 'Faserqualität'], ['kern', 'Kerngebiet'], ['segment', 'Segmente'], ['ursprung', 'Ursprung'], ['ansatz', 'Ansatz'],
  ['loch', 'Durchtritt'], ['verlauf', 'Verlauf'], ['ziel', 'Führt nach'], ['inhalt', 'Inhalt'], ['zufluss', 'Zufluss'], ['bau', 'Aufbau'], ['teile', 'Anteile'], ['aeste', 'Äste'],
  ['verbindung', 'Verbindungen'], ['ausfuehrung', 'Ausführungsgang'], ['einzug', 'Einzugsgebiet'], ['ab', 'Mündet in'], ['abfluss', 'Abfluss'],
  ['innervation', 'Innervation'], ['versorgung', 'Blutversorgung'], ['versorgt', 'Versorgungsgebiet'], ['funktion', 'Funktion'],
];
