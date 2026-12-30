import { strukturen, nachId, systemNachId, felder, bereichNachId } from '../daten/index.js';
import { aktiv, aktive, aktiveSysteme, istAktiv, grpVon, beiWechsel, imModell, hatFlaeche } from '../logik/bereich.js';
import { themaNachId, themen } from '../themen/index.js';
import { el, esc, reich, inhalt, icon, schmal, eng as knapp } from '../ui.js';

// Voreinstellungen passen sich den gewählten Bereichen an.
const nurKopf = () => aktiv.size === 1 && aktiv.has('kopf-hals');
const kopfDabei = () => aktiv.has('kopf-hals');
const alleVorlagen = {
  regionen: ['Regionen', ['regionen', 'knochen'], {}, () => aktiv.has('allgemein')],
  uebersicht: ['Übersicht', ['knochen', 'muskeln', 'arterien', 'venen', 'nerven', 'druesen', 'organe'], { muskeln: 'r', druesen: 'r' }],
  schaedel: ['Skelett', ['knochen', 'gelenke'], {}],
  gelenke: ['Gelenke', ['knochen', 'gelenke', 'hilfs'], {}, () => !nurKopf()],
  muskeln: ['Muskeln', ['knochen', 'muskeln', 'organe'], {}],
  dermatome: ['Dermatome', ['regionen', 'dermatome'], {}, () => aktive().some((s) => s.sys === 'dermatome')],
  gefaesse: ['Gefäße', ['knochen', 'arterien', 'venen', 'lymphe'], {}],
  nerven: ['Nerven', ['knochen', 'nerven', 'gehirn', 'organe'], { knochen: 'r', gehirn: 'r' }],
  eingeweide: ['Organe', ['organe', 'druesen', 'arterien'], {}, kopfDabei],
  foramina: ['Durchtritte', ['knochen', 'foramina', 'arterien', 'nerven'], {}, () => aktive().some((s) => s.sys === 'foramina')],
  alles: ['Alles', null, {}],
};
const vorlage = (id) => { const [n, sy, se] = alleVorlagen[id], da = new Set(aktiveSysteme().map((s) => s.id)); return [id === 'foramina' && nurKopf() ? 'Foramina' : n, (id === 'foramina' && nurKopf() ? ['knochen', 'foramina'] : sy ?? [...da].filter((x) => x !== 'regionen')).filter((x) => da.has(x)), se]; };
const vorlagen = () => Object.entries(alleVorlagen).filter(([id, v]) => (!v[3] || v[3]()) && vorlage(id)[1].length).map(([id]) => id);
// Allgemeine Anatomie allein hat nur Regionen, sonst beginnt der Atlas mit der Übersicht.
const erste = () => (aktiv.size === 1 && aktiv.has('allgemein') ? 'regionen' : 'uebersicht');
const blickNamen = { vorn: 'Vorn', schraeg: 'Schräg', links: 'Links', rechts: 'Rechts', hinten: 'Hinten', oben: 'Oben', unten: 'Unten' };
// Merkt sich die Einstellungen auch dann, wenn man zwischendurch Quiz oder Karten öffnet.
const m = { systeme: new Set(vorlage(erste())[1]), seiten: { ...vorlage(erste())[2] }, verborgen: new Set(), einzeln: new Set(), geist: false, schnitt: 'aus', schnittWert: 0, auswahl: null, seite: null, thema: null, vorlage: erste(), ua: true, offen: null, ebenen: null, blick: 'schraeg' };
let ausModell = false, erst = true;
// Neue Bereiche gewählt: mit einer passenden Ansicht neu beginnen, statt alte Filter mitzunehmen.
beiWechsel(() => { const v = erste(); Object.assign(m, { vorlage: v, systeme: new Set(vorlage(v)[1]), seiten: { ...vorlage(v)[2] }, verborgen: new Set(), einzeln: new Set(), geist: false, schnitt: 'aus', schnittWert: 0, thema: null, fuerForamen: false, offen: null }); erst = true; });

