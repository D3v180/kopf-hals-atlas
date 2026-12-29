// Kleine Helfer für alle Ansichten.
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]).replace(/\b(Aa?|Vv?|Nn?|Mm?|Rr?|Ligg?|Gll?)\. (?=[a-zA-Z])/g, '$1.\u00a0');
// **fett** und [[kennung|Text]] als Verweis in den Atlas.
export const reich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\[\[([a-z0-9-]+)\|(.+?)\]\]/g, '<a class="verweis" href="#/atlas/$1">$2</a>');
export const inhalt = (w) => (Array.isArray(w) ? `<ul>${w.map((x) => `<li>${reich(x)}</li>`).join('')}</ul>` : reich(w));
const P = {
  suche: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>', ebenen: '<path d="m12 4 8 4.2-8 4.2-8-4.2zM4.5 12.3 12 16.2l7.5-3.9M4.5 16.2 12 20l7.5-3.8"/>', zu: '<path d="m6 6 12 12M18 6 6 18"/>', pfeil: '<path d="m9 6 6 6-6 6"/>', zurueck: '<path d="m15 6-6 6 6 6"/>',
  auge: '<path d="M3 12c2.4-4.2 5.4-6.2 9-6.2s6.600 2 9 6.200c-2.400 4.200-5.400 6.200-9 6.200S5.400 16.200 3 12Z"/><circle cx="12" cy="12" r="2.700"/>', augeAus: '<path d="M4 4l16 16M9.500 6.200A9 9 0 0 1 12 5.800c3.600 0 6.600 2 9 6.200a17 17 0 0 1-2.800 3.600M6 8.200A16 16 0 0 0 3 12c2.400 4.200 5.400 6.200 9 6.200 1.300 0 2.500-.3 3.600-.8"/>',
  geist: '<circle cx="9.500" cy="12" r="5.500"/><path stroke-dasharray="2 2.400" d="M14.500 6.500a5.500 5.500 0 1 1 0 11"/>', allein: '<circle cx="12" cy="12" r="3.200"/><path d="M4 8.500V4h4.500M15.500 4H20v4.500M20 15.500V20h-4.500M8.500 20H4v-4.500"/>', neu: '<path d="M5 12a7 7 0 1 0 2.200-5.100L5 9M5 4.500V9h4.500"/>', schnitt: '<path d="M12 3v18M8 6.500C5.500 7.500 4 9.500 4 12s1.500 4.500 4 5.500"/><path stroke-dasharray="2 2.200" d="M16 6.500c2.500 1 4 3 4 5.500s-1.500 4.500-4 5.500"/>',
  wuerfel: '<path d="m12 3.500 7.500 4.200v8.600L12 20.500l-7.500-4.200V7.700zM4.500 7.700 12 12l7.500-4.300M12 12v8.500"/>', atlas: '<path d="M12 3.500c4 0 6.500 2.700 6.500 6.400 0 2.600-1 3.800-1.500 5-.4 1-.4 2.600-2 2.600h-.7V20.500H9.700v-3H9c-1.600 0-1.600-1.600-2-2.600-.5-1.200-1.500-2.400-1.500-5 0-3.700 2.500-6.400 6.500-6.400Z"/><circle cx="9.500" cy="11" r="1.300"/><circle cx="14.500" cy="11" r="1.300"/>',
  themen: '<path d="M5 4.500h10.500a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3zM8.500 9H15M8.500 12.500H15"/>', karten: '<rect x="4" y="7.500" width="12.500" height="12" rx="1.800"/><path d="M8 4.500h9.700A2.300 2.300 0 0 1 20 6.800v9.200"/>', quiz: '<circle cx="12" cy="12" r="8.500"/><path d="M9.600 9.700A2.500 2.500 0 0 1 12 8c1.500 0 2.600 1 2.600 2.300 0 1.900-2.600 2-2.600 3.700M12 16.700v.1"/>', info: '<circle cx="12" cy="12" r="8.500"/><path d="M12 11v5.500M12 7.700v.1"/>', ziel: '<circle cx="12" cy="12" r="7"/><path d="M12 2.500V7M12 17v4.500M2.500 12H7M17 12h4.500"/>',
};
export const icon = (n) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
export const schmal = () => matchMedia('(max-width: 820px)').matches;
// Unter dieser Breite passen Ebenenliste und Steckbrief nicht nebeneinander.
export const eng = () => matchMedia('(max-width: 1240px)').matches;
export const el = (q, w = document) => w.querySelector(q);
