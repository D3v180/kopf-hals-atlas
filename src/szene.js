// 3D-Szene: lädt das Modell, steuert Sichtbarkeit, Auswahl, Schnitte und Kamera.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { strukturen, nachId, systeme, systemNachId, bereichNachId } from './daten/index.js';
import { aktiv, istAktiv } from './logik/bereich.js';

const MASS = 10; // 1 Einheit = 10 cm
const MITTE = new THREE.Vector3(0, 1.545, 0);
const DUENN = new Set(['arterien', 'venen', 'nerven', 'lymphe']);
const STOFF = {
  knochen: { roughness: 0.62, koernung: 0.10, sheen: 0 }, gelenke: { roughness: 0.5, koernung: 0.05 }, muskeln: { roughness: 0.52, koernung: 0.16 },
  arterien: { roughness: 0.32, koernung: 0.04 }, venen: { roughness: 0.34, koernung: 0.04 }, lymphe: { roughness: 0.4, koernung: 0.06 }, nerven: { roughness: 0.42, koernung: 0.05 },
  regionen: { roughness: 0.6, koernung: 0.06 }, hilfs: { roughness: 0.5, koernung: 0.05 }, dermatome: { roughness: 0.5, koernung: 0 }, foramina: { roughness: 0.5, koernung: 0 },
  druesen: { roughness: 0.46, koernung: 0.16 }, organe: { roughness: 0.42, koernung: 0.08 }, gehirn: { roughness: 0.4, koernung: 0.08 },
};
// Einzelne Strukturen weichen von der Systemfarbe ab, damit das Modell natürlich wirkt.
const FARBE = {
  'dentes-superiores': '#f6f1e2', 'dentes-inferiores': '#f6f1e2', 'cartilagines-nasi': '#c9d8d6', 'cartilago-thyroidea': '#bdd2d0', 'cartilago-cricoidea': '#b2cbc9', 'cartilago-arytenoidea': '#c6d9d7', epiglottis: '#d9c79a',
  sclera: '#f1ece2', cornea: '#cfe3ea', iris: '#5a7f8c', lens: '#1b2b33', 'corpus-vitreum': '#d3e2e6', retina: '#c9704f', trachea: '#cfd9d3', gingiva: '#cf7f80', lingua: '#c96f6c', 'falx-tentorium': '#b9c4c9', 'corpus-callosum': '#e9dccf', 'medulla-spinalis': '#ecdfc9', tarsi: '#d9cdb6',
};
// Blasse Systeme brauchen eine kräftigere Farbe, damit die Auswahl auffällt.
const HELL = { regionen: '#f0935c', hilfs: '#8fa8f5', knochen: '#f0a63c', gelenke: '#4fd0d6', gehirn: '#f08f6a', organe: '#f0719a', muskeln: '#e8604f' };
const DURCHSICHTIG = { cornea: 0.13, 'corpus-vitreum': 0.25, 'falx-tentorium': 0.55, 'cavitas-nasi': 0.8 };
// Hüllfaszien umschließen ganze Körperteile. Undurchsichtig würden sie alles darunter verdecken.
for (const f of ['abdominis-superficialis', 'pectoralis', 'deltoidea', 'brachii', 'antebrachii', 'dorsalis-manus', 'lata', 'poplitea', 'cruris', 'transversalis']) DURCHSICHTIG['fascia-' + f] = 0.16;
// Ursprung rot, Ansatz blau, wie in Lehrbüchern üblich.
export const UA_FARBE = { u: '#ff5a47', a: '#4aa3ff' };
export const blicke = { vorn: [0, 0.02, 1], schraeg: [0.62, 0.1, 0.78], links: [1, 0.02, 0.02], rechts: [-1, 0.02, 0.02], hinten: [0, 0.06, -1], oben: [0, 1, -0.14], unten: [0, -1, 0.22] };

const ruhig = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const punkt = (p) => new THREE.Vector3(p[0] / 1000, p[2] / 1000, -p[1] / 1000).sub(MITTE).multiplyScalar(MASS);

