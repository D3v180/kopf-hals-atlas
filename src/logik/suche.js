import { strukturen, felder } from '../daten/index.js';

const lang = [['arteriae', 'aa'], ['arteria', 'a'], ['musculi', 'mm'], ['musculus', 'm'], ['nervi', 'nn'], ['nervus', 'n'], ['venae', 'vv'], ['vena', 'v'], ['ligamenta', 'ligg'], ['ligamentum', 'lig'], ['glandulae', 'gl'], ['glandula', 'gl'], ['gll', 'gl']];
const kurz = new Map(lang);
const grund = (s) => s.toLowerCase().replace(/ß/g, 'ss').replace(/thyreo/g, 'thyro').replace(/\biugul/g, 'jugul');
const ohneZeichen = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const umlaut = (s) => s.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue');
const worte = (s) => s.split(/[^a-z0-9]+/).filter(Boolean).map((w) => kurz.get(w) ?? w);
const formen = (s) => [...new Set([worte(ohneZeichen(umlaut(grund(s)))).join(' '), worte(ohneZeichen(grund(s))).join(' ')])];

const verzeichnis = strukturen.map((s) => ({
  s,
  namen: [s.la, s.de, s.en, ...(s.syn ?? [])].flatMap(formen),
  text: ' ' + formen([s.grp, s.klinik, s.merke, ...felder.map(([f]) => s[f])].flat().filter(Boolean).join(' ')).join(' '),
}));

// Punkte: ganzer Name > Namensanfang > Wortanfänge im Namen > Teilwort im Namen > Treffer im Text.
export function suche(eingabe, { nurNamen = false, max = 60 } = {}) {
  const anfragen = formen(eingabe);
  if (!anfragen[0]) return [];
  const aus = [];
  for (const { s, namen, text } of verzeichnis) {
    let p = 0;
    for (const q of anfragen) {
      const w = q.split(' ');
      for (const n of namen) {
        if (n === q) p = Math.max(p, 100);
        else if (n.startsWith(q)) p = Math.max(p, 80 - n.length / 20);
        else if (w.every((x) => (' ' + n).includes(' ' + x))) p = Math.max(p, 60 - n.length / 20);
        else if (q.length > 2 && w.every((x) => n.includes(x))) p = Math.max(p, 40 - n.length / 20);
      }
      const alle = ' ' + namen.join(' ');
      if (p < 30 && w.every((x) => alle.includes(' ' + x))) p = 30;
      if (!nurNamen && !p && q.length > 2 && w.every((x) => text.includes(' ' + x))) p = 10;
    }
    if (p) aus.push([p, s]);
  }
  return aus.sort((a, b) => b[0] - a[0]).slice(0, max).map(([, s]) => s);
}