export const titel = (t) => (t[1] === 'thema' ? themaNachId.get(t[2])?.titel : nachId.get(t[1])?.la) ?? 'Atlas';
export const blickFuer = (s) => (!s.pos || !s.b.includes('kopf-hals') ? null : s.grp.endsWith('grube') ? 'oben' : s.grp.startsWith('Äußere') ? 'unten' : 'schraeg');
const istAtlas = () => document.body.dataset.ansicht === 'atlas';

function uebertrage(k) {
  if (!k.szene) return;
  k.szene.setze({ start: null, lernen: false, ua: m.ua ? 'ua' : '', systeme: m.systeme, seiten: m.seiten, verborgen: m.verborgen, einzeln: m.einzeln, kontext: new Set(), markiert: new Set(), geist: m.geist, schnitt: m.schnitt, schnittWert: m.schnittWert, auswahl: m.auswahl, seite: m.seite });
}
function rand(k) {
  if (!k.szene || !istAtlas()) return;
  const eb = el('#ebenen'), st = el('#steckbrief');
  if (schmal()) k.szene.setzeRand({ l: 0, r: 0, o: 0, u: st && !st.hidden ? Math.min(st.offsetHeight, k.buehne.clientHeight * 0.55) : 54 });
  else k.szene.setzeRand({ l: eb.hidden ? 0 : eb.offsetWidth + 16, r: st.hidden ? 0 : st.offsetWidth + 16, o: 0, u: el('#leiste').offsetHeight + 16 });
}

