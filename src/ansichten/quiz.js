import { nachId } from '../daten/index.js';
import { aktive, aktiveSysteme, beiWechsel, grpVon } from '../logik/bereich.js';
import { neueFrage, fragearten } from '../logik/quiz.js';
import { speicher } from '../logik/speicher.js';
import { el, esc, reich } from '../ui.js';
import { hebeHervor, neutral, lernRand, systemWahl } from './karten.js';

const wahl = speicher.hole('quizwahl', { systeme: [], arten: Object.keys(fragearten), anzahl: 10 });
beiWechsel(() => { q = null; });
let q = null; // { frage, antwort, nr, richtig, zuletzt, fehler }
const erlaubt = (k) => { const a = wahl.arten.filter((x) => fragearten[x] && !(k.ohne3d && ['finden', 'benennen'].includes(x))); return a.length ? a : ['begriff']; };
export const titel = () => 'Quiz';
export function verlasse(k) { k.beiKlick = null; k.ohneTipp = false; }
export function modellBereit() { if (q) q.gezeigt = false; }
export function zeige(k, _t, neu) {
  if (neu) { k.ansicht.innerHTML = '<section class="lerntafel" aria-live="polite"></section>'; k.ansicht.onclick = (e) => klick(k, e); k.ansicht.onchange = (e) => { if (e.target.closest('form')) lies(k); }; if (q) q.gezeigt = false; }
  lernRand(k); if (q) frage(k); else start(k);
}
function lies(k) { const f = el('.lerntafel form'); wahl.systeme = [...f.querySelectorAll('[name=system]:checked')].map((x) => x.value); wahl.arten = [...f.querySelectorAll('[name=art]:checked')].map((x) => x.value); if (!wahl.arten.length) wahl.arten = Object.keys(fragearten); wahl.anzahl = Number(f.anzahl.value); speicher.setze('quizwahl', wahl); pruefe(k); }
function pruefe(k) { const f = neueFrage({ arten: erlaubt(k), systeme: wahl.systeme }); el('[data-tu=start]').disabled = !f; el('#qhinweis').textContent = f ? '' : 'Zu dieser Kombination gibt es keine Fragen. Wähle weitere Systeme oder Fragearten.'; }
function start(k) {
  neutral(k); k.beiKlick = null; k.ohneTipp = false; const st = speicher.hole('quizstand', {}); const l = Object.entries(st).filter(([a]) => fragearten[a]);
  el('.lerntafel').innerHTML = `<h1>Quiz</h1><p class="vorspann">Benennen, im Modell finden und Zusammenhänge abfragen. Nach jeder Antwort siehst du die Struktur im Modell.</p>
  <form onsubmit="return false"><fieldset class="auswahl"><legend>Fragearten</legend>${Object.entries(fragearten).map(([a, n]) => `<label><input type="checkbox" name="art" value="${a}" ${wahl.arten.includes(a) ? 'checked' : ''} ${k.ohne3d && ['finden', 'benennen'].includes(a) ? 'disabled' : ''}><span class="punkt"></span>${n}</label>`).join('')}</fieldset>${systemWahl(wahl.systeme)}
  <label class="zeile">Fragen pro Runde <select name="anzahl">${[5, 10, 20, 40].map((n) => `<option ${n === wahl.anzahl ? 'selected' : ''}>${n}</option>`).join('')}</select></label></form>
  <button class="knopf voll gross" data-tu="start">Quiz starten</button><p id="qhinweis" class="leise" role="status"></p>
  ${l.length ? `<h2>Bisher richtig</h2><ul class="fortschritt">${l.map(([a, [r, g]]) => `<li style="--f:#e6b566;--p:${r / g}"><span>${fragearten[a]}</span><span>${Math.round((r / g) * 100)} % von ${g}</span><i></i></li>`).join('')}</ul>` : ''}`;
  pruefe(k);
}
function naechste(k) {
  q.nr++; q.antwort = undefined; q.gezeigt = false; q.versuche = 0;
  q.frage = q.nr > wahl.anzahl ? null : neueFrage({ arten: erlaubt(k), systeme: wahl.systeme, zuletzt: q.zuletzt });
  if (q.frage) q.zuletzt = [...q.zuletzt, q.frage.struktur].slice(-12); frage(k);
}
function frage(k) {
  const t = el('.lerntafel'), f = q.frage;
  if (!f) {
    k.beiKlick = null; k.ohneTipp = false; const n = wahl.anzahl, p = q.richtig / n;
    t.innerHTML = `<h1>${q.richtig} von ${n} richtig</h1><p class="vorspann">${p === 1 ? 'Fehlerfrei. Wähle für die nächste Runde weitere Systeme dazu.' : p >= 0.7 ? 'Das sitzt schon gut. Die Lücken stehen unten.' : 'Schau dir die Strukturen unten im Atlas an und versuche es dann noch einmal.'}</p>${q.fehler.length ? `<h2>Zum Wiederholen</h2><ul class="liste">${[...new Set(q.fehler)].map((id) => `<li><a class="verweis" href="#/atlas/${id}">${esc(nachId.get(id).la)}</a></li>`).join('')}</ul>` : ''}<p><button class="knopf voll gross" data-tu="start">Neue Runde</button> <button class="knopf" data-tu="ende">Auswahl ändern</button></p>`; neutral(k); return;
  }
  const s = nachId.get(f.struktur), fertig = q.antwort !== undefined, finden = f.art === 'finden', gut = q.antwort === f.richtig;
  k.ohneTipp = !fertig; k.beiKlick = finden && !fertig ? (tr) => tr && beantworte(k, nachId.get(tr.id).la) : () => {};
  t.innerHTML = `<div class="lauf"><button class="textknopf" data-tu="ende">Beenden</button><span>${q.nr} / ${wahl.anzahl}</span></div><progress max="${wahl.anzahl}" value="${q.nr - 1}"></progress>
  <p class="sb-system">${fragearten[f.art]}</p><h1 class="quizfrage">${esc(f.frage)}</h1>${finden && !fertig ? `<p class="leise">${esc(s.de)}. Drehe das Modell und klicke auf die Struktur.</p>` : ''}
  ${finden ? '' : `<div class="optionen">${f.optionen.map((o, i) => `<button data-antwort="${i}" ${fertig ? 'disabled' : ''} class="${fertig ? (o === f.richtig ? 'richtig' : o === q.antwort ? 'falsch' : '') : ''}"><kbd>${i + 1}</kbd><span>${esc(o)}</span></button>`).join('')}</div>`}
  ${fertig ? `<div class="ergebnis ${gut ? 'gut' : 'schlecht'}" role="status"><strong>${gut ? 'Richtig' : finden ? (q.antwort ? `Das war: ${esc(q.antwort)}` : 'Aufgelöst') : 'Nicht richtig'}</strong><p>${gut ? '' : `Richtig ist: <b>${esc(f.richtig)}</b>. `}${reich(s.merke ?? s.klinik ?? s.funktion ?? s.lage ?? '')}</p><p><a class="verweis" href="#/atlas/${s.id}">Steckbrief: ${esc(s.la)}</a></p></div><button class="knopf voll gross" data-tu="weiter">${q.nr >= wahl.anzahl ? 'Ergebnis ansehen' : 'Nächste Frage'}</button>` : finden ? '<button class="knopf" data-tu="aufloesen">Auflösen</button>' : ''}`;
  if (!q.gezeigt || (fertig && q.gezeigt !== 'antwort')) {
    if (fertig || f.art === 'benennen' || f.art === 'innervation') hebeHervor(k, s.id);
    else if (finden && k.szene) {
      const grp = aktive().filter((x) => x.sys === s.sys && (grpVon(x) === grpVon(s) || s.sys === 'knochen')); const einzeln = new Set((grp.length > 3 ? grp : aktive().filter((x) => x.sys === s.sys)).map((x) => x.id));
      k.szene.setze({ einzeln, start: null, lernen: false, ua: '', kontext: new Set(aktive().filter((x) => x.sys === 'knochen').map((x) => x.id)), auswahl: null, markiert: new Set(), geist: false, verborgen: new Set(), schnitt: 'aus' }); k.szene.rahme([...einzeln], null, 'schraeg');
    } else neutral(k);
    q.gezeigt = fertig ? 'antwort' : 'frage';
  }
}
function beantworte(k, a) {
  if (q.antwort !== undefined) return; q.antwort = a; const ok = a === q.frage.richtig; if (ok) q.richtig++; else q.fehler.push(q.frage.struktur);
  const st = { ...speicher.hole('quizstand', {}) }, [r, g] = st[q.frage.art] ?? [0, 0]; st[q.frage.art] = [r + (ok ? 1 : 0), g + 1]; speicher.setze('quizstand', st); frage(k); el('[data-tu=weiter]')?.focus({ preventScroll: true });
}
function klick(k, e) {
  const b = e.target.closest('button'); if (!b) return; const { tu, antwort } = b.dataset;
  if (antwort !== undefined) return beantworte(k, q.frage.optionen[Number(antwort)]);
  if (tu === 'start') { q = { nr: 0, richtig: 0, zuletzt: [], fehler: [] }; naechste(k); }
  if (tu === 'weiter') naechste(k); if (tu === 'aufloesen') beantworte(k, null); if (tu === 'ende') { q = null; start(k); }
}
export function taste(k, e) {
  if (!q?.frage) return false; const i = Number(e.key) - 1;
  if (q.antwort === undefined && q.frage.optionen?.[i]) { beantworte(k, q.frage.optionen[i]); return true; }
  if (q.antwort !== undefined && e.key === 'Enter' && !e.target.closest('a, button')) { naechste(k); return true; } return false;
}
