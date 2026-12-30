import { F, T, L, fig, pfeil, bogen, kreis, pfad, figur, FIGUR } from './hilfe.js';

const ebenen = () => {
  const fl = (d, f) => pfad(d, f, f, 1.5, 'fill-opacity=".26"');
  return fig('Körperebenen und Richtungen', 900, 560, `
  ${fl('M330 60L330 520L250 560L250 110Z', '#4aa3ff')}${fl('M170 90L490 90L490 530L170 530Z', '#79b86a')}
  ${figur(330, 78, 1.02, '#e2c4a6')}
  ${fl('M330 60L410 20L410 470L330 520Z', '#4aa3ff')}${fl('M150 330L430 330L510 285L230 285Z', '#e6b566')}
  ${L(392, 60, 540, 66, 'Sagittalebene', 'teilt in rechts und links. In der Körpermitte: Medianebene')}
  ${L(484, 150, 540, 152, 'Frontalebene', 'teilt in vorn (ventral) und hinten (dorsal)')}
  ${L(500, 292, 540, 262, 'Transversalebene', 'teilt in oben (kranial) und unten (kaudal)')}
  <g>${pfeil(620, 440, 620, 372, F.akzent)}${pfeil(620, 440, 620, 508, F.akzent)}${pfeil(620, 440, 556, 440, F.akzent)}${pfeil(620, 440, 684, 440, F.akzent)}</g>
  ${T(620, 360, 'kranial', 'la', 'middle')}${T(620, 530, 'kaudal', 'la', 'middle')}${T(692, 446, 'lateral')}${T(548, 446, 'medial', 'la', 'end')}
  ${T(760, 380, 'An Arm und Bein', 'kl')}${T(760, 404, 'proximal')}${T(760, 422, 'zum Rumpf hin', 'kl')}${T(760, 450, 'distal')}${T(760, 468, 'vom Rumpf weg', 'kl')}`,
  'Die drei Hauptebenen. „Frontal“ und „koronar“ meinen dieselbe Ebene.');
};

const spindel = (x, y, b, h, n = 7) => { let s = pfad(`M${x} ${y}C${x - b} ${y + h * 0.3} ${x - b} ${y + h * 0.7} ${x} ${y + h}C${x + b} ${y + h * 0.7} ${x + b} ${y + h * 0.3} ${x} ${y}Z`, F.muskel); for (let i = 0; i < n; i++) { const q = (i / (n - 1) - 0.5) * 2 * b * 0.86; s += pfad(`M${x} ${y + 3}C${x + q} ${y + h * 0.3} ${x + q} ${y + h * 0.7} ${x} ${y + h - 3}`, 'none', F.muskelHell, 1.1, 'opacity=".75"'); } return s; };
const sehne = (x, y1, y2, w = 7) => pfad(`M${x} ${y1}V${y2}`, 'none', '#efe8d6', w, 'stroke-linecap="round"');
const formen = () => {
  const o = 70, u = 330, name = (x, la, de) => T(x, 372, la, 'la', 'middle') + T(x, 392, de, 'kl', 'middle');
  const fieder = (x, seiten, h1, h2, b, schritt = 11) => { let s = ''; for (const v of seiten) { s += pfad(`M${x} ${h1}L${x + v * b} ${h1 - 18}L${x + v * b} ${h2 - 34}L${x} ${h2}Z`, F.muskel); for (let y = h1 + 4; y < h2; y += schritt) s += pfad(`M${x} ${y}L${x + v * b} ${Math.max(h1 - 18, y - 34)}`, 'none', F.muskelHell, 1.2, 'opacity=".8"'); } return s; };
  return fig('Muskelformen', 960, 420, `
  ${sehne(75, 40, 80)}${spindel(75, o, 40, 210)}${sehne(75, 272, u)}${name(75, 'M. fusiformis', 'spindelförmig')}
  ${sehne(210, 95, u)}${pfad('M252 60V262', 'none', '#efe8d6', 7, 'stroke-linecap="round"')}${fieder(212, [1], 104, 290, 38)}${name(225, 'M. unipennatus', 'einfach gefiedert')}
  ${pfad('M340 66V262M420 66V262', 'none', '#efe8d6', 6, 'stroke-linecap="round"')}${fieder(380, [1, -1], 106, 296, 38)}${sehne(380, 110, u)}${name(380, 'M. bipennatus', 'doppelt gefiedert')}
  ${fieder(520, [1, -1], 106, 280, 27)}${fieder(576, [1, -1], 106, 280, 27)}${pfad('M520 110V286L548 318L576 286V110', 'none', '#efe8d6', 6, 'stroke-linejoin="round"')}${sehne(548, 312, u)}${name(548, 'M. multipennatus', 'mehrfach gefiedert')}
  ${sehne(690, 40, 72, 6)}${sehne(738, 40, 72, 6)}${pfad('M690 66C664 130 678 214 714 272C750 214 764 130 738 66C730 110 722 130 714 146C706 130 698 110 690 66Z', F.muskel)}${[-1, 1].map((v) => [8, 16, 24].map((q) => pfad(`M${714 + v * 24} 72C${714 + v * (24 + q * 0.7)} 140 ${714 + v * q} 210 714 266`, 'none', F.muskelHell, 1.1, 'opacity=".8"')).join('')).join('')}${sehne(714, 268, u)}${name(714, 'M. biceps', 'zweiköpfig')}
  ${sehne(868, 40, 62)}${pfad('M838 60H898C906 140 902 230 890 286H846C834 230 830 140 838 60Z', F.muskel)}${[846, 857, 868, 879, 890].map((x) => pfad(`M${x} 64V282`, 'none', F.muskelHell, 1.1, 'opacity=".8"')).join('')}${[115, 172, 230].map((y) => pfad(`M834 ${y}q8 7 17 0t17 0t17 0t17 0`, 'none', '#efe8d6', 6)).join('')}${sehne(868, 288, u)}${name(868, 'Intersectiones', 'mit Schaltsehnen')}`,
  'Rot: Muskelfasern, hell: Sehnen. Je stärker gefiedert ein Muskel ist, desto mehr Fasern finden Platz.');
};

