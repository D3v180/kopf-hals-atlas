// Themenseiten Obere Extremität. In Texten verweist [[kennung|Text]] auf eine Struktur.
import { arm } from '../daten/arm.js';

const b = ['arm'];
// Namen der Strukturen, die aus dem Bereich Kopf-Hals übernommen sind.
const namen = { clavicula: 'Clavicula', 'm-trapezius': 'M. trapezius', 'm-levator-scapulae': 'M. levator scapulae', 'a-subclavia': 'A. subclavia', 'truncus-thyrocervicalis': 'Truncus thyrocervicalis', 'a-suprascapularis': 'A. suprascapularis', 'a-transversa-colli': 'A. transversa colli', 'v-subclavia': 'V. subclavia', 'plexus-brachialis': 'Plexus brachialis', 'n-dorsalis-scapulae': 'N. dorsalis scapulae', 'n-suprascapularis': 'N. suprascapularis', 'n-thoracicus-longus': 'N. thoracicus longus', 'n-subclavius': 'N. subclavius' };
const alle = new Map(Object.values(arm).flat().map((s) => [s.id ?? s.teilt, s]));
const L = (id, text) => { const s = alle.get(id); if (!s) throw new Error(`Thema Arm: ${id} fehlt`); return `[[${id}|${text ?? s.la ?? namen[id]}]]`; };
const muskeln = (...gruppen) => arm.muskeln.filter((m) => gruppen.includes(m.grp));
const uafi = (titel, ...gruppen) => ({ art: 'tabelle', titel, breit: true, kopf: ['Muskel', 'Ursprung', 'Ansatz', 'Funktion', 'Innervation', 'Ausfall'], zeilen: muskeln(...gruppen).map((m) => [L(m.id ?? m.teilt), m.ursprung, m.ansatz, m.funktion, m.innervation, m.ausfall]) });
const ids = (sys, ...gruppen) => arm[sys].filter((s) => !s.ohneNetz && gruppen.includes(s.grp)).map((s) => s.id ?? s.teilt);

const handwurzel = ['os-scaphoideum', 'os-lunatum', 'os-triquetrum', 'os-pisiforme', 'os-trapezium', 'os-trapezoideum', 'os-capitatum', 'os-hamatum'];
const finger = ['ossa-metacarpi', 'phalanges-proximales-manus', 'phalanges-mediae-manus', 'phalanges-distales-manus'];
const handskelett = ['radius', 'ulna', ...handwurzel, ...finger];
const skelett = ['clavicula', 'scapula', 'humerus', ...handskelett];

