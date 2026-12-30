import { nachId, systemNachId, strukturen } from '../daten/index.js';
import { aktiv, aktive, aktiveSysteme, istAktiv, beiWechsel, grpVon } from '../logik/bereich.js';
import { karten, stapel, bewerte } from '../logik/srs.js';
import { speicher } from '../logik/speicher.js';
import { blickFuer } from './atlas.js';
import { el, esc, reich, inhalt, schmal } from '../ui.js';

const wahl = speicher.hole('kartenwahl', { systeme: [], arten: ['bild', 'fakt'], neu: 15 });
let lauf = null; // { liste, i, offen, fertig }
beiWechsel(() => { lauf = null; });
const knochen = () => aktive().filter((s) => s.sys === 'knochen').map((s) => s.id);
const schaedel = () => strukturen.filter((s) => s.sys === 'knochen' && s.b.includes('kopf-hals')).map((s) => s.id);

// Zeigt eine Struktur mit ihrer Gruppe, blassem Skelett und passender Kamera. Auch das Quiz nutzt das.
export function hebeHervor(k, id, { gruppe = true, ua = '' } = {}) {
  if (!k.szene) return; const s = nachId.get(id);
  const nachbarn = gruppe ? aktive().filter((x) => x.sys === s.sys && (grpVon(x) === grpVon(s) || ['knochen', 'foramina'].includes(s.sys))).map((x) => x.id) : [];
  const einzeln = new Set([id, ...nachbarn, ...(s.sys === 'foramina' && s.b.includes('kopf-hals') ? schaedel() : [])]);
  k.szene.setze({ einzeln, start: null, lernen: true, ua, kontext: new Set(knochen()), auswahl: null, markiert: new Set([id]), geist: false, verborgen: new Set(), schnitt: s.sys === 'foramina' && s.b.includes('kopf-hals') && s.grp.includes('grube') ? 'kalotte' : 'aus', schnittWert: 0, seite: null });
  k.szene.rahme([id], s.pos || !s.b.includes('kopf-hals') ? 'l' : null, blickFuer(s));
}
export function neutral(k) { k.szene?.setze({ start: null, lernen: false, ua: '', einzeln: new Set(), kontext: new Set(), auswahl: null, markiert: new Set(), geist: false, verborgen: new Set(), systeme: new Set(aktiv.size === 1 && aktiv.has('allgemein') ? ['knochen', 'regionen'] : ['knochen', 'muskeln', 'arterien', 'venen', 'nerven', 'organe']), seiten: { muskeln: 'r' }, schnitt: 'aus' }); k.szene?.blick('schraeg'); }
export function lernRand(k) { k.szene?.setzeRand(schmal() ? { l: 0, r: 0, o: 0, u: 0 } : { l: 0, r: el('.lerntafel')?.offsetWidth ?? 0, o: 0, u: 0 }); }
export const systemWahl = (an, erlaubt = aktiveSysteme()) => `<fieldset class="auswahl"><legend>Systeme <small>ohne Auswahl: alle</small></legend>${erlaubt.map((s) => `<label style="--f:${s.farbe}"><input type="checkbox" name="system" value="${s.id}" ${an.includes(s.id) ? 'checked' : ''}><span class="punkt"></span>${s.name}</label>`).join('')}</fieldset>`;