const querschnitt = () => {
  let f = ''; for (let i = 0; i < 9; i++) f += pfad(`M${150 + i * 12} 74V306`, 'none', F.muskelHell, 1.2, 'opacity=".8"');
  let g = ''; for (let y = 120; y < 320; y += 13) g += pfad(`M560 ${y}L490 ${y - 60}M560 ${y}L630 ${y - 60}`, 'none', F.muskelHell, 1.2, 'opacity=".8"');
  return fig('Anatomischer und physiologischer Querschnitt', 900, 420, `
  ${sehne(200, 34, 70, 12)}${pfad('M142 70H258V310H142Z', F.muskel)}${f}${sehne(200, 312, 370, 12)}
  ${pfad('M122 196H278', 'none', '#4aa3ff', 5)}${pfad('M122 184H278', 'none', '#86e08f', 5)}
  ${T(200, 402, 'parallelfaserig', 'la', 'middle')}
  ${pfad('M484 52V290M636 52V290', 'none', '#efe8d6', 9, 'stroke-linecap="round"')}${pfad('M560 122L490 56V262L560 326L630 262V56Z', F.muskel)}${g}${sehne(560, 124, 372, 11)}
  ${pfad('M466 190H654', 'none', '#4aa3ff', 5)}${pfad('M552 134L486 212L486 212M568 134L634 212', 'none', '#86e08f', 5)}${pfad('M552 212L500 274M568 212L620 274', 'none', '#86e08f', 5, 'stroke-dasharray="7 5"')}
  ${T(560, 402, 'gefiedert', 'la', 'middle')}
  ${pfad('M700 120H736', 'none', '#4aa3ff', 5)}${T(748, 125, 'anatomisch')}${T(748, 144, 'quer zum Muskel', 'kl')}
  ${pfad('M700 190H736', 'none', '#86e08f', 5)}${T(748, 195, 'physiologisch')}${T(748, 214, 'quer zu allen Fasern', 'kl')}
  ${T(700, 268, 'Kraft ∼ physiologischer', 'kl')}${T(700, 286, 'Querschnitt', 'kl')}`,
  'Links sind beide Querschnitte gleich groß. Rechts erfasst der anatomische Querschnitt nur einen Teil der Fasern.');
};