function ebenenHtml() {
  return `<div class="tafel-kopf"><h2>Ebenen</h2><button class="nur-icon" data-tu="ebenen-zu" aria-label="Ebenen schließen">${icon('zu')}</button></div>
  <div class="chips" role="group" aria-label="Voreinstellungen">${vorlagen().map((id) => `<button data-vorlage="${id}" aria-pressed="${m.vorlage === id}">${vorlage(id)[0]}</button>`).join('')}</div>
  <div class="systeme">${aktiveSysteme().map((s) => { const an = m.systeme.has(s.id), offen = m.offen === s.id; return `<section class="system${offen ? ' offen' : ''}" style="--f:${s.farbe}">
    <div class="system-zeile"><label><input type="checkbox" data-system="${s.id}" ${an ? 'checked' : ''}><span class="punkt"></span><span class="system-name">${s.name}<small>${s.la}</small></span></label>
    <button class="nur-icon klappe" data-klappe="${s.id}" aria-expanded="${offen}" aria-label="Liste ${s.name} ${offen ? 'schließen' : 'öffnen'}"><span class="zahl">${s.liste.length}</span>${icon('pfeil')}</button></div>
    ${offen ? listeHtml(s) : ''}</section>`; }).join('')}</div>`;
}
function listeHtml(s) {
  const gruppen = new Map(); for (const x of s.liste) { const g = grpVon(x); if (!gruppen.has(g)) gruppen.set(g, []); gruppen.get(g).push(x); }
  const sd = m.seiten[s.id] ?? '';
  return `<div class="system-inhalt"><div class="segment klein" role="group" aria-label="Körperseite">${[['', 'Beide'], ['r', 'Nur rechts'], ['l', 'Nur links']].map(([w, n]) => `<button data-seite="${w}" data-fuer="${s.id}" aria-pressed="${sd === w}">${n}</button>`).join('')}</div>
  ${[...gruppen].map(([g, l]) => `<h3>${esc(g)}</h3><ul>${l.map((x) => `<li><a href="#/atlas/${x.id}" ${x.id === m.auswahl ? 'aria-current="true"' : ''} class="${m.verborgen.has(x.id) ? 'aus' : ''}">${esc(x.la)}</a>${m.verborgen.has(x.id) ? `<button class="nur-icon" data-zeige="${x.id}" aria-label="${esc(x.la)} wieder einblenden">${icon('augeAus')}</button>` : ''}</li>`).join('')}</ul>`).join('')}</div>`;
}
const themenZu = (id) => { const l = themen.filter((t) => t.b.some((b) => aktiv.has(b)) && (t.modell?.ids.includes(id) || JSON.stringify(t.teile).includes(`[[${id}|`))).slice(0, 4); return l.length ? `<p class="sb-themen">Themen: ${l.map((t) => `<a class="verweis" href="#/themen/${t.id}">${esc(t.titel)}</a>`).join(', ')}</p>` : ''; };
export function steckbriefHtml(s, knoepfe = true) {
  const sys = systemNachId.get(s.sys); const gruppe = sys.liste.filter((x) => grpVon(x) === grpVon(s) && istAktiv(x)), i = gruppe.findIndex((x) => x.id === s.id);
  const loecher = strukturen.filter((x) => x.struktur?.includes(s.id)); const da = gruppe.length > 1;
  const inh = s.struktur ? s.struktur.map((id) => nachId.get(id)) : [];
  return `<div class="sb-kopf" style="--f:${s.farbe}"><p class="sb-system"><span class="punkt"></span>${sys.name}<span class="trenn">/</span>${esc(grpVon(s))}</p>
    <h2 lang="la">${esc(s.la)}</h2><p class="sb-namen"><span>${esc(s.de)}</span><span lang="en">${esc(s.en)}</span></p>${s.syn ? `<p class="sb-syn">Auch: ${s.syn.map(esc).join(', ')}</p>` : ''}
    ${s.schema && !(s.voll && [...aktiv].some((b) => b !== 'kopf-hals')) ? '<p class="schema">Der Verlauf im 3D-Modell ist schematisch ergänzt und nicht vermessen.</p>' : ''}${s.marke ? '<p class="schema">Im 3D-Modell als Orientierungspunkt markiert.</p>' : ''}${s.ohneNetz ? '<p class="schema">Diese Struktur fehlt im 3D-Modell. Hier gibt es nur den Steckbrief.</p>' : !imModell(s) ? '<p class="schema">Im 3D-Modell ist diese Struktur nur zu sehen, wenn der Bereich Kopf und Hals gewählt ist.</p>' : ''}</div>
  ${knoepfe && imModell(s) ? `${hatFlaeche(s, 'uo') || hatFlaeche(s, 'ao') ? `<button class="ua-schalter" data-tu="ua" aria-pressed="${m.ua}">${hatFlaeche(s, 'uo') ? '<span class="ua-u">Ursprung</span>' : ''}${hatFlaeche(s, 'ao') ? '<span class="ua-a">Ansatz</span>' : ''}<small>am Knochen ${m.ua ? 'eingefärbt' : 'einfärben'}</small></button>` : ''}<div class="sb-tun"><button data-tu="allein" aria-pressed="${m.einzeln.size === 1 && m.einzeln.has(s.id)}">${icon('allein')}Nur dies</button><button data-tu="geist" aria-pressed="${m.geist}">${icon('geist')}Rest blass</button><button data-tu="aus">${icon('augeAus')}Ausblenden</button><button data-tu="hin">${icon('ziel')}Hinfahren</button></div>` : ''}
  <dl>${felder.filter(([f]) => s[f]).map(([f, n]) => `<div><dt>${n}</dt><dd>${inhalt(s[f])}</dd></div>`).join('')}
  ${loecher.length ? `<div><dt>Zieht durch</dt><dd>${loecher.map((x) => `<a class="verweis" href="#/atlas/${x.id}">${esc(x.la)}</a>`).join(', ')}</dd></div>` : ''}
  ${inh.length ? `<div><dt>Im Modell zeigen</dt><dd>${inh.map((x) => `<a class="verweis" href="#/atlas/${x.id}">${esc(x.la)}</a>`).join(', ')}</dd></div>` : ''}</dl>
  ${themenZu(s.id)}
  ${s.klinik ? `<div class="kasten klinik"><h3>Klinik</h3><p>${reich(s.klinik)}</p></div>` : ''}${s.merke ? `<div class="kasten merke"><h3>Merke</h3><p>${reich(s.merke)}</p></div>` : ''}
  ${da && knoepfe ? `<div class="sb-blaettern"><a href="#/atlas/${gruppe[(i - 1 + gruppe.length) % gruppe.length].id}">${icon('zurueck')}<span>${esc(gruppe[(i - 1 + gruppe.length) % gruppe.length].la)}</span></a><a href="#/atlas/${gruppe[(i + 1) % gruppe.length].id}"><span>${esc(gruppe[(i + 1) % gruppe.length].la)}</span>${icon('pfeil')}</a></div>` : ''}`;
}
function leisteHtml() {
  return `<button class="leiste-ebenen" data-tu="ebenen" title="Ebenen" aria-label="Ebenen" aria-pressed="${!el('#ebenen')?.hidden}">${icon('ebenen')}<span>Ebenen</span></button>
  <div class="segment" role="group" aria-label="Blickrichtung">${Object.entries(blickNamen).map(([b, n]) => `<button data-blick="${b}">${n}</button>`).join('')}</div>
  <div class="segment" role="group" aria-label="Schnitt">${[['aus', 'Ganz'], ['sagittal', 'Halbiert'], ...(kopfDabei() ? [['kalotte', 'Schädeldach ab']] : [])].map(([w, n]) => `<button data-schnitt="${w}" aria-pressed="${m.schnitt === w}">${n}</button>`).join('')}</div>
  ${m.schnitt !== 'aus' ? `<label class="regler"><span class="nur-vorlesen">Lage des Schnitts</span><input type="range" id="schnittwert" min="-0.7" max="0.7" step="0.01" value="${m.schnittWert}"></label>` : ''}
  <button data-tu="neu" title="Alles zurücksetzen" aria-label="Alles zurücksetzen">${icon('neu')}<span>Zurücksetzen</span></button>`;
}
function hinweisHtml() {
  const th = m.thema && themaNachId.get(m.thema);
  if (th) return `<span>Thema: <a href="#/themen/${th.id}">${esc(th.titel)}</a></span><button data-tu="alles">Alles zeigen</button>`;
  if (m.fuerForamen && m.einzeln.size) return '<span>Nur Schädel und Foramina sichtbar</span><button data-tu="alles">Alles zeigen</button>';
  if (m.einzeln.size) return `<span>Nur ${esc(nachId.get([...m.einzeln][0]).la)} sichtbar</span><button data-tu="alles">Alles zeigen</button>`;
  if (m.verborgen.size) return `<span>${m.verborgen.size} ${m.verborgen.size === 1 ? 'Struktur' : 'Strukturen'} ausgeblendet</span><button data-tu="alles">Einblenden</button>`;
  return '';
}
function male(k) {
  const eb = el('#ebenen'); if (!eb) return; const sc = eb.scrollTop; eb.innerHTML = ebenenHtml(); eb.scrollTop = sc;
  el('#leiste').innerHTML = leisteHtml(); const h = el('#filter'); h.innerHTML = hinweisHtml(); h.hidden = !h.innerHTML;
  const st = el('#steckbrief'), s = nachId.get(m.auswahl);
  if (s) { if (st.dataset.id !== s.id) { st.scrollTop = 0; st.classList.remove('gross'); } st.dataset.id = s.id; st.innerHTML = `<button class="griff" data-tu="gross" aria-label="Steckbrief vergrößern oder verkleinern"></button><button class="nur-icon sb-zu" data-tu="abwahl" aria-label="Steckbrief schließen">${icon('zu')}</button>` + steckbriefHtml(s, !k.ohne3d); }
  st.hidden = !s; document.body.classList.toggle('hat-auswahl', Boolean(s)); rand(k);
}

