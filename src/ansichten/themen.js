import { themen as alleThemen, themaNachId } from '../themen/index.js';
import { systemNachId, nachId, bereiche } from '../daten/index.js';
import { aktiv } from '../logik/bereich.js';
import { zeichnungen } from '../zeichnungen/index.js';
import { el, esc, reich, inhalt, icon } from '../ui.js';
import { ohr } from '../ohr.js';

const passende = () => alleThemen.filter((t) => t.b.some((b) => aktiv.has(b)));

const bilder = new Map();
export const titel = (t) => themaNachId.get(t[1])?.titel ?? 'Themen';
const teil = {
  text: (t) => `<p class="lauftext">${reich(t.text)}</p>`,
  merke: (t) => `<div class="kasten merke"><h3>Merke</h3><p>${reich(t.text)}</p></div>`,
  klinik: (t) => `<div class="kasten klinik"><h3>Klinik</h3><p>${reich(t.text)}</p></div>`,
  liste: (t) => `<section><h2>${esc(t.titel)}</h2><ul>${t.punkte.map((x) => `<li>${reich(x)}</li>`).join('')}</ul></section>`,
  zeichnung: (t) => zeichnungen[t.bild] ?? '',
  roentgen: (t) => `<figure class="roentgen" data-roentgen="${t.ids.join(' ')}" data-blick="${t.blick}" data-seite="${t.seite ?? ''}" data-fenster="${t.fenster?.join(' ') ?? ''}"><div class="film"><span class="leise">Durchleuchtung wird berechnet …</span></div><figcaption><h2>${esc(t.titel)}</h2><p class="leise">Simuliert: aus den Knochen des 3D-Modells berechnet, keine echte Aufnahme. Weichteile fehlen.</p><ol></ol></figcaption></figure>`,
  bild: () => ohr,
  weg: (t) => `<section><h2>${esc(t.titel)}</h2><ol class="weg" style="--f:${systemNachId.get(t.sys).farbe}">${t.schritte.map(([a, b]) => `<li><span>${esc(a)}</span><div>${reich(b)}</div></li>`).join('')}</ol></section>`,
  tabelle: (t) => `<section><h2>${esc(t.titel)}</h2><div class="tabelle${t.breit ? ' breit' : ''}" tabindex="0" role="region" aria-label="${esc(t.titel)}"><table><thead><tr>${t.kopf.map((x) => `<th scope="col">${esc(x)}</th>`).join('')}</tr></thead><tbody>${t.zeilen.map((z) => `<tr>${z.map((c, i) => `<td data-kopf="${esc(t.kopf[i])}"><div>${inhalt(c)}</div></td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`,
};
export function zeige(k, teile) {
  const t = themaNachId.get(teile[0]);
  if (teile[0] && !t) { k.ansicht.innerHTML = '<div class="seite"><h1>Dieses Thema gibt es nicht</h1><p><a class="knopf voll" href="#/themen">Zu allen Themen</a></p></div>'; return; }
  if (t) {
    const themen = passende(), i = themen.indexOf(t), n = themen[(i + 1) % themen.length];
    k.ansicht.innerHTML = `<article class="seite thema"><p class="pfad"><a href="#/themen">${icon('zurueck')}Alle Themen</a></p><header class="thema-kopf"><div><p class="lateinisch" lang="la">${esc(t.la)}</p><h1>${esc(t.titel)}</h1><p class="vorspann">${esc(t.kurz)}</p></div>${t.modell && !k.ohne3d ? `<a class="knopf voll" href="#/atlas/thema/${t.id}">${icon('wuerfel')}Im 3D-Modell zeigen</a>` : ''}</header>${t.teile.map((x) => teil[x.art](x)).join('')}<p class="weiter"><a href="#/themen/${n.id}">Nächstes Thema: ${esc(n.titel)}${icon('pfeil')}</a></p></article>`;
    k.ansicht.scrollTop = 0; durchleuchte(k); return;
  }
  const gruppen = bereiche.filter((b) => aktiv.has(b.id)).map((b) => [b, alleThemen.filter((t) => t.b.find((x) => aktiv.has(x)) === b.id)]).filter(([, l]) => l.length);
  const karte = (x) => `<a class="themenkarte${x.modell || x.bild ? '' : ' nur-text'}" href="#/themen/${x.id}"><span class="themenbild" data-bild="${x.id}">${x.bild ? ohr : x.modell ? '' : `<b lang="la">${x.motto ?? esc(x.la)}</b>`}</span><span class="themen-text"><small lang="la">${esc(x.la)}</small><strong>${esc(x.titel)}</strong><span>${esc(x.kurz)}</span></span></a>`;
  k.ansicht.innerHTML = `<div class="seite"><header class="thema-kopf"><div><h1>Themen</h1><p class="vorspann">Zusammenhänge, die im Studium immer wieder gefragt werden, als Tabellen, Zeichnungen und Leitungswege.</p></div></header>${gruppen.map(([b, l]) => `<section class="themengruppe">${gruppen.length > 1 ? `<h2>${esc(b.name)}</h2>` : ''}<div class="themen">${l.map(karte).join('')}</div></section>`).join('')}</div>`;
  bebildere(k);
}
export function modellBereit() { bilder.clear(); }
// Vorschaubilder kommen direkt aus dem Modell. Sie entstehen erst, wenn die Karte in Sicht kommt, eines nach dem anderen.
let folge = Promise.resolve();
function bebildere(k) {
  if (!k.szene) return;
  const waechter = new IntersectionObserver((l) => { for (const x of l) if (x.isIntersecting) { waechter.unobserve(x.target); folge = folge.then(() => male(k, x.target)); } }, { root: k.ansicht, rootMargin: '300px' });
  for (const z of k.ansicht.querySelectorAll('[data-bild]')) if (themaNachId.get(z.dataset.bild).modell) waechter.observe(z);
}
async function male(k, ziel) {
  if (!ziel.isConnected) return; const t = themaNachId.get(ziel.dataset.bild);
  if (!bilder.has(t.id)) { const u = k.szene.bild(t.modell.ids, t.modell.blick, t.modell.schnitt); if (!u) return; bilder.set(t.id, u); await new Promise((r) => setTimeout(r, 16)); }
  ziel.innerHTML = `<img alt="" src="${bilder.get(t.id)}">`;
}
async function durchleuchte(k) {
  for (const f of k.ansicht.querySelectorAll('[data-roentgen]')) {
    const ids = f.dataset.roentgen.split(' '); if (!k.szene) { el('.film', f).innerHTML = `<span class="leise">${k.ohne3d ? 'Ohne 3D-Grafik nicht verfügbar.' : 'Bild wird berechnet …'}</span>`; continue; }
    const r = k.szene.roentgenBild(ids, f.dataset.blick, f.dataset.seite || null, f.dataset.fenster ? f.dataset.fenster.split(' ').map(Number) : null); if (!r) continue; // Paket lädt noch, danach wird die Seite neu gezeichnet
    // Marken, die sich überdecken würden, weichen auf den nächsten freien Platz aus. Eine Linie führt dann zum gemeinten Knochen.
    const gesetzt = [], weit = (x, y) => gesetzt.every((g) => Math.hypot((g.x - x) * Math.min(1, r.form), (g.y - y) * Math.min(1, 1 / r.form)) > 0.046) && x > 0.03 && x < 0.97 && y > 0.03 && y < 0.97;
    for (const m of r.marken) { let [x, y] = [m.x, m.y]; for (let d = 0.03; !weit(x, y) && d < 0.4; d += 0.015) for (let w = 0; w < 12; w++) { const a = (w / 12) * 2 * Math.PI, u = m.x + Math.cos(a) * d / Math.min(1, r.form), v = m.y + Math.sin(a) * d; if (weit(u, v)) { [x, y] = [u, v]; break; } } gesetzt.push({ ...m, ox: m.x, oy: m.y, x, y }); }
    const linien = gesetzt.filter((m) => m.x !== m.ox || m.y !== m.oy).map((m) => `<line x1="${m.ox * 100}%" y1="${m.oy * 100}%" x2="${m.x * 100}%" y2="${m.y * 100}%"/><circle cx="${m.ox * 100}%" cy="${m.oy * 100}%" r="3"/>`).join('');
    el('.film', f).style.aspectRatio = r.form; el('.film', f).innerHTML = `<img src="${r.url}" alt="${esc(el('h2', f).textContent)}: simulierte Durchleuchtung"><svg aria-hidden="true">${linien}</svg>${gesetzt.map((m, i) => `<a href="#/atlas/${m.id}" style="left:${(m.x * 100).toFixed(1)}%;top:${(m.y * 100).toFixed(1)}%" aria-label="${esc(nachId.get(m.id).la)}">${i + 1}</a>`).join('')}`;
    el('ol', f).innerHTML = gesetzt.map((m) => `<li><a class="verweis" href="#/atlas/${m.id}">${esc(nachId.get(m.id).la)}</a></li>`).join('');
    await new Promise((w) => setTimeout(w, 16)); if (!f.isConnected) return;
  }
}
