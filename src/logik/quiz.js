import { strukturen } from '../daten/index.js';
import { aktive, imModell } from './bereich.js';

export const fragearten = {
  benennen: 'Struktur benennen', finden: 'Im Modell finden', innervation: 'Innervation', loch: 'Durchtrittsstellen', ursprung: 'Arterienursprung', begriff: 'Fachbegriff übersetzen',
};
export const mische = (l) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// Äste zählen auch als ihr Stammnerv, damit nie Ast und Stamm zugleich zur Wahl stehen.
const OBERNERV = { tibialis: ['ischiadicus'], 'fibularis communis': ['ischiadicus'], 'fibularis profundus': ['ischiadicus', 'fibularis communis'], 'fibularis superficialis': ['ischiadicus', 'fibularis communis'], 'plantaris medialis': ['ischiadicus', 'tibialis'], 'plantaris lateralis': ['ischiadicus', 'tibialis'], ischiadicus: ['ischiadicus', 'tibialis', 'fibularis communis'], 'interosseus antebrachii anterior': ['medianus'], 'interosseus antebrachii posterior': ['radialis'] };
// Merkmale einer Antwort. Teilen zwei Antworten ein Merkmal, könnten beide richtig sein und dürfen nicht zusammen erscheinen.
function merkmale(s) {
  const m = new Set();
  for (const [r] of s.matchAll(/\b(V3|VII|VI|IV|III|IX|XII|XI|X)\b/g)) m.add(r);
  for (const [, n] of s.matchAll(/\bNn?\. ([a-z]+(?: (?:cutaneus|dorsalis|major|minor|profundus|superficialis|medialis|lateralis|longus|communis|superior|inferior|posterior|anterior))*)/g)) for (const t of [n, ...(OBERNERV[n] ?? [])]) m.add('n ' + t);
  if (/C\d|Zervikalnerven|Spinalnerven|dorsalis scapulae|intercostal|subcostalis|Plexus/.test(s)) m.add('spinal');
  for (const t of s.replace(/^(rechts|links)\s/i, '').split(/,\s*(?:links|rechts)?\s*|\s+bzw\.\s+/)) if (/^(A|Aa|Arcus|Truncus)\b/.test(t.trim())) m.add(t.trim().replace(/^Aa\. vertebrales/, 'A. vertebralis').replace(/^Aa\./, 'A.'));
  return m;
}
// Ein Plexus und ein Nerv, der daraus stammt, wären beide richtig.
const AUS_PLEXUS = [[/Plexus lumbalis/, /femoralis|obturatorius|genitofemoralis|ilio|cutaneus femoris lateralis|subcostalis/], [/Plexus sacralis/, /gluteus|ischiadicus|tibialis|fibularis|plantaris|pudendus|cutaneus femoris posterior/], [/Plexus brachialis/, /axillaris|radialis|medianus|ulnaris|musculocutaneus|scapula|thorac|pectoral|subclavius/], [/Rr\. ventrales/, /phrenicus|dorsalis scapulae|thoracicus longus/]];
const plexusPaar = (a, b) => AUS_PLEXUS.some(([p, n]) => (p.test(a) && n.test(b)) || (p.test(b) && n.test(a)));
export function vertraegt(a, b) {
  if (a === b || plexusPaar(a, b)) return false;
  const y = merkmale(b);
  return ![...merkmale(a)].some((t) => y.has(t));
}

const foramina = strukturen.filter((s) => s.sys === 'foramina' && s.b.includes('kopf-hals'));
const lochNamen = new Set(foramina.map((f) => f.la));
const eignung = {
  benennen: (s) => imModell(s),
  finden: (s) => imModell(s) && !['gehirn', 'foramina', 'dermatome'].includes(s.sys),
  innervation: (s) => s.sys === 'muskeln' && s.inn && !s.nurName,
  loch: (s) => lochNamen.has(s.loch),
  ursprung: (s) => s.sys === 'arterien' && s.aus,
  begriff: (s) => s.la !== s.de && !s.la.startsWith(s.de) && !s.de.startsWith(s.la),
};
const ALLE = strukturen;
export function ablenker(richtig, moeglich, passt) {
  const aus = [];
  for (const m of moeglich) if (!aus.includes(m) && m !== richtig && passt(m, richtig) && aus.every((a) => passt(m, a))) { aus.push(m); if (aus.length === 3) return aus; }
  return null;
}

export function neueFrage({ arten = Object.keys(fragearten), systeme = [], zuletzt = [] } = {}) {
  const strukturen = aktive();
  for (const art of mische(arten)) {
    const alle = strukturen.filter((s) => eignung[art](s) && (!systeme.length || systeme.includes(s.sys)));
    const wahl = mische(alle.filter((s) => !zuletzt.includes(s.id))).concat(mische(alle));
    for (const s of wahl) {
      const f = { art, struktur: s.id };
      if (art === 'finden') return { ...f, frage: `Klicke im Modell an: ${s.la}`, richtig: s.la };
      let richtig, moeglich, passt = (a, b) => a !== b;
      if (art === 'benennen') {
        f.frage = 'Welche Struktur ist markiert?'; richtig = s.la;
        const verw = strukturen.filter((x) => x.sys === s.sys && x.id !== s.id && imModell(x));
        moeglich = [...mische(verw.filter((x) => x.grp === s.grp)), ...mische(verw)].map((x) => x.la);
      } else if (art === 'begriff') {
        const zuLatein = Math.random() < 0.5;
        const verw = mische(strukturen.filter((x) => x.sys === s.sys && x.id !== s.id && eignung.begriff(x)));
        f.frage = zuLatein ? `Wie heißt „${s.de}“ in der Fachsprache?` : `Was bedeutet „${s.la}“?`;
        richtig = zuLatein ? s.la : s.de; moeglich = verw.map((x) => (zuLatein ? x.la : x.de));
      } else if (art === 'innervation') {
        f.frage = `Welcher Nerv innerviert motorisch: ${s.la}?`; richtig = s.inn; passt = vertraegt;
        moeglich = [...mische(strukturen), ...mische(ALLE)].filter((x) => x.inn && !x.nurName).map((x) => x.inn);
      } else if (art === 'ursprung') {
        f.frage = `Woraus entspringt in der Regel direkt: ${s.la}?`; richtig = s.aus; passt = vertraegt;
        moeglich = [...mische(strukturen), ...mische(ALLE)].filter((x) => x.aus).map((x) => x.aus);
      } else {
        f.frage = `Wo tritt durch den Schädel: ${s.la}?`; richtig = s.loch;
        moeglich = mische(foramina.filter((x) => !x.struktur.includes(s.id))).map((x) => x.la);
      }
      const falsch = ablenker(richtig, moeglich, passt);
      if (falsch) return { ...f, richtig, optionen: mische([richtig, ...falsch]) };
    }
  }
  return null;
}
