import { F, T, L, fig, pfeil, kreis, pfad } from './hilfe.js';

const rektus = () => {
  // Zwei Querschnitte durch die vordere Bauchwand. Oben im Bild ist vorn.
  const EXT = '#e0a03c', INT = '#e07a5f', TRA = '#a88be0', FT = '#79c3b8', PE = '#d9d3c0';
  const seite = (v, y, unten) => { const X = (x) => 480 + v * x; const l = (d, f, w) => pfad(d, 'none', f, w, 'stroke-linecap="round" stroke-linejoin="round"');
    const muskel = pfad(`M${X(26)} ${y}C${X(40)} ${y - 34} ${X(190)} ${y - 34} ${X(206)} ${y}C${X(190)} ${y + 34} ${X(40)} ${y + 34} ${X(26)} ${y}Z`, F.muskel);
    const seitl = [[EXT, -40, 0], [INT, -8, 0], [TRA, 24, 0]].map(([f, d], i) => pfad(`M${X(262)} ${y + d}C${X(310)} ${y + d - 8} ${X(370)} ${y + d + 8} ${X(420)} ${y + d + 26}L${X(420)} ${y + d + 50}C${X(370)} ${y + d + 34} ${X(310)} ${y + d + 22} ${X(262)} ${y + d + 14}Z`, F.muskel, f, 2.5)).join('');
    const v1 = `M${X(262)} ${y - 33}C${X(230)} ${y - 36} ${X(200)} ${y - 46} ${X(116)} ${y - 46}S${X(30)} ${y - 30} ${X(0)} ${y - 6}`;
    const v2 = `M${X(262)} ${y - 1}C${X(236)} ${y - 6} ${X(214)} ${y - 38} ${X(116)} ${y - 38}S${X(30)} ${y - 24} ${X(0)} ${y - 2}`;
    const h2 = `M${X(262)} ${y - 1}C${X(236)} ${y + 6} ${X(214)} ${y + 38} ${X(116)} ${y + 38}S${X(30)} ${y + 24} ${X(0)} ${y + 2}`;
    const h3 = `M${X(262)} ${y + 31}C${X(230)} ${y + 38} ${X(200)} ${y + 46} ${X(116)} ${y + 46}S${X(30)} ${y + 30} ${X(0)} ${y + 6}`;
    const v3 = `M${X(262)} ${y + 31}C${X(226)} ${y + 20} ${X(222)} ${y - 30} ${X(116)} ${y - 30}S${X(34)} ${y - 18} ${X(0)} ${y + 2}`;
    const ft = `M${X(420)} ${y + 84}C${X(330)} ${y + 58} ${X(220)} ${y + 56} ${X(116)} ${y + 56}S${X(30)} ${y + 44} ${X(0)} ${y + 22}`; const pe = `M${X(420)} ${y + 93}C${X(330)} ${y + 67} ${X(220)} ${y + 65} ${X(116)} ${y + 65}S${X(30)} ${y + 53} ${X(0)} ${y + 31}`;
    return muskel + seitl + l(v1, EXT, 5) + l(v2, INT, 5) + (unten ? l(v3, TRA, 5) : l(h2, INT, 5) + l(h3, TRA, 5)) + l(ft, FT, 4) + l(pe, PE, 3) + kreis(X(120), y + (unten ? 46 : 28), 5, F.arterie) + kreis(X(108), y + (unten ? 46 : 28), 5, F.vene); };
  return fig('Rektusscheide oberhalb und unterhalb der Linea arcuata', 960, 620, `
  ${seite(1, 130, false)}${seite(-1, 130, false)}${seite(1, 380, true)}${seite(-1, 380, true)}
  ${T(30, 34, 'Oberhalb der Linea arcuata')}${T(30, 284, 'Unterhalb der Linea arcuata')}
  ${T(602, 136, 'M. rectus abdominis', 'la', 'middle')}${T(602, 386, 'M. rectus abdominis', 'la', 'middle')}
  ${L(480, 126, 480, 44, 'Linea alba').replace(/L488 39/, 'L480 50').replace('text-anchor="end"', 'text-anchor="middle"').replace('text-anchor="start"', 'text-anchor="middle"')}
  ${[[EXT, 'Aponeurose M. obliquus externus'], [INT, 'Aponeurose M. obliquus internus'], [TRA, 'Aponeurose M. transversus'], [FT, 'Fascia transversalis'], [PE, 'Peritoneum'], [F.arterie, 'Vasa epigastrica']].map(([f, t], i) => pfad(`M${40 + (i % 3) * 310} ${536 + Math.floor(i / 3) * 40}h30`, 'none', f, 6, 'stroke-linecap="round"') + T(82 + (i % 3) * 310, 541 + Math.floor(i / 3) * 40, t)).join('')}`,
  'Querschnitte, oben ist vorn. Oben teilt sich die Aponeurose des M. obliquus internus und umfasst den Muskel. Unten ziehen alle drei Aponeurosen vor den Muskel, hinten bleiben nur Fascia transversalis und Peritoneum.');
};