const drehmoment = () => fig('Drehmoment am Ellenbogengelenk', 900, 430, `
  ${pfad('M196 40C186 120 190 220 200 296C206 322 246 322 250 296C250 220 246 120 240 40Z', F.knochen)}${kreis(226, 318, 27, F.knochen)}
  ${pfad('M210 336C300 352 480 356 640 350C652 348 652 330 640 328C480 322 330 316 246 306Z', F.knochenTief)}
  ${pfad('M250 46C300 100 330 180 322 250L318 324L308 324C306 250 280 150 240 70Z', F.muskel)}${pfad('M314 262L314 330', 'none', '#efe8d6', 9)}
  ${kreis(226, 318, 6, '#0b1618')}${pfad('M314 60V392', 'none', '#ffd48a', 2, 'stroke-dasharray="8 6"')}${pfad('M226 318H314', 'none', '#86e08f', 5)}
  ${pfeil(314, 300, 314, 196, F.akzent, 5)}${pfeil(622, 352, 622, 412, '#e5443b', 5)}
  ${T(330, 214, 'F Muskelkraft')}${T(270, 308, 'h', 'la', 'middle')}${T(636, 402, 'Last')}
  ${L(226, 318, 96, 330, 'Drehachse')}${L(314, 80, 420, 86, 'Wirkungslinie der Kraft')}
  ${T(700, 120, 'M = F · h')}${T(700, 144, 'h = virtueller Hebelarm,', 'kl')}${T(700, 162, 'senkrecht zur Wirkungslinie', 'kl')}`,
  'Drehmoment eines Beugers am Ellenbogen. Bei rechtwinkliger Beugung ist der virtuelle Hebelarm des M. biceps brachii am größten.');

const roehre = () => {
  let sp = ''; for (let i = 0; i < 46; i++) { const x = 92 + ((i * 37) % 128), y = 62 + ((i * 53) % 92); sp += `<path d="M${x} ${y}l${8 - (i % 5) * 4} ${10}" stroke="#b7a57b" stroke-width="2"/>`; if (i < 38) sp += `<path d="M${100 + ((i * 41) % 112)} ${388 + ((i * 29) % 66)}l${7 - (i % 4) * 4} ${9}" stroke="#b7a57b" stroke-width="2"/>`; }
  return fig('Bau eines Röhrenknochens', 900, 520, `
  ${pfad('M80 118C64 66 110 34 156 46C204 34 250 66 234 118C228 156 200 176 196 214V330C200 368 226 378 236 410C246 462 206 484 156 474C108 484 66 462 78 410C88 378 114 368 118 330V214C114 176 86 156 80 118Z', F.knochen)}
  ${sp}${pfad('M134 212C140 190 174 190 180 212V336C174 358 140 358 134 336Z', '#e3b64f')}
  ${pfad('M78 112C62 62 110 30 156 42C204 30 252 62 236 112', 'none', F.knorpel, 11, 'stroke-linecap="round"')}${pfad('M80 422C74 468 112 486 156 477C202 486 240 468 234 422', 'none', F.knorpel, 11, 'stroke-linecap="round"')}
  ${pfad('M88 142Q156 162 226 142', 'none', '#6fa3a4', 5)}${pfad('M92 382Q156 364 222 382', 'none', '#6fa3a4', 5)}
  ${pfad('M112 208V336', 'none', '#e59a8c', 3.5)}${pfad('M202 208V336', 'none', '#e59a8c', 3.5)}${pfad('M262 262C230 256 214 268 200 276S176 284 164 270', 'none', F.arterie, 4)}
  ${L(212, 66, 330, 60, 'Hyaliner Gelenkknorpel')}${L(196, 104, 330, 104, 'Substantia spongiosa', 'Bälkchen entlang der Spannungslinien')}${L(222, 143, 330, 158, 'Epiphysenfuge, später Linea epiphysialis')}
  ${L(189, 220, 330, 212, 'Substantia compacta', 'dickes Rohr der Diaphyse')}${L(256, 261, 330, 270, 'A. nutricia', 'durch das Foramen nutricium')}${L(166, 306, 330, 322, 'Cavitas medullaris', 'Markhöhle mit Fettmark')}${L(202, 332, 330, 372, 'Periost', 'fehlt auf den Gelenkflächen')}
  ${[['Epiphyse', 44, 140], ['Metaphyse', 146, 206], ['Diaphyse', 212, 336], ['Metaphyse', 342, 378], ['Epiphyse', 384, 480]].map(([n, a, b]) => pfad(`M690 ${a}h10V${b}h-10`, 'none', F.akzent, 1.8) + T(714, (a + b) / 2 + 5, n)).join('')}`,
  'Längsschnitt, schematisch. Die Epiphysenfuge ist nur im Wachstum offen.');
};