export const themenArm = [
  { id: 'arm-skelett', titel: 'Armskelett', la: 'Ossa membri superioris', kurz: 'Gliederung, alle Knochen mit Baumerkmalen und die acht Handwurzelknochen.', b,
    modell: { ids: skelett, blick: 'vorn' },
    teile: [
      { art: 'text', text: 'Die obere Extremität besteht aus dem **Schultergürtel** (Cingulum pectorale) und dem **freien Teil** (Pars libera). Der Schultergürtel ist nur über das Sternoklavikulargelenk gelenkig mit dem Rumpf verbunden, sonst hält ihn Muskulatur.' },
      { art: 'tabelle', titel: 'Gliederung', kopf: ['Abschnitt', 'Knochen'], zeilen: [
        ['Schultergürtel', [L('clavicula'), L('scapula')]], ['Oberarm (Brachium)', L('humerus')], ['Unterarm (Antebrachium)', [L('radius', 'Radius (lateral)'), L('ulna', 'Ulna (medial)')]],
        ['Handwurzel (Carpus)', '8 Ossa carpi in zwei Reihen'], ['Mittelhand (Metacarpus)', L('ossa-metacarpi')], ['Finger (Digiti manus)', '14 Phalangen: Daumen 2, Finger II bis V je 3'],
      ] },
      { art: 'tabelle', titel: 'Wichtige Baumerkmale', breit: true, kopf: ['Knochen', 'Baumerkmale', 'Bedeutung'], zeilen: [
        [L('clavicula'), ['Extremitas sternalis und acromialis', 'Tuberculum conoideum, Linea trapezoidea', 'Impressio lig. costoclavicularis'], 'Medial nach vorn, lateral nach hinten gewölbt. Unten setzen die Bänder an, die sie an Scapula und erster Rippe halten.'],
        [L('scapula'), ['Spina scapulae, Acromion, Processus coracoideus', 'Cavitas glenoidalis, Tuberculum supraglenoidale und infraglenoidale', 'Fossa supraspinata, infraspinata, subscapularis', 'Incisura scapulae'], 'Spina etwa in Höhe Th3, Angulus inferior etwa in Höhe Th7. Am Processus coracoideus: M. pectoralis minor, M. coracobrachialis, Caput breve des M. biceps.'],
        [L('humerus') + ' proximal', ['Caput, Collum anatomicum, Collum chirurgicum', 'Tuberculum majus und minus, Sulcus intertubercularis'], 'Tuberculum majus: Mm. supraspinatus, infraspinatus, teres minor. Tuberculum minus: M. subscapularis.'],
        [L('humerus') + ' Schaft und distal', ['Tuberositas deltoidea, Sulcus nervi radialis', 'Capitulum (lateral), Trochlea (medial)', 'Epicondylus lateralis und medialis, Sulcus nervi ulnaris', 'Fossa coronoidea, radialis, olecrani'], 'Epicondylus lateralis: Ursprung der Strecker. Epicondylus medialis: Ursprung der Beuger.'],
        [L('radius'), ['Caput mit Fovea und Circumferentia articularis, Collum', 'Tuberositas radii', 'Processus styloideus, Tuberculum dorsale (Lister)', 'Incisura ulnaris, Facies articularis carpalis'], 'Trägt distal die Handwurzel. Der Processus styloideus reicht weiter nach distal als der der Ulna.'],
        [L('ulna'), ['Olecranon, Processus coronoideus, Incisura trochlearis', 'Incisura radialis, Tuberositas ulnae', 'Caput und Processus styloideus ulnae'], 'Umgreift proximal die Trochlea humeri und führt die Scharnierbewegung.'],
      ] },
      { art: 'tabelle', titel: 'Handwurzelknochen von radial nach ulnar', kopf: ['Reihe', 'Knochen', 'Besonderheit'], zeilen: handwurzel.map((id, i) => [i < 4 ? 'Proximal' : 'Distal', L(id), ['Häufigste Fraktur der Handwurzel, tastbar in der Foveola radialis', 'Luxiert am häufigsten, liegt in der Mitte am Boden des Karpaltunnels', 'Liegt dorsal des Os pisiforme', 'Sesambein in der Sehne des M. flexor carpi ulnaris', 'Trägt das Daumensattelgelenk', 'Kleinster Knochen der distalen Reihe', 'Größter Handwurzelknochen, verknöchert als erster', 'Hamulus begrenzt die Guyon-Loge'][i]]) },
      { art: 'merke', text: 'Merkspruch: „Es fuhr ein **Kahn** im **Mondenschein** **dreieckig** um das **Erbsenbein**. **Vieleck groß** und **Vieleck klein**, der **Kopf**, der muss am **Haken** sein.“ Das ergibt Os scaphoideum, lunatum, triquetrum, pisiforme, trapezium, trapezoideum, capitatum, hamatum.' },
      { art: 'text', text: 'Handwurzel und [[retinaculum-musculorum-flexorum|Retinaculum musculorum flexorum]] bilden den [[canalis-carpi|Karpaltunnel]]. Seine Ränder sind die **Eminentia carpi radialis** (Os scaphoideum, Os trapezium) und die **Eminentia carpi ulnaris** (Os pisiforme, Hamulus ossis hamati).' },
      { art: 'klinik', text: 'Typische Nervenschäden bei Humerusfrakturen: Collum chirurgicum und [[n-axillaris|N. axillaris]], Schaft und [[n-radialis|N. radialis]], suprakondylär und [[n-medianus|N. medianus]], Epicondylus medialis und [[n-ulnaris|N. ulnaris]].' },
    ] },

  { id: 'arm-schultergelenke', titel: 'Schlüsselbein- und Schultergelenk', la: 'Articulationes cinguli pectoralis et humeri', kurz: 'Drei echte Gelenke, zwei Gleitlager, ihre Bänder und Bewegungsumfänge.', b,
    modell: { ids: ['clavicula', 'scapula', 'humerus', 'manubrium-sterni', 'costa-prima', 'art-sternoclavicularis', 'lig-sternoclaviculare-anterius', 'lig-interclaviculare', 'lig-costoclaviculare', 'art-acromioclavicularis', 'lig-acromioclaviculare', 'lig-coracoclaviculare', 'lig-coracoacromiale', 'lig-coracohumerale', 'art-humeri', 'ligg-glenohumeralia', 'labrum-glenoidale'], blick: 'vorn' },
    teile: [
      { art: 'text', text: 'Der Arm bewegt sich in fünf Verbindungen gleichzeitig. Echte Gelenke sind [[art-sternoclavicularis|Sternoklavikular-]], [[art-acromioclavicularis|Akromioklavikular-]] und [[art-humeri|Schultergelenk]]. Dazu kommen als Nebengelenke das [[art-scapulothoracica|Schulterblatt-Thorax-Gleitlager]] und der [[bursa-subacromialis|subakromiale Gleitraum]].' },
      { art: 'tabelle', titel: 'Gelenke im Vergleich', breit: true, kopf: ['Gelenk', 'Gelenkart', 'Bänder', 'Bewegungsumfang'], zeilen: [
        [L('art-sternoclavicularis'), 'Sattelform mit Discus articularis, funktionell Kugelgelenk, 3 Freiheitsgrade', [L('lig-sternoclaviculare-anterius'), L('lig-sternoclaviculare-posterius'), L('lig-interclaviculare'), L('lig-costoclaviculare')], ['Elevation/Depression 40/0/10°', 'Protraktion/Retraktion 30/0/25°', 'Rotation etwa 40°']],
        [L('art-acromioclavicularis'), 'Planes Gelenk, Discus oft unvollständig', [L('lig-acromioclaviculare'), L('lig-coracoclaviculare') + ' (Lig. trapezoideum, Lig. conoideum)'], 'Kleine Gleit- und Drehbewegungen'],
        [L('art-humeri'), 'Kugelgelenk, 3 Freiheitsgrade', [L('ligg-glenohumeralia'), L('lig-coracohumerale'), L('lig-coracoacromiale') + ' (Schulterdach)'], ['Anteversion/Retroversion 170/0/40°', 'Abduktion/Adduktion 180/0/40°', 'Außen-/Innenrotation bei anliegendem Arm 60/0/95°', 'Außen-/Innenrotation bei 90° Abduktion 70–90/0/70°']],
      ] },
      { art: 'text', text: 'Die Werte für den Arm gelten **mit Bewegung des Schultergürtels** und bei den Endstellungen auch der Wirbelsäule. Im Schultergelenk allein sind etwa 90° Abduktion möglich, weil dann das Tuberculum majus an das Schulterdach stößt. Durch Außenrotation weicht es aus.' },
      { art: 'tabelle', titel: 'Heben des Arms über die Seite (Abduktion und Elevation)', kopf: ['Phase', 'Was sich bewegt', 'Wichtige Muskeln'], zeilen: [
        ['Beginn bis etwa 90°', 'Vor allem das Schultergelenk, die Scapula dreht schon früh mit', [L('m-deltoideus'), L('m-supraspinatus')]],
        ['Etwa 90 bis 150°', 'Zunehmend Drehung der Scapula, Angulus inferior nach lateral', [L('m-serratus-anterior'), L('m-trapezius')]],
        ['Etwa 150 bis 180°', 'Zusätzlich Streckung bzw. Seitneigung der Wirbelsäule', 'Rückenmuskeln'],
      ] },
      { art: 'merke', text: 'Humeroskapulärer Rhythmus 2 : 1. Von 180° Elevation entfallen etwa 120° auf das Schultergelenk und 60° auf die Drehung der Scapula.' },
      { art: 'tabelle', titel: 'Sicherung des Schultergelenks', kopf: ['Struktur', 'Aufgabe'], zeilen: [
        [L('labrum-glenoidale'), 'Vergrößert die Pfanne, die nur etwa ein Drittel bis ein Viertel der Kopffläche ausmacht.'],
        ['Kapsel mit ' + L('ligg-glenohumeralia'), 'Vorn verstärkt, unten schlaff (Recessus axillaris). Unten fehlt auch die Muskelsicherung.'],
        [L('lig-coracoacromiale', 'Schulterdach'), 'Acromion, Lig. coracoacromiale und Processus coracoideus halten den Kopf von oben.'],
        ['[[thema:arm-rotatoren|Rotatorenmanschette]]', 'Wichtigste Sicherung: zentriert den Kopf in der Pfanne.'],
      ] },
      { art: 'klinik', text: 'Die Schulter luxiert meist nach vorn unten. Der [[n-axillaris|N. axillaris]] kann dabei gedehnt werden. Bei der Schultereckgelenksprengung nach Tossy III sind Lig. acromioclaviculare und Lig. coracoclaviculare gerissen.' },
    ] },

  { id: 'arm-rotatoren', titel: 'Rotatorenmanschette und Bursen', la: 'Musculi et bursae regionis scapularis', kurz: 'Vier Muskeln, die den Humeruskopf zentrieren, und die Schleimbeutel der Schulter.', b,
    modell: { ids: ['scapula', 'humerus', 'clavicula', 'm-supraspinatus', 'm-infraspinatus', 'm-teres-minor', 'm-subscapularis', 'lig-coracoacromiale', ...ids('hilfs', 'Bursen der Schulter')], blick: 'hinten' },
    teile: [
      { art: 'text', text: 'Die Sehnen der vier Muskeln strahlen in die Kapsel des Schultergelenks ein und umfassen den Humeruskopf vorn, oben und hinten. Sie pressen ihn in die Pfanne und verhindern, dass der M. deltoideus ihn bei der Abduktion nach oben unter das Schulterdach zieht.' },
      uafi('Muskeln der Rotatorenmanschette', 'Rotatorenmanschette'),
      { art: 'merke', text: 'Reihenfolge der Ansätze am Tuberculum majus von oben nach hinten unten: **S**upraspinatus, **I**nfraspinatus, **T**eres minor. Am Tuberculum minus: **S**ubscapularis. Kurz: „SITS“.' },
      { art: 'tabelle', titel: 'Einfache Funktionsprüfung', kopf: ['Muskel', 'Test'], zeilen: [
        [L('m-supraspinatus'), 'Jobe-Test: 90° abduzierter, leicht nach vorn geführter und innenrotierter Arm gegen Widerstand. Drop-Arm-Test bei großem Riss.'],
        [L('m-infraspinatus') + ' und ' + L('m-teres-minor'), 'Außenrotation bei anliegendem Oberarm und gebeugtem Ellenbogen gegen Widerstand.'],
        [L('m-subscapularis'), 'Lift-off-Test: Der Handrücken liegt auf dem Rücken und wird nach hinten abgehoben.'],
      ] },
      { art: 'tabelle', titel: 'Bursen der Schulter', kopf: ['Bursa', 'Lage', 'Verbindung oder Klinik'], zeilen: [
        [L('bursa-subacromialis'), 'Zwischen Schulterdach und Supraspinatussehne', 'Impingement-Syndrom, normalerweise keine Verbindung zum Gelenk'],
        [L('bursa-subdeltoidea'), 'Zwischen M. deltoideus und Tuberculum majus', 'Meist mit der Bursa subacromialis verbunden'],
        [L('bursa-subtendinea-m-subscapularis'), 'Zwischen Subskapularissehne und Kapsel', 'Regelmäßig mit der Gelenkhöhle verbunden'],
        [L('bursa-m-coracobrachialis'), 'Unter dem Ursprung des M. coracobrachialis', 'Nahe der Bursa subcoracoidea'],
        [L('bursa-subtendinea-m-infraspinati'), 'Zwischen Infraspinatussehne und Kapsel', 'Selten mit dem Gelenk verbunden'],
        [L('bursa-subtendinea-m-teretis-majoris'), 'Zwischen Teres-major-Sehne und Humerus', 'Ohne Verbindung'],
        [L('bursa-subtendinea-m-trapezii'), 'Am medialen Ende der Spina scapulae', 'Ohne Verbindung'],
        [L('bursa-subcutanea-acromialis'), 'Zwischen Haut und Acromion', 'Kann durch Druck gereizt werden'],
      ] },
      { art: 'klinik', text: 'Bei einem Riss der Supraspinatussehne verbindet sich die Bursa subacromialis mit der Gelenkhöhle. Der schmerzhafte Bogen liegt zwischen etwa 60 und 120° Abduktion.' },
    ] },

  { id: 'arm-ellenbogen', titel: 'Ellbogengelenk und Unterarmverbindungen', la: 'Articulatio cubiti', kurz: 'Drei Teilgelenke in einer Kapsel, Bänder, Pronation und Supination.', b,
    modell: { ids: ['humerus', 'radius', 'ulna', 'art-cubiti', 'lig-collaterale-ulnare', 'lig-collaterale-radiale', 'lig-anulare-radii', 'chorda-obliqua', 'membrana-interossea-antebrachii', 'art-radioulnaris-distalis'], blick: 'vorn' },
    teile: [
      { art: 'tabelle', titel: 'Die drei Teilgelenke', kopf: ['Gelenk', 'Gelenkflächen', 'Gelenkart', 'Bewegung'], zeilen: [
        [L('art-humeroulnaris'), 'Trochlea humeri, Incisura trochlearis ulnae', 'Scharniergelenk', 'Flexion, Extension'],
        [L('art-humeroradialis'), 'Capitulum humeri, Fovea articularis radii', 'Kugelgelenk der Form nach', 'Flexion, Extension, Pronation, Supination'],
        [L('art-radioulnaris-proximalis'), 'Circumferentia articularis radii, Incisura radialis ulnae', 'Zapfengelenk', 'Pronation, Supination'],
      ] },
      { art: 'tabelle', titel: 'Bänder', kopf: ['Band', 'Verlauf', 'Aufgabe'], zeilen: [
        [L('lig-collaterale-ulnare'), 'Epicondylus medialis zu Processus coronoideus und Olecranon', 'Gegen Aufklappen nach medial (Valgus)'],
        [L('lig-collaterale-radiale'), 'Epicondylus lateralis zum Lig. anulare radii', 'Gegen Aufklappen nach lateral (Varus)'],
        [L('lig-anulare-radii'), 'Ringförmig um das Caput radii, beide Enden an der Ulna', 'Führt den Radiuskopf bei der Drehung'],
        [L('lig-quadratum'), 'Incisura radialis ulnae zum Collum radii', 'Begrenzt die Drehung'],
        [L('membrana-interossea-antebrachii'), 'Radius schräg nach distal zur Ulna', 'Überträgt Kraft, Ursprung tiefer Muskeln'],
        [L('chorda-obliqua'), 'Tuberositas ulnae zum Radius', 'Begrenzt vermutlich die Supination'],
      ] },
      { art: 'liste', titel: 'Bewegungsumfang (Neutral-Null)', punkte: ['Flexion/Extension etwa **150/0/0 bis 10°**. Die Beugung bremst der Weichteilkontakt, die Streckung das Olecranon in der Fossa olecrani.', 'Supination/Pronation etwa **80–90/0/80–90°**, bei gebeugtem Ellenbogen gemessen, damit das Schultergelenk nicht mitdreht.', 'Nullstellung für die Drehung: Der Daumen zeigt nach oben.'] },
      { art: 'text', text: 'Bei der Umwendbewegung drehen sich proximales und [[art-radioulnaris-distalis|distales Radioulnargelenk]] zusammen. Die Achse läuft vom Caput radii zum Caput ulnae. In **Supination** stehen Radius und Ulna parallel, in **Pronation** überkreuzt der Radius die Ulna.' },
      { art: 'tabelle', titel: 'Muskeln nach Bewegung', kopf: ['Bewegung', 'Hauptmuskeln', 'Hilfsmuskeln'], zeilen: [
        ['Flexion', [L('m-biceps-brachii'), L('m-brachialis'), L('m-brachioradialis')], 'M. pronator teres, oberflächliche Beuger, radiale Handstrecker'],
        ['Extension', L('m-triceps-brachii'), L('m-anconeus')],
        ['Supination', [L('m-biceps-brachii', 'M. biceps brachii (Ellenbogen gebeugt)'), L('m-supinator')], L('m-brachioradialis', 'M. brachioradialis (aus Pronation)')],
        ['Pronation', [L('m-pronator-teres'), L('m-pronator-quadratus')], [L('m-flexor-carpi-radialis'), L('m-brachioradialis', 'M. brachioradialis (aus Supination)')]],
      ] },
      { art: 'klinik', text: '**Hueter-Dreieck:** In Beugung bilden Epicondylus medialis, Epicondylus lateralis und Olecranon ein Dreieck, in Streckung liegen sie auf einer Linie. Bei einer Luxation ist die Anordnung gestört, bei einer suprakondylären Fraktur bleibt sie erhalten. **Chassaignac-Lähmung:** Bei Kleinkindern rutscht der Radiuskopf durch Zug am Arm teilweise aus dem [[lig-anulare-radii|Lig. anulare radii]].' },
    ] },

  { id: 'arm-handgelenke', titel: 'Hand- und Fingergelenke', la: 'Articulationes manus', kurz: 'Vom Radiokarpalgelenk bis zum Fingerendgelenk mit Bändern und Bewegungsumfang.', b,
    modell: { ids: [...handskelett, ...ids('gelenke', 'Handgelenke', 'Mittelhandgelenke', 'Fingergelenke').filter((x) => !['art-radiocarpalis', 'artt-metacarpophalangeae', 'artt-interphalangeae-manus'].includes(x)), 'art-radioulnaris-distalis', 'discus-ulnocarpalis'], blick: 'vorn' },
    teile: [
      { art: 'tabelle', titel: 'Gelenke der Hand', breit: true, kopf: ['Gelenk', 'Partner', 'Gelenkart', 'Bewegungsumfang'], zeilen: [
        [L('art-radioulnaris-distalis'), 'Caput ulnae, Incisura ulnaris radii', 'Zapfengelenk', 'Supination/Pronation 80–90/0/80–90° (mit dem proximalen Gelenk)'],
        [L('art-radiocarpalis') + ' (proximales Handgelenk)', 'Radius mit Discus articularis, proximale Reihe ohne Os pisiforme', 'Eigelenk', ['Mit dem distalen Handgelenk:', 'Dorsalextension/Palmarflexion etwa 60/0/70°', 'Radialabduktion/Ulnarabduktion etwa 20/0/40°']],
        [L('art-mediocarpalis') + ' (distales Handgelenk)', 'Proximale und distale Reihe', 'Verzahntes Scharniergelenk', 'Wirkt mit dem proximalen Handgelenk zusammen'],
        [L('art-carpometacarpalis-pollicis') + ' (Daumensattelgelenk)', 'Os trapezium, Os metacarpi I', 'Sattelgelenk', 'Abduktion/Adduktion und Flexion/Extension je etwa 40–60° insgesamt, Opposition als Kombination'],
        [L('artt-carpometacarpales'), 'Distale Reihe, Ossa metacarpi II–V', 'Straffe Gelenke', 'II und III fast unbeweglich, V am beweglichsten'],
        [L('artt-metacarpophalangeae') + ' (MCP)', 'Caput ossis metacarpi, Phalanx proximalis', 'II–V Kugelgelenk der Form nach, Daumen Scharniergelenk', ['II–V: Flexion/Extension 90/0/30–45°, Ab-/Adduktion je etwa 20°', 'Daumen: Flexion/Extension etwa 50/0/0°']],
        [L('artt-interphalangeae-manus') + ' (PIP, DIP)', 'Benachbarte Phalangen', 'Scharniergelenke', ['PIP: Flexion/Extension 100/0/0°', 'DIP: 70–90/0/0–5°', 'Daumenendgelenk: 80/0/10°']],
      ] },
      { art: 'merke', text: 'Die Neutral-Null-Werte sind Richtwerte und schwanken zwischen Lehrbüchern und Menschen, am Handgelenk z. B. zwischen 40 und 70° für die Dorsalextension. Entscheidend ist der Vergleich mit der Gegenseite.' },
      { art: 'tabelle', titel: 'Bänder der Handgelenke', kopf: ['Band', 'Verlauf', 'Aufgabe'], zeilen: [
        [L('lig-radiocarpale-palmare'), 'Radius zu Os scaphoideum, lunatum, capitatum', 'Kräftigster Zug, bremst die Dorsalextension'],
        [L('lig-radiocarpale-dorsale'), 'Radius zu Os lunatum und triquetrum', 'Bremst die Palmarflexion'],
        [L('discus-ulnocarpalis', 'Discus articularis mit Ligg. ulnocarpalia (TFCC)'), 'Radius und Ulna zu Os lunatum, triquetrum, capitatum', 'Stabilisiert die ulnare Seite'],
        [L('lig-collaterale-carpi-radiale'), 'Processus styloideus radii zum Os scaphoideum', 'Bremst die Ulnarabduktion'],
        [L('lig-collaterale-carpi-ulnare'), 'Processus styloideus ulnae zu Os triquetrum und pisiforme', 'Bremst die Radialabduktion'],
        [L('lig-carpi-radiatum'), 'Strahlenförmig vom Os capitatum', 'Hält die Handwurzel zusammen'],
        [L('ligg-intercarpalia-interossea'), 'Zwischen Knochen derselben Reihe', 'Verbinden die Reihe zu einer Einheit'],
      ] },
      { art: 'tabelle', titel: 'Bänder von Mittelhand und Fingern', kopf: ['Band', 'Besonderheit'], zeilen: [
        [L('ligg-collateralia-metacarpophalangea'), 'In Beugung gespannt, in Streckung locker: Die Finger lassen sich nur gestreckt gut spreizen.'],
        [L('lig-metacarpale-transversum-profundum'), 'Verbindet die Köpfe der Ossa metacarpi II–V. Interossei liegen dorsal davon, Lumbricales palmar.'],
        [L('ligg-interphalangea-manus'), 'Seitenbänder und palmare Faserknorpelplatten, verhindern die Überstreckung.'],
      ] },
      { art: 'klinik', text: 'Fingerarthrose: **Heberden** am Endgelenk, **Bouchard** am Mittelgelenk, **Rhizarthrose** am Daumensattelgelenk. Die rheumatoide Arthritis beginnt meist an Grund- und Mittelgelenken und spart die Endgelenke in der Regel aus. **Skidaumen:** Riss des ulnaren Seitenbands am Daumengrundgelenk.' },
    ] },

  { id: 'arm-schultermuskeln', titel: 'Muskeln von Schultergürtel und Schulter', la: 'Musculi cinguli pectoralis et humeri', kurz: 'Vom Rumpf zu Scapula und Humerus: Ursprung, Ansatz, Funktion, Innervation und Ausfall.', b,
    modell: { ids: ['clavicula', 'scapula', 'humerus', 'manubrium-sterni', ...ids('muskeln', 'Rumpf-Schultergürtel-Muskeln', 'Rumpf-Arm-Muskeln', 'Schultermuskeln', 'Rotatorenmanschette')], blick: 'hinten' },
    teile: [
      uafi('Vom Rumpf zum Schultergürtel', 'Rumpf-Schultergürtel-Muskeln'),
      uafi('Vom Rumpf zum Humerus', 'Rumpf-Arm-Muskeln'),
      uafi('Vom Schultergürtel zum Humerus', 'Schultermuskeln'),
      { art: 'text', text: 'Die vier Muskeln der Rotatorenmanschette stehen auf einer eigenen Seite: [[thema:arm-rotatoren|Rotatorenmanschette und Bursen]].' },
      { art: 'tabelle', titel: 'Bewegungen des Schultergürtels', kopf: ['Bewegung', 'Muskeln'], zeilen: [
        ['Elevation', [L('m-trapezius', 'M. trapezius (Pars descendens)'), L('m-levator-scapulae'), 'Mm. rhomboidei']],
        ['Depression', [L('m-trapezius', 'M. trapezius (Pars ascendens)'), L('m-pectoralis-minor'), L('m-subclavius'), 'indirekt M. latissimus dorsi, M. pectoralis major']],
        ['Protraktion (nach vorn)', [L('m-serratus-anterior'), L('m-pectoralis-minor'), 'indirekt M. pectoralis major']],
        ['Retraktion (nach hinten)', [L('m-trapezius', 'M. trapezius (Pars transversa)'), L('m-rhomboideus-major'), L('m-rhomboideus-minor')]],
        ['Drehung, Angulus inferior nach lateral', [L('m-serratus-anterior', 'M. serratus anterior (Pars inferior)'), L('m-trapezius', 'M. trapezius (Partes descendens und ascendens)')]],
        ['Drehung, Angulus inferior nach medial', [L('m-levator-scapulae'), 'Mm. rhomboidei', L('m-pectoralis-minor')]],
      ] },
      { art: 'tabelle', titel: 'Bewegungen im Schultergelenk', kopf: ['Bewegung', 'Wichtigste Muskeln', 'Nerven'], zeilen: [
        ['Abduktion', [L('m-deltoideus', 'M. deltoideus (Pars acromialis)'), L('m-supraspinatus'), 'Caput longum des M. biceps'], 'N. axillaris, N. suprascapularis, N. musculocutaneus'],
        ['Adduktion', [L('m-pectoralis-major'), L('m-latissimus-dorsi'), L('m-teres-major'), 'Caput longum des M. triceps'], 'Nn. pectorales, N. thoracodorsalis, Nn. subscapulares, N. radialis'],
        ['Anteversion', [L('m-deltoideus', 'M. deltoideus (Pars clavicularis)'), L('m-pectoralis-major'), L('m-biceps-brachii'), L('m-coracobrachialis')], 'N. axillaris, Nn. pectorales, N. musculocutaneus'],
        ['Retroversion', [L('m-latissimus-dorsi'), L('m-teres-major'), L('m-deltoideus', 'M. deltoideus (Pars spinalis)'), 'Caput longum des M. triceps'], 'N. thoracodorsalis, Nn. subscapulares, N. axillaris, N. radialis'],
        ['Innenrotation', [L('m-subscapularis'), L('m-pectoralis-major'), L('m-latissimus-dorsi'), L('m-teres-major')], 'Nn. subscapulares, Nn. pectorales, N. thoracodorsalis'],
        ['Außenrotation', [L('m-infraspinatus'), L('m-teres-minor'), L('m-deltoideus', 'M. deltoideus (Pars spinalis)')], 'N. suprascapularis, N. axillaris'],
      ] },
      { art: 'klinik', text: '**Scapula alata:** Der mediale Rand steht ab. Bei Lähmung des M. serratus anterior ([[n-thoracicus-longus|N. thoracicus longus]]) ist das beim Abstützen gegen die Wand am deutlichsten. Bei Trapeziuslähmung steht die Schulter tiefer und die Scapula steht vor allem bei Abduktion ab.' },
    ] },

  { id: 'arm-armmuskeln', titel: 'Muskeln von Ober- und Unterarm', la: 'Musculi brachii et antebrachii', kurz: 'Gruppen und Schichten mit Ursprung, Ansatz, Funktion, Innervation und Ausfall.', b,
    modell: { ids: ['scapula', ...handskelett, 'humerus', ...arm.muskeln.filter((m) => /^(Oberarm|Unterarm)/.test(m.grp)).map((m) => m.id)], blick: 'vorn' },
    teile: [
      { art: 'text', text: 'Am Oberarm trennen zwei Septa intermuscularia die **Beuger** (N. musculocutaneus) von den **Streckern** (N. radialis). Am Unterarm gibt es eine Beuger-, eine Strecker- und eine radiale Gruppe. Die Beuger versorgt der N. medianus, mit Ausnahme des M. flexor carpi ulnaris und des ulnaren Teils des M. flexor digitorum profundus (N. ulnaris).' },
      uafi('Oberarm', 'Oberarm, Beuger', 'Oberarm, Strecker'),
      uafi('Unterarm, oberflächliche Beuger', 'Unterarm, oberflächliche Beuger'),
      uafi('Unterarm, tiefe Beuger', 'Unterarm, tiefe Beuger'),
      uafi('Unterarm, Radialisgruppe', 'Unterarm, Radialisgruppe'),
      uafi('Unterarm, oberflächliche Strecker', 'Unterarm, oberflächliche Strecker'),
      uafi('Unterarm, tiefe Strecker', 'Unterarm, tiefe Strecker'),
      { art: 'tabelle', titel: 'Lagebeziehungen in Schichten', breit: true, kopf: ['Region', 'Schicht', 'Muskeln', 'Leitungsbahnen dazwischen'], zeilen: [
        ['Oberarm vorn', 'Oberflächlich', L('m-biceps-brachii'), 'Medial daneben A. brachialis und N. medianus im Sulcus bicipitalis medialis'],
        ['Oberarm vorn', 'Tief', [L('m-coracobrachialis', 'M. coracobrachialis (proximal)'), L('m-brachialis', 'M. brachialis (distal)')], 'Zwischen M. biceps und M. brachialis: ' + L('n-musculocutaneus')],
        ['Oberarm hinten', 'Oberflächlich', 'Caput longum (medial) und Caput laterale des ' + L('m-triceps-brachii'), 'Zwischen Caput laterale und mediale am Knochen: ' + L('n-radialis') + ', ' + L('a-profunda-brachii')],
        ['Oberarm hinten', 'Tief', 'Caput mediale', 'Medial im Caput mediale bzw. darauf: N. ulnaris mit A. collateralis ulnaris superior'],
        ['Unterarm vorn', '1. Schicht, von radial nach ulnar', [L('m-pronator-teres'), L('m-flexor-carpi-radialis'), L('m-palmaris-longus'), L('m-flexor-carpi-ulnaris')], 'Unter dem M. flexor carpi ulnaris: N. und A. ulnaris'],
        ['Unterarm vorn', '2. Schicht', L('m-flexor-digitorum-superficialis'), 'Zwischen 2. und 3. Schicht: ' + L('n-medianus')],
        ['Unterarm vorn', '3. Schicht', [L('m-flexor-pollicis-longus', 'M. flexor pollicis longus (radial)'), L('m-flexor-digitorum-profundus', 'M. flexor digitorum profundus (ulnar)')], 'Zwischen beiden auf der Membrana interossea: N. interosseus antebrachii anterior, A. interossea anterior'],
        ['Unterarm vorn', '4. Schicht, distal', L('m-pronator-quadratus'), 'Direkt auf Radius, Ulna und Membrana interossea'],
        ['Unterarm radial', 'Von vorn nach hinten', [L('m-brachioradialis'), L('m-extensor-carpi-radialis-longus'), L('m-extensor-carpi-radialis-brevis')], 'Unter dem M. brachioradialis: A. radialis, R. superficialis des N. radialis'],
        ['Unterarm hinten', 'Oberflächlich, von radial nach ulnar', [L('m-extensor-digitorum'), L('m-extensor-digiti-minimi'), L('m-extensor-carpi-ulnaris')], 'Zwischen beiden Schichten: R. profundus des N. radialis, A. interossea posterior'],
        ['Unterarm hinten', 'Tief, von proximal nach distal', [L('m-supinator'), L('m-abductor-pollicis-longus'), L('m-extensor-pollicis-brevis'), L('m-extensor-pollicis-longus'), L('m-extensor-indicis')], 'Der R. profundus durchquert den M. supinator'],
      ] },
      { art: 'tabelle', titel: 'Bewegungen in den Handgelenken', kopf: ['Bewegung', 'Muskeln'], zeilen: [
        ['Dorsalextension', [L('m-extensor-carpi-radialis-longus'), L('m-extensor-carpi-radialis-brevis'), L('m-extensor-carpi-ulnaris'), L('m-extensor-digitorum')]],
        ['Palmarflexion', [L('m-flexor-digitorum-superficialis'), L('m-flexor-digitorum-profundus'), L('m-flexor-carpi-ulnaris'), L('m-flexor-carpi-radialis')]],
        ['Radialabduktion', [L('m-extensor-carpi-radialis-longus'), L('m-flexor-carpi-radialis'), L('m-abductor-pollicis-longus'), L('m-extensor-pollicis-brevis')]],
        ['Ulnarabduktion', [L('m-extensor-carpi-ulnaris'), L('m-flexor-carpi-ulnaris')]],
      ] },
      { art: 'merke', text: 'Ursprung am **Epicondylus medialis**: oberflächliche Beuger (Golferellenbogen). Ursprung am **Epicondylus lateralis**: oberflächliche Strecker (Tennisellenbogen). Zum kräftigen Faustschluss gehört Dorsalextension im Handgelenk, sonst sind die langen Beuger aktiv insuffizient.' },
    ] },

  { id: 'arm-hand', titel: 'Hand: Muskeln, Sehnenscheiden, Aponeurosen', la: 'Manus', kurz: 'Lumbricales und Interossei, Daumen- und Kleinfingerballen, sechs Strecksehnenfächer.', b,
    modell: { ids: [...handskelett, ...ids('muskeln', 'Mittelhandmuskeln', 'Thenarmuskeln', 'Hypothenarmuskeln'), 'retinaculum-musculorum-flexorum', 'retinaculum-musculorum-extensorum', ...ids('hilfs', 'Dorsale Sehnenscheiden', 'Palmare Sehnenscheiden')], blick: 'vorn' },
    teile: [
      uafi('Mittelhandmuskeln', 'Mittelhandmuskeln'),
      { art: 'merke', text: '**PAD** und **DAB**: palmare Interossei adduzieren, dorsale abduzieren. Bezugsachse ist der Mittelfinger. Alle Interossei und Lumbricales beugen das Grundgelenk und strecken Mittel- und Endgelenk. Fallen sie aus, entsteht die Krallenstellung.' },
      { art: 'tabelle', titel: 'Daumen- und Kleinfingerballen (Funktion und Innervation)', kopf: ['Muskel', 'Funktion', 'Innervation'], zeilen: [...muskeln('Thenarmuskeln', 'Hypothenarmuskeln')].map((m) => [L(m.id), m.funktion, m.innervation]) },
      { art: 'merke', text: 'Der N. medianus versorgt an der Hand nur M. **a**bductor pollicis brevis, M. **o**pponens pollicis, Caput superficiale des M. **f**lexor pollicis brevis und die Lumbricales I und II. Alle übrigen Handmuskeln versorgt der N. ulnaris.' },
      { art: 'tabelle', titel: 'Sechs Strecksehnenfächer von radial nach ulnar', kopf: ['Fach', 'Inhalt', 'Besonderheit'], zeilen: [
        [L('vagina-dorsalis-1', '1. Fach'), [L('m-abductor-pollicis-longus'), L('m-extensor-pollicis-brevis')], 'Tendovaginitis de Quervain'],
        [L('vagina-dorsalis-2', '2. Fach'), [L('m-extensor-carpi-radialis-longus'), L('m-extensor-carpi-radialis-brevis')], 'Radial des Tuberculum dorsale (Lister)'],
        [L('vagina-dorsalis-3', '3. Fach'), L('m-extensor-pollicis-longus'), 'Ulnar des Tuberculum dorsale, kreuzt das 2. Fach'],
        [L('vagina-dorsalis-4', '4. Fach'), [L('m-extensor-digitorum'), L('m-extensor-indicis')], 'Am Boden N. interosseus antebrachii posterior'],
        [L('vagina-dorsalis-5', '5. Fach'), L('m-extensor-digiti-minimi'), 'Über dem distalen Radioulnargelenk'],
        [L('vagina-dorsalis-6', '6. Fach'), L('m-extensor-carpi-ulnaris'), 'In der Rinne am Caput ulnae'],
      ] },
      { art: 'merke', text: 'Anzahl der Sehnenmuskeln je Fach von radial nach ulnar: **2, 2, 1, 2, 1, 1**. Die Fächer entstehen durch Septen des [[retinaculum-musculorum-extensorum|Retinaculum musculorum extensorum]]. Zwischen den Sehnen des M. extensor digitorum liegen auf dem Handrücken die Connexus intertendinei.' },
      { art: 'tabelle', titel: 'Palmare Sehnenscheiden', kopf: ['Scheide', 'Ausdehnung'], zeilen: [
        [L('vagina-communis-musculorum-flexorum'), 'Oberflächliche und tiefe Fingerbeuger im Karpaltunnel, meist mit der Scheide des Kleinfingers verbunden'],
        [L('vagina-tendinis-m-flexoris-pollicis-longi'), 'Durchgehend vom Karpaltunnel bis zum Daumenendglied'],
        [L('vagina-tendinis-m-flexoris-carpi-radialis'), 'Eigenes Fach im Retinaculum am Os trapezium'],
        [L('vaginae-synoviales-digitorum-manus'), 'An Zeige-, Mittel- und Ringfinger meist abgeschlossen'],
        [L('vaginae-fibrosae-digitorum-manus'), 'Ringbänder A1 bis A5 und Kreuzbänder C1 bis C3 halten die Sehnen am Knochen'],
      ] },
      { art: 'klinik', text: '**V-Phlegmone:** Eine Entzündung in der Scheide des Kleinfingers kann über die Handwurzel auf den Daumen übergreifen und umgekehrt. An den mittleren drei Fingern bleibt sie eher auf den Finger begrenzt.' },
      { art: 'text', text: 'Die [[aponeurosis-palmaris|Palmaraponeurose]] besteht aus Längszügen zu den Fingern II bis V und Querzügen. Sie setzt die Sehne des [[m-palmaris-longus|M. palmaris longus]] fort, ist fest mit der Haut verbunden und macht den Griff sicher. Bei der **Dupuytren-Kontraktur** schrumpft sie und zieht vor allem Ring- und Kleinfinger in Beugung.' },
      { art: 'tabelle', titel: 'Dorsalaponeurose der Finger', kopf: ['Anteil', 'Zufluss', 'Ziel und Wirkung', 'Riss'], zeilen: [
        ['Mittelzügel', 'M. extensor digitorum, dazu Fasern der Handbinnenmuskeln', 'Basis der Phalanx media: streckt das Mittelgelenk', 'Knopflochdeformität'],
        ['Seitenzügel', 'Mm. interossei, Mm. lumbricales, Fasern des M. extensor digitorum', 'Basis der Phalanx distalis: strecken das Endgelenk', 'Mallet-Finger („Hammerfinger“)'],
      ] },
      { art: 'tabelle', titel: 'Schichten der Hohlhand', kopf: ['Schicht von außen nach innen', 'Inhalt'], zeilen: [
        ['1. Haut und Unterhaut', 'R. palmaris des N. medianus und des N. ulnaris, M. palmaris brevis'],
        ['2. Aponeurose', L('aponeurosis-palmaris')],
        ['3. Unter der Aponeurose', [L('arcus-palmaris-superficialis'), 'Nn. digitales palmares communes']],
        ['4. Beugesehnen', 'Sehnen der langen Fingerbeuger mit Mm. lumbricales'],
        ['5. Tiefe Schicht', [L('arcus-palmaris-profundus'), L('r-profundus-n-ulnaris'), L('m-adductor-pollicis')]],
        ['6. Zwischen den Mittelhandknochen', 'Mm. interossei'],
      ] },
    ] },

  { id: 'arm-plexus', titel: 'Plexus brachialis', la: 'Plexus brachialis', kurz: 'Wurzeln, Trunci, Divisiones, Faszikel und alle Nerven mit Versorgungsgebiet.', b,
    modell: { ids: ['clavicula', 'scapula', 'humerus', 'costa-prima', 'vertebrae-cervicales', 'vertebra-prominens', 'm-scalenus-anterior', 'm-scalenus-medius', 'a-subclavia', 'a-axillaris', ...arm.nerven.filter((n) => !n.ohneNetz && !/^(r-|nn-digitales)/.test(n.id ?? '')).map((n) => n.id ?? n.teilt)], blick: 'vorn' },
    teile: [
      { art: 'zeichnung', bild: 'plexus-brachialis' },
      { art: 'weg', titel: 'Vom Rückenmark zum Arm', sys: 'nerven', schritte: [['Wurzeln', 'Rr. ventrales C5 bis Th1 in der hinteren Skalenuslücke'], ['Trunci', 'superior (C5, C6), medius (C7), inferior (C8, Th1) im seitlichen Halsdreieck'], ['Divisiones', 'Je eine Divisio anterior und posterior hinter der Clavicula'], ['Fasciculi', 'lateralis, medialis, posterior um die A. axillaris in der Achselhöhle'], ['Nerven', 'Lange und kurze Äste zu Schulter, Arm und Hand']] },
      { art: 'tabelle', titel: 'Bau der Faszikel', kopf: ['Fasciculus', 'Entsteht aus', 'Segmente', 'Lange Äste'], zeilen: [
        ['lateralis', 'Divisiones anteriores von Truncus superior und medius', 'C5–C7', [L('n-musculocutaneus'), 'Radix lateralis des ' + L('n-medianus')]],
        ['medialis', 'Divisio anterior des Truncus inferior', 'C8, Th1', [L('n-ulnaris'), 'Radix medialis des ' + L('n-medianus'), L('n-cutaneus-brachii-medialis'), L('n-cutaneus-antebrachii-medialis')]],
        ['posterior', 'Alle drei Divisiones posteriores', 'C5–Th1', [L('n-axillaris'), L('n-radialis')]],
      ] },
      { art: 'tabelle', titel: 'Pars supraclavicularis', kopf: ['Nerv', 'Segmente', 'Motorisch'], zeilen: [
        [L('n-dorsalis-scapulae'), 'C4, C5', 'M. levator scapulae, Mm. rhomboidei'], [L('n-suprascapularis'), 'C4–C6', 'M. supraspinatus, M. infraspinatus'],
        [L('n-thoracicus-longus'), 'C5–C7', 'M. serratus anterior'], [L('n-subclavius'), 'C5, C6', 'M. subclavius'],
      ] },
      { art: 'tabelle', titel: 'Pars infraclavicularis', breit: true, kopf: ['Nerv', 'Faszikel und Segmente', 'Motorisch', 'Sensibel'], zeilen: [
        [L('nn-pectorales'), 'lateralis bzw. medialis, C5–Th1', 'M. pectoralis major und minor', 'Kein Hautgebiet'],
        [L('nn-subscapulares'), 'posterior, C5–C7', 'M. subscapularis, M. teres major', 'Kein Hautgebiet'],
        [L('n-thoracodorsalis'), 'posterior, C6–C8', 'M. latissimus dorsi', 'Kein Hautgebiet'],
        ...['n-axillaris', 'n-musculocutaneus', 'n-radialis', 'n-medianus', 'n-ulnaris'].map((id) => { const n = alle.get(id); return [L(id), ({ 'n-axillaris': 'posterior', 'n-musculocutaneus': 'lateralis', 'n-radialis': 'posterior', 'n-medianus': 'lateralis und medialis', 'n-ulnaris': 'medialis' })[id] + ', ' + n.segment, n.motorisch, n.sensibel]; }),
        [L('n-cutaneus-brachii-medialis'), 'medialis, C8, Th1', 'Keine Muskeln', 'Innenseite des Oberarms'],
        [L('n-cutaneus-antebrachii-medialis'), 'medialis, C8, Th1', 'Keine Muskeln', 'Ulnare Seite des Unterarms'],
      ] },
      { art: 'merke', text: '**Divisiones anteriores** versorgen Beuger, **Divisiones posteriores** Strecker. In der Achselhöhle bilden N. musculocutaneus, N. medianus und N. ulnaris mit der Medianusgabel eine „M“-Figur vor der A. axillaris.' },
      { art: 'tabelle', titel: 'Plexusläsionen', breit: true, kopf: ['Typ', 'Segmente', 'Typische Ursache', 'Ausfall'], zeilen: [
        ['Obere Lähmung (Erb-Duchenne)', 'C5, C6', 'Zug zwischen Kopf und Schulter, z. B. bei der Geburt oder beim Motorradunfall', ['Abduktion und Außenrotation der Schulter, Beugung im Ellenbogen, Supination', 'Haltung: Arm adduziert, innenrotiert, gestreckt, proniert', 'Sensibel: Außenseite von Schulter und Arm']],
        ['Untere Lähmung (Klumpke)', 'C8, Th1', 'Zug am erhobenen Arm, Tumor der Lungenspitze (Pancoast), Halsrippe', ['Kleine Handmuskeln und lange Fingerbeuger, Krallenhand', 'Sensibel: ulnare Seite von Hand und Unterarm', 'Horner-Syndrom möglich (Miosis, Ptosis, scheinbarer Enophthalmus)']],
        ['Komplette Lähmung', 'C5–Th1', 'Schweres Trauma, Wurzelausrisse', 'Arm vollständig schlaff und gefühllos, die Innenseite des Oberarms kann durch Nn. intercostobrachiales ausgespart sein'],
        ['Faszikelläsion', 'je nach Faszikel', 'Schulterluxation, Klavikulafraktur, Druck', ['lateralis: N. musculocutaneus und lateraler Medianusanteil', 'medialis: N. ulnaris und medialer Medianusanteil', 'posterior: N. axillaris und N. radialis']],
      ] },
      { art: 'klinik', text: '**Thoracic-outlet-Syndrom:** Plexus und Gefäße können an drei Engstellen gedrückt werden: in der hinteren Skalenuslücke (auch durch eine Halsrippe), zwischen Clavicula und erster Rippe und unter dem [[m-pectoralis-minor|M. pectoralis minor]] am Processus coracoideus. Die [[v-subclavia|V. subclavia]] zieht dagegen vor dem M. scalenus anterior.' },
    ] },

  { id: 'arm-nervenlaesionen', titel: 'Nervenläsionen des Arms', la: 'Laesiones nervorum', kurz: 'Lähmungsbilder je nach Läsionsort: Fallhand, Schwurhand, Krallenhand.', b,
    modell: { ids: [...skelett, 'n-axillaris', 'n-musculocutaneus', 'n-radialis', 'r-profundus-n-radialis', 'r-superficialis-n-radialis', 'n-medianus', 'n-interosseus-antebrachii-anterior', 'nn-digitales-palmares-n-mediani', 'n-ulnaris', 'r-profundus-n-ulnaris', 'r-superficialis-n-ulnaris', 'r-dorsalis-n-ulnaris'], blick: 'vorn' },
    teile: [
      { art: 'text', text: 'Drei Fragen führen zum Läsionsort: **Welche Muskeln** sind ausgefallen? **Wo** fehlt das Gefühl? **Welche Muskeln arbeiten noch**, obwohl sie vom selben Nerv versorgt werden? Ihre Äste gehen oberhalb der Schädigung ab.' },
      { art: 'tabelle', titel: 'N. radialis', breit: true, kopf: ['Ort', 'Ursache', 'Motorik', 'Sensibilität'], zeilen: [
        ['Achselhöhle', 'Druck durch Krücken', 'Fallhand **und** Ausfall des M. triceps brachii, Trizepssehnenreflex fehlt', 'Rückseite von Ober- und Unterarm, radialer Handrücken'],
        ['Oberarm, Sulcus nervi radialis', 'Humerusschaftfraktur, Druck im Schlaf („Parkbanklähmung“)', 'Fallhand, M. triceps brachii weitgehend erhalten', 'Radialer Handrücken, je nach Höhe auch Unterarmrückseite'],
        [L('canalis-supinatorius'), 'Enge an der Frohse-Arkade, Radiuskopffraktur', 'Die Streckung der Fingergrundgelenke und des Daumens fällt aus. **Keine Fallhand**, die Hand weicht nach radial ab', 'Keine Störung'],
        ['Distaler Unterarm (R. superficialis)', 'Druck durch Armband, Verletzung', 'Keine Lähmung', 'Spatium interosseum I dorsal'],
      ] },
      { art: 'tabelle', titel: 'N. medianus', breit: true, kopf: ['Ort', 'Ursache', 'Motorik', 'Sensibilität'], zeilen: [
        ['Oberarm, Ellenbeuge, M. pronator teres', 'Suprakondyläre Fraktur, Fehlpunktion, Pronator-teres-Syndrom (meist nur Schmerz und Kribbeln)', ['**Schwurhand** beim Versuch des Faustschlusses', 'Pronation geschwächt, Schwund des Daumenballens'], 'Radiale Hohlhand, palmar radiale 3½ Finger'],
        [L('n-interosseus-antebrachii-anterior'), 'Druck oder Entzündung am proximalen Unterarm', 'Kein rundes „O“ aus Daumen und Zeigefinger, Pronation bei gebeugtem Ellenbogen schwach', 'Keine Störung'],
        [L('canalis-carpi'), 'Karpaltunnelsyndrom, Schnittverletzung am Handgelenk', ['Schwache Abduktion und Opposition des Daumens, Flaschenzeichen', 'Schwund des Daumenballens (Affenhand), **keine Schwurhand**'], 'Palmar radiale 3½ Finger. Handteller erhalten (R. palmaris)'],
      ] },
      { art: 'tabelle', titel: 'N. ulnaris', breit: true, kopf: ['Ort', 'Ursache', 'Motorik', 'Sensibilität'], zeilen: [
        [L('sulcus-nervi-ulnaris'), 'Druck, Fraktur, Arthrose am Ellenbogen', ['Krallenhand, wegen des Ausfalls des tiefen Beugers IV und V oft gering ausgeprägt', 'Froment-Zeichen, Schwäche beim Spreizen'], 'Palmar ulnare 1½ Finger **und** ulnarer Handrücken'],
        [L('canalis-ulnaris', 'Guyon-Loge'), 'Druck (Radfahrer), Ganglion', 'Deutliche Krallenhand, Froment-Zeichen', 'Palmar ulnare 1½ Finger, Handrücken erhalten (R. dorsalis)'],
        ['Hohlhand, ' + L('r-profundus-n-ulnaris'), 'Druck, Fraktur des Hamulus ossis hamati', 'Krallenhand, Froment-Zeichen. Der Kleinfingerballen kann erhalten sein', 'Keine Störung'],
      ] },
      { art: 'merke', text: '**Ulnaris-Paradoxon:** Je weiter proximal die Schädigung liegt, desto geringer ist die Krallenstellung, denn dann fällt auch die Beugung der Endgelenke IV und V aus.' },
      { art: 'tabelle', titel: 'Weitere Nerven', breit: true, kopf: ['Nerv', 'Ursache', 'Motorik', 'Sensibilität'], zeilen: [
        [L('n-axillaris'), 'Vordere Schulterluxation, Fraktur am Collum chirurgicum', 'Abduktion stark geschwächt, Schwund des M. deltoideus', 'Außenseite der Schulter'],
        [L('n-musculocutaneus'), 'Selten: Schulterluxation, Verletzung in der Achsel', 'Beugung im Ellenbogen und Supination geschwächt, Bizepssehnenreflex fehlt', 'Radiale Seite des Unterarms'],
        [L('n-suprascapularis'), 'Enge in der Incisura scapulae, Ganglion', 'Beginn der Abduktion und Außenrotation geschwächt', 'Keine Störung der Haut, aber tiefer Schulterschmerz'],
        [L('n-thoracicus-longus'), 'Rucksack, Eingriff in der Achsel', 'Scapula alata, Elevation über 90° gestört', 'Keine Störung'],
        [L('n-dorsalis-scapulae'), 'Enge im M. scalenus medius', 'Scapula leicht abstehend und nach lateral verlagert', 'Keine Störung'],
        [L('n-thoracodorsalis'), 'Eingriff in der Achsel', 'Innenrotation und Adduktion geschwächt („Schürzengriff“)', 'Keine Störung'],
      ] },
      { art: 'tabelle', titel: 'Drei Handbilder im Vergleich', kopf: ['Bild', 'Nerv', 'Wann sichtbar', 'Erklärung'], zeilen: [
        ['Fallhand', 'N. radialis', 'Beim Heben des Unterarms, dauernd', 'Hand- und Fingerstrecker fehlen'],
        ['Schwurhand', 'N. medianus, proximal', 'Nur beim Versuch, eine Faust zu machen', 'Daumen, Zeige- und zum Teil Mittelfinger werden nicht gebeugt'],
        ['Krallenhand', 'N. ulnaris', 'In Ruhe, besonders am Ring- und Kleinfinger', 'Mm. interossei und Lumbricales III und IV fehlen, lange Strecker und Beuger überwiegen'],
      ] },
      { art: 'klinik', text: 'Schnelltest der Motorik an der Hand: **Daumen hoch** oder Handgelenk strecken (N. radialis), **„O“** mit Daumen und Zeigefinger (N. medianus, N. interosseus anterior), **Finger spreizen** (N. ulnaris).' },
    ] },

  { id: 'arm-gefaesse', titel: 'Gefäße und Lymphbahnen', la: 'Vasa membri superioris', kurz: 'Arterien ab der A. subclavia, Anastomosen, Venen und Lymphknoten.', b,
    modell: { ids: ['clavicula', 'scapula', 'humerus', 'radius', 'ulna', ...finger, ...handwurzel, 'costa-prima', ...arm.arterien.filter((a) => !a.ohneNetz).map((a) => a.id ?? a.teilt)], blick: 'vorn' },
    teile: [
      { art: 'weg', titel: 'Hauptstrom', sys: 'arterien', schritte: [['A. subclavia', 'Hintere Skalenuslücke, bis zum Außenrand der ersten Rippe'], ['A. axillaris', 'Bis zum Unterrand des M. teres major'], ['A. brachialis', 'Sulcus bicipitalis medialis bis zur Ellenbeuge'], ['A. radialis und A. ulnaris', 'Teilung in Höhe des Collum radii'], ['Hohlhandbögen', 'Tief vor allem A. radialis, oberflächlich vor allem A. ulnaris']] },
      { art: 'tabelle', titel: 'Äste der Arterien', breit: true, kopf: ['Arterie', 'Äste', 'Versorgungsgebiet'], zeilen: [
        [L('a-subclavia'), ['[[a-vertebralis|A. vertebralis]]', '[[a-thoracica-interna|A. thoracica interna]]', L('truncus-thyrocervicalis') + ' mit A. thyroidea inferior, A. cervicalis ascendens, ' + L('a-suprascapularis') + ', ' + L('a-transversa-colli'), '[[truncus-costocervicalis|Truncus costocervicalis]]', 'A. dorsalis scapulae (variabel, oft aus der A. transversa colli)'], 'Hals, Gehirn, Brustwand, Schulterblattregion'],
        [L('a-axillaris'), [L('a-thoracica-superior'), L('a-thoracoacromialis'), L('a-thoracica-lateralis'), L('a-subscapularis') + ' mit ' + L('a-circumflexa-scapulae') + ' und ' + L('a-thoracodorsalis'), L('a-circumflexa-humeri-anterior'), L('a-circumflexa-humeri-posterior')], 'Schulter und seitliche Brustwand'],
        [L('a-brachialis'), [L('a-profunda-brachii') + ' mit ' + L('a-collateralis-media') + ' und ' + L('a-collateralis-radialis'), L('a-collateralis-ulnaris-superior'), L('a-collateralis-ulnaris-inferior')], 'Oberarm und Ellenbogen'],
        [L('a-radialis'), [L('a-recurrens-radialis'), 'R. carpalis palmaris und dorsalis', 'R. palmaris superficialis', L('a-princeps-pollicis'), 'A. radialis indicis', L('arcus-palmaris-profundus')], 'Radialer Unterarm, Daumen, tiefe Hohlhand'],
        [L('a-ulnaris'), [L('a-recurrens-ulnaris'), L('a-interossea-communis') + ' mit ' + L('a-interossea-anterior') + ' und ' + L('a-interossea-posterior'), 'R. carpalis palmaris und dorsalis', 'R. palmaris profundus', L('arcus-palmaris-superficialis')], 'Übriger Unterarm, Finger II–V'],
      ] },
      { art: 'tabelle', titel: 'Wichtige Anastomosen', breit: true, kopf: ['Region', 'Verbindung', 'Bedeutung'], zeilen: [
        ['Schulterblattarkade', [L('a-suprascapularis') + ' (aus der A. subclavia) mit ' + L('a-circumflexa-scapulae') + ' (aus der A. axillaris)', 'Beteiligt ist auch die A. dorsalis scapulae'], 'Umgehung bei Verschluss der A. axillaris oberhalb des Abgangs der A. subscapularis'],
        ['Collum chirurgicum', L('a-circumflexa-humeri-anterior') + ' mit ' + L('a-circumflexa-humeri-posterior'), 'Versorgung des Humeruskopfs'],
        ['Rete articulare cubiti, radial', [L('a-collateralis-radialis') + ' mit ' + L('a-recurrens-radialis'), L('a-collateralis-media') + ' mit ' + L('a-interossea-recurrens')], 'Umgehung bei Verschluss der A. brachialis unterhalb des Abgangs der A. profunda brachii'],
        ['Rete articulare cubiti, ulnar', [L('a-collateralis-ulnaris-superior') + ' mit dem R. posterior der ' + L('a-recurrens-ulnaris'), L('a-collateralis-ulnaris-inferior') + ' mit dem R. anterior der A. recurrens ulnaris'], 'Wie oben'],
        ['Handwurzel', L('rete-carpale-dorsale') + ' aus A. radialis, A. ulnaris und Aa. interosseae', 'Versorgung des Handrückens'],
      ] },
      { art: 'tabelle', titel: 'Hohlhandbögen', kopf: ['Bogen', 'Hauptzufluss', 'Ergänzung', 'Lage', 'Äste'], zeilen: [
        [L('arcus-palmaris-superficialis'), 'A. ulnaris', 'R. palmaris superficialis der A. radialis', 'Zwischen Palmaraponeurose und Beugesehnen, weiter distal', L('aa-digitales-palmares-communes') + ', dann ' + L('aa-digitales-palmares-propriae')],
        [L('arcus-palmaris-profundus'), 'A. radialis', 'R. palmaris profundus der A. ulnaris', 'Unter den Beugesehnen auf den Mm. interossei, weiter proximal', L('aa-metacarpales-palmares')],
      ] },
      { art: 'liste', titel: 'Tastbare Pulse', punkte: ['**A. axillaris** in der Achselhöhle', '**A. brachialis** im Sulcus bicipitalis medialis und medial der Bizepssehne in der Ellenbeuge', '**A. radialis** radial der Sehne des M. flexor carpi radialis und in der Foveola radialis', '**A. ulnaris** radial der Sehne des M. flexor carpi ulnaris'] },
      { art: 'klinik', text: '**Allen-Test:** A. radialis und A. ulnaris werden am Handgelenk abgedrückt, die Hand wird blass. Nach Freigabe der A. ulnaris muss sie sich rasch röten. Dann reicht deren Zufluss aus, falls die A. radialis punktiert wird.' },
      { art: 'tabelle', titel: 'Venen', kopf: ['System', 'Venen', 'Mündung'], zeilen: [
        ['Epifaszial, radial', L('v-cephalica') + ' aus dem ' + L('rete-venosum-dorsale-manus'), 'Durch das Trigonum clavipectorale in die V. axillaris'],
        ['Epifaszial, ulnar', L('v-basilica'), 'Am Hiatus basilicus in der Oberarmmitte in die Tiefe, dann Vv. brachiales bzw. V. axillaris'],
        ['Epifaszial, Verbindung', [L('v-mediana-cubiti'), L('v-mediana-antebrachii')], 'Verbinden V. cephalica und V. basilica, sehr variabel'],
        ['Tief', [L('arcus-venosi-palmares'), L('vv-radiales') + ', ' + L('vv-ulnares'), L('vv-brachiales'), L('v-axillaris')], L('v-subclavia')],
      ] },
      { art: 'text', text: 'Tiefe Venen begleiten die Arterien, bis zur Achselhöhle meist paarig. Anders als am Bein fließt ein großer Teil des Blutes über die epifaszialen Venen ab. Perforansvenen verbinden beide Systeme.' },
      { art: 'weg', titel: 'Lymphabfluss des Arms', sys: 'lymphe', schritte: [['Lymphbahnen', 'Oberflächlich mit V. basilica und V. cephalica, tief mit den Arterien'], ['Ellenbeuge', L('nll-cubitales', 'Nodi cubitales') + ', ' + L('nll-supratrochleares', 'Nodi supratrochleares')], ['Achselhöhle', L('nll-axillares-humerales', 'Nodi humerales') + ', dann ' + L('nll-axillares-centrales', 'Nodi centrales') + ' und ' + L('nll-axillares-apicales', 'Nodi apicales')], ['Truncus subclavius', 'Entlang der V. subclavia'], ['Venenwinkel', 'Links meist über den Ductus thoracicus, rechts über den Ductus lymphaticus dexter']] },
      { art: 'tabelle', titel: 'Lymphknoten der Achselhöhle', breit: true, kopf: ['Level', 'Lage zum M. pectoralis minor', 'Lymphknoten', 'Einzugsgebiet'], zeilen: [
        ['I', 'Lateral des Muskels', [L('nll-axillares-pectorales'), L('nll-axillares-subscapulares'), L('nll-axillares-humerales')], 'Brustdrüse und vordere Rumpfwand, Rücken und Schulter, Arm'],
        ['II', 'Hinter bzw. auf dem Muskel', [L('nll-axillares-centrales'), L('nll-interpectorales')], 'Zufluss aus Level I, Brustdrüse'],
        ['III', 'Medial des Muskels', L('nll-axillares-apicales'), 'Alle übrigen Achsellymphknoten, Bahnen entlang der V. cephalica'],
      ] },
      { art: 'klinik', text: 'Die Lymphe der Brustdrüse fließt zum größten Teil in die Achsellymphknoten, der Rest vor allem zu den parasternalen Knoten. Darum wird beim Mammakarzinom der **Wächterlymphknoten** untersucht, meist in Level I. Nach dem Ausräumen der Achsel kann ein Lymphödem des Arms entstehen.' },
    ] },

  { id: 'arm-hautnerven', titel: 'Hautnerven, Dermatome und Reflexe', la: 'Nervi cutanei et dermatomata', kurz: 'Peripheres und radikuläres Muster, Kennpunkte, Kennmuskeln und Reflexe von C4 bis Th2.', b,
    modell: { ids: [...skelett, ...ids('nerven', 'Hautnerven des Arms'), 'r-superficialis-n-radialis', 'r-palmaris-n-mediani', 'nn-digitales-palmares-n-mediani', 'r-dorsalis-n-ulnaris', 'r-palmaris-n-ulnaris', 'r-superficialis-n-ulnaris', 'v-cephalica', 'v-basilica', 'v-mediana-cubiti', 'v-mediana-antebrachii', ...['c4', 'c5', 'c6', 'c7', 'c8', 'th1', 'th2'].map((s) => 'dermatom-' + s)], blick: 'vorn' },
    teile: [
      { art: 'text', text: 'Ein **Hautnerv** versorgt ein Gebiet mit Fasern aus mehreren Segmenten. Ein **Dermatom** ist das Hautgebiet eines einzigen Segments. Durch das Muster der Gefühlsstörung lassen sich Nerven- und Wurzelschaden unterscheiden.' },
      { art: 'tabelle', titel: 'Hautnerven nach Region', breit: true, kopf: ['Region', 'Hautnerv', 'Stammt aus'], zeilen: [
        ['Schulterhöhe', '[[nn-supraclaviculares|Nn. supraclaviculares]]', 'Plexus cervicalis (C3, C4)'],
        ['Schulter außen (über M. deltoideus)', L('n-cutaneus-brachii-lateralis-superior'), 'N. axillaris'],
        ['Oberarm außen unten', L('n-cutaneus-brachii-lateralis-inferior'), 'N. radialis'],
        ['Oberarm hinten', L('n-cutaneus-brachii-posterior'), 'N. radialis'],
        ['Oberarm innen, Achselhöhle', [L('n-cutaneus-brachii-medialis'), L('nn-intercostobrachiales')], 'Fasciculus medialis bzw. Nn. intercostales (Th2)'],
        ['Unterarm radial', L('n-cutaneus-antebrachii-lateralis'), 'N. musculocutaneus'],
        ['Unterarm hinten', L('n-cutaneus-antebrachii-posterior'), 'N. radialis'],
        ['Unterarm ulnar', L('n-cutaneus-antebrachii-medialis'), 'Fasciculus medialis'],
        ['Handrücken radial, 2½ Finger', L('r-superficialis-n-radialis'), 'N. radialis'],
        ['Handrücken ulnar, 2½ Finger', L('r-dorsalis-n-ulnaris'), 'N. ulnaris'],
        ['Hohlhand radial', L('r-palmaris-n-mediani'), 'N. medianus'],
        ['Finger palmar, radiale 3½', L('nn-digitales-palmares-n-mediani'), 'N. medianus, auch Endglieder dorsal'],
        ['Hohlhand ulnar und ulnare 1½ Finger', [L('r-palmaris-n-ulnaris'), L('r-superficialis-n-ulnaris')], 'N. ulnaris'],
      ] },
      { art: 'tabelle', titel: 'Autonome Gebiete (nur ein Nerv)', kopf: ['Nerv', 'Prüfstelle'], zeilen: [
        [L('n-axillaris'), 'Haut über dem M. deltoideus'], [L('n-radialis'), 'Dorsal zwischen Daumen und Zeigefinger (Spatium interosseum I)'], [L('n-medianus'), 'Kuppen von Zeige- und Mittelfinger'], [L('n-ulnaris'), 'Kuppe des Kleinfingers'], [L('n-musculocutaneus'), 'Radiale Seite des Unterarms'],
      ] },
      { art: 'tabelle', titel: 'Dermatome mit Kennmuskel und Reflex', breit: true, kopf: ['Segment', 'Hautgebiet', 'Kennpunkt', 'Kennmuskeln', 'Reflex'], zeilen: [
        ['C4', 'Schulterhöhe', 'Über dem Akromioklavikulargelenk', 'Zwerchfell (C3–C5)', 'Kein Eigenreflex üblich'],
        ['C5', 'Außenseite von Schulter und Oberarm', 'Radiale Seite der Ellenbeuge', [L('m-deltoideus'), L('m-biceps-brachii')], 'Bizepssehnenreflex (C5, C6)'],
        ['C6', 'Radialer Unterarm bis zum Daumen', 'Daumengrundglied, Rückseite', [L('m-biceps-brachii') + ', ' + L('m-brachioradialis'), 'Radiale Handstrecker'], 'Radiusperiostreflex (C5, C6), Bizepssehnenreflex'],
        ['C7', 'Mitte von Unterarm und Hand bis zum Mittelfinger', 'Mittelfingergrundglied, Rückseite', L('m-triceps-brachii'), 'Trizepssehnenreflex (C6–C8)'],
        ['C8', 'Ulnarer Unterarm bis zum Kleinfinger', 'Kleinfingergrundglied, Rückseite', ['Lange Fingerbeuger', 'Kleinfingerballen'], 'Trömner-Reflex (C7–Th1)'],
        ['Th1', 'Innenseite von Unterarm und Ellenbogen', 'Ulnare Seite der Ellenbeuge', ['Mm. interossei', L('m-abductor-digiti-minimi-manus')], 'Kein Eigenreflex üblich'],
        ['Th2', 'Innenseite des Oberarms und Achselhöhle', 'Höchster Punkt der Achselhöhle', 'Kein Kennmuskel', 'Kein Eigenreflex üblich'],
      ] },
      { art: 'text', text: 'Die Kennpunkte folgen dem internationalen Untersuchungsstandard (ISNCSCI). Er nennt je Segment nur einen Kennmuskel: C5 Ellenbogenbeuger, C6 Handstrecker, C7 Ellenbogenstrecker, C8 Fingerbeuger, Th1 Kleinfingerabspreizer. Deutsche Lehrbücher ordnen den Kleinfingerballen meist C8 zu. Mehr dazu auf der Seite [[thema:allg-dermatome|Dermatome, Kennmuskeln und Reflexe]].' },
      { art: 'tabelle', titel: 'Reflexe', kopf: ['Reflex', 'Segmente', 'Nerv', 'Auslösung'], zeilen: [
        ['Bizepssehnenreflex', 'C5, C6', L('n-musculocutaneus'), 'Schlag auf den eigenen Finger über der Bizepssehne: Beugung im Ellenbogen'],
        ['Radiusperiostreflex', 'C5, C6', L('n-radialis') + ' (und N. musculocutaneus)', 'Schlag auf den distalen Radius: Beugung im Ellenbogen'],
        ['Trizepssehnenreflex', 'C6–C8, vor allem C7', L('n-radialis'), 'Schlag auf die Trizepssehne: Streckung im Ellenbogen'],
        ['Trömner-Reflex', 'C7–Th1', 'N. medianus und N. ulnaris', 'Schnippen gegen die Kuppen der Finger: Beugung der Finger'],
      ] },
      { art: 'klinik', text: 'Beispiel Daumen: Ein Schaden von **C6** stört Daumen und radialen Unterarm, dazu Bizepssehnenreflex und Ellenbogenbeugung. Ein **Karpaltunnelsyndrom** stört die radialen 3½ Finger palmar, der Unterarm und die Reflexe sind normal.' },
    ] },

  { id: 'arm-topographie', titel: 'Lücken, Kanäle und Logen', la: 'Topographia membri superioris', kurz: 'Begrenzung, Inhalt und Klinik von der Achselhöhle bis zur Guyon-Loge.', b,
    modell: { ids: ['scapula', 'humerus', 'radius', 'ulna', ...handwurzel, 'm-teres-major', 'm-teres-minor', 'm-triceps-brachii', 'm-supinator', 'retinaculum-musculorum-flexorum', 'n-axillaris', 'n-radialis', 'n-medianus', 'n-ulnaris', 'r-profundus-n-radialis', 'a-axillaris', 'a-circumflexa-humeri-posterior', 'a-circumflexa-scapulae', 'a-brachialis', 'a-profunda-brachii', 'a-radialis', 'a-ulnaris', ...arm.wege.map((w) => w.id)], blick: 'hinten' },
    teile: [
      ...['Schulter und Achsel', 'Oberarm und Ellenbogen', 'Unterarm und Hand'].map((g) => ({ art: 'tabelle', titel: g, breit: true, kopf: ['Lücke oder Kanal', 'Begrenzung', 'Durchtretende Leitungsbahnen', 'Klinik'], zeilen: arm.wege.filter((w) => w.grp === g).map((w) => [`${L(w.id)} (${w.de})`, w.begrenzung, w.inhalt, w.klinik ?? w.merke]) })),
      { art: 'tabelle', titel: 'Achsellücken und Trizepsschlitz im Vergleich', breit: true, kopf: ['Lücke', 'Form', 'Lage zum Caput longum des M. triceps', 'Lage zum M. teres major', 'Inhalt'], zeilen: [
        [L('spatium-axillare-laterale'), 'Viereckig', 'Lateral', 'Oberhalb', 'N. axillaris, A. und V. circumflexa humeri posterior'],
        [L('spatium-axillare-mediale'), 'Dreieckig', 'Medial', 'Oberhalb', 'A. und V. circumflexa scapulae'],
        [L('trizepsschlitz'), 'Dreieckig', 'Lateral', 'Unterhalb', 'N. radialis, A. profunda brachii'],
      ] },
      { art: 'zeichnung', bild: 'karpaltunnel' },
      { art: 'merke', text: 'Durch den **Karpaltunnel** ziehen neun Sehnen (vier oberflächliche, vier tiefe Fingerbeuger, M. flexor pollicis longus) und der N. medianus. Zählt man das eigene Fach des M. flexor carpi radialis mit, sind es zehn. **Nicht** hindurch ziehen A. und N. ulnaris, A. radialis, R. palmaris des N. medianus und die Sehne des M. palmaris longus.' },
      { art: 'merke', text: 'Ellenbeuge von medial nach lateral: N. **m**edianus, **A**. brachialis, **B**izepssehne („MAB“), ganz lateral unter dem M. brachioradialis der N. radialis.' },
    ] },

  { id: 'arm-roentgen', titel: 'Röntgenanatomie der oberen Extremität', la: 'Anatomia radiologica', kurz: 'Schulter, Ellenbogen und Hand in der Durchleuchtung mit Hilfslinien, Frakturen und Knochenkernen.', b,
    modell: { ids: skelett, blick: 'vorn' },
    teile: [
      { art: 'roentgen', titel: 'Schulter, simulierte Durchleuchtung', ids: ['clavicula', 'scapula', 'humerus'], blick: 'vorn', seite: 'l', fenster: [40, 240, 1235, 1440] },
      { art: 'text', text: 'Die Durchleuchtungen auf dieser Seite sind aus dem 3D-Modell berechnet. Dichter Knochen erscheint hell, Weichteile fehlen. Knorpel ist im Röntgenbild unsichtbar, darum wirkt ein Gelenkspalt breiter, als der Spalt wirklich ist.' },
      { art: 'tabelle', titel: 'Schulter: was man erkennt', kopf: ['Struktur oder Hilfslinie', 'Normalbefund', 'Bedeutung'], zeilen: [
        ['Caput humeri und Cavitas glenoidalis', 'In der reinen Vorn-hinten-Aufnahme überlappen sie sich, weil die Pfanne schräg nach vorn zeigt. Schräg eingestellt ist der Gelenkspalt frei.', 'Leere Pfanne oder verschobener Kopf: Luxation'],
        ['Akromiohumeraler Abstand', 'Etwa 7 bis 14 mm', 'Unter 7 mm: Hinweis auf einen Riss der Rotatorenmanschette'],
        ['Skapulohumeraler Bogen', 'Glatter Bogen von der Innenseite des Humerusschafts zum Unterrand des Collum scapulae', 'Stufe bei Luxation oder Fraktur'],
        ['Akromioklavikulargelenk', 'Unterränder von Clavicula und Acromion auf gleicher Höhe', 'Hochstand der Clavicula: Schultereckgelenksprengung'],
        ['Processus coracoideus', 'Projiziert sich als runde bis ovale Verdichtung auf die Scapula', 'Nicht mit einer Verkalkung verwechseln'],
      ] },
      { art: 'liste', titel: 'Schulter: typische Verletzungen', punkte: ['**Klavikulafraktur** im mittleren Drittel, das mediale Fragment steht hoch.', '**Subkapitale Humerusfraktur** am Collum chirurgicum, oft bei älteren Menschen.', '**Vordere Luxation:** Der Kopf steht unter dem Processus coracoideus. Mögliche Begleitschäden sind die Hill-Sachs-Delle am hinteren oberen Humeruskopf und die Bankart-Läsion am vorderen unteren Pfannenrand.'] },
      { art: 'roentgen', titel: 'Ellenbogen, simulierte Durchleuchtung', ids: ['humerus', 'radius', 'ulna'], blick: 'vorn', seite: 'l', fenster: [165, 285, 1040, 1180] },
      { art: 'tabelle', titel: 'Ellenbogen: Hilfslinien', kopf: ['Linie', 'Normalbefund', 'Bedeutung'], zeilen: [
        ['Radiuskopf-Capitulum-Linie', 'Die Achse von Radiushals und Radiuskopf trifft in jeder Aufnahme die Mitte des Capitulum humeri', 'Zielt sie vorbei, ist der Radiuskopf luxiert, z. B. bei der Monteggia-Verletzung'],
        ['Vordere Humeruslinie (seitlich)', 'Trifft das mittlere Drittel des Capitulum humeri', 'Liegt es dahinter, spricht das für eine suprakondyläre Fraktur'],
        ['Fettpolsterzeichen (seitlich)', 'Hinteres Fettpolster nicht sichtbar', 'Sichtbar bei Gelenkerguss, oft Hinweis auf eine verborgene Fraktur'],
        ['Tragewinkel (von vorn)', 'Achsen von Oberarm und Unterarm bilden einen nach lateral offenen Winkel von etwa 170°', 'Abweichung nach Fraktur: Cubitus valgus oder varus'],
      ] },
      { art: 'liste', titel: 'Ellenbogen: typische Verletzungen', punkte: ['**Suprakondyläre Humerusfraktur** beim Kind, gefährdet sind A. brachialis und N. medianus.', '**Radiuskopffraktur** beim Erwachsenen nach Sturz auf die Hand.', '**Olekranonfraktur**, die der M. triceps brachii auseinanderzieht.'] },
      { art: 'merke', text: 'Knochenkerne am Ellenbogen, Merkwort **CRITOE** mit ungefährem Alter in Jahren: **C**apitulum 1, **R**adiuskopf 3, **i**nnerer (medialer) Epicondylus 5, **T**rochlea 7, **O**lecranon 9, **e**xterner (lateraler) Epicondylus 11. Mädchen sind meist früher dran. Die Reihenfolge hilft, einen abgerissenen Epicondylus von einem normalen Kern zu unterscheiden.' },
      { art: 'roentgen', titel: 'Hand, simulierte Durchleuchtung', ids: handskelett, blick: 'vorn', seite: 'l', fenster: [205, 355, 690, 890] },
      { art: 'tabelle', titel: 'Hand: was man erkennt', kopf: ['Struktur oder Hilfslinie', 'Normalbefund', 'Bedeutung'], zeilen: [
        ['Böhler-Winkel des distalen Radius, von vorn (radiale Inklination)', 'Gelenkfläche um etwa 20 bis 25° nach ulnar geneigt', 'Verkleinert bei distaler Radiusfraktur'],
        ['Böhler-Winkel des distalen Radius, seitlich (palmare Neigung)', 'Gelenkfläche um etwa 10 bis 15° nach palmar geneigt', 'Neigung nach dorsal bei der Extensionsfraktur (Colles)'],
        ['Gilula-Linien', 'Drei glatte, parallele Bögen: proximaler Rand der proximalen Reihe, distaler Rand der proximalen Reihe, proximaler Rand von Os capitatum und Os hamatum', 'Stufe oder Lücke: Fraktur, Luxation oder Bandriss in der Handwurzel'],
        ['Skapholunärer Spalt', 'Etwa so breit wie die übrigen Spalten, bis etwa 2 mm', 'Ab 3 mm verdächtig auf einen Riss des skapholunären Bandes'],
        ['Os lunatum', 'Von vorn etwa viereckig', 'Dreieckig bei Lunatumluxation'],
        ['Os pisiforme und Hamulus ossis hamati', 'Projizieren sich auf Os triquetrum bzw. Os hamatum', 'Der Hamulus erscheint als kleiner Ring'],
      ] },
      { art: 'text', text: 'Verwechslungsgefahr: Der bekanntere Böhler-Winkel am Fersenbein (Tubergelenkwinkel) hat mit dem distalen Radius nichts zu tun. Für die Radiuswinkel nennen Lehrbücher leicht verschiedene Normwerte.' },
      { art: 'liste', titel: 'Hand: typische Verletzungen', punkte: ['**Distale Radiusfraktur:** Colles (Fragment nach dorsal), Smith (Fragment nach palmar).', '**Fraktur des Os scaphoideum:** im ersten Röntgenbild oft nicht sichtbar. Bei Druckschmerz in der [[foveola-radialis|Foveola radialis]] braucht man Spezialaufnahmen, CT oder MRT.', '**Perilunäre Luxation und Lunatumluxation:** leicht zu übersehen, seitliche Aufnahme beachten.', '**Boxerfraktur** am Hals des Os metacarpi V, **Bennett-Fraktur** an der Basis des Os metacarpi I.'] },
      { art: 'tabelle', titel: 'Knochenkerne der Hand', kopf: ['Knochen', 'Erscheint ungefähr'], zeilen: [
        [L('os-capitatum'), '1. bis 3. Lebensmonat'], [L('os-hamatum'), '2. bis 4. Lebensmonat'], ['Distale Radiusepiphyse', 'Um das 1. Lebensjahr'], [L('os-triquetrum'), '2. bis 3. Lebensjahr'], [L('os-lunatum'), '3. bis 4. Lebensjahr'],
        [[L('os-scaphoideum'), L('os-trapezium'), L('os-trapezoideum')], '4. bis 6. Lebensjahr'], [L('os-pisiforme'), '8. bis 12. Lebensjahr'],
      ] },
      { art: 'klinik', text: 'Bei der Geburt ist die Handwurzel noch ganz knorpelig. Aus einer Aufnahme der linken Hand lässt sich durch Vergleich mit einem Atlas das **Skelettalter** bestimmen. Die Zeiten schwanken, Mädchen sind Jungen voraus.' },
    ] },
];