export function zeige(k, teile, neu) {
  const th = teile[0] === 'thema' ? themaNachId.get(teile[1]) : null; const id = !th && nachId.has(teile[0]) ? teile[0] : null;
  if (neu) {
    if (m.ebenen === null) m.ebenen = !schmal();
    k.ansicht.innerHTML = `<h1 class="nur-vorlesen">3D-Atlas</h1><aside id="ebenen" class="tafel" aria-label="Ebenen" ${m.ebenen && !schmal() ? '' : 'hidden'}></aside><div id="filter" class="filter" role="status" hidden></div><section id="steckbrief" class="tafel" aria-label="Steckbrief" aria-live="polite" hidden></section><div id="leiste" class="leiste" role="toolbar" aria-label="Ansicht steuern"></div>`;
    k.ansicht.onclick = (e) => klick(k, e);
    k.ansicht.onchange = (e) => { const s = e.target.dataset.system; if (s) { if (e.target.checked) m.systeme.add(s); else m.systeme.delete(s); m.vorlage = null; if (m.einzeln.size) { m.einzeln = new Set(); m.thema = null; } uebertrage(k); male(k); el(`[data-system="${s}"]`)?.focus(); } };
    k.ansicht.oninput = (e) => { if (e.target.id === 'schnittwert') { m.schnittWert = Number(e.target.value); uebertrage(k); } };
  }
  if (teile[0] && !th && !id) { el('#filter').hidden = false; m.auswahl = null; male(k); el('#filter').innerHTML = `<span>Die Struktur „${esc(teile[0])}“ gibt es im Atlas nicht. Nutze die Suche oben.</span>`; el('#filter').hidden = false; uebertrage(k); return; }
  if (th?.modell) { m.fuerForamen = false; m.thema = th.id; m.einzeln = new Set(th.modell.ids); m.schnitt = th.modell.schnitt ?? 'aus'; m.schnittWert = 0; m.auswahl = null; m.geist = false; }
  else if (id) {
    const f = nachId.get(id); m.auswahl = id; m.verborgen.delete(id);
    if (m.fuerForamen && !f.pos) { m.fuerForamen = false; m.einzeln = new Set(); m.schnitt = 'aus'; }
    // Foramina werden im reinen Schädel gezeigt, innere bei abgenommenem Schädeldach. Sonst schwebt die Marke vor dem Knochen.
    if (f.pos && f.b.includes('kopf-hals') && f.sys === 'foramina' && !ausModell && !m.thema) { m.fuerForamen = true; m.einzeln = new Set(strukturen.filter((x) => (x.pos || x.sys === 'knochen') && x.b.includes('kopf-hals')).map((x) => x.id)); m.schnitt = f.grp.endsWith('grube') ? 'kalotte' : 'aus'; m.schnittWert = 0; }
    // Außerhalb des gezeigten Ausschnitts gewählt: Ausschnitt verlassen, sonst wäre die Struktur ohne Umgebung.
    if (m.einzeln.size === 1) m.einzeln = new Set([id]); else if (m.einzeln.size && !m.einzeln.has(id)) { m.einzeln = new Set(); m.thema = null; m.schnitt = 'aus'; }
    if (!ausModell) { m.seite = null; m.offen = nachId.get(id).sys; }
  } else m.auswahl = null;
  if (knapp()) el('#ebenen').hidden = Boolean(id) || schmal() || !m.ebenen;
  uebertrage(k); male(k);
  if (id && !ausModell) el('#ebenen a[aria-current]')?.scrollIntoView({ block: 'nearest' });
  if (k.szene) {
    if (erst && id) k.szene.blick(m.blick, true);
    if (th?.modell) k.szene.blick(th.modell.blick, erst);
    else if (id && !ausModell) k.szene.rahme([id], 'l', blickFuer(nachId.get(id)));
    else if (erst || neu) k.szene.blick(m.blick, true);
    erst = false;
  }
  ausModell = false;
}
export function modellBereit() { erst = true; }
export function verlasse() { document.body.classList.remove('hat-auswahl'); el('#schild').className = ''; el('#hinweis').className = ''; }