const zuggurt = () => {
  const saeule = (x, gurt) => { const g = gurt; return `${pfad(`M${x} 120V380H${x + 60}V120Z`, F.knochen)}${pfad(`M${x} 120H${x + 130}V96H${x - 10}V120Z`, F.knochenTief)}${pfeil(x + 118, 40, x + 118, 92, F.akzent, 5)}
  ${g ? pfad(`M${x - 14} 108V372`, 'none', '#c96b5d', 9) + pfad(`M${x - 14} 108H${x + 2}M${x - 14} 372H${x + 2}`, 'none', '#c96b5d', 6) : ''}
  ${pfad(g ? `M${x} 262H${x + 60}V310H${x}Z` : `M${x} 262L${x + 60} 262L${x + 60} 326L${x + 22} 262L${x} 226Z`, g ? '#4aa3ff' : 'none', 'none', 0, 'fill-opacity=".85"')}
  ${g ? '' : pfad(`M${x + 22} 262H${x + 60}V326Z`, '#4aa3ff') + pfad(`M${x + 22} 262H${x}V224Z`, '#e5443b')}${pfad(`M${x - 6} 262H${x + 66}`, 'none', '#0b1618', 1.6)}`; };
  return fig('Zuggurtung', 900, 440, `${saeule(150, false)}${saeule(480, true)}
  ${T(180, 414, 'ohne Gurt', 'la', 'middle')}${T(510, 414, 'mit Zuggurtung', 'la', 'middle')}
  ${L(156, 240, 120, 210, 'Zug', '', 'end')}${L(204, 290, 262, 296, 'Druck, hohe Spitze')}${L(466, 200, 424, 190, 'Muskel oder Band', '', 'end')}${L(520, 290, 600, 290, 'nur noch gleichmäßiger Druck')}
  ${T(282, 60, 'Last')}${T(612, 60, 'Last')}`,
  'Eine außermittige Last biegt die Säule. Der Gurt auf der Zugseite erzeugt eine Gegenbiegung. Die Zugspannung verschwindet und die Druckspitze sinkt.');
};

const gelenk = () => fig('Bau eines echten Gelenks', 900, 470, `
  ${pfad('M214 20H346V128C346 176 396 184 392 214C380 244 330 250 280 250S180 244 168 214C164 184 214 176 214 128Z', F.knochen)}${pfad('M168 214C180 246 230 254 280 254S380 246 392 214C402 268 340 272 280 272S158 268 168 214Z', F.knorpel)}
  ${pfad('M214 450H346V376C346 340 402 334 396 300C380 318 330 316 280 316S180 318 164 300C158 334 214 340 214 376Z', F.knochen)}${pfad('M164 300C180 318 230 317 280 317S380 318 396 300C394 286 340 296 280 296S166 286 164 300Z', F.knorpel)}
  ${pfad('M166 262C200 280 240 284 280 284S360 280 394 262L398 292C350 290 320 288 280 288S210 290 162 292Z', '#2c5a78')}
  ${pfad('M210 118C150 140 118 210 122 262S160 380 212 392', 'none', '#efe6cf', 11)}${pfad('M350 118C410 140 442 210 438 262S400 380 348 392', 'none', '#efe6cf', 11)}
  ${pfad('M214 132C166 150 132 214 136 262S170 368 214 378', 'none', '#d97f73', 5)}${pfad('M346 132C394 150 428 214 424 262S390 368 346 378', 'none', '#d97f73', 5)}
  ${pfad('M136 250q14 6 16 18t-16 14ZM424 250q-14 6 -16 18t16 14Z', '#d97f73')}${pfad('M456 130C476 210 476 320 452 392', 'none', F.band, 12)}
  ${L(300, 262, 560, 156, 'Gelenkknorpel', 'meist hyalin, ohne Gefäße')}${L(330, 285, 560, 214, 'Cavitas articularis', 'Gelenkspalt mit Synovia')}${L(424, 210, 560, 98, 'Membrana synovialis', 'bildet und resorbiert Synovia')}${L(424, 170, 560, 42, 'Membrana fibrosa', 'äußere Schicht der Gelenkkapsel')}${L(469, 290, 560, 290, 'Ligamentum', 'verstärkt und führt')}${L(300, 420, 560, 372, 'Substantia spongiosa')}${L(222, 226, 560, 430, 'Subchondrale Knochenlamelle')}`,
  'Schematischer Schnitt. Der Gelenkspalt ist zur Verdeutlichung verbreitert, in Wirklichkeit ist er nur ein kapillarer Spalt.');

