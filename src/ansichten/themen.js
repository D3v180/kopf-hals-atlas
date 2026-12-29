import { themen, themaNachId } from '../themen.js';
import { systemNachId } from '../daten/index.js';
import { el, esc, reich, inhalt, icon } from '../ui.js';
import { ohr } from '../ohr.js';

const bilder = new Map();
export const titel = (t) => themaNachId.get(t[1])?.titel ?? 'Themen';
const teil = {
  text: (t) => `<p class="lauftext">${reich(t.text)}</p>`,
  merke: (t) => `<div class="kasten merke"><h3>Merke</h3><p>${reich(t.text)}</p></div>`,
  bild: () => ohr,
  weg: (t) => `<section><h2>${esc(t.titel)}</h2><ol class="weg" style="--f:${systemNachId.get(t.sys).farbe}">${t.schritte.map(([a, b]) => `<li><span>${esc(a)}</span><div>${reich(b)}</div></li>`).join('')}</ol></section>`,
  tabelle: (t) => `<section><h2>${esc(t.titel)}</h2><div class="tabelle${t.breit ? ' breit' : ''}" tabindex="0" role="region" aria-label="${esc(t.titel)}"><table><thead><tr>${t.kopf.map((x) => `<th scope="col">${esc(x)}</th>`).join('')}</tr></thead><tbody>${t.zeilen.map((z) => `<tr>${z.map((c, i) => `<td data-kopf="${esc(t.kopf[i])}"><div>${inhalt(c)}</div></td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`,
};
export function zeige(k, teile) {
  const t = themaNachId.get(teile[0]);
  if (teile[0] && !t) { k.ansicht.innerHTML = '<div class="seite"><h1>Dieses Thema gibt es nicht</h1><p><a class="knopf voll" href="#/themen">Zu allen Themen</a></p></div>'; return; }
  if (t) {
    const i = themen.indexOf(t), n = themen[(i + 1) % themen.length];
    k.ansicht.innerHTML = `<article class="seite thema"><p class="pfad"><a href="#/themen">${icon('zurueck')}Alle Themen</a></p><header class="thema-kopf"><div><p class="lateinisch" lang="la">${esc(t.la)}</p><h1>${esc(t.titel)}</h1><p class="vorspann">${esc(t.kurz)}</p></div>${t.modell && !k.ohne3d ? `<a class="knopf voll" href="#/atlas/thema/${t.id}">${icon('wuerfel')}Im 3D-Modell zeigen</a>` : ''}</header>${t.teile.map((x) => teil[x.art](x)).join('')}<p class="weiter"><a href="#/themen/${n.id}">Nächstes Thema: ${esc(n.titel)}${icon('pfeil')}</a></p></article>`;
    k.ansicht.scrollTop = 0; return;
  }
  k.ansicht.innerHTML = `<div class="seite"><header class="thema-kopf"><div><h1>Themen</h1><p class="vorspann">Zusammenhänge, die im Studium immer wieder gefragt werden, als Tabellen und Leitungswege.</p></div></header><div class="themen">${themen.map((x) => `<a class="themenkarte${x.modell || x.bild ? '' : ' nur-text'}" href="#/themen/${x.id}"><span class="themenbild" data-bild="${x.id}">${x.bild ? ohr : x.modell ? '' : '<b lang="la">cranialis · caudalis<br>medialis · lateralis<br>ventralis · dorsalis</b>'}</span><span class="themen-text"><small lang="la">${esc(x.la)}</small><strong>${esc(x.titel)}</strong><span>${esc(x.kurz)}</span></span></a>`).join('')}</div></div>`;
  bebildere(k);
}
// Vorschaubilder kommen direkt aus dem Modell und werden nacheinander erzeugt, damit die Seite bedienbar bleibt.
async function bebildere(k) {
  if (!k.szene) return;
  for (const t of themen.filter((x) => x.modell)) {
    const ziel = el(`[data-bild="${t.id}"]`); if (!ziel) return;
    if (!bilder.has(t.id)) { bilder.set(t.id, k.szene.bild(t.modell.ids, t.modell.blick, t.modell.schnitt)); await new Promise((r) => setTimeout(r, 10)); }
    ziel.innerHTML = `<img alt="" src="${bilder.get(t.id)}">`;
  }
}
