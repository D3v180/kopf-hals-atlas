import { nachId } from '../daten/index.js';
import { beiWechsel, hatFlaeche } from '../logik/bereich.js';
import { teile, gruppen, teileVon, muskeln, neueRunde, zeilen, antwortVon } from '../logik/uafi.js';
import { speicher } from '../logik/speicher.js';
import { el, esc, reich } from '../ui.js';
import { hebeHervor, neutral, lernRand } from './karten.js';

const wahl = speicher.hole('uafiwahl', { gruppen: [], teile: Object.keys(teile), anzahl: 5, modus: 'muskel', zeigen: true });
const stand = () => speicher.hole('uafi', {});
let r = null; // { liste, i, antwort, erg: [], gezeigt }
beiWechsel(() => { r = null; });
export const titel = () => 'UAFI-Trainer';
export function verlasse(k) { k.beiKlick = null; k.ohneTipp = false; }
export function modellBereit() { if (r) r.gezeigt = null; }
export function zeige(k, _t, neu) {
  if (neu) { k.ansicht.innerHTML = '<section class="lerntafel uafi" aria-live="polite"></section>'; k.ansicht.onclick = (e) => klick(k, e); k.ansicht.onchange = (e) => { if (e.target.closest('form')) { lies(); pruefe(); } }; if (r) r.gezeigt = null; }
  lernRand(k); if (r) frage(k); else start(k);
}
function lies() {
  const f = el('.lerntafel form'), an = (n) => [...f.querySelectorAll(`[name=${n}]:checked`)].map((x) => x.value);
  wahl.gruppen = an('gruppe'); wahl.teile = an('teil'); if (!wahl.teile.length) wahl.teile = Object.keys(teile); wahl.modus = an('modus')[0]; wahl.anzahl = Number(f.anzahl.value); wahl.zeigen = f.zeigen.checked; speicher.setze('uafiwahl', wahl);
}
const gueltig = () => wahl.gruppen.filter((g) => gruppen().has(g));
function pruefe() { const da = muskeln().filter((s) => teileVon(s).some((t) => wahl.teile.includes(t))); el('[data-tu=start]').disabled = !da.length; el('#uhinweis').textContent = da.length ? '' : 'In den gewählten Themenbereichen gibt es keine Muskeln mit diesen Angaben. Wähle unter „Bereiche“ zum Beispiel Rumpf oder Arm.'; }
const quote = (s) => { const st = stand(), w = teileVon(s).map((t) => st[`${s.id}:${t}`]); return w.length ? w.filter((x) => x && x[2]).length / w.length : 0; };
function start(k) {
  neutral(k); k.beiKlick = null; k.ohneTipp = false; const g = gruppen(), sel = new Set(gueltig()); const alle = muskeln(), sicher = alle.filter((s) => quote(s) === 1).length;
  el('.lerntafel').innerHTML = `<h1>UAFI-Trainer</h1><p class="vorspann">Ursprung, Ansatz, Funktion und Innervation gezielt ankreuzen. Nach jeder Antwort siehst du die Stelle am Knochen: <span class="ua-u">Ursprung rot</span>, <span class="ua-a">Ansatz blau</span>.</p>
  <form onsubmit="return false"><fieldset class="auswahl uafi-teile"><legend>Was willst du üben?</legend>${Object.entries(teile).map(([t, x]) => `<label><input type="checkbox" name="teil" value="${t}" ${wahl.teile.includes(t) ? 'checked' : ''}><b>${x.kurz}</b>${x.name}</label>`).join('')}</fieldset>
  <fieldset class="auswahl"><legend>Ablauf</legend><label><input type="radio" name="modus" value="muskel" ${wahl.modus === 'muskel' ? 'checked' : ''}><span class="punkt"></span>Muskel für Muskel</label><label><input type="radio" name="modus" value="gemischt" ${wahl.modus === 'gemischt' ? 'checked' : ''}><span class="punkt"></span>Bunt gemischt</label></fieldset>
  <label class="zeile">Muskeln pro Runde <select name="anzahl">${[3, 5, 10, 20].map((n) => `<option ${n === wahl.anzahl ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
  <label class="zeile haken-zeile"><span>Muskel schon bei der Frage im Modell zeigen</span><input type="checkbox" name="zeigen" ${wahl.zeigen ? 'checked' : ''}></label>
  <fieldset class="muskelgruppen"><legend>Muskelgruppen <small>ohne Auswahl: alle</small></legend>${[...g].map(([n, l]) => `<label style="--p:${l.reduce((a, s) => a + quote(s), 0) / l.length}"><input type="checkbox" name="gruppe" value="${esc(n)}" ${sel.has(n) ? 'checked' : ''}><span class="punkt"></span><span>${esc(n)}</span><small>${l.length}</small><i></i></label>`).join('')}</fieldset></form>
  <div class="klebend"><button class="knopf voll gross" data-tu="start">Runde starten</button><p id="uhinweis" class="leise" role="status">${sicher} von ${alle.length} Muskeln sitzen vollständig</p></div>
  ${Object.keys(stand()).length ? '<p><button class="textknopf" data-tu="loeschen">Trainer-Fortschritt löschen</button></p>' : ''}`;
  if (!alle.length) pruefe();
}
function leiste(f) {
  // Die vier Felder U, A, F und I zeigen, was beim aktuellen Muskel schon beantwortet ist.
  return `<ol class="uafi-felder">${teileVon(nachId.get(f.muskel)).map((t) => { const e = r.erg.findLast((x) => x.muskel === f.muskel && x.teil === t), jetzt = t === f.teil; return `<li class="${e ? (e.gut ? 'gut' : 'schlecht') : ''}${jetzt ? ' jetzt' : ''}" aria-label="${teile[t].name}${e ? (e.gut ? ', richtig' : ', falsch') : ''}"><b>${teile[t].kurz}</b><small>${teile[t].name}</small></li>`; }).join('')}</ol>`;
}
const option = (t) => { const l = t.split('\n'); return l.length > 1 ? `<span>${l.map((x) => `<span class="oz">${esc(x)}</span>`).join('')}</span>` : `<span>${esc(t)}</span>`; };
function frage(k) {
  const t = el('.lerntafel'), f = r.liste[r.i]; if (!f) return ergebnis(k);
  const s = nachId.get(f.muskel), fertig = r.antwort !== undefined, gut = r.antwort === f.richtig;
  k.ohneTipp = !fertig; k.beiKlick = () => {};
  t.innerHTML = `<div class="lauf"><button class="textknopf" data-tu="ende">Beenden</button><span>${r.i + 1} / ${r.liste.length}</span></div><progress max="${r.liste.length}" value="${r.i}"></progress>${leiste(f)}
  <h1 class="quizfrage">${esc(f.frage)}</h1><p class="leise">${esc(s.de)}</p>
  <div class="optionen eng">${f.optionen.map((o, i) => `<button data-antwort="${i}" ${fertig ? 'disabled' : ''} class="${fertig ? (o === f.richtig ? 'richtig' : o === r.antwort ? 'falsch' : '') : ''}"><kbd>${i + 1}</kbd>${option(o)}</button>`).join('')}</div>
  ${fertig ? `<div class="ergebnis ${gut ? 'gut' : 'schlecht'}" role="status"><strong>${gut ? 'Richtig' : 'Nicht richtig'}</strong>${mehr(s, f)}<p><a class="verweis" href="#/atlas/${s.id}">Steckbrief: ${esc(s.la)}</a></p></div><button class="knopf voll gross" data-tu="weiter">${r.i + 1 >= r.liste.length ? 'Ergebnis ansehen' : 'Nächste Frage'}</button>` : ''}`;
  const zustand = f.muskel + (fertig ? f.teil : '');
  if (r.gezeigt !== zustand) {
    if (!fertig && !wahl.zeigen) neutral(k); else hebeHervor(k, s.id, { gruppe: false, ua: fertig ? (f.teil === 'ursprung' ? 'u' : f.teil === 'ansatz' ? 'a' : '') : '' });
    r.gezeigt = zustand;
  }
}
function mehr(s, f) {
  if (f.teil === 'innervation' && zeilen(s.innervation).join(' ') !== s.inn) return `<p>${zeilen(s.innervation).map(esc).join('; ')}</p>`;
  if (f.teil === 'funktion' && s.ausfall) return `<p><b>Ausfall:</b> ${reich([s.ausfall].flat().join(' '))}</p>`;
  if ((f.teil === 'ursprung' && hatFlaeche(s, 'uo')) || (f.teil === 'ansatz' && hatFlaeche(s, 'ao'))) return `<p class="leise">Im Modell <span class="${f.teil === 'ursprung' ? 'ua-u">rot' : 'ua-a">blau'}</span> eingefärbt.</p>`;
  return s.merke ? `<p>${reich(s.merke)}</p>` : '';
}
function ergebnis(k) {
  const n = r.liste.length, g = r.erg.filter((e) => e.gut).length, ids = [...new Set(r.erg.map((e) => e.muskel))]; k.beiKlick = null; k.ohneTipp = false;
  el('.lerntafel').innerHTML = `<h1>${g} von ${n} richtig</h1><p class="vorspann">${g === n ? 'Fehlerfrei.' : 'Was rot ist, kommt in der nächsten Runde bevorzugt wieder.'}</p><ul class="uafi-bilanz">${ids.map((id) => { const s = nachId.get(id), falsch = r.erg.filter((e) => e.muskel === id && !e.gut); return `<li><div><a class="verweis" href="#/atlas/${id}">${esc(s.la)}</a><span>${r.erg.filter((e) => e.muskel === id).map((e) => `<b class="${e.gut ? 'gut' : 'schlecht'}" title="${teile[e.teil].name}: ${e.gut ? 'richtig' : 'falsch'}">${teile[e.teil].kurz}</b>`).join('')}</span></div>${falsch.map((e) => `<p><small>${teile[e.teil].name}</small>${esc(antwortVon(s, e.teil)).replace(/\n/g, '<br>')}</p>`).join('')}</li>`; }).join('')}</ul><p><button class="knopf voll gross" data-tu="start">Neue Runde</button></p><p><button class="knopf" data-tu="ende">Auswahl ändern</button></p>`;
  neutral(k);
}
function beantworte(k, a) {
  if (r.antwort !== undefined) return; const f = r.liste[r.i], gut = a === f.richtig; r.antwort = a; r.erg.push({ muskel: f.muskel, teil: f.teil, gut });
  // Gemerkt werden richtige Antworten, Versuche und ob die letzte Antwort stimmte.
  const s = { ...stand() }, schl = `${f.muskel}:${f.teil}`, [x, y] = s[schl] ?? [0, 0]; s[schl] = [x + (gut ? 1 : 0), y + 1, gut ? 1 : 0]; speicher.setze('uafi', s); frage(k); el('[data-tu=weiter]')?.focus({ preventScroll: true });
}
function weiter(k) { r.i++; r.antwort = undefined; frage(k); el('.lerntafel').scrollTop = 0; }
function klick(k, e) {
  const b = e.target.closest('button'); if (!b) return; const { tu, antwort } = b.dataset;
  if (antwort !== undefined) return beantworte(k, r.liste[r.i].optionen[Number(antwort)]);
  if (tu === 'start') { const l = neueRunde({ ...wahl, gruppen: gueltig(), stand: stand() }); if (l.length) { r = { liste: l, i: 0, antwort: undefined, erg: [], gezeigt: null }; frage(k); el('.lerntafel').scrollTop = 0; } else el('#uhinweis').textContent = 'Zu dieser Auswahl gibt es keine Fragen.'; }
  if (tu === 'weiter') weiter(k); if (tu === 'ende') { r = null; start(k); }
  if (tu === 'loeschen') { if (b.dataset.sicher) { speicher.setze('uafi', {}); start(k); } else { b.dataset.sicher = 1; b.textContent = 'Wirklich den Trainer-Fortschritt löschen? Noch einmal klicken.'; b.classList.add('warnung'); } }
}
export function taste(k, e) {
  const f = r?.liste[r.i]; if (!f) return false; const i = Number(e.key) - 1;
  if (r.antwort === undefined && f.optionen[i]) { beantworte(k, f.optionen[i]); return true; }
  if (r.antwort !== undefined && e.key === 'Enter' && !e.target.closest('a, button')) { weiter(k); return true; } return false;
}
