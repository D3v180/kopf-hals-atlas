// UAFI-Trainer: Ankreuzfragen zu Ursprung, Ansatz, Funktion und Innervation der Muskeln.
import { strukturen } from '../daten/index.js';
import { aktive, grpVon } from './bereich.js';
import { mische, vertraegt, ablenker } from './quiz.js';

export const teile = {
  ursprung: { name: 'Ursprung', kurz: 'U', frage: (s) => `Wo entspringt: ${s.la}?` },
  ansatz: { name: 'Ansatz', kurz: 'A', frage: (s) => `Wo setzt an: ${s.la}?` },
  funktion: { name: 'Funktion', kurz: 'F', frage: (s) => `Welche Funktion hat: ${s.la}?` },
  innervation: { name: 'Innervation', kurz: 'I', frage: (s) => `Welcher Nerv innerviert: ${s.la}?` },
};
const ohneAuszeichnung = (t) => t.replace(/\[\[[a-z0-9:-]+\|(.+?)\]\]/g, '$1').replace(/\*\*/g, '');
export const zeilen = (w) => (Array.isArray(w) ? w : [w]).map(ohneAuszeichnung);
// Antworttext eines Merkmals. Bei der Innervation zählt die Kurzform mit dem Stammnerv.
export const antwortVon = (s, t) => (t === 'innervation' ? s.inn : zeilen(s[t]).join('\n'));

const kann = { ursprung: (s) => s.ursprung && !s.nurFI, ansatz: (s) => s.ansatz && !s.nurFI, funktion: (s) => s.funktion, innervation: (s) => s.inn };
export const muskeln = () => aktive().filter((s) => s.sys === 'muskeln' && !s.nurName && s.inn);
export const teileVon = (s) => Object.keys(teile).filter((t) => kann[t](s));
export const gruppen = () => { const g = new Map(); for (const s of muskeln()) { const n = grpVon(s); if (!g.has(n)) g.set(n, []); g.get(n).push(s); } return g; };

// --- Eindeutigkeit: Eine falsche Antwort darf auch teilweise nicht zutreffen. ---
const FUELL = new Set('der die das des dem den und oder von vom zur zum bis mit über unter am an im in auf aus durch sowie teils oberhalb unterhalb zwischen caput venter pars köpfe kopf teil fläche fläche seite obere untere vordere hintere mediale laterale oberen unteren vorderen hinteren medialen lateralen ihrer seiner sehne sehnen gemeinsamer gemeinsame ursprung ansatz proximal distal proximale distale proximalen distalen zwei drei vier'.split(' '));
const worte = (t) => new Set(t.toLowerCase().replace(/\(.*?\)/g, ' ').split(/[^a-zäöüß0-9]+/).filter((w) => w.length > 2 && !FUELL.has(w)));
const stuecke = (t) => t.split(/[\n;,]|\bund\b|\bsowie\b/).map((x) => worte(x.replace(/^[^:]{0,40}:/, ''))).filter((w) => w.size);
const enthaelt = (a, b) => [...b].every((w) => a.has(w));
export function orteVertraeglich(a, b) {
  if (a === b) return false; const x = stuecke(a), y = stuecke(b); if (!x.length || !y.length) return false;
  // Teilstücke, bei denen eines das andere enthält, könnten dieselbe Stelle meinen.
  return !x.some((p) => y.some((q) => enthaelt(p, q) || enthaelt(q, p)));
}
const GEGEN = /\s*\(.*?\)/g;
// Zerlegt „Hüftgelenk: Extension, Außenrotation“ in einzelne Bewegungen.
export function bewegungen(t) {
  const m = new Set(); for (const z of t.split('\n')) { const i = z.indexOf(':'); const g = i > 0 ? z.slice(0, i).replace(GEGEN, '').trim().toLowerCase() : ''; for (const b of z.slice(i + 1).replace(GEGEN, '').split(/,|\bund\b|;/)) if (b.trim()) m.add(g + ':' + b.trim().toLowerCase().replace(/\.$/, '')); }
  return m;
}
const gelenke = (t) => new Set([...bewegungen(t)].map((w) => w.split(':')[0]).filter(Boolean));
const VERWANDT = [['handgelenke', 'fingergrundgelenke', 'fingergelenke', 'fingermittelgelenke', 'fingerendgelenke'], ['zehengrundgelenke', 'zehengelenke', 'großzehengrundgelenk', 'großzehenendgelenk'], ['ellenbogengelenk', 'radioulnargelenke']];
export function funktionVertraeglich(a, b) {
  if (a === b) return false; const x = bewegungen(a), y = bewegungen(b); for (const w of x) if (y.has(w)) return false;
  // Gleiche Bewegung in benachbarten Gelenken wäre als Falschantwort spitzfindig.
  for (const w of x) { const [g, bew] = w.split(':'); const v = VERWANDT.find((l) => l.includes(g)); if (v && v.some((h) => y.has(h + ':' + bew))) return false; }
  // Freitexte ohne Gelenkangabe: keine gemeinsamen Hauptwörter.
  if ([...x, ...y].some((w) => w.startsWith(':'))) { const p = worte(a), q = worte(b); if ([...p].some((w) => q.has(w))) return false; }
  return true;
}
const passt = { ursprung: orteVertraeglich, ansatz: orteVertraeglich, funktion: funktionVertraeglich, innervation: vertraegt };