const typen = () => {
  const n = (x, y, la, de) => T(x, y, la, 'la', 'middle') + T(x, y + 19, de, 'kl', 'middle'); const ax = (x1, y1, x2, y2) => pfad(`M${x1} ${y1}L${x2} ${y2}`, 'none', F.akzent, 2, 'stroke-dasharray="7 5"');
  return fig('Gelenktypen', 960, 600, `
  ${pfad('M96 206C96 164 216 164 216 206V236H96Z', F.knochenTief)}${kreis(156, 146, 46, F.knochen)}${pfad('M142 104L146 44H166L170 104Z', F.knochen)}${ax(80, 146, 232, 146)}${ax(156, 24, 156, 230)}${ax(112, 190, 202, 100)}${n(156, 268, 'Art. sphaeroidea', 'Kugelgelenk, 3 Achsen')}
  ${pfad('M380 200C392 164 568 164 580 200V236H380Z', F.knochenTief)}${`<ellipse cx="480" cy="150" rx="82" ry="38" fill="${F.knochen}"/>`}${pfad('M462 116L466 48H494L498 116Z', F.knochen)}${ax(376, 150, 586, 150)}${ax(434, 200, 526, 100)}${n(480, 268, 'Art. ellipsoidea', 'Eigelenk, 2 Achsen')}
  ${pfad('M716 150C742 200 868 200 894 150L888 236H722Z', F.knochenTief)}${pfad('M744 60H866C862 96 858 112 872 146C842 184 768 184 738 146C752 112 748 96 744 60Z', F.knochen)}${ax(702, 130, 908, 130)}${ax(760, 196, 850, 96)}${n(805, 268, 'Art. sellaris', 'Sattelgelenk, 2 Achsen')}
  ${pfad('M78 482C96 446 216 446 234 482V528H78Z', F.knochenTief)}${pfad('M86 446a22 40 0 0 1 0-80H226a22 40 0 0 1 0 80Z', F.knochen)}${`<ellipse cx="226" cy="406" rx="20" ry="40" fill="${F.knochenTief}"/>`}${pfad('M136 366V322H176V366Z', F.knochen)}${ax(52, 406, 264, 406)}${n(156, 556, 'Ginglymus', 'Scharniergelenk, 1 Achse')}
  ${pfad('M428 356H532V520H428Z', F.knochen)}${pfad('M416 420C440 446 520 446 544 420V450C520 478 440 478 416 450Z', F.band)}${pfad('M544 408H596V464H544Z', F.knochenTief)}${ax(480, 316, 480, 534)}${bogen(480, 344, 44, 200, 340, F.akzent, 2.5)}${n(480, 556, 'Art. trochoidea', 'Radgelenk, 1 Achse')}
  ${pfad('M716 448H894V516H716Z', F.knochenTief)}${pfad('M732 366H878V436H732Z', F.knochen)}${pfeil(770, 400, 712, 400, F.akzent)}${pfeil(840, 400, 900, 400, F.akzent)}${n(805, 556, 'Art. plana', 'ebenes Gelenk, nur Gleiten')}`,
  'Gestrichelt: Bewegungsachsen. Die Körper sind vereinfacht und stehen für die Form der Gelenkflächen.');
};

const neutral = () => {
  const bein = (cx, w, f, txt) => { const r = (w * Math.PI) / 180, x = cx + Math.sin(r) * -190, y = 190 + Math.cos(r) * 190; return `${pfad(`M${cx} 190L${x.toFixed(0)} ${y.toFixed(0)}`, 'none', f, 26, 'stroke-linecap="round" opacity=".9"')}${txt}`; };
  const feld = (cx, winkel, n, z) => `${pfad(`M${cx} 36V186`, 'none', F.haut, 40, 'stroke-linecap="round"')}${winkel.map(([w, f]) => bein(cx, w, f, '')).join('')}${kreis(cx, 190, 9, '#0b1618')}${pfad(`M${cx} 190V396`, 'none', F.text, 1.5, 'stroke-dasharray="6 5"')}${T(cx, 440, n, 'la', 'middle')}${T(cx, 462, z, 'kl', 'middle')}`;
  return fig('Neutral-Null-Methode am Knie', 960, 490, `
  ${feld(230, [[140, '#8a5f4c'], [0, F.haut], [-5, '#c78f73']], 'Normalbefund', 'Extension/Flexion 5° / 0° / 140°')}${bogen(230, 190, 128, 90, 228, F.akzent, 2.5)}${T(66, 210, '140°', 'la')}${T(262, 372, '5°')}
  ${feld(560, [[140, '#8a5f4c'], [20, F.haut]], 'Streckdefizit', '0° / 20° / 140°')}${bogen(560, 190, 128, 111, 228, F.akzent, 2.5)}${bogen(560, 190, 150, 90, 110, '#e5443b', 3)}${T(570, 366, 'fehlt: 20°')}
  ${feld(840, [[20, F.haut]], 'Versteifung', '0° / 20° / 20°')}`,
  'Kniegelenk von der Seite, vorn ist rechts. Rechts vom Lot liegt die Überstreckung, links die Beugung.');
};

