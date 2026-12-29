import { strukturen } from '../daten/index.js';
export const TAG = 864e5;
const MIN = 6e4;

// Vereinfachtes SM-2: abstand in Tagen, leicht = Faktor, n = Wiederholungen in Folge.
export function bewerte(alt, note, jetzt = Date.now()) {
  const a = alt ?? { abstand: 0, leicht: 2.3, n: 0 };
  if (note === 'nochmal') return { abstand: 0, leicht: Math.max(1.4, a.leicht - 0.2), n: 0, faellig: jetzt + MIN };
  const leicht = Math.min(3, Math.max(1.4, a.leicht + { schwer: -0.12, gut: 0, leicht: 0.12 }[note]));
  const erst = { schwer: 0.5, gut: 1, leicht: 3 }[note];
  const abstand = Math.min(365, a.abstand < 1 ? erst : a.abstand * { schwer: 1.2, gut: leicht, leicht: leicht * 1.35 }[note]);
  return { abstand, leicht, n: a.n + 1, faellig: jetzt + abstand * TAG };
}
export const faellig = (k, jetzt = Date.now()) => Boolean(k) && k.faellig <= jetzt;

const fakten = {
  muskeln: [['innervation', 'Innervation?'], ['funktion', 'Funktion?'], ['ansatz', 'Ansatz?']],
  arterien: [['ursprung', 'Ursprung?'], ['versorgt', 'Versorgungsgebiet?']],
  venen: [['ab', 'Wohin fließt das Blut?']],
  nerven: [['loch', 'Durch welche Öffnung?'], ['funktion', 'Funktion bzw. Versorgungsgebiet?']],
  druesen: [['innervation', 'Innervation?'], ['ausfuehrung', 'Ausführungsgang und Mündung?']],
  lymphe: [['einzug', 'Einzugsgebiet?']],
  foramina: [['inhalt', 'Was zieht hindurch?']],
};
export const alsText = (w) => (Array.isArray(w) ? w.join('; ') : w);
export const karten = strukturen.flatMap((s) => [
  { id: s.id + ':bild', struktur: s.id, sys: s.sys, art: 'bild', frage: 'Welche Struktur ist markiert?', antwort: s.la },
  ...(fakten[s.sys] ?? []).filter(([f]) => s[f]).map(([f, frage]) => ({ id: `${s.id}:${f}`, struktur: s.id, sys: s.sys, art: 'fakt', feld: f, frage, antwort: alsText(s[f]) })),
]);

const mische = (l) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export function stapel(stand, { systeme = [], arten = ['bild', 'fakt'], neu = 15 } = {}, jetzt = Date.now()) {
  const passend = karten.filter((k) => (!systeme.length || systeme.includes(k.sys)) && arten.includes(k.art));
  const alt = passend.filter((k) => faellig(stand[k.id], jetzt)).sort((a, b) => stand[a.id].faellig - stand[b.id].faellig);
  return [...alt, ...mische(passend.filter((k) => !stand[k.id])).slice(0, neu)];
}
