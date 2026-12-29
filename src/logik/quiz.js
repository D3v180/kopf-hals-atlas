import { strukturen } from '../daten/index.js';

export const fragearten = {
  benennen: 'Struktur benennen', finden: 'Im Modell finden', innervation: 'Innervation', loch: 'Durchtrittsstellen', ursprung: 'Arterienursprung', begriff: 'Fachbegriff übersetzen',
};
const mische = (l) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// Merkmale einer Antwort. Teilen zwei Antworten ein Merkmal, könnten beide richtig sein und dürfen nicht zusammen erscheinen.
function merkmale(s) {
  const m = new Set();
  for (const [r] of s.matchAll(/\b(V3|VII|VI|IV|III|IX|XII|XI|X)\b/g)) m.add(r);
  if (/C\d|Zervikalnerven|Spinalnerven|dorsalis scapulae/.test(s)) m.add('spinal');
  for (const t of s.replace(/^(rechts|links)\s/i, '').split(/,\s*(?:links|rechts)?\s*|\s+bzw\.\s+/)) if (/^(A|Aa|Arcus|Truncus)\b/.test(t.trim())) m.add(t.trim().replace(/^Aa\. vertebrales/, 'A. vertebralis').replace(/^Aa\./, 'A.'));
  return m;
}
export function vertraegt(a, b) {
  if (a === b) return false;
  const y = merkmale(b);
  return ![...merkmale(a)].some((t) => y.has(t));
}

const foramina = strukturen.filter((s) => s.pos);
const lochNamen = new Set(foramina.map((f) => f.la));
const eignung = {
  benennen: () => true,
  finden: (s) => !['gehirn', 'foramina'].includes(s.sys),
  innervation: (s) => s.sys === 'muskeln' && s.inn,
  loch: (s) => lochNamen.has(s.loch),
  ursprung: (s) => s.sys === 'arterien' && s.aus,
  begriff: (s) => s.la !== s.de && !s.la.startsWith(s.de) && !s.de.startsWith(s.la),
};
function ablenker(richtig, moeglich, passt) {
  const aus = [];
  for (const m of moeglich) if (!aus.includes(m) && m !== richtig && passt(m, richtig) && aus.every((a) => passt(m, a))) { aus.push(m); if (aus.length === 3) return aus; }
  return null;
}

export function neueFrage({ arten = Object.keys(fragearten), systeme = [], zuletzt = [] } = {}) {
  for (const art of mische(arten)) {
    const alle = strukturen.filter((s) => eignung[art](s) && (!systeme.length || systeme.includes(s.sys)));
    const wahl = mische(alle.filter((s) => !zuletzt.includes(s.id))).concat(mische(alle));
    for (const s of wahl) {
      const f = { art, struktur: s.id };
      if (art === 'finden') return { ...f, frage: `Klicke im Modell an: ${s.la}`, richtig: s.la };
      let richtig, moeglich, passt = (a, b) => a !== b;
      if (art === 'benennen') {
        f.frage = 'Welche Struktur ist markiert?'; richtig = s.la;
        const verw = strukturen.filter((x) => x.sys === s.sys && x.id !== s.id);
        moeglich = [...mische(verw.filter((x) => x.grp === s.grp)), ...mische(verw)].map((x) => x.la);
      } else if (art === 'begriff') {
        const zuLatein = Math.random() < 0.5;
        const verw = mische(strukturen.filter((x) => x.sys === s.sys && x.id !== s.id && eignung.begriff(x)));
        f.frage = zuLatein ? `Wie heißt „${s.de}“ in der Fachsprache?` : `Was bedeutet „${s.la}“?`;
        richtig = zuLatein ? s.la : s.de; moeglich = verw.map((x) => (zuLatein ? x.la : x.de));
      } else if (art === 'innervation') {
        f.frage = `Welcher Nerv innerviert motorisch: ${s.la}?`; richtig = s.inn; passt = vertraegt;
        moeglich = mische([...new Set(strukturen.filter((x) => x.inn).map((x) => x.inn))]);
      } else if (art === 'ursprung') {
        f.frage = `Woraus entspringt in der Regel direkt: ${s.la}?`; richtig = s.aus; passt = vertraegt;
        moeglich = mische([...new Set(strukturen.filter((x) => x.aus).map((x) => x.aus))]);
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