const haut = () => {
  const welle = (y, a, n = 9) => { let d = `M60 ${y}`; for (let i = 0; i < n; i++) d += `q${470 / n / 4} ${a} ${470 / n / 2} 0t${470 / n / 2} 0`; return d; };
  let fett = ''; for (let z = 0; z < 4; z++) for (let i = 0; i < 13; i++) { const x = 78 + i * 36 + (z % 2) * 18, r = 17 + ((i * 7 + z * 5) % 5); if (x < 516) fett += `<ellipse cx="${x}" cy="${374 + z * 29 + ((i * 3 + z) % 4) * 2}" rx="${r}" ry="${r - 3}" fill="${F.fett}" stroke="#c9a95c" stroke-width="1.5"/>`; }
  return fig('Schichten der Haut', 900, 520, `
  <rect x="60" y="96" width="470" height="390" rx="8" fill="#d99c80"/><rect x="60" y="340" width="470" height="146" fill="#dcbf72"/>${fett}
  ${pfad(`${welle(150, 26)}V84H60Z`, '#efc3a4')}${pfad('M60 92H530V70H60Z', '#f7e3cd')}${pfad(welle(150, 26), 'none', '#a45f49', 4)}
  <g transform="translate(-32) skewX(12)">${pfad('M196 40C200 130 214 230 226 318', 'none', '#5a3a28', 7)}${pfad('M182 96C190 190 200 260 206 312C210 338 244 336 242 308C236 250 222 180 210 96', 'none', '#b77459', 5)}${pfad('M196 176q-34 -4 -34 26t38 24Z', '#f3dc9a')}</g>${pfad('M232 286C176 268 138 222 128 160', 'none', F.muskel, 7)}
  ${pfad('M384 72q-8 20 0 40t0 40t0 44t0 46t0 44', 'none', '#9fd0d8', 5)}<path d="M384 288c-24 6-24 30 0 30s26 26 0 28-24 24 4 22" fill="none" stroke="#9fd0d8" stroke-width="9"/>
  ${pfad('M60 342C160 330 260 352 530 336', 'none', F.arterie, 5)}${pfad('M60 356C180 346 300 366 530 350', 'none', F.vene, 5)}${pfad('M330 342C330 270 322 220 326 182M326 182q-9 -22 0 -26q10 6 4 28', 'none', F.arterie, 3)}
  <ellipse cx="452" cy="154" rx="9" ry="15" fill="${F.nerv}"/><path d="M452 168C452 240 470 300 486 400" stroke="${F.nerv}" stroke-width="3" fill="none"/>${[22, 16, 10, 5].map((q) => `<ellipse cx="486" cy="424" rx="${q}" ry="${q * 1.25}" fill="none" stroke="${F.nerv}" stroke-width="2.500"/>`).join('')}
  ${L(500, 82, 590, 62, 'Stratum corneum', 'Hornschicht')}${L(500, 118, 590, 112, 'Epidermis')}${L(456, 154, 590, 160, 'Meissner-Körperchen', 'nur in Leistenhaut, hier zum Vergleich')}${L(500, 250, 590, 228, 'Dermis', 'Stratum papillare und reticulare')}${L(394, 330, 590, 290, 'Ekkrine Schweißdrüse')}${L(500, 338, 590, 340, 'Tiefer Gefäßplexus')}${L(504, 420, 590, 392, 'Vater-Pacini-Körperchen', 'Vibration')}${L(420, 462, 590, 456, 'Tela subcutanea', 'Unterhaut mit Fett')}
  ${T(172, 28, 'Haar', 'kl', 'middle')}`,
  'Schematischer Schnitt. Neben dem Haarfollikel liegen Talgdrüse und M. arrector pili: Zieht sich der Muskel zusammen, stellt sich das Haar auf.');
};