function klick(k, e) {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset, s = m.auswahl; let nurMalen = false;
  if (d.vorlage) { const [, sy, se] = vorlage(d.vorlage); Object.assign(m, { vorlage: d.vorlage, systeme: new Set(sy), seiten: { ...se }, einzeln: new Set(), fuerForamen: false, thema: null, verborgen: new Set(), geist: false, schnitt: d.vorlage === 'foramina' && nurKopf() ? 'kalotte' : 'aus', schnittWert: 0 }); if (d.vorlage === 'foramina' && nurKopf()) k.szene?.blick('oben'); }
  else if (d.klappe) { m.offen = m.offen === d.klappe ? null : d.klappe; nurMalen = true; }
  else if (d.seite !== undefined) { if (d.seite) m.seiten[d.fuer] = d.seite; else delete m.seiten[d.fuer]; m.vorlage = null; m.systeme.add(d.fuer); }
  else if (d.zeige) m.verborgen.delete(d.zeige);
  else if (d.blick) { m.blick = d.blick; k.szene?.blick(d.blick); return; }
  else if (d.schnitt) { m.schnitt = d.schnitt; m.schnittWert = 0; }
  else switch (d.tu) {
    case 'ebenen': case 'ebenen-zu': { const eb = el('#ebenen'); eb.hidden = d.tu === 'ebenen-zu' || !eb.hidden; m.ebenen = !eb.hidden; nurMalen = true; if (knapp() && !eb.hidden && s) location.hash = '#/atlas'; break; }
    case 'gross': el('#steckbrief').classList.toggle('gross'); return;
    case 'abwahl': location.hash = '#/atlas'; return;
    case 'allein': m.thema = null; m.fuerForamen = false; m.einzeln = m.einzeln.size === 1 ? new Set() : new Set([s]); break;
    case 'ua': m.ua = !m.ua; break;
    case 'geist': m.geist = !m.geist; break;
    case 'aus': m.verborgen.add(s); m.einzeln.delete(s); location.hash = '#/atlas'; break;
    case 'hin': k.szene?.rahme([s], m.seite); return;
    case 'alles': Object.assign(m, { fuerForamen: false, einzeln: new Set(), verborgen: new Set(), thema: null, schnitt: 'aus' }); if (location.hash.includes('/thema/')) history.replaceState(null, '', '#/atlas'); break;
    case 'neu': { const [, sy, se] = vorlage(erste()); Object.assign(m, { vorlage: erste(), systeme: new Set(sy), seiten: { ...se }, einzeln: new Set(), fuerForamen: false, verborgen: new Set(), geist: false, schnitt: 'aus', schnittWert: 0, thema: null, blick: 'schraeg' }); k.szene?.setze({ einzeln: new Set() }); k.szene?.blick('schraeg'); if (location.hash !== '#/atlas') location.hash = '#/atlas'; break; }
    default: return;
  }
  const merk = Object.entries(d)[0]; if (!nurMalen) uebertrage(k); male(k);
  if (merk && !document.activeElement?.closest('#ansicht')) k.ansicht.querySelector(`[data-${merk[0]}="${merk[1]}"]`)?.focus({ preventScroll: true });
}
export function taste(k, e) {
  const sz = k.szene; const w = 0.14;
  if (e.key === 'Escape' && m.auswahl) { location.hash = '#/atlas'; return true; }
  if (!sz || e.target.closest('button, a, [role=listbox]') && e.key.startsWith('Arrow') === false) return false;
  const t = { ArrowLeft: [w, 0], ArrowRight: [-w, 0], ArrowUp: [0, w], ArrowDown: [0, -w], '+': [0, 0, 0.88], '-': [0, 0, 1.14] }[e.key];
  if (!t || e.target.closest('.tafel')) return false; sz.drehe(...t); return true;
}