const leiste = () => fig('Leistenkanal, rechte Seite von vorn', 1040, 570, `<g transform="translate(-10 4)">
  ${pfad('M60 40C90 60 130 74 148 108C160 134 150 150 170 176C196 214 180 262 214 300C250 340 330 372 430 420L560 470C600 486 650 470 690 440L724 402C760 380 800 384 830 400V540H60Z', '#2a4446')}
  ${pfad('M48 60C96 66 140 80 158 116L146 172C120 150 80 130 48 130Z', F.knochen)}${pfad('M640 440C690 404 760 392 830 398V470C770 466 720 474 690 500C660 500 640 470 640 440Z', F.knochen)}${pfad('M840 380V490', 'none', F.knorpel, 16)}
  ${pfad('M152 128C300 210 500 340 664 434', 'none', '#e8dfc6', 15, 'stroke-linecap="round"')}
  ${pfad('M250 118C420 170 600 270 716 398L664 424C540 352 390 262 196 166Z', '#b4584d', 'none', 0, 'fill-opacity=".34"')}
  ${pfad('M330 190C440 250 560 330 664 398', 'none', '#e9c98f', 34, 'stroke-linecap="round" stroke-opacity=".92"')}${pfad('M330 190C440 250 560 330 664 398C690 430 690 480 676 546', 'none', '#c99a4d', 13, 'stroke-linecap="round"')}
  <ellipse cx="330" cy="190" rx="19" ry="27" transform="rotate(-28 330 190)" fill="#0b1618" stroke="#86e08f" stroke-width="5"/><ellipse cx="662" cy="398" rx="18" ry="29" transform="rotate(-38 662 398)" fill="#0b1618" stroke="#86e08f" stroke-width="5"/>
  ${pfad('M348 322C372 280 384 230 400 170S470 70 520 30', 'none', F.arterie, 8)}${pfad('M360 330C384 286 398 236 414 176S484 78 534 38', 'none', F.vene, 6)}
  ${pfad('M352 326C390 372 410 440 418 546', 'none', F.arterie, 22)}${pfad('M384 340C430 390 452 450 458 546', 'none', F.vene, 24)}
  ${pfad('M560 20C596 130 660 280 726 392', 'none', '#d98b7b', 5, 'stroke-dasharray="3 6"')}
  ${pfeil(290, 90, 326, 172, '#ff9b54', 6)}${pfeil(560, 170, 546, 296, '#ffd84a', 6)}${pfeil(496, 412, 506, 500, '#8fd0ff', 6)}
  ${L(330, 212, 60, 262, 'Anulus inguinalis profundus', 'Öffnung der Fascia transversalis', 'start').replace('L52 257', 'L288 257')}
  ${L(676, 404, 740, 340, 'Anulus inguinalis superficialis', 'Lücke in der Externusaponeurose')}${L(676, 500, 730, 528, 'Funiculus spermaticus', 'bei der Frau Lig. teres uteri')}
  ${L(470, 100, 390, 60, 'Vasa epigastrica inferiora', '', 'end')}${L(240, 180, 60, 330, 'Lig. inguinale', '', 'start').replace('L52 325', 'L168 325')}${L(100, 98, 60, 28, 'Spina iliaca anterior superior').replace('text-anchor="end"', 'text-anchor="start"').replace('L68 23', 'L90 36')}${L(600, 110, 660, 70, 'Lateraler Rand des M. rectus')}
  ${T(214, 82, 'indirekte Hernie', 'la', 'middle')}${T(556, 156, 'direkte Hernie', 'la', 'middle')}${T(520, 548, 'Schenkelhernie')}${T(300, 470, 'A. und V. femoralis', 'la', 'end')}${pfad('M308 465L404 462', 'none', F.text, 1.2)}${T(706, 456, 'Os pubis', 'dunkel la')}</g>`,
  'Rechte Leiste von vorn, lateral ist links. Indirekte Hernien treten lateral, direkte medial der Vasa epigastrica inferiora aus. Schenkelhernien liegen unterhalb des Leistenbands, medial der V. femoralis.');