const spinal = () => fig('Rückenmark und Spinalnerv im Querschnitt', 960, 520, `
  <ellipse cx="300" cy="250" rx="178" ry="128" fill="#efe6d2"/>${pfad('M300 236C284 190 262 146 238 136C224 150 236 196 252 236C236 256 214 256 206 266C208 278 238 274 244 290C236 322 240 344 262 348C284 344 290 306 300 268C310 306 316 344 338 348C360 344 364 322 356 290C362 274 392 278 394 266C386 256 364 256 348 236C364 196 376 150 362 136C338 146 316 190 300 236Z', '#c79a8c')}${kreis(300, 252, 4, '#5b3a33')}${pfad('M300 122V196', 'none', '#b9ab8c', 3)}${pfad('M300 378V322', 'none', '#b9ab8c', 6)}
  ${pfad('M362 138C420 96 470 110 520 160C550 192 570 214 600 226', 'none', '#6fb6e8', 12)}<ellipse cx="516" cy="158" rx="34" ry="21" fill="#6fb6e8" transform="rotate(38 516 158)"/>${kreis(516, 158, 7, '#1d4a6b')}
  ${pfad('M346 344C420 380 500 330 600 238', 'none', '#e5685a', 12)}${kreis(338, 326, 7, '#7c1e16')}${kreis(384, 266, 6, '#4f8f46')}
  ${pfad('M596 232H664', 'none', F.nerv, 26, 'stroke-linecap="round"')}${pfad('M660 226C700 190 716 150 720 96', 'none', F.nerv, 14, 'stroke-linecap="round"')}${pfad('M660 238C720 268 780 280 860 284', 'none', F.nerv, 20, 'stroke-linecap="round"')}
  ${pfad('M700 262C690 300 676 330 668 356M724 270C716 310 700 340 690 362', 'none', '#79b86a', 5)}<ellipse cx="674" cy="384" rx="26" ry="32" fill="#79b86a"/>
  ${L(300, 160, 150, 60, 'Sulcus medianus posterior', '', 'end').replace('text-anchor="end"', 'text-anchor="middle"')}${L(250, 160, 96, 130, 'Hinterhorn', 'sensibel', 'end')}${L(210, 266, 112, 256, 'Seitenhorn', 'vegetativ, C8–L2', 'end')}${L(260, 330, 96, 380, 'Vorderhorn', 'motorisch', 'end')}
  ${L(430, 106, 430, 52, 'Radix posterior', 'afferent').replace('L422 47', 'L440 60')}${L(526, 142, 560, 128, 'Ganglion spinale', '')}${L(450, 356, 440, 440, 'Radix anterior', 'efferent')}${L(630, 232, 600, 320, 'N. spinalis', '', 'end')}
  ${L(720, 110, 742, 84, 'R. posterior', 'Rücken')}${L(830, 283, 800, 212, 'R. anterior', 'Rumpfwand, Plexus')}${L(676, 392, 724, 412, 'Ganglion trunci sympathici')}${L(708, 326, 752, 350, 'Rr. communicantes')}`,
  'Oben ist hinten (dorsal). Blau: afferent, rot: efferent, grün: sympathisch. Der Spinalnerv ist nur etwa einen Zentimeter lang und teilt sich sofort in seine Äste.');