const nerven = (t) => t.replace(GEGEN, '').split(/,|\bund\b|\//).map((x) => x.trim()).filter((x) => x.length > 4);
export function frageZu(s, t) {
  const richtig = antwortVon(s, t);
  // Je näher ein Muskel dem gefragten ist, desto eher liefert er eine Falschantwort: gleiche Gruppe, gleiches Gelenk oder gleicher Knochen, gleicher Bereich.
  const an = aktive(), eigen = t === 'funktion' ? gelenke(richtig) : t === 'innervation' ? new Set() : worte(richtig);
  const punkte = (x) => { const o = antwortVon(x, t), andere = t === 'funktion' ? gelenke(o) : t === 'innervation' ? eigen : worte(o); return (grpVon(x) === grpVon(s) ? 2 : 0) + (x.b.some((b) => b !== 'allgemein' && s.b.includes(b)) ? 2.5 : 0) + ([...andere].some((w) => eigen.has(w)) ? 2 : 0) + (an.includes(x) ? 0.5 : 0) + Math.random() * 2; };
  const moeglich = strukturen.filter((x) => x.sys === 'muskeln' && x.id !== s.id && !x.nurName && x.inn && kann[t](x)).map((x) => [punkte(x), antwortVon(x, t)]).sort((a, b) => b[0] - a[0]).map(([, x]) => x);
  // Ein Nerv, den der Steckbrief als Nebenversorgung nennt, wäre als Falschantwort teilweise richtig.
  const neben = t === 'innervation' ? zeilen(s.innervation ?? '').join(' ') : ''; const trifftZu = (x) => neben && nerven(x).some((n) => neben.includes(n));
  const falsch = ablenker(richtig, moeglich.filter((x) => !trifftZu(x)), passt[t]); if (!falsch) return null;
  return { muskel: s.id, teil: t, frage: teile[t].frage(s), richtig, optionen: mische([richtig, ...falsch]) };
}
// Reihenfolge der Muskeln: Unsicheres zuerst, dann Neues, dann Sicheres. Etwas Zufall hält es abwechslungsreich.
export function schwaeche(stand, s) { const w = teileVon(s).map((t) => stand[`${s.id}:${t}`]); const g = w.filter(Boolean); if (!g.length) return 0.5; const r = g.reduce((a, [x]) => a + x, 0), n = g.reduce((a, [, y]) => a + y, 0); return 1 - r / n + (w.length - g.length) * 0.05; }
export function neueRunde({ gruppen: g = [], teile: t = Object.keys(teile), anzahl = 5, stand = {}, modus = 'muskel' } = {}) {
  const l = muskeln().filter((s) => (!g.length || g.includes(grpVon(s))) && teileVon(s).some((x) => t.includes(x))); if (!l.length) return [];
  const sortiert = l.map((s) => [schwaeche(stand, s) + Math.random() * 0.45, s]).sort((a, b) => b[0] - a[0]).map(([, s]) => s);
  // „muskel“ fragt U, A, F und I eines Muskels nacheinander ab, „gemischt“ springt zwischen Muskeln.
  if (modus === 'muskel') return sortiert.slice(0, anzahl).flatMap((s) => teileVon(s).filter((x) => t.includes(x)).map((x) => frageZu(s, x))).filter(Boolean);
  const paare = mische(sortiert.slice(0, Math.max(anzahl * 3, 12)).flatMap((s) => teileVon(s).filter((x) => t.includes(x)).map((x) => [s, x]))); const aus = [];
  for (const [s, x] of paare) { const f = frageZu(s, x); if (f) aus.push(f); if (aus.length === anzahl * 4) break; } return aus;
}