const plexus = () => {
  const W = { C5: 60, C6: 130, C7: 215, C8: 300, Th1: 370 }, f = { l: '#f0a63c', p: '#6fb6e8', m: '#e07a8f', r: F.nerv }; const s = (d, c, w = 11) => pfad(d, 'none', c, w, 'stroke-linecap="round" stroke-linejoin="round"');
  const ab = (x1, y1, x2, y2, t, zwei, a) => pfad(`M${x1} ${y1}L${x2} ${y2}`, 'none', '#cdbf95', 4, 'stroke-linecap="round"') + T(x2 + (a === 'end' ? -8 : a === 'middle' ? 0 : 8), y2 + (a === 'middle' ? (y2 < y1 ? -22 : 20) : 0), t, 'la', a) + (zwei ? T(x2 + (a === 'end' ? -8 : a === 'middle' ? 0 : 8), y2 + (a === 'middle' ? (y2 < y1 ? -6 : 37) : 17), zwei, 'kl', a) : '');
  return fig('Aufbau des Plexus brachialis', 1080, 560, `
  <rect x="452" y="26" width="58" height="430" rx="26" fill="${F.knochen}" opacity=".24"/>${T(481, 482, 'Clavicula', 'kl', 'middle')}
  ${s(`M90 ${W.C5}H170L250 95H390`, f.r)}${s(`M90 ${W.C6}H170L250 95`, f.r)}${s(`M90 ${W.C7}H390`, f.r)}${s(`M90 ${W.C8}H170L250 335H390`, f.r)}${s(`M90 ${W.Th1}H170L250 335`, f.r)}
  ${s('M390 95H430L600 95H760', f.l)}${s('M390 215L430 212L600 97', f.l)}${s('M390 335H760', f.m)}
  ${s('M390 98L600 215H760', f.p, 9)}${s('M390 216H600', f.p, 9)}${s('M390 332L600 217', f.p, 9)}
  ${s('M760 95L820 62H900', f.l, 8)}${s('M760 95L880 272', f.l, 8)}${s('M760 215L820 176H900', f.p, 8)}${s('M760 215L820 222H900', f.p, 8)}${s('M760 335L880 274', f.m, 8)}${s('M880 273H900', F.nerv, 10)}${s('M760 335L820 340H900', f.m, 8)}${s('M760 335L810 400H900', f.m, 5)}${s('M760 335L800 446H900', f.m, 5)}
  ${Object.entries(W).map(([n, y]) => T(72, y + 6, n, 'la', 'end')).join('')}
  ${T(310, 80, 'Truncus superior', 'la', 'middle')}${T(310, 200, 'Truncus medius', 'la', 'middle')}${T(310, 362, 'Truncus inferior', 'la', 'middle')}
  ${T(680, 80, 'Fasciculus lateralis', 'la', 'middle')}${T(700, 200, 'Fasciculus posterior', 'la', 'middle')}${T(680, 362, 'Fasciculus medialis', 'la', 'middle')}
  ${T(912, 60, 'N. musculocutaneus')}${T(912, 77, 'C5–C7', 'kl')}${T(912, 172, 'N. axillaris')}${T(912, 189, 'C5, C6', 'kl')}${T(912, 224, 'N. radialis')}${T(912, 241, 'C5–Th1', 'kl')}${T(912, 276, 'N. medianus')}${T(912, 293, 'C6–Th1', 'kl')}${T(912, 338, 'N. ulnaris')}${T(912, 355, 'C8, Th1 (C7)', 'kl')}${T(912, 402, 'N. cutaneus')}${T(912, 419, 'brachii medialis', 'kl')}${T(912, 448, 'N. cutaneus')}${T(912, 465, 'antebrachii medialis', 'kl')}
  ${ab(140, 60, 150, 34, 'N. dorsalis scapulae', '', 'start')}${ab(330, 95, 350, 34, 'N. suprascapularis', '', 'start')}
  ${pfad(`M120 60C140 260 170 380 176 436M126 130C140 260 164 380 176 436M130 215C146 300 168 390 176 436`, 'none', '#cdbf95', 3)}${T(176, 460, 'N. thoracicus longus', 'la', 'middle')}${T(176, 478, 'C5–C7', 'kl', 'middle')}
  ${ab(630, 95, 612, 40, 'N. pectoralis lateralis', '', 'start')}${ab(620, 335, 600, 404, 'N. pectoralis medialis', '', 'middle')}${ab(640, 217, 640, 272, 'Nn. subscapulares, N. thoracodorsalis', '', 'middle')}${ab(345, 97, 330, 142, 'N. subclavius', '', 'end')}
  ${[['Wurzeln', 120, 'Rr. ventrales'], ['Trunci', 310, 'laterale Halsregion'], ['Divisiones', 481, 'unter der Clavicula'], ['Fasciculi', 680, 'um die A. axillaris'], ['Endäste', 950, 'Arm']].map(([a, x, b]) => T(x, 524, a, 'la', 'middle') + T(x, 542, b, 'kl', 'middle')).join('')}`,
  'Vordere Anteile von Truncus superior und medius bilden den Fasciculus lateralis, der vordere Anteil des Truncus inferior den Fasciculus medialis. Alle drei hinteren Anteile bilden den Fasciculus posterior.');
};

