import { baueSzene } from './szene.js';
import { systemNachId, nachId, bereichNachId, paketeFuer } from './daten/index.js';
import { aktiv, gewaehlt, istAktiv, nimmDazu, beiWechsel } from './logik/bereich.js';
import { themaNachId } from './themen/index.js';
import { suche } from './logik/suche.js';
import { el, esc, icon, schmal } from './ui.js';
import * as bereiche from './ansichten/bereiche.js';
import * as atlas from './ansichten/atlas.js';
import * as themen from './ansichten/themen.js';
import * as karten from './ansichten/karten.js';
import * as quiz from './ansichten/quiz.js';
import * as uafi from './ansichten/uafi.js';
import * as quellen from './ansichten/quellen.js';

const ansichten = { bereiche, atlas, themen, karten, quiz, uafi, quellen };
const menue = [['bereiche', 'Bereiche', 'bereiche'], ['atlas', 'Atlas', 'atlas'], ['themen', 'Themen', 'themen'], ['karten', 'Karten', 'karten'], ['quiz', 'Quiz', 'quiz'], ['uafi', 'UAFI', 'uafi'], ['quellen', 'Quellen', 'info']];
el('.haupt').innerHTML = menue.map(([id, name, i]) => `<a href="#/${id}" data-id="${id}">${icon(i)}<span>${name}</span></a>`).join('');

const buehne = el('#buehne'), ansicht = el('#ansicht');
// k = gemeinsamer Kontext der Ansichten. k.szene ist null, bis das Modell geladen ist oder falls 3D nicht verfügbar ist.
const k = { szene: null, ohne3d: false, buehne, ansicht, aktuell: null, bereit: null };