const kreislauf = () => {
  const netz = (x, y, b, h) => { let s = ''; for (let i = 0; i <= 6; i++) s += pfad(`M${x} ${y + (h * i) / 6}q${b / 4} ${i % 2 ? 7 : -7} ${b / 2} 0t${b / 2} 0`, 'none', `rgb(${229 - i * 0},${68},${59})`, 2.2); return s; };
  return fig('Großer und kleiner Kreislauf', 960, 560, `
  <defs><linearGradient id="kr1"><stop stop-color="${F.vene}"/><stop offset="1" stop-color="${F.arterie}"/></linearGradient></defs>
  ${pfad('M430 496H380C215 486 205 262 412 252', 'none', F.vene, 26)}${pfad('M416 326C300 316 270 120 372 78H470', 'none', '#0b1a1d', 30)}${pfad('M416 326C300 316 270 120 372 78H470', 'none', F.vene, 22)}${pfad('M560 78H640C700 120 670 210 566 238', 'none', F.arterie, 22)}<rect x="446" y="44" width="136" height="68" rx="26" fill="url(#kr1)"/>${T(514, 84, 'Lunge', 'dunkel la', 'middle')}
  ${pfad('M584 330C740 320 742 486 620 496H566', 'none', F.arterie, 26)}<rect x="424" y="458" width="164" height="76" rx="26" fill="url(#kr1)"/>${T(506, 502, 'Körper', 'dunkel la', 'middle')}
  ${pfad('M500 214C440 196 396 232 400 288C404 340 452 376 496 404Z', '#3f6fb8')}${pfad('M504 214C566 196 612 232 606 288C600 340 552 376 508 404Z', '#c9362d')}${pfad('M402 288H494M508 288H606', 'none', '#f5ecd8', 3)}${pfad('M501 210V404', 'none', '#f5ecd8', 5)}
  ${T(448, 260, 'RA', 'la', 'middle')}${T(456, 330, 'RV', 'la', 'middle')}${T(556, 260, 'LA', 'la', 'middle')}${T(550, 330, 'LV', 'la', 'middle')}
  ${pfeil(311, 170, 317, 138, '#fff', 3)}${pfeil(684, 130, 682, 164, '#fff', 3)}${pfeil(716, 392, 712, 430, '#fff', 3)}${pfeil(259, 398, 256, 362, '#fff', 3)}
  ${T(290, 100, 'Aa. pulmonales', 'la', 'end')}${T(290, 118, 'sauerstoffarm', 'kl', 'end')}${T(720, 110, 'Vv. pulmonales')}${T(720, 128, 'sauerstoffreich', 'kl')}${T(756, 400, 'Aorta')}${T(756, 418, 'Hochdrucksystem ab LV', 'kl')}${T(228, 400, 'Vv. cavae', 'la', 'end')}${T(228, 418, 'Niederdrucksystem', 'kl', 'end')}`,
  'Schema von vorn, die rechte Herzhälfte liegt links im Bild. RA und LA: Vorhöfe, RV und LV: Kammern. Blau: sauerstoffarm, rot: sauerstoffreich.');
};

const lymph = () => fig('Einzugsgebiete der beiden Venenwinkel', 900, 540, `
  <defs><clipPath id="lyk"><path d="${FIGUR}"/><path d="${FIGUR}" transform="scale(-1 1)"/></clipPath></defs>
  <g transform="translate(300 34) scale(1.1)">
    <g clip-path="url(#lyk)"><rect x="-110" width="220" height="440" fill="#3f7a49"/><rect x="-110" width="110" height="152" fill="#c58a35"/><rect x="-110" y="150" width="68" height="120" fill="#c58a35"/></g>
    <path d="M2 262V120C2 100 8 86 18 80" fill="none" stroke="#e9f7d8" stroke-width="5"/><path d="M-6 100C-8 90 -12 84 -18 80" fill="none" stroke="#ffe7b8" stroke-width="5"/><ellipse cx="2" cy="206" rx="7" ry="13" fill="#e9f7d8"/>
    <path d="M2 262L-22 292M2 262L22 292" stroke="#e9f7d8" stroke-width="4"/>
    ${[[-44, 98], [44, 98], [-24, 246], [24, 246], [-14, 62], [14, 62]].map(([x, y]) => [0, 1, 2].map((i) => `<circle cx="${x + (i - 1) * 7}" cy="${y + (i % 2) * 6}" r="4" fill="#f5ecd8"/>`).join('')).join('')}
    <circle cx="19" cy="79" r="6" fill="${F.vene}"/><circle cx="-19" cy="79" r="6" fill="${F.vene}"/>
  </g>
  ${L(279, 121, 190, 84, 'Rechter Venenwinkel', 'Ductus lymphaticus dexter', 'end')}${L(321, 121, 430, 84, 'Linker Venenwinkel', 'Mündung des Ductus thoracicus')}${L(302, 190, 430, 160, 'Ductus thoracicus')}${L(302, 260, 430, 226, 'Cisterna chyli', 'Sammelstelle in Höhe L1/L2')}${L(355, 142, 430, 290, 'Nll. axillares')}${L(334, 310, 430, 346, 'Nll. inguinales')}
  <rect x="640" y="380" width="22" height="22" rx="5" fill="#c58a35"/>${T(674, 397, 'zum rechten Venenwinkel')}<rect x="640" y="416" width="22" height="22" rx="5" fill="#3f7a49"/>${T(674, 433, 'zum linken Venenwinkel')}`,
  'Ansicht von vorn, die rechte Körperseite liegt links im Bild.');

export const allgemein = { ebenen: ebenen(), muskelformen: formen(), querschnitt: querschnitt(), drehmoment: drehmoment(), roehrenknochen: roehre(), zuggurtung: zuggurt(), gelenkbau: gelenk(), gelenktypen: typen(), neutralnull: neutral(), haut: haut(), spinalnerv: spinal(), kreislauf: kreislauf(), lymphabfluss: lymph() };
