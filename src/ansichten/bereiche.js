// Startseite: Themenbereiche auswählen. Karten und 3D-Skelett zeigen dieselbe Auswahl.
import { bereiche, strukturen, nachId } from '../daten/index.js';
import { themen } from '../themen/index.js';
import { aktiv, gewaehlt, setzeBereiche } from '../logik/bereich.js';
import { el, esc, icon, schmal } from '../ui.js';

const zahl = (b) => [strukturen.filter((s) => (s.b ?? []).includes(b)).length, themen.filter((t) => t.b.includes(b)).length];
const gruppen = [...new Set(bereiche.map((b) => b.gruppe))];
let wahl = null;
export const titel = () => 'Themenbereiche';
export function verlasse(k) { k.beiKlick = null; k.szene?.setze({ start: null }); }
// Fasst zusammen, zu welchem Bereich ein angeklickter Knochen gehört.
const bereichVon = (id) => { const s = nachId.get(id); return !s ? 'kopf-hals' : ['bein', 'arm', 'rumpf'].find((b) => s.b.includes(b) && !(b === 'bein' && s.b.includes('rumpf') && id !== 'os-coxae')) ?? 'kopf-hals'; };
function zeigeModell(k, fahrt) { if (!k.szene) return; k.szene.setze({ start: new Set(wahl), lernen: false, einzeln: new Set(), kontext: new Set(), auswahl: null, markiert: new Set(), geist: false, schnitt: 'aus', ua: '' }); if (fahrt) k.szene.ganz('schraeg', true, ['allgemein']); }
function rand(k) { k.szene?.setzeRand(schmal() ? { l: 0, r: 0, o: 0, u: 46 } : { l: el('.startwahl').offsetWidth, r: 0, o: 20, u: 20 }); }
export function zeige(k) {
  wahl ??= new Set(gewaehlt() ? aktiv : []);
  k.ansicht.innerHTML = `<section class="startwahl"><p class="lateinisch" lang="la">Anatomia humana</p><h1>Was möchtest du lernen?</h1><p class="vorspann">Wähle einen oder mehrere Themenbereiche. Atlas, Themen, Karten, Quiz und Trainer zeigen dann nur diese Inhalte.</p>
  <form onsubmit="return false">${gruppen.map((g) => { const l = bereiche.filter((b) => b.gruppe === g); return `<fieldset><legend class="${l.length > 1 ? '' : 'nur-vorlesen'}">${g}</legend>${l.length > 1 ? '<button type="button" class="textknopf" data-tu="alle"></button>' : ''}<div class="bereichskarten">${l.map((b) => { const [s, t] = zahl(b.id); return `<label class="bereichskarte"><input type="checkbox" name="bereich" value="${b.id}" ${wahl.has(b.id) ? 'checked' : ''}><span class="haken">${icon('haken')}</span><span class="bk-text"><small lang="la">${esc(b.la)}</small><strong>${esc(b.name)}</strong><span>${esc(b.kurz)}</span><span class="bk-zahl">${s} Strukturen · ${t} Themen</span></span></label>`; }).join('')}</div></fieldset>`; }).join('')}</form>
  <div class="start-tun"><a class="knopf voll gross" href="#/atlas" data-ziel>Atlas öffnen${icon('pfeil')}</a><nav aria-label="Direkt zu"><a href="#/themen" data-ziel>Themen</a><a href="#/karten" data-ziel>Karten</a><a href="#/quiz" data-ziel>Quiz</a><a href="#/uafi" data-ziel>UAFI-Trainer</a></nav><p id="starthinweis" class="leise" role="status"></p></div>
  <p class="start-fuss"><a href="#/quellen">Quellen und Hinweise</a></p></section><p class="start-tipp">Tippe am Skelett auf einen Körperteil, um ihn auszuwählen.</p>`;
  const nimm = () => { const an = [...k.ansicht.querySelectorAll('[name=bereich]:checked')].map((x) => x.value); wahl = new Set(an); if (an.length) setzeBereiche(an); auffrischen(); zeigeModell(k); };
  k.ansicht.onchange = nimm;
  k.ansicht.onclick = (e) => {
    if (e.target.closest('[data-tu=alle]')) { const l = bereiche.filter((b) => b.gruppe === 'Bewegungsapparat'), an = l.every((b) => wahl.has(b.id)); for (const b of l) el(`[value="${b.id}"]`).checked = !an; nimm(); }
    if (e.target.closest('[data-ziel]') && !wahl.size) { e.preventDefault(); el('#starthinweis').textContent = 'Wähle zuerst mindestens einen Themenbereich.'; el('[name=bereich]').focus(); }
  };
  k.beiKlick = (t) => { if (!t) return; const f = el(`[value="${bereichVon(t.id)}"]`); f.checked = !f.checked; nimm(); };
  auffrischen(); rand(k); zeigeModell(k, true);
}
function auffrischen() {
  const a = el('[data-tu=alle]'); if (a) a.textContent = bereiche.filter((b) => b.gruppe === 'Bewegungsapparat').every((b) => wahl.has(b.id)) ? 'Alle abwählen' : 'Alle auswählen';
  for (const x of document.querySelectorAll('[data-ziel]')) x.setAttribute('aria-disabled', String(!wahl.size)); if (wahl.size) el('#starthinweis').textContent = '';
}