const karpal = () => {
  const s = (x, y, r = 15) => kreis(x, y, r + 4, 'none', 'stroke="#8fc7cf" stroke-width="2.5"') + kreis(x, y, r, '#efe8d6');
  return fig('Karpaltunnel und Guyon-Loge im Querschnitt', 960, 540, `
  ${pfad('M96 250C110 130 250 92 460 96C680 96 830 150 850 270C840 400 700 470 470 470S110 400 96 250Z', '#2b4a48', '#54716d', 2)}
  ${pfad('M190 236C150 262 156 344 214 366C262 372 288 346 286 306C262 282 246 244 222 230Z', F.knochen)}${pfad('M294 320C284 356 292 396 330 410C368 414 384 384 380 350C356 326 320 312 294 320Z', F.knochen)}${pfad('M388 346C380 386 392 428 440 436C500 440 528 408 522 356C486 332 424 330 388 346Z', F.knochen)}${pfad('M530 356C532 400 560 424 610 414C668 402 700 356 688 312C690 276 706 236 686 216C660 208 648 236 640 268C628 304 580 330 530 356Z', F.knochen)}
  ${T(222, 316, 'Os trapezium', 'dunkel kl', 'middle')}${T(338, 370, 'trapez-', 'dunkel kl', 'middle')}${T(338, 386, 'oideum', 'dunkel kl', 'middle')}${T(454, 392, 'Os capitatum', 'dunkel kl', 'middle')}${T(614, 372, 'Os hamatum', 'dunkel kl', 'middle')}
  ${pfad('M206 232C300 176 580 168 680 218', 'none', '#f0ead8', 14, 'stroke-linecap="round"')}
  ${pfad('M300 232C300 210 420 200 520 206C600 210 628 230 620 262C600 312 520 330 440 324C360 318 300 290 300 232Z', '#5fa6b0', '#8fc7cf', 2, 'fill-opacity=".2"')}
  ${s(424, 238)}${s(470, 236)}${s(404, 276, 13)}${s(494, 274, 13)}${s(440, 292, 13)}${s(526, 246, 13)}${s(560, 268, 13)}${s(530, 296, 13)}
  ${s(300, 272, 14)}${s(236, 222, 11).replace('#8fc7cf', '#e6b566')}
  <ellipse cx="358" cy="222" rx="27" ry="12" fill="${F.nerv}" stroke="#9b7716" stroke-width="2"/>
  ${pfad('M610 190C606 150 690 142 726 176C730 204 704 212 682 210', 'none', '#f0ead8', 6)}${kreis(640, 176, 10, F.arterie)}${kreis(662, 172, 7, F.vene)}<ellipse cx="692" cy="180" rx="15" ry="11" fill="${F.nerv}" stroke="#9b7716" stroke-width="2"/>
  ${L(358, 216, 250, 60, 'N. medianus', '', 'end')}${L(460, 180, 460, 60, 'Retinaculum musculorum flexorum').replace('L468 55', 'L460 68').replace('text-anchor="end"', 'text-anchor="middle"').replace('text-anchor="start"', 'text-anchor="middle"')}
  ${L(640, 170, 660, 60, 'A. ulnaris')}${L(698, 174, 770, 92, 'N. ulnaris', 'Guyon-Loge')}${L(236, 218, 84, 132, 'M. flexor carpi radialis', 'eigenes Fach', 'start').replace('L92 127', 'L190 140')}
  ${L(290, 276, 60, 440, 'M. flexor pollicis longus', 'eigene Sehnenscheide', 'start').replace('L68 435', 'L180 424')}${L(540, 256, 760, 440, 'Mm. flexores digitorum', '4 oberflächliche, 4 tiefe Sehnen', 'start')}${L(684, 230, 868, 214, 'Hamulus')}
  ${T(130, 512, 'radial', 'kl')}${T(830, 512, 'ulnar', 'kl', 'end')}${T(480, 512, 'dorsal (unten), palmar (oben)', 'kl', 'middle')}`,
  'Querschnitt in Höhe der distalen Handwurzelreihe, Handfläche oben. Durch den Karpaltunnel ziehen neun Sehnen und der N. medianus. A. und N. ulnaris liegen außerhalb, über dem Retinaculum.');
};