// Jedes 3D-Paket ist eine eigene Skriptdatei. So klappt das Nachladen auch per Doppelklick ohne Server.
async function ladeDatei(name) {
  await new Promise((ok, nein) => {
    const t = document.createElement('script'); t.src = name === 'kopf' ? 'dist/modell.js' : `dist/modell-${name}.js`;
    t.onload = ok; t.onerror = () => nein(new Error(`${t.src} fehlt`)); document.head.append(t);
  });
  const text = name === 'kopf' ? window.KH_MODELL : window.KH_PAKETE?.[name]; if (!text) throw new Error(`Paket ${name} ist leer`);
  const roh = Uint8Array.from(atob(text), (c) => c.charCodeAt(0)); if (name === 'kopf') window.KH_MODELL = null; else delete window.KH_PAKETE[name];
  const puffer = await new Response(new Blob([roh]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  await MeshoptDecoder.ready;
  return new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(puffer, '');
}

function ringBild() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  g.beginPath(); g.arc(64, 64, 40, 0, 7); g.fillStyle = 'rgba(8,16,18,.72)'; g.fill(); g.lineWidth = 13; g.strokeStyle = '#fff'; g.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export async function baueSzene(behaelter) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.92; renderer.localClippingEnabled = true;
  behaelter.append(renderer.domElement);
  const szene = new THREE.Scene();
  const kamera = new THREE.PerspectiveCamera(28, 1, 0.08, 160);
  const pm = new THREE.PMREMGenerator(renderer); szene.environment = pm.fromScene(new RoomEnvironment(), 0.05).texture; szene.environmentIntensity = 0.26; pm.dispose();
  // Lichter hängen an der Kamera: So bleibt das Relief aus jedem Blickwinkel lesbar.
  const haupt = new THREE.DirectionalLight('#fff1dc', 2.5); haupt.position.set(-2.6, 3.4, 3);
  const kante = new THREE.DirectionalLight('#8fc9d6', 1.5); kante.position.set(4, 1.2, -4);
  const fuell = new THREE.DirectionalLight('#ffd9bd', 0.45); fuell.position.set(3, -2, 2.5);
  kamera.add(haupt, kante, fuell, haupt.target, kante.target, fuell.target); for (const l of [haupt, kante, fuell]) l.target.position.set(0, 0, -6);
  szene.add(kamera);

  const steuer = new OrbitControls(kamera, renderer.domElement);
  Object.assign(steuer, { enableDamping: true, dampingFactor: 0.09, rotateSpeed: 0.75, zoomSpeed: 0.9, minDistance: 0.5, maxDistance: 70, zoomToCursor: true });

  const netze = new Map(); // id -> [{ mesh, seite }], nur die gerade gültige Fassung
  const alle = new Map(); // id -> [{ mesh, seite, paket }]
  const flaechen = new Map(); // Muskel -> [{ mesh, seite, art: 'u' | 'a' }]
  const schaedel = []; // vereinfachter Schädel für Ansichten ohne den Bereich Kopf und Hals
  const stoffe = new Map();
  const kalotte = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);
  const sagittal = new THREE.Plane(new THREE.Vector3(1, 0, 0), 0);
  const z = { systeme: new Set(), seiten: {}, einzeln: new Set(), verborgen: new Set(), auswahl: null, seite: null, schwebe: null, geist: false, schnitt: 'aus', schnittWert: 0, markiert: new Set(), kontext: new Set(), ua: '', start: null, lernen: false };

  function stoffFuer(s) {
    let m = stoffe.get(s.id); if (m) return m;
    const e = STOFF[s.sys];
    m = new THREE.MeshPhysicalMaterial({ color: FARBE[s.id] ?? s.farbe, roughness: e.roughness, metalness: 0, clearcoat: DUENN.has(s.sys) || s.sys === 'organe' ? 0.25 : 0, clearcoatRoughness: 0.4, side: THREE.DoubleSide });
    if (s.schema) m.color.lerp(new THREE.Color('#ffffff'), 0.12);
    // Feine Farbschwankung über den Ort, damit Flächen nicht wie Plastik wirken.
    m.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOrt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOrt=(modelMatrix*vec4(position,1.)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vOrt;
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float r3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
        .replace('#include <color_fragment>', `#include <color_fragment>
float ko=r3(vOrt*6.)*.55+r3(vOrt*22.)*.3+r3(vOrt*70.)*.15;diffuseColor.rgb*=1.+(ko-.5)*2.*${e.koernung.toFixed(3)};`);
    };
    m.customProgramCacheKey = () => 'k' + e.koernung;
    stoffe.set(s.id, m); return m;
  }

  const wurzel = new THREE.Group(); wurzel.scale.setScalar(MASS); wurzel.position.copy(MITTE).multiplyScalar(-MASS); szene.add(wurzel); wurzel.updateMatrixWorld(true);
  const uaStoff = Object.fromEntries(Object.entries(UA_FARBE).map(([k, f]) => [k, new THREE.MeshStandardMaterial({ color: f, emissive: f, emissiveIntensity: 0.55, roughness: 0.5, side: THREE.DoubleSide, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 })]));
  const schaedelStoff = new THREE.MeshPhysicalMaterial({ color: '#e6d8b8', roughness: 0.62, side: THREE.DoubleSide });
  const spiegel = new THREE.Matrix4().makeScale(-1, 1, 1);
  const ankerSpeicher = new Map();
  const geladen = new Map(); // Paketname -> Promise
  // Netznamen: kennung__seite oder kennung__u__seite bzw. kennung__a__seite für Ursprungs- und Ansatzflächen. Seite s = links gespeichert, rechts gespiegelt.
  async function einbauen(name) {
    const gltf = await ladeDatei(name); const gefunden = [];
    gltf.scene.updateMatrixWorld(true); gltf.scene.traverse((o) => { if (o.isMesh) gefunden.push(o); });
    for (const o of gefunden) {
      let n = o; while (n && !n.name.includes('__')) n = n.parent;
      const t = n.name.split('__'), id = t[0], art = t.length > 2 ? t[1] : null, sd = t.at(-1)[0]; const s = nachId.get(id); if (!s && id !== 'schaedel') continue;
      for (const seite of sd === 's' ? ['l', 'r'] : [sd]) {
        const mesh = new THREE.Mesh(o.geometry, !s ? schaedelStoff : art ? uaStoff[art] : stoffFuer(s)); mesh.applyMatrix4(o.matrixWorld); if (sd === 's' && seite === 'r') mesh.applyMatrix4(spiegel);
        mesh.userData = { id, seite, sys: s?.sys ?? 'knochen' }; mesh.visible = false; wurzel.add(mesh); mesh.updateMatrixWorld(true);
        if (!s) { schaedel.push(mesh); continue; }
        const ziel = art ? flaechen : alle; if (!ziel.has(id)) ziel.set(id, []); ziel.get(id).push({ mesh, seite, art, paket: name });
      }
    }
  }
  // Steht eine Struktur in zwei Paketen, gilt außerhalb von Kopf und Hals die vollständige Fassung.
  function ordne() {
    const ganz = [...aktiv].some((b) => b !== 'kopf-hals');
    for (const [id, l] of alle) { const voll = ganz && l.some((t) => t.paket !== 'kopf'); for (const t of l) t.mesh.visible = false; netze.set(id, l.filter((t) => (l.some((x) => x.paket === 'kopf') ? (t.paket !== 'kopf') === voll : true))); }
    ankerSpeicher.clear(); aktualisiere();
  }
  async function lade(namen) {
    for (const n of namen) { if (!geladen.has(n)) geladen.set(n, einbauen(n)); try { await geladen.get(n); } catch (f) { geladen.delete(n); throw f; } }
    ordne();
  }
  const ring = ringBild();
  for (const f of strukturen.filter((s) => s.pos)) {
    netze.set(f.id, []);
    for (const vz of f.mitte ? [0] : [1, -1]) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: ring, color: f.farbe, depthTest: false, transparent: true, sizeAttenuation: true }));
      sp.scale.setScalar(f.mitte ? 0.075 : 0.05); sp.position.copy(punkt([f.pos[0] * (vz || 1), f.pos[1], f.pos[2]])); sp.renderOrder = 20;
      sp.userData = { id: f.id, seite: vz ? (vz > 0 ? 'l' : 'r') : 'm', sys: f.sys }; szene.add(sp); netze.get(f.id).push({ mesh: sp, seite: sp.userData.seite });
    }
  }

  // Hervorhebung: leuchtende Oberfläche und ein Röntgen-Durchgang, der auch verdeckte Teile zeigt.
  const leucht = new THREE.MeshStandardMaterial({ roughness: 0.35, side: THREE.DoubleSide, emissiveIntensity: 0.5, toneMapped: false });
  const roentgen = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.6, toneMapped: false, depthFunc: THREE.GreaterDepth, depthWrite: false, side: THREE.DoubleSide });
  // Heller Umriss mit fester Breite in Bildpunkten: rückseitige Flächen, entlang der Normalen nach außen geschoben.
  const umriss = new THREE.MeshBasicMaterial({ color: '#fff4d6', side: THREE.BackSide, toneMapped: false });
  const aufloesung = { value: new THREE.Vector2(1, 1) };
  umriss.onBeforeCompile = (sh) => {
    sh.uniforms.uAuf = aufloesung;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform vec2 uAuf;').replace('#include <project_vertex>', '#include <project_vertex>\nvec4 nk=projectionMatrix*modelViewMatrix*vec4(normal,0.);gl_Position.xy+=normalize(nk.xy*uAuf+1e-7)*3.6/uAuf*gl_Position.w;');
  };
  // Zart, wenn Ursprung und Ansatz hinter dem Muskel sichtbar sein sollen.
  const zart = new THREE.MeshStandardMaterial({ roughness: 0.4, transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide, emissiveIntensity: 0.35, toneMapped: false });
  const uaDurch = Object.fromEntries(Object.entries(UA_FARBE).map(([k, f]) => [k, new THREE.MeshBasicMaterial({ color: f, transparent: true, opacity: 0.4, toneMapped: false, depthFunc: THREE.GreaterDepth, depthWrite: false, side: THREE.DoubleSide })]));
  const marke = new THREE.Group(); szene.add(marke);
  let dreck = true, hoerer = [];
  const melde = (art) => { dreck = true; for (const h of hoerer) h(art); };

  const nurKopf = () => aktiv.size === 1 && aktiv.has('kopf-hals');
  // Knochen außerhalb der gewählten Bereiche erscheinen blass als Umgebung.
  const istUmgebung = (s) => s.sys === 'knochen' && !istAktiv(s) && !nurKopf() && !z.start && (z.einzeln.size ? z.kontext.size > 0 : z.systeme.has('knochen'));
  function sichtbar(s, seite) {
    if (z.start) return s.sys === 'knochen';
    if (z.einzeln.size && (z.einzeln.has(s.id) || z.kontext.has(s.id))) return true;
    if (istUmgebung(s)) return true;
    if (z.einzeln.size) return false;
    if (s.id === z.auswahl) return true;
    if (!istAktiv(s) || z.verborgen.has(s.id) || !z.systeme.has(s.sys)) return false;
    const sd = z.seiten[s.sys]; return !sd || seite === 'm' || sd === seite;
  }
  // Beim Halbieren bleibt immer die Hälfte stehen, die von der Kamera abgewandt ist. So ist die Schnittfläche sichtbar.
  function richteSchnitt(sofort) {
    const dx = kamera.position.x - steuer.target.x; const seite = Math.sign(dx) || 1;
    if (sofort || Math.abs(dx) > 0.25 * kamera.position.distanceTo(steuer.target)) sagittal.normal.x = -seite;
    sagittal.constant = -sagittal.normal.x * z.schnittWert + 0.004;
  }
  const startSolide = (s) => z.start.has('allgemein') || s.b.some((b) => z.start.has(b));
  function aktualisiere() {
    const geist = z.geist && (z.auswahl || z.markiert.size);
    const ebenen = z.schnitt === 'kalotte' ? [kalotte] : z.schnitt === 'sagittal' ? [sagittal] : [];
    kalotte.constant = 0.86 - z.schnittWert; richteSchnitt(true);
    for (const s of strukturen) {
      const teile = netze.get(s.id) ?? [];
      const hervor = s.id === z.auswahl || z.markiert.has(s.id);
      if (!s.pos) {
        const m = stoffe.get(s.id); if (!m) continue;
        const grund = DURCHSICHTIG[s.id] ?? 1; const blass = z.einzeln.size && z.kontext.has(s.id) && !z.einzeln.has(s.id) && !hervor; const op = z.start ? (startSolide(s) ? 1 : 0.13) : istUmgebung(s) && !hervor ? 0.075 : (geist && !hervor) || blass ? 0.09 : z.lernen && !hervor && s.sys !== 'knochen' ? Math.min(grund, 0.34) : grund;
        m.opacity = op; m.transparent = op < 1; m.depthWrite = op >= 0.3;
        // Leitungsbahnen bleiben ganz, geschnitten werden nur flächige Strukturen.
        const eb = DUENN.has(s.sys) || (z.schnitt === 'kalotte' && !['knochen', 'muskeln', 'gehirn'].includes(s.sys)) ? [] : ebenen;
        if ((m.clippingPlanes?.length ?? 0) !== eb.length || m.clippingPlanes?.[0] !== eb[0]) { m.clippingPlanes = eb.length ? eb : null; m.needsUpdate = true; }
      }
      for (const t of teile) {
        t.mesh.visible = sichtbar(s, t.seite);
        if (t.mesh.isSprite) { t.mesh.material.opacity = geist && !hervor ? 0.25 : 1; t.mesh.scale.setScalar((s.mitte ? 0.075 : 0.05) * (hervor ? 1.8 : 1)); }
      }
    }
    if (schaedel.length) { const an = z.start && ['kopf-hals', 'allgemein'].some((b) => z.start.has(b)); const da = z.start ? true : !aktiv.has('kopf-hals') && (z.einzeln.size ? z.kontext.size > 0 : z.systeme.has('knochen')); for (const m of schaedel) m.visible = da; schaedelStoff.opacity = an ? 1 : z.start ? 0.13 : 0.075; schaedelStoff.transparent = !an; schaedelStoff.depthWrite = Boolean(an); }
    const hatUa = (id) => z.ua && flaechen.has(id) && (id === z.auswahl || z.markiert.has(id));
    for (const [id, l] of flaechen) for (const t of l) t.mesh.visible = Boolean(hatUa(id) && z.ua.includes(t.art) && netze.get(id)?.some((x) => x.mesh.visible && x.seite === t.seite));
    marke.clear();
    const hin = [...(z.auswahl ? [z.auswahl] : []), ...z.markiert];
    for (const id of hin) for (const t of netze.get(id) ?? []) {
      if (t.mesh.isSprite || !t.mesh.visible) continue; if (hatUa(id)) t.mesh.visible = false;
      const f = new THREE.Color(HELL[nachId.get(id).sys] ?? nachId.get(id).farbe);
      leucht.color.copy(f); leucht.emissive.copy(f); roentgen.color.copy(f); zart.color.set('#e3c4b4'); zart.emissive.set('#7a4a3c');
      for (const m of hatUa(id) ? [zart] : [leucht, roentgen, umriss]) {
        const k = new THREE.Mesh(t.mesh.geometry, m); k.matrixAutoUpdate = false; k.matrixWorldAutoUpdate = false; k.matrix.copy(t.mesh.matrixWorld); k.matrixWorld.copy(t.mesh.matrixWorld); k.renderOrder = m.transparent ? 11 : 10;
        if (!m.transparent) { m.polygonOffset = true; m.polygonOffsetFactor = -1; m.polygonOffsetUnits = -2; }
        marke.add(k);
      }
    }
    for (const l of flaechen.values()) for (const t of l) if (t.mesh.visible) { const k = new THREE.Mesh(t.mesh.geometry, uaDurch[t.art]); k.matrixAutoUpdate = false; k.matrixWorldAutoUpdate = false; k.matrix.copy(t.mesh.matrixWorld); k.matrixWorld.copy(t.mesh.matrixWorld); k.renderOrder = 12; marke.add(k); }
    dreck = true;
  }

  // Kamerafahrt
  let fahrt = null;
  const kiste = new THREE.Box3(), ecke = new THREE.Vector3();
  function kisteVon(ids, seite) {
    kiste.makeEmpty();
    for (const id of ids) for (const t of netze.get(id) ?? []) if (!seite || t.seite === 'm' || t.seite === seite) kiste.expandByObject(t.mesh);
    if (nurKopf() && kiste.max.y > -1.1) kiste.min.y = Math.max(kiste.min.y, -1.45); // Ausläufer in den Brustraum nicht mitrahmen
    return kiste;
  }
  function fahreZu(ziel, richtung, abstand, sofort) {
    const von = { ziel: steuer.target.clone(), pos: kamera.position.clone() };
    const nach = { ziel: ziel.clone(), pos: ziel.clone().addScaledVector(richtung.clone().normalize(), abstand) };
    if (sofort || ruhig()) { steuer.target.copy(nach.ziel); kamera.position.copy(nach.pos); steuer.update(); fahrt = null; dreck = true; return; }
    fahrt = { von, nach, t0: performance.now(), d: 850 };
  }
  // rand: Bereich in px, den Bedienfelder verdecken. Das Bild rückt in die freie Fläche.
  let rand = { l: 0, r: 0, o: 0, u: 0 };
  function setzeRand(r) { rand = r; groesse(); }
  function abstandFuer(radius) {
    const b = behaelter.clientWidth, h = behaelter.clientHeight; const frei = Math.min((b - rand.l - rand.r) / h, (h - rand.o - rand.u) / h, 1.1);
    return radius / Math.sin(THREE.MathUtils.degToRad(kamera.fov / 2)) / Math.max(0.6, frei);
  }
  // Rahmt die gewählten Bereiche ein. Höhe und Breite zählen getrennt, weil Arm und Bein schmal und hoch sind.
  function ganz(name, sofort, wahl = z.start ? ['allgemein'] : [...aktiv]) {
    const k = wahl.map((b) => bereichNachId.get(b).kasten ?? [0.13, 1.36, 1.71]); const x = Math.max(...k.map((q) => q[0])), u = Math.min(...k.map((q) => q[1])), o = Math.max(...k.map((q) => q[2]));
    const b = behaelter.clientWidth, h = behaelter.clientHeight, tan = Math.tan(THREE.MathUtils.degToRad(kamera.fov / 2)); const fh = Math.max(0.4, (h - rand.o - rand.u) / h), fb = Math.max(0.3, (b - rand.l - rand.r) / h);
    const oben = name === 'oben' || name === 'unten'; const hoch = (oben ? 0.36 : o - u) * MASS * 0.54, breit = (['links', 'rechts'].includes(name) ? 0.2 : x) * MASS * 1.06;
    fahreZu(new THREE.Vector3(0, ((u + o) / 2 - MITTE.y) * MASS, 0), new THREE.Vector3(...blicke[name]), Math.max(hoch / tan / fh, breit / tan / fb), sofort);
  }
  // Mitte der Knochen auf gleicher Höhe und Seite. Daran erkennt man, ob etwas vorn, hinten, innen oder außen liegt.
  function achse(p) {
    const m = new THREE.Vector3(); let n = 0; const k = new THREE.Box3();
    for (const s of strukturen) if (s.sys === 'knochen') for (const t of netze.get(s.id) ?? []) { k.setFromObject(t.mesh); if (k.min.y - 0.1 > p.y || k.max.y + 0.1 < p.y) continue; const c = k.getCenter(new THREE.Vector3()); if (Math.abs(c.x - p.x) < 0.9) { m.add(c); n++; } }
    return n ? m.divideScalar(n) : new THREE.Vector3(0, p.y, 0);
  }
  function blick(name, sofort) {
    const nur = z.einzeln.size && z.schnitt !== 'kalotte' ? [...z.einzeln] : null;
    if (!nur && !nurKopf()) return ganz(name, sofort);
    if (nur) { const k = kisteVon(nur); const r = k.getBoundingSphere(new THREE.Sphere()); return fahreZu(r.center, new THREE.Vector3(...blicke[name]), abstandFuer(Math.max(0.25, r.radius)), sofort); }
    const basis = name === 'unten' || name === 'oben';
    fahreZu(basis ? new THREE.Vector3(0, 0.3, 0) : new THREE.Vector3(0, 0.02, -0.04), new THREE.Vector3(...blicke[name]), abstandFuer(basis ? 1.05 : 1.62), sofort);
  }
  function rahme(ids, seite, richtung) {
    const k = kisteVon(ids, seite); if (k.isEmpty()) return;
    const kugel = k.getBoundingSphere(new THREE.Sphere());
    let r = richtung && blicke[richtung] ? new THREE.Vector3(...blicke[richtung]) : null;
    if (!r) { // von der Seite schauen, auf der die Struktur liegt
      r = kamera.position.clone().sub(steuer.target).normalize();
      const aussen = kugel.center.clone(); if (nurKopf()) aussen.y *= 0.4; else { aussen.sub(achse(kugel.center)); aussen.y = 0; aussen.x *= 0.7; if (aussen.length() <= 0.12) aussen.set(0, 0, 0.3); }
      if (aussen.length() > 0.12) { aussen.normalize(); if (r.dot(aussen) < 0.35) r = aussen.lerp(new THREE.Vector3(Math.sign(aussen.x) * 0.5, 0.05, 0.6), 0.35).normalize(); }
    }
    fahreZu(kugel.center.clone(), r, Math.min(abstandFuer(nurKopf() ? 1.7 : 6), abstandFuer(Math.max(nachId.get(ids[0]).pos || nachId.get(ids[0]).b[0] !== 'kopf-hals' ? 0.85 : 0.42, kugel.radius * 1.55, z.lernen && !nurKopf() ? Math.min(1.5, kugel.radius * 2.6) : 0))));
  }

  // Auswahl per Zeiger. Rund um den Zeiger wird nach dünnen Leitungsbahnen gesucht, damit sie leicht zu treffen sind.
  const strahl = new THREE.Raycaster(); const ndc = new THREE.Vector2();
  const geschnitten = (t) => { const e = t.object.material.clippingPlanes; return e?.some((p) => p.distanceToPoint(t.point) < 0); };
  function schiesse(x, y) {
    const r = renderer.domElement.getBoundingClientRect(); ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1); strahl.setFromCamera(ndc, kamera);
    const liste = []; for (const l of netze.values()) for (const t of l) if (t.mesh.visible && (z.start || t.mesh.material.opacity > 0.3)) liste.push(t.mesh); if (z.start) liste.push(...schaedel);
    return strahl.intersectObjects(liste, false).find((t) => t.object.isSprite || !geschnitten(t));
  }
  function triff(x, y, radius = 0) {
    const mitte = schiesse(x, y); if (!radius || (mitte && (mitte.object.isSprite || DUENN.has(mitte.object.userData.sys)))) return mitte?.object.userData ?? null;
    for (const r of [radius * 0.5, radius]) for (let i = 0; i < 6; i++) {
      const t = schiesse(x + Math.cos(i * 1.047) * r, y + Math.sin(i * 1.047) * r);
      if (t && (t.object.isSprite || DUENN.has(t.object.userData.sys)) && (!mitte || t.distance < mitte.distance + 0.12)) return t.object.userData;
    }
    return mitte?.object.userData ?? null;
  }

  // Ankerpunkt für die Beschriftung: Oberflächenpunkt nahe der Mitte der sichtbaren Seite.
  const v = new THREE.Vector3();
  function anker(id, seite) {
    const teile = (netze.get(id) ?? []).filter((t) => t.mesh.visible || (z.ua && sichtbar(nachId.get(id), t.seite))); if (!teile.length) return null;
    const t = teile.find((x) => x.seite === seite) ?? teile.reduce((a, b) => (kiste.setFromObject(a.mesh).distanceToPoint(kamera.position) <= new THREE.Box3().setFromObject(b.mesh).distanceToPoint(kamera.position) ? a : b));
    if (t.mesh.isSprite) return t.mesh.position.clone();
    const schl = id + t.seite; if (ankerSpeicher.has(schl)) return ankerSpeicher.get(schl).clone();
    const m = kiste.setFromObject(t.mesh).getCenter(new THREE.Vector3()); const p = t.mesh.geometry.attributes.position; const best = new THREE.Vector3(); let d = Infinity;
    for (let i = 0; i < p.count; i += Math.max(1, Math.floor(p.count / 1500))) { v.fromBufferAttribute(p, i).applyMatrix4(t.mesh.matrixWorld); const q = v.distanceToSquared(m); if (q < d) { d = q; best.copy(v); } }
    ankerSpeicher.set(schl, best.clone()); return best;
  }
  function aufBild(p) { v.copy(p).project(kamera); return { x: (v.x * 0.5 + 0.5) * behaelter.clientWidth, y: (-v.y * 0.5 + 0.5) * behaelter.clientHeight, vorn: v.z < 1 }; }

  function groesse() {
    const b = behaelter.clientWidth || 1, h = behaelter.clientHeight || 1; renderer.setSize(b, h, false); aufloesung.value.set(b, h); kamera.aspect = b / h;
    kamera.setViewOffset(b, h, (rand.r - rand.l) / 2, (rand.u - rand.o) / 2, b, h); kamera.updateProjectionMatrix(); dreck = true;
  }
  new ResizeObserver(groesse).observe(behaelter);
  steuer.addEventListener('change', () => { dreck = true; }); steuer.addEventListener('start', () => { fahrt = null; });
  let laeuft = true; const nachBild = [];
  function schleife(t) {
    requestAnimationFrame(schleife); if (!laeuft || !behaelter.clientWidth) return;
    if (fahrt) {
      const k = Math.min(1, (t - fahrt.t0) / fahrt.d), e = k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2;
      steuer.target.lerpVectors(fahrt.von.ziel, fahrt.nach.ziel, Math.max(0, e));
      // Richtung und Abstand getrennt überblenden, damit die Kamera nicht durch den Kopf fährt.
      const a = fahrt.von.pos.clone().sub(fahrt.von.ziel), b = fahrt.nach.pos.clone().sub(fahrt.nach.ziel); const la = a.length(), lb = b.length();
      const drehung = new THREE.Quaternion().slerp(new THREE.Quaternion().setFromUnitVectors(a.clone().normalize(), b.clone().normalize()), Math.max(0, e));
      kamera.position.copy(steuer.target).add(a.normalize().applyQuaternion(drehung).multiplyScalar(la + (lb - la) * Math.max(0, e)));
      if (k >= 1) fahrt = null; dreck = true;
    }
    steuer.update(); if (!dreck) return; dreck = false; richteSchnitt(); renderer.render(szene, kamera); for (const f of nachBild) f();
  }
  kamera.position.set(3.6, 0.6, 4.6); steuer.update(); groesse();
  // Alle Shader vorab übersetzen, damit das erste Einblenden nicht ruckelt.
  aktualisiere(); requestAnimationFrame(schleife);

  // Dreht um den Mittelpunkt (Tastatur) bzw. ändert den Abstand.
  function drehe(dx, dy, zoom = 1) {
    const a = kamera.position.clone().sub(steuer.target); const k = new THREE.Spherical().setFromVector3(a);
    k.theta -= dx; k.phi = Math.min(Math.PI - 0.02, Math.max(0.02, k.phi - dy)); k.radius = Math.min(steuer.maxDistance, Math.max(steuer.minDistance, k.radius * zoom));
    fahrt = null; kamera.position.copy(steuer.target).add(a.setFromSpherical(k)); steuer.update(); dreck = true;
  }
  // Kleines Standbild einer Strukturgruppe für die Themenübersicht.
  function bild(ids, richtung, schnitt, b = 640, h = 400) {
    const alt = { ...z }, altRand = rand, pos = kamera.position.clone(), ziel = steuer.target.clone(), pr = renderer.getPixelRatio();
    Object.assign(z, { einzeln: new Set(ids), kontext: new Set(), start: null, ua: '', auswahl: null, markiert: new Set(), geist: false, schnitt: schnitt ?? 'aus', schnittWert: 0 }); aktualisiere(); marke.visible = false;
    if (kisteVon(ids).isEmpty()) { Object.assign(z, alt); marke.visible = true; aktualisiere(); return null; }
    const kiste = kisteVon(ids), k = kiste.getBoundingSphere(new THREE.Sphere()), r = new THREE.Vector3(...blicke[richtung]).normalize();
    renderer.setPixelRatio(1); renderer.setSize(b, h, false); kamera.clearViewOffset(); kamera.aspect = b / h; kamera.updateProjectionMatrix();
    // Die Kugel passt für runde Motive. Hohe Motive wie die Wirbelsäule brauchen mehr Abstand, damit oben und unten nichts abgeschnitten wird.
    const halb = kiste.getSize(new THREE.Vector3()).multiplyScalar(0.5), hoehe = halb.y * Math.hypot(r.x, r.z), winkel = THREE.MathUtils.degToRad(kamera.fov / 2);
    kamera.position.copy(k.center).addScaledVector(r, Math.max((k.radius * 0.84) / Math.sin(winkel), (hoehe * 1.09) / Math.tan(winkel))); kamera.lookAt(k.center); steuer.target.copy(k.center); richteSchnitt(true);
    renderer.render(szene, kamera); const url = renderer.domElement.toDataURL('image/webp', 0.86);
    Object.assign(z, alt); rand = altRand; marke.visible = true; kamera.position.copy(pos); steuer.target.copy(ziel); renderer.setPixelRatio(pr); groesse(); steuer.update(); aktualisiere(); return url;
  }

  // Simulierte Durchleuchtung: Jede durchstrahlte Knochenrinde schwächt den Strahl, umso stärker, je flacher sie getroffen wird. Dazu kommt die Dicke des Knochens.
  const strahlung = new THREE.ShaderMaterial({
    side: THREE.DoubleSide, transparent: true, depthTest: false, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
    vertexShader: 'varying vec3 vN,vP;void main(){vN=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*p;}',
    fragmentShader: 'varying vec3 vN,vP;void main(){float c=abs(dot(normalize(vN),normalize(-vP)));float v=gl_FrontFacing?1.:-1.;gl_FragColor=vec4(.016/max(c,.09),v*vP.z,0.,1.);}',
  });
  const film = new THREE.ShaderMaterial({
    uniforms: { t: { value: null } }, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: 'varying vec2 u;uniform sampler2D t;void main(){vec2 d=texture2D(t,u).rg;float w=1.-exp(-(d.r*4.8+clamp(d.g,0.,1.2)*1.9));float r=length(u-.5);float g=pow(w,.86)*.95+.035-.03*r;gl_FragColor=vec4(vec3(g)*vec3(.965,.985,1.),1.);}',
  });
  // fenster = Ausschnitt in mm im Modellraum [x von, x bis, z von, z bis], in der Seitenansicht y statt x, sonst passt sich das Bild den Knochen an.
  function roentgenBild(ids, richtung, seite, fenster) {
    const k = kisteVon(ids, seite).clone(); if (k.isEmpty()) return null; const v = new THREE.Vector3();
    const quer = ['links', 'rechts'].includes(richtung), oben = ['oben', 'unten'].includes(richtung);
    if (fenster) { const [a, c, u, o] = fenster, p = punkt(quer ? [0, a, u] : [a, 0, u]), q = punkt(quer ? [0, c, o] : [c, 0, o]), ax = quer ? 'z' : 'x'; k.min[ax] = Math.min(p[ax], q[ax]); k.max[ax] = Math.max(p[ax], q[ax]); k.min.y = p.y; k.max.y = q.y; }
    const m = k.getCenter(new THREE.Vector3()), g = k.getSize(new THREE.Vector3()), r = new THREE.Vector3(...blicke[richtung]).normalize(), breit = quer ? g.z : g.x, hoch = oben ? g.z : g.y, rand2 = fenster ? 1 : 1.08;
    const form = THREE.MathUtils.clamp(breit / hoch, 0.55, 1.35), h = form > 1 ? Math.round(1000 / form) : 1000, b = Math.round(h * form), hb = Math.max(breit / form, hoch) * 0.5 * rand2;
    const ziel = new THREE.WebGLRenderTarget(b, h, { type: THREE.HalfFloatType, depthBuffer: false }); const buehne2 = new THREE.Scene(); const dabei = (t) => !seite || t.seite === 'm' || t.seite === seite;
    for (const id of ids) for (const t of netze.get(id) ?? []) if (dabei(t)) { const n = new THREE.Mesh(t.mesh.geometry, strahlung); n.matrixAutoUpdate = false; n.matrix.copy(t.mesh.matrixWorld); n.matrixWorldNeedsUpdate = true; buehne2.add(n); }
    const cam = new THREE.OrthographicCamera(-hb * form, hb * form, hb, -hb, 0.1, 80); cam.position.copy(m).addScaledVector(r, 30); cam.lookAt(m); cam.updateMatrixWorld();
    renderer.setRenderTarget(ziel); renderer.setClearColor('#000', 0); renderer.clear(); renderer.render(buehne2, cam); renderer.setRenderTarget(null);
    const pr = renderer.getPixelRatio(); renderer.setPixelRatio(1); renderer.setSize(b, h, false); film.uniforms.t.value = ziel.texture; const flaeche = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), film); flaeche.frustumCulled = false; const s2 = new THREE.Scene(); s2.add(flaeche); renderer.render(s2, cam);
    const url = renderer.domElement.toDataURL('image/webp', 0.88);
    // Marke auf dem Knochenpunkt, der der Mitte des sichtbaren Teils am nächsten liegt.
    const marken = ids.map((id) => {
      const pkt = []; for (const t of netze.get(id) ?? []) if (t.seite === 'm' || t.seite === (seite ?? 'l')) { const a = t.mesh.geometry.attributes.position; for (let i = 0; i < a.count; i += 3) { v.fromBufferAttribute(a, i).applyMatrix4(t.mesh.matrixWorld).project(cam); if (Math.abs(v.x) < 0.92 && Math.abs(v.y) < 0.94) pkt.push([v.x * 0.5 + 0.5, 0.5 - v.y * 0.5]); } }
      if (!pkt.length) return null; const x = pkt.reduce((n, q) => n + q[0], 0) / pkt.length, y = pkt.reduce((n, q) => n + q[1], 0) / pkt.length; const n = pkt.reduce((c, q) => (Math.hypot(q[0] - x, q[1] - y) < Math.hypot(c[0] - x, c[1] - y) ? q : c)); return { id, x: n[0], y: n[1] };
    }).filter(Boolean);
    ziel.dispose(); flaeche.geometry.dispose(); renderer.setPixelRatio(pr); groesse(); return { url, marken, form };
  }

  return {
    lade, ordne, ganz, roentgenBild, hatFlaechen: (id) => flaechen.has(id),
    drehe, bild,
    z, kamera, steuer, renderer, netze, aktualisiere, blick, rahme, triff, anker, aufBild, setzeRand, nachBild,
    beiAenderung: (f) => hoerer.push(f), melde, male: () => { dreck = true; }, pause: (p) => { laeuft = !p; dreck = true; },
    // Setzt mehrere Eigenschaften auf einmal und zeichnet neu.
    setze(neu) { Object.assign(z, neu); aktualisiere(); melde('zustand'); },
  };
}
export { systeme, systemNachId };