const stand = () => speicher.hole('karten', {});
export const titel = () => 'Karteikarten';
export function verlasse(k) { k.ohneTipp = false; }
export function modellBereit() { /* zeige() läuft danach erneut */ }
export function zeige(k, _t, neu) {
  if (neu) { k.ansicht.innerHTML = '<section class="lerntafel" aria-live="polite"></section>'; k.ansicht.onclick = (e) => klick(k, e); k.ansicht.onchange = (e) => { if (e.target.closest('form')) { lies(k); zaehle(k); } }; }
  lernRand(k); if (lauf) karte(k); else start(k);
}
const arten = (k) => (k.ohne3d ? wahl.arten.filter((a) => a !== 'bild') : wahl.arten);
const hole = (k) => stapel(stand(), { ...wahl, arten: arten(k).length ? arten(k) : ['fakt'] });
function lies() { const f = el('.lerntafel form'); wahl.systeme = [...f.querySelectorAll('[name=system]:checked')].map((x) => x.value); wahl.arten = [...f.querySelectorAll('[name=art]:checked')].map((x) => x.value); if (!wahl.arten.length) wahl.arten = ['bild', 'fakt']; wahl.neu = Number(f.neu.value); speicher.setze('kartenwahl', wahl); }
function zaehle(k) { const l = hole(k), s = stand(); const f = l.filter((x) => s[x.id]).length; el('#kzahl').textContent = l.length ? `${f} fällig, ${l.length - f} neu` : 'Für diese Auswahl ist heute alles gelernt.'; el('[data-tu=start]').disabled = !l.length; }
function start(k) {
  const s = stand(); neutral(k); k.ohneTipp = false;
  const gelernt = karten.filter((c) => s[c.id]?.n > 0 && istAktiv(nachId.get(c.struktur))).length;
  const da = karten.filter((c) => istAktiv(nachId.get(c.struktur)));
  el('.lerntafel').innerHTML = `<h1>Karteikarten</h1><p class="vorspann">Was du kannst, kommt später wieder. Was dir schwerfällt, siehst du bald noch einmal.</p>
  <form onsubmit="return false">${systemWahl(wahl.systeme)}
  <fieldset class="auswahl"><legend>Kartenarten</legend><label><input type="checkbox" name="art" value="bild" ${wahl.arten.includes('bild') ? 'checked' : ''} ${k.ohne3d ? 'disabled' : ''}><span class="punkt"></span>Struktur im Modell erkennen</label><label><input type="checkbox" name="art" value="fakt" ${wahl.arten.includes('fakt') ? 'checked' : ''}><span class="punkt"></span>Fakten abfragen</label></fieldset>
  <label class="zeile">Neue Karten pro Runde <select name="neu">${[5, 10, 15, 25, 40].map((n) => `<option ${n === wahl.neu ? 'selected' : ''}>${n}</option>`).join('')}</select></label></form>
  <button class="knopf voll gross" data-tu="start">Runde starten</button><p id="kzahl" class="leise"></p>
  <h2>Dein Fortschritt</h2><p class="leise">${gelernt} von ${da.length} Karten gelernt</p><ul class="fortschritt">${aktiveSysteme().map((y) => { const l = da.filter((c) => c.sys === y.id); if (!l.length) return ''; const g = l.filter((c) => s[c.id]?.n > 0).length; return `<li style="--f:${y.farbe};--p:${g / l.length}"><span>${y.name}</span><span>${g}/${l.length}</span><i></i></li>`; }).join('')}</ul>
  ${speicher.dauerhaft ? '<p class="leise">Dein Fortschritt liegt nur in diesem Browser auf diesem Gerät.</p>' : '<p class="kasten klinik">Dein Browser sperrt den Speicher. Der Fortschritt geht verloren, wenn du die Seite schließt.</p>'}
  ${gelernt ? '<p><button class="textknopf" data-tu="loeschen">Kartenfortschritt löschen</button></p>' : ''}`;
  zaehle(k);
}
function karte(k) {
  const t = el('.lerntafel'), c = lauf.liste[lauf.i];
  if (!c) { t.innerHTML = `<h1>Runde geschafft</h1><p class="vorspann">${lauf.fertig} ${lauf.fertig === 1 ? 'Karte' : 'Karten'} gelernt${lauf.nochmal ? `, ${lauf.nochmal}-mal wiederholt` : ''}.</p><p><button class="knopf voll gross" data-tu="start">Nächste Runde</button> <button class="knopf" data-tu="ende">Zur Übersicht</button></p>`; lauf.liste = []; neutral(k); return; }
  const s = nachId.get(c.struktur), o = lauf.offen; k.ohneTipp = !o && c.art === 'bild';
  const antwort = c.art === 'bild' ? `<p class="antwort-gross" lang="la">${esc(s.la)}</p><p>${esc(s.de)} · <span lang="en">${esc(s.en)}</span></p>` : `<div class="antwort">${inhalt(s[c.feld])}</div>`;
  const tage = (n) => { const d = bewerte(stand()[c.id], n).abstand; return d < 1 ? (n === 'nochmal' ? 'gleich' : '12 Std.') : `${Math.round(d)} ${Math.round(d) === 1 ? 'Tag' : 'Tage'}`; };
  t.innerHTML = `<div class="lauf"><button class="textknopf" data-tu="ende">Beenden</button><span>${lauf.i + 1} / ${lauf.liste.length}</span></div><progress max="${lauf.liste.length}" value="${lauf.i}"></progress>
  <article class="karte${o ? ' offen' : ''}" style="--f:${s.farbe}"><p class="sb-system"><span class="punkt"></span>${systemNachId.get(s.sys).name}</p>${c.art === 'bild' ? '' : `<h1 lang="la">${esc(s.la)}</h1>`}<p class="karte-frage">${esc(c.frage)}</p>${o ? `<hr>${antwort}${s.merke ? `<div class="kasten merke"><h3>Merke</h3><p>${reich(s.merke)}</p></div>` : ''}<p><a class="verweis" href="#/atlas/${s.id}">Steckbrief im Atlas öffnen</a></p>` : ''}</article>
  ${o ? `<div class="noten" role="group" aria-label="Wie gut wusstest du es?">${[['nochmal', 'Nochmal'], ['schwer', 'Schwer'], ['gut', 'Gut'], ['leicht', 'Leicht']].map(([n, x], i) => `<button data-note="${n}"><b>${x}</b><small>${tage(n)}</small><kbd>${i + 1}</kbd></button>`).join('')}</div>` : '<button class="knopf voll gross" data-tu="auf">Antwort zeigen <kbd>Leertaste</kbd></button>'}`;
  if (lauf.gezeigt !== c) { hebeHervor(k, s.id); lauf.gezeigt = c; }
}
function note(k, n) {
  const c = lauf.liste[lauf.i], s = { ...stand() }; s[c.id] = bewerte(s[c.id], n); speicher.setze('karten', s);
  if (n === 'nochmal') { lauf.nochmal++; lauf.liste.splice(Math.min(lauf.liste.length, lauf.i + 5), 0, c); } else lauf.fertig++;
  lauf.i++; lauf.offen = false; lauf.gezeigt = null; karte(k); el('[data-tu=auf]')?.focus({ preventScroll: true });
}
function klick(k, e) {
  const b = e.target.closest('button'); if (!b) return; const { tu, note: n } = b.dataset;
  if (n) return note(k, n);
  if (tu === 'start') { const l = hole(k); if (l.length) { lauf = { liste: l, i: 0, offen: false, fertig: 0, nochmal: 0 }; karte(k); } else { lauf = null; start(k); } }
  if (tu === 'auf') { lauf.offen = true; karte(k); el('[data-note=gut]')?.focus({ preventScroll: true }); }
  if (tu === 'ende') { lauf = null; start(k); }
  if (tu === 'loeschen') { if (b.dataset.sicher) { speicher.setze('karten', {}); start(k); } else { b.dataset.sicher = 1; b.textContent = 'Wirklich den ganzen Kartenfortschritt löschen? Noch einmal klicken.'; b.classList.add('warnung'); } }
}
export function taste(k, e) {
  if (!lauf?.liste[lauf.i]) return false;
  if (!lauf.offen && (e.key === ' ' || e.key === 'Enter')) { if (e.target.closest('a, button:not([data-tu=auf])')) return false; lauf.offen = true; karte(k); el('[data-note=gut]')?.focus({ preventScroll: true }); return true; }
  const n = ['nochmal', 'schwer', 'gut', 'leicht'][Number(e.key) - 1]; if (lauf.offen && n) { note(k, n); return true; } return false;
}
