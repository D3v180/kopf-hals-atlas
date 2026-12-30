// Welche Themenbereiche gewählt sind. Alle Ansichten fragen hier nach, was sie zeigen sollen.
import { bereiche, strukturen, systeme, paketVon, paketeFuer } from '../daten/index.js';
import { speicher } from './speicher.js';

const gueltig = (l) => l.filter((b) => bereiche.some((x) => x.id === b));
export const aktiv = new Set(gueltig(speicher.hole('bereiche', [])));
let gemerkt = aktiv.size > 0;
export const gewaehlt = () => gemerkt;
// Ohne Auswahl, etwa bei einem alten Verweis in den Atlas, gilt der erste Bereich.
if (!aktiv.size) aktiv.add('kopf-hals');
const hoerer = []; let liste = null, sys = null;

export const istAktiv = (x) => (x.b ?? ['kopf-hals']).some((b) => aktiv.has(b));
// Einige Halsstrukturen kommen nur im Kopf-Hals-Modell vor. Ohne diesen Bereich haben sie einen Steckbrief, aber kein Bild.
export const imModell = (s) => !s.ohneNetz && (aktiv.has('kopf-hals') || !s.b.includes('kopf-hals') || Boolean(s.pos) || paketVon(s) !== null);
// Ist die Ursprungs- (uo) oder Ansatzfläche (ao) im geladenen Modell vorhanden? Das Kopf-Hals-Modell allein hat keine.
export const hatFlaeche = (s, feld) => Boolean(s[feld]?.length) && paketeFuer(aktiv).includes(paketVon(s));
export const aktive = () => (liste ??= strukturen.filter(istAktiv));
export const aktiveSysteme = () => (sys ??= systeme.map((s) => ({ ...s, liste: s.liste.filter(istAktiv) })).filter((s) => s.liste.length));
// Geteilte Strukturen stehen ohne den Bereich Kopf-Hals in der Gruppe ihres neuen Bereichs.
export const grpVon = (s) => (s.grp2 && !aktiv.has('kopf-hals') ? s.grp2 : s.grp);
export function setzeBereiche(ids, merken = true) {
  const n = gueltig(ids); if (!n.length) return false;
  aktiv.clear(); for (const b of bereiche) if (n.includes(b.id)) aktiv.add(b.id);
  liste = sys = null; gemerkt = true; if (merken) speicher.setze('bereiche', [...aktiv]); for (const h of hoerer) h(); return true;
}
// Öffnet jemand einen Verweis in einen nicht gewählten Bereich, kommt dieser dazu. Liefert den Namen des ergänzten Bereichs.
export function nimmDazu(x) { if (!x || istAktiv(x)) return null; const b = bereiche.find((y) => x.b.includes(y.id)); setzeBereiche(gemerkt ? [...aktiv, b.id] : [b.id]); return b.name; }
export const beiWechsel = (f) => hoerer.push(f);
