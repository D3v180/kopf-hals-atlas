import { strukturen, nachId } from '../daten/index.js';
import { istAktiv, imModell } from './bereich.js';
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
  muskeln: [['ursprung', 'Ursprung?'], ['ausfall', 'Was fällt bei einer Lähmung aus?'], ['innervation', 'Innervation?'], ['funktion', 'Funktion?'], ['ansatz', 'Ansatz?']],
  arterien: [['ursprung', 'Ursprung?'], ['versorgt', 'Versorgungsgebiet?']],
  venen: [['ab', 'Wohin fließt das Blut?']],
  nerven: [['motorisch', 'Motorische Versorgung?'], ['sensibel', 'Sensible Versorgung?'], ['ausfall', 'Was passiert bei einer Läsion?'], ['loch', 'Durch welche Öffnung?'], ['funktion', 'Funktion bzw. Versorgungsgebiet?']],
  druesen: [['innervation', 'Innervation?'], ['ausfuehrung', 'Ausführungsgang und Mündung?']],
  lymphe: [['einzug', 'Einzugsgebiet?']],
  foramina: [['inhalt', 'Was zieht hindurch?'], ['begrenzung', 'Begrenzung?']],
  gelenke: [['bewegung', 'Bewegungsumfang?'], ['funktion', 'Funktion?']],
  dermatome: [['lage', 'Kennpunkt auf der Haut?'], ['motorisch', 'Kennmuskel?']],
};
export const alsText = (w) => (Array.isArray(w) ? w.join('; ') : w);
export const karten = strukturen.flatMap((s) => [
  ...(s.ohneNetz ? [] : [{ id: s.id + ':bild', struktur: s.id, sys: s.sys, art: 'bild', frage: 'Welche Struktur ist markiert?', antwort: s.la }]),
  ...(fakten[s.sys] ?? []).filter(([f]) => s[f] && !s.nurName && !(s.nurFI && ['ursprung', 'ansatz'].includes(f)) && !(s.sys === 'dermatome' && f === 'lage' && s.ohneNetz)).map(([f, frage]) => ({ id: `${s.id}:${f}`, struktur: s.id, sys: s.sys, art: 'fakt', feld: f, frage, antwort: alsText(s[f]) })),
]);

const mische = (l) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export function stapel(stand, { systeme = [], arten = ['bild', 'fakt'], neu = 15 } = {}, jetzt = Date.now()) {
  const passend = karten.filter((k) => istAktiv(nachId.get(k.struktur)) && (!systeme.length || systeme.includes(k.sys)) && arten.includes(k.art) && (k.art !== 'bild' || imModell(nachId.get(k.struktur))));
  const alt = passend.filter((k) => faellig(stand[k.id], jetzt)).sort((a, b) => stand[a.id].faellig - stand[b.id].faellig);
  return [...alt, ...mische(passend.filter((k) => !stand[k.id])).slice(0, neu)];
}