// Verbindet Zeiger, Beschriftung und Tooltip einmalig mit der Szene. Quiz und Karten hängen sich über k.beiKlick ein.
export function verbinde(k) {
  const c = k.szene.renderer.domElement, tipp = el('#hinweis'), schild = el('#schild'), bezug = el('#bezug'), linie = el('path', bezug), punkt = el('circle', bezug);
  c.setAttribute('role', 'img'); c.setAttribute('aria-label', '3D-Modell des menschlichen Körpers. Mit den Pfeiltasten drehen, mit Plus und Minus zoomen. Alle Strukturen sind auch über die Liste und die Suche erreichbar.');
  let start = null, letzte = 0; const tippWeg = () => { tipp.className = ''; };
  c.addEventListener('pointerdown', (e) => { start = e.isPrimary ? [e.clientX, e.clientY, performance.now()] : null; tippWeg(); });
  c.addEventListener('pointerup', (e) => {
    if (!start || e.button || Math.hypot(e.clientX - start[0], e.clientY - start[1]) > 6 || performance.now() - start[2] > 700) return;
    const t = k.szene.triff(e.clientX, e.clientY, e.pointerType === 'touch' ? 16 : 7);
    if (k.beiKlick) return k.beiKlick(t); if (!istAtlas()) return;
    if (t) { ausModell = true; m.seite = t.seite; const h = '#/atlas/' + t.id; if (location.hash === h) { ausModell = false; k.szene.setze({ seite: t.seite }); } else location.hash = h; } else if (m.auswahl) location.hash = '#/atlas';
  });
  c.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch' || e.buttons || k.ohneTipp || performance.now() - letzte < 45) return; letzte = performance.now();
    const t = k.szene.triff(e.clientX, e.clientY, 0); c.style.cursor = t ? 'pointer' : 'grab'; if (!t || t.id === m.auswahl && istAtlas()) return tippWeg();
    const s = nachId.get(t.id), r = k.buehne.getBoundingClientRect(); tipp.innerHTML = `<b>${esc(s.la)}</b><small>${esc(s.de)}</small>`; tipp.style.setProperty('--f', s.farbe); tipp.className = 'an';
    const x = e.clientX - r.left, y = e.clientY - r.top; tipp.style.transform = `translate(${Math.min(x + 16, r.width - tipp.offsetWidth - 8)}px, ${Math.min(y + 18, r.height - tipp.offsetHeight - 8)}px)`;
  });
  c.addEventListener('pointerleave', tippWeg);
  // Signatur: Bezugslinie von der Struktur zum lateinischen Namen, wie auf einer Lehrtafel.
  k.szene.nachBild.push(() => {
    const s = istAtlas() && nachId.get(m.auswahl); const a = s && k.szene.anker(s.id, m.seite ?? 'l'); const p = a && k.szene.aufBild(a);
    if (!p?.vorn) { schild.className = ''; bezug.classList.remove('an'); return; }
    if (schild.dataset.id !== s.id) { schild.dataset.id = s.id; schild.innerHTML = `<b lang="la">${esc(s.la)}</b>`; schild.style.setProperty('--f', s.farbe); bezug.style.setProperty('--f', s.farbe); }
    const eb = el('#ebenen'), st = el('#steckbrief'), eng = schmal(), b = k.buehne.clientWidth, h = k.buehne.clientHeight;
    const li = !eng && !eb.hidden ? eb.offsetWidth + 28 : 10, re = b - (!eng && !st.hidden ? st.offsetWidth + 28 : 10), un = eng && !st.hidden ? h - st.offsetHeight - 12 : h - 80;
    const w = schild.offsetWidth, hh = schild.offsetHeight, links = p.x < (li + re) / 2, weg = eng ? 46 : 96;
    let x = links ? p.x - weg - w : p.x + weg; x = Math.max(li, Math.min(re - w, x)); let y = Math.max(eng ? 60 : 18, Math.min(un - hh, p.y - (eng ? 60 : 84)));
    schild.style.transform = `translate(${x}px, ${y}px)`; schild.className = 'an'; bezug.classList.add('an');
    const ex = p.x < x + w / 2 ? x : x + w, ey = y + hh - 1; const ende = p.x < x + w / 2 ? x + w : x;
    linie.setAttribute('d', `M${ende} ${ey}H${ex}L${p.x} ${p.y}`); punkt.setAttribute('cx', p.x); punkt.setAttribute('cy', p.y);
  });
  addEventListener('resize', () => rand(k));
}