let vorher = null; const da = new Set(), l = el('#ladung');
let laden = Promise.resolve();
function route() {
  let adresse = location.hash.replace(/^#\/?/, ''); try { adresse = decodeURIComponent(adresse); } catch { /* kaputt kodierte Adresse: unverändert verwenden */ }
  const teile = adresse.split('/').filter(Boolean);
  const name = teile[0] ?? 'bereiche';
  // Ein Verweis in einen nicht gewählten Bereich nimmt diesen Bereich dazu, statt ins Leere zu führen.
  const ziel = name === 'atlas' && teile[1] ? (teile[1] === 'thema' ? themaNachId.get(teile[2]) : nachId.get(teile[1])) : name === 'themen' ? themaNachId.get(teile[1]) : null; const neuDabei = nimmDazu(ziel); if (neuDabei) melde(`Themenbereich „${neuDabei}“ wurde dazugenommen.`);
  const a = ansichten[name];
  document.body.dataset.ansicht = a ? name : 'fehler';
  for (const l of document.querySelectorAll('.haupt a')) { if (l.dataset.id === name) l.setAttribute('aria-current', 'page'); else l.removeAttribute('aria-current'); }
  if (vorher && vorher !== a) { vorher.verlasse?.(k); ansicht.innerHTML = ''; ansicht.onclick = ansicht.onchange = ansicht.oninput = null; ansicht.scrollTop = 0; }
  const neu = vorher !== a; vorher = a; k.aktuell = name;
  const mit3d = ['bereiche', 'atlas', 'karten', 'quiz', 'uafi'].includes(name); buehne.hidden = !mit3d; k.szene?.pause(!mit3d);
  if (!a) { document.title = 'Seite nicht gefunden · Anatomie-Atlas'; ansicht.innerHTML = '<div class="seite"><h1>Diese Seite gibt es nicht</h1><p>Die Adresse ist unbekannt oder veraltet.</p><p><a class="knopf voll" href="#/atlas">Zum Atlas</a></p></div>'; return; }
  document.title = (a.titel?.(teile) ?? menue.find((m) => m[0] === name)[1]) + ' · Anatomie-Atlas';
  a.zeige(k, teile.slice(1), neu); if (neu) ladePakete();
}
addEventListener('hashchange', route);

// Kurze Meldung am unteren Rand
let meldeZeit; function melde(t) { let m = el('#meldung'); if (!m) { m = document.createElement('div'); m.id = 'meldung'; m.setAttribute('role', 'status'); document.body.append(m); } m.textContent = t; m.className = 'an'; clearTimeout(meldeZeit); meldeZeit = setTimeout(() => { m.className = ''; }, 4200); }

// Die Kopfzeile nennt die gewählten Bereiche.
function zeigeBereiche() { const n = [...aktiv].map((b) => bereichNachId.get(b).name); el('.marke-de').textContent = !gewaehlt() ? 'Themenbereich wählen' : n.length > 1 ? `${n[0]} +${n.length - 1}` : n[0]; el('.marke').title = `Gewählt: ${n.join(', ')}. Themenbereiche ändern`; }

// Lädt fehlende 3D-Pakete für die gewählten Bereiche und zeichnet die Ansicht danach neu.
function ladePakete() {
  laden = laden.then(async () => {
    if (!k.szene) return; const p = new Set(vorher === bereiche ? ['skelett'] : paketeFuer(aktiv));
    const neu = [...p].filter((x) => !da.has(x)); if (neu.length) { l.hidden = false; buehne.classList.toggle('nachladen', da.size > 0); }
    try { await k.szene.lade(p); for (const x of p) da.add(x); } catch (f) { console.error(f); melde('Ein Teil des 3D-Modells konnte nicht geladen werden. Lade die Seite neu.'); }
    l.hidden = true; buehne.classList.add('bereit'); if (neu.length) { vorher?.modellBereit?.(k); route(); }
  }); return laden;
}
beiWechsel(() => { zeigeBereiche(); k.szene?.ordne(); ladePakete(); });

// Suche
if (schmal()) document.querySelector('#suchfeld').placeholder = 'Suchen';
const feld = el('#suchfeld'), treffer = el('#treffer'); let wahl = -1;
function zeigeTreffer() {
  const f = suche(feld.value, { max: 60 }); const l = [...f.filter(istAktiv), ...f.filter((s) => !istAktiv(s)).slice(0, 5)].slice(0, 14); wahl = l.length ? 0 : -1; const offen = feld.value.trim().length > 0;
  treffer.hidden = !offen; feld.setAttribute('aria-expanded', String(offen));
  treffer.innerHTML = l.length ? l.map((s, i) => `<a role="option" id="tr${i}" aria-selected="${i === 0}" href="#/atlas/${s.id}" tabindex="-1"><i style="background:${s.farbe}"></i><span><b>${esc(s.la)}</b><small>${esc(s.de)} · ${istAktiv(s) ? esc(systemNachId.get(s.sys).name) : `<em>im Bereich ${esc(bereichNachId.get(s.b[0]).name)}</em>`}</small></span></a>`).join('') : `<p>Nichts gefunden zu „${esc(feld.value.trim())}“. Versuche den lateinischen, deutschen oder englischen Namen.</p>`;
  if (l.length) feld.setAttribute('aria-activedescendant', 'tr0'); else feld.removeAttribute('aria-activedescendant');
}
const schliesse = () => { treffer.hidden = true; feld.setAttribute('aria-expanded', 'false'); };
feld.addEventListener('input', zeigeTreffer); feld.addEventListener('focus', () => feld.value.trim() && zeigeTreffer());
feld.addEventListener('keydown', (e) => {
  const l = [...treffer.querySelectorAll('a')];
  if (e.key === 'Escape') { feld.value = ''; schliesse(); feld.blur(); }
  if (!l.length || treffer.hidden) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); wahl = (wahl + (e.key === 'ArrowDown' ? 1 : -1) + l.length) % l.length; l.forEach((x, i) => x.setAttribute('aria-selected', String(i === wahl))); l[wahl].scrollIntoView({ block: 'nearest' }); feld.setAttribute('aria-activedescendant', 'tr' + wahl); }
  if (e.key === 'Enter' && l[wahl]) { e.preventDefault(); l[wahl].click(); }
});
treffer.addEventListener('click', (e) => { if (e.target.closest('a')) { feld.value = ''; schliesse(); feld.blur(); } });
document.addEventListener('pointerdown', (e) => { if (!e.target.closest('.suche')) schliesse(); });
document.addEventListener('keydown', (e) => {
  if (e.target.closest('input, select, textarea') || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === '/') { e.preventDefault(); feld.focus(); return; }
  if (vorher?.taste?.(k, e)) e.preventDefault();
});

zeigeBereiche(); route();
addEventListener('DOMContentLoaded', async () => {
  try {
    // Erst zeichnen lassen, dann laden: So erscheint die Oberfläche sofort.
    await new Promise((r) => { requestAnimationFrame(() => setTimeout(r)); setTimeout(r, 300); });
    k.szene = await baueSzene(buehne); atlas.verbinde(k); window.KH = k; await ladePakete();
  } catch (f) {
    console.error(f); k.ohne3d = true;
    l.innerHTML = '<div><strong>Das 3D-Modell kann hier nicht angezeigt werden.</strong><p>Dein Browser stellt keine 3D-Grafik (WebGL) bereit, oder eine Datei fehlt. Steckbriefe, Themen, Karten und Quiz funktionieren trotzdem. Oft hilft es, die Hardwarebeschleunigung im Browser einzuschalten.</p></div>';
  }
  if (k.ohne3d) { vorher?.modellBereit?.(k); route(); }
});