const logen = () => {
  const m = (d, f) => pfad(d, f, 'none', 0); const g = (x, y, r, f) => kreis(x, y, r, f, 'stroke="#0b1618" stroke-width="1"');
  return fig('Muskellogen des Unterschenkels im Querschnitt', 1060, 620, `
  ${pfad('M470 40C610 34 690 120 700 250C706 420 620 570 460 574C290 574 214 440 226 290C238 150 330 46 470 40Z', '#e2b296')}${pfad('M470 54C600 48 676 130 686 250C692 412 610 558 460 562C304 562 228 434 240 292C252 160 338 60 470 54Z', '#ecd69a')}
  ${pfad('M446 84C560 66 652 140 662 250C668 396 590 534 460 538C330 538 254 428 264 300C272 190 340 100 446 84Z', '#e9e1cc')}
  ${m('M452 98C540 82 606 126 626 190L560 262C520 262 470 240 436 206C432 160 438 126 452 98Z', '#c65f52')}${m('M632 200C656 246 656 312 634 362L590 330C592 306 580 284 568 268Z', '#d98a4a')}
  ${m('M420 232C470 262 516 280 556 284C578 306 582 330 584 342C530 374 400 380 328 334C320 300 350 262 420 232Z', '#a4567c')}${m('M322 346C400 394 530 388 588 350L628 374C590 472 530 524 460 526C360 526 290 444 276 344C290 330 306 334 322 346Z', '#7d4f9e')}
  ${pfad('M440 372C410 420 420 480 460 524C500 480 512 420 490 372', 'none', '#e9e1cc', 2.5, 'opacity=".6"')}${pfad('M296 384C370 440 560 440 616 392', 'none', '#e9e1cc', 3, 'opacity=".75"')}
  ${pfad('M436 92C396 112 296 184 300 262C306 288 344 276 400 236C440 206 444 140 436 92Z', F.knochen, '#a8976c', 2)}${pfad('M412 126C380 152 326 204 326 244C346 252 388 222 408 198C420 176 420 150 412 126Z', '#d8b35c')}<ellipse cx="580" cy="302" rx="27" ry="31" fill="${F.knochen}" stroke="#a8976c" stroke-width="2"/><ellipse cx="580" cy="302" rx="11" ry="14" fill="#d8b35c"/>
  ${pfad('M416 226L556 288', 'none', '#f5ecd8', 5)}${pfad('M602 286L650 210M604 322L650 366', 'none', '#f5ecd8', 5)}${pfad('M296 316C380 392 540 392 598 334', 'none', '#f5ecd8', 5)}
  ${g(484, 238, 8, F.arterie)}${g(468, 230, 7, F.vene)}${g(502, 243, 6, F.nerv)}${g(616, 282, 7, F.nerv)}${g(438, 344, 8, F.arterie)}${g(420, 344, 7, F.vene)}${g(458, 350, 9, F.nerv)}${g(534, 334, 7, F.arterie)}${g(548, 326, 6, F.vene)}${g(284, 196, 9, F.vene)}${g(462, 550, 8, F.vene)}${g(482, 549, 5, F.nerv)}
  ${T(370, 178, 'Tibia', 'dunkel la', 'middle')}
  ${T(530, 160, '1', 'la', 'middle')}${T(630, 322, '2', 'la', 'middle')}${T(380, 316, '3', 'la', 'middle')}${T(350, 456, '4', 'la', 'middle')}
  ${L(484, 238, 730, 74, '1 Extensorenloge', 'A./V. tibialis anterior, N. fibularis profundus')}${L(616, 282, 730, 250, '2 Fibularisloge', 'N. fibularis superficialis')}
  ${L(438, 344, 190, 330, '3 Tiefe Flexorenloge', '', 'end')}${T(182, 350, 'A./V. tibialis posterior,', 'kl', 'end')}${T(182, 367, 'N. tibialis, A./V. fibularis', 'kl', 'end')}${L(330, 440, 190, 470, '4 Oberflächliche Flexorenloge', '', 'end').replace('4 Oberflächliche Flexorenloge', '4 Oberflächliche')}${T(182, 489, 'Flexorenloge: M. triceps surae', 'kl', 'end')}
  ${L(284, 196, 190, 160, 'V. saphena magna', '', 'end')}${L(470, 550, 730, 556, 'V. saphena parva, N. suralis')}${L(590, 318, 730, 380, 'Fibula')}${L(500, 268, 730, 150, 'Membrana interossea cruris').replace('L722 145', 'L722 152')}${L(646, 218, 730, 194, 'Septum intermusculare cruris anterius')}${L(630, 350, 730, 316, 'Septum intermusculare cruris posterius')}
  ${T(470, 26, 'vorn', 'kl', 'middle')}${T(700, 480, 'lateral', 'kl')}${T(214, 250, 'medial', 'kl', 'end')}`,
  'Querschnitt in der Mitte des Unterschenkels. Die vier Logen sind durch Septen, Membrana interossea und Knochen fest begrenzt, deshalb steigt der Druck bei einer Schwellung schnell an.');
};
export const topographie = { rektusscheide: rektus(), leistenkanal: leiste(), 'plexus-brachialis': plexus(), karpaltunnel: karpal(), unterschenkellogen: logen() };
