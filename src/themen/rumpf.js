// Themenseiten Bereich Rumpf. In Texten verweist [[kennung|Text]] auf eine Struktur.
const b = ['rumpf'];
const WS = ['atlas', 'axis', 'vertebrae-cervicales', 'vertebra-prominens', 'vertebrae-thoracicae', 'vertebrae-lumbales', 'os-sacrum', 'os-coccygis'];
const TH = ['vertebrae-thoracicae', 'costa-prima', 'costae-verae', 'costae-spuriae', 'costae-fluctuantes', 'cartilagines-costales', 'manubrium-sterni', 'corpus-sterni', 'processus-xiphoideus'];

export const themenRumpf = [
  { id: 'rumpf-wirbelsaeule', titel: 'Wirbelsäule und Wirbel', la: 'Columna vertebralis', kurz: 'Aufbau, Krümmungen und die Merkmale, an denen man jeden Wirbel erkennt.', b,
    modell: { ids: [...WS, 'disci-intervertebrales'], blick: 'links' },
    teile: [
      { art: 'text', text: 'Die Wirbelsäule besteht aus **24 freien Wirbeln** (7 Hals-, 12 Brust-, 5 Lendenwirbel) sowie [[os-sacrum|Os sacrum]] (5 verschmolzene Wirbel) und [[os-coccygis|Os coccygis]] (meist 3 bis 5). In der Seitenansicht ist sie doppelt S-förmig gekrümmt und federt dadurch Stöße ab.' },
      { art: 'tabelle', titel: 'Krümmungen in der Sagittalebene', kopf: ['Abschnitt', 'Krümmung', 'Entstehung'], zeilen: [
        ['Halswirbelsäule', 'Lordose (nach vorn gewölbt)', 'Verstärkt sich, wenn der Säugling den Kopf hebt'],
        ['Brustwirbelsäule', 'Kyphose (nach hinten gewölbt)', 'Primär, schon beim Neugeborenen vorhanden'],
        ['Lendenwirbelsäule', 'Lordose', 'Entsteht mit dem Sitzen, Stehen und Gehen'],
        ['Kreuzbein', 'Kyphose', 'Primär'],
      ] },
      { art: 'liste', titel: 'Bauplan eines Wirbels', punkte: ['**Corpus vertebrae**: trägt die Last. Innen Spongiosa, oben und unten Deck- und Grundplatte mit knöcherner Randleiste.', '**Arcus vertebrae**: aus Pediculus (Bogenwurzel) und Lamina (Bogenplatte). Er umschließt das Foramen vertebrale.', '**Processus spinosus** (1), **Processus transversi** (2) und **Processus articulares** (je 2 obere und untere).', '**Incisura vertebralis superior und inferior**: bilden zusammen das [[foramen-intervertebrale|Foramen intervertebrale]].'] },
      { art: 'tabelle', titel: 'Wirbel im Vergleich', breit: true, kopf: ['Merkmal', 'Zervikal', 'Thorakal', 'Lumbal', 'Sakral'], zeilen: [
        ['**Wirbelkörper**', 'Klein, quer-oval, mit Unci corporis', 'Mittelgroß, herz- bis dreieckförmig, mit Foveae costales', 'Groß, nierenförmig', 'Fünf verschmolzen, nach unten kleiner'],
        ['**Foramen vertebrale**', 'Groß, dreieckig', 'Klein, rundlich', 'Dreieckig', 'Canalis sacralis'],
        ['**Querfortsatz**', 'Foramen transversarium, Tuberculum anterius und posterius', 'Nach hinten seitlich gerichtet, mit Fovea costalis (Th1–Th10)', 'Processus costalis, dazu Processus accessorius und mamillaris', 'In Pars lateralis und Crista sacralis lateralis aufgegangen'],
        ['**Dornfortsatz**', 'Kurz, meist gespalten (C3–C6)', 'Lang, dachziegelartig nach unten', 'Kräftig, plattenförmig, fast waagerecht', 'Crista sacralis mediana'],
        ['**Gelenkflächen**', 'Etwa 45° gegen die Horizontale geneigt', 'Annähernd frontal', 'Annähernd sagittal', 'Oben für L5, sonst Crista sacralis medialis'],
        ['**Rippenanlage**', 'Vorderer Teil des Querfortsatzes', 'Freie Rippe', 'Processus costalis', 'Pars lateralis'],
      ] },
      { art: 'tabelle', titel: 'Besondere Wirbel', kopf: ['Wirbel', 'Besonderheit'], zeilen: [
        ['[[atlas|Atlas (C1)]]', 'Kein Wirbelkörper, kein Dornfortsatz, zwei Bögen und Massae laterales'],
        ['[[axis|Axis (C2)]]', 'Dens axis als Drehzapfen'],
        ['[[vertebrae-cervicales|C6]]', 'Kräftiges Tuberculum caroticum (Tuberculum anterius)'],
        ['[[vertebra-prominens|C7 (Vertebra prominens)]]', 'Langer, ungespaltener Dorn, meist gut tastbar'],
        ['[[vertebrae-thoracicae|Th1]]', 'Ganze Gelenkfläche für die 1. und halbe für die 2. Rippe'],
        ['[[vertebrae-thoracicae|Th11 und Th12]]', 'Nur eine Rippenfläche je Seite, keine Fovea am Querfortsatz'],
        ['[[vertebrae-lumbales|L5]]', 'Keilförmiger Körper, bildet mit S1 den lumbosakralen Knick'],
      ] },
      { art: 'tabelle', titel: 'Orientierung am Rücken', kopf: ['Tastpunkt', 'Höhe'], zeilen: [
        ['Medialer Rand der Spina scapulae', 'Dornfortsatz Th3'], ['Angulus inferior scapulae', 'Dornfortsatz Th7'], ['Höchster Punkt der Cristae iliacae', 'Dornfortsatz L4 (Zwischenraum L4/L5)'], ['Spina iliaca posterior superior', 'Etwa S2'],
      ] },
      { art: 'merke', text: 'Erkennungszeichen: **Foramen transversarium** bedeutet Halswirbel, **Fovea costalis** Brustwirbel, **Processus costalis** ohne beide Lendenwirbel.' },
      { art: 'klinik', text: 'Eine Seitverbiegung mit Wirbeldrehung heißt **Skoliose**. Ab einem Cobb-Winkel von 10° spricht man von einer Skoliose, bei Vorbeugung fällt der Rippenbuckel auf.' },
    ] },
  { id: 'rumpf-wirbelgelenke', titel: 'Bandscheiben, Wirbelgelenke und Bänder', la: 'Juncturae columnae vertebralis', kurz: 'Das Bewegungssegment: was verbindet, was bremst und was herausrutschen kann.', b,
    modell: { ids: ['vertebrae-lumbales', 'os-sacrum', 'disci-intervertebrales', 'lig-longitudinale-anterius', 'lig-longitudinale-posterius', 'ligg-flava', 'ligg-interspinalia', 'lig-supraspinale', 'ligg-intertransversaria'], blick: 'schraeg' },
    teile: [
      { art: 'text', text: 'Zwei benachbarte Wirbel bilden mit Bandscheibe, Wirbelbogengelenken, Bändern und Muskeln ein **Bewegungssegment**. Die einzelnen Ausschläge sind klein, zusammen ergeben sie eine große Beweglichkeit.' },
      { art: 'tabelle', titel: 'Verbindungen', kopf: ['Verbindung', 'Art', 'Aufgabe'], zeilen: [
        ['[[disci-intervertebrales|Discus intervertebralis]]', 'Symphyse', 'Druckverteilung und Federung'],
        ['[[art-zygapophysiales|Wirbelbogengelenke]]', 'Echte Gelenke', 'Führen und begrenzen die Bewegung'],
        ['[[art-uncovertebralis|Unkovertebralgelenke]]', 'Spalten in den Halsbandscheiben', 'Führen Flexion und Extension, bremsen die Seitneigung'],
      ] },
      { art: 'liste', titel: 'Bandscheibe', punkte: ['**Anulus fibrosus**: Lamellen aus schräg gekreuzten Kollagenfasern, fängt Zugspannung auf.', '**Nucleus pulposus**: wasserreicher Gallertkern, wirkt wie ein Wasserkissen. Er ist ein Rest der Chorda dorsalis.', '**Ernährung**: durch Diffusion. Wechselnde Belastung pumpt Flüssigkeit hinein und heraus.', '**Alterung**: Wassergehalt und Höhe nehmen ab, der Anulus wird rissig.'] },
      { art: 'tabelle', titel: 'Bänder der Wirbelsäule', kopf: ['Band', 'Lage', 'Hemmt'], zeilen: [
        ['[[lig-longitudinale-anterius|Lig. longitudinale anterius]]', 'Vorderseite der Wirbelkörper, fest am Knochen', 'Extension'],
        ['[[lig-longitudinale-posterius|Lig. longitudinale posterius]]', 'Rückseite der Wirbelkörper im Wirbelkanal, fest an den Bandscheiben', 'Flexion'],
        ['[[ligg-flava|Ligg. flava]]', 'Zwischen den Laminae, elastisch', 'Flexion'],
        ['[[ligg-interspinalia|Ligg. interspinalia]]', 'Zwischen den Dornfortsätzen', 'Flexion'],
        ['[[lig-supraspinale|Lig. supraspinale]]', 'Über den Dornspitzen, am Hals als [[lig-nuchae|Lig. nuchae]]', 'Flexion'],
        ['[[ligg-intertransversaria|Ligg. intertransversaria]]', 'Zwischen den Querfortsätzen', 'Lateralflexion zur Gegenseite'],
      ] },
      { art: 'tabelle', titel: 'Bewegungsumfang (Richtwerte)', kopf: ['Bewegung', 'HWS', 'BWS', 'LWS', 'Gesamt'], zeilen: [
        ['Flexion', '65°', '35°', '50°', '150°'], ['Extension', '40°', '25°', '35°', '100°'], ['Lateralflexion je Seite', '35°', '20°', '20°', '75°'], ['Rotation je Seite', '50°', '35°', '5°', '90°'],
      ] },
      { art: 'text', text: 'Die Werte schwanken je nach Quelle, Alter und Messmethode. Entscheidend ist das Muster: An der Halswirbelsäule ist alles möglich, an der Brustwirbelsäule überwiegt die **Rotation**, an der Lendenwirbelsäule **Flexion und Extension**. Etwa die Hälfte der Halsrotation findet zwischen Atlas und Axis statt.' },
      { art: 'tabelle', titel: 'Klinische Messung', kopf: ['Test', 'Messung', 'Normal'], zeilen: [
        ['Schober', '10 cm ab Dornfortsatz S1 nach oben, dann Vorbeugen', 'Zunahme um etwa 4 bis 5 cm'], ['Ott', '30 cm ab Dornfortsatz C7 nach unten, dann Vorbeugen', 'Zunahme um etwa 3 bis 4 cm'], ['Finger-Boden-Abstand', 'Vorbeugen mit gestreckten Knien', '0 bis 10 cm, auch von Hüfte und Oberschenkelmuskeln abhängig'],
      ] },
      { art: 'tabelle', titel: 'Bandscheibenvorfall lumbal', kopf: ['Lage des Vorfalls', 'Betroffene Struktur', 'Beispiel L4/L5'], zeilen: [
        ['Mediolateral (am häufigsten)', 'Wurzel, die ein Segment tiefer austritt', 'L5'], ['Lateral im Foramen', 'Wurzel, die im selben Segment austritt', 'L4'], ['Medial (Massenvorfall)', 'Cauda equina', 'Kauda-Syndrom, Notfall'],
      ] },
      { art: 'merke', text: 'Das hintere Längsband deckt die Bandscheibe in der Mitte am besten ab. Deshalb weicht der Vorfall meist **nach hinten seitlich** aus.' },
    ] },
  { id: 'rumpf-thorax', titel: 'Brustkorb und Atembewegung', la: 'Cavea thoracis', kurz: 'Rippen, ihre Gelenke und wie sich der Brustkorb beim Atmen weitet.', b,
    modell: { ids: [...TH, 'lig-capitis-costae-radiatum', 'lig-costotransversarium', 'mm-intercostales-externi', 'mm-intercostales-interni'], blick: 'schraeg' },
    teile: [
      { art: 'text', text: 'Der Brustkorb besteht aus 12 Brustwirbeln, 12 Rippenpaaren und dem Sternum. Er schützt Herz und Lunge und ist zugleich so beweglich, dass er sich beim Atmen weiten kann.' },
      { art: 'tabelle', titel: 'Einteilung der Rippen', kopf: ['Gruppe', 'Rippen', 'Verbindung nach vorn'], zeilen: [
        ['[[costae-verae|Costae verae]]', 'I bis VII', 'Eigener Knorpel direkt zum Sternum'], ['[[costae-spuriae|Costae spuriae]]', 'VIII bis XII', 'VIII bis X über den Rippenbogen'], ['[[costae-fluctuantes|Costae fluctuantes]]', 'XI und XII (gehören zu den Costae spuriae)', 'Enden frei in der Bauchwand'],
      ] },
      { art: 'tabelle', titel: 'Rippengelenke', kopf: ['Gelenk', 'Partner', 'Bänder', 'Ausnahmen'], breit: true, zeilen: [
        ['[[art-capitis-costae|Articulatio capitis costae]]', 'Rippenkopf mit zwei Wirbelkörpern und Bandscheibe', ['[[lig-capitis-costae-radiatum|Lig. capitis costae radiatum]]', '[[lig-capitis-costae-intraarticulare|Lig. capitis costae intraarticulare]]'], 'Rippe I, XI und XII nur an einem Wirbel, ohne Binnenband'],
        ['[[art-costotransversaria|Articulatio costotransversaria]]', 'Tuberculum costae mit Querfortsatz', ['[[lig-costotransversarium|Lig. costotransversarium]]', 'Lig. costotransversarium laterale', 'Lig. costotransversarium superius'], 'Fehlt bei XI und XII'],
        ['[[art-sternocostales|Articulationes sternocostales]]', 'Rippenknorpel I bis VII mit Sternum', ['Ligg. sternocostalia radiata', 'Lig. sternocostale intraarticulare (II)', 'Ligg. costoxiphoidea'], 'Rippe I ist eine Synchondrose, VI und VII häufig ebenfalls'],
        ['[[art-interchondrales|Articulationes interchondrales]]', 'Rippenknorpel im Rippenbogen untereinander', ['Kapsel'], 'Meist VI bis IX'],
      ] },
      { art: 'text', text: 'Rippenkopf- und Rippen-Querfortsatz-Gelenk bewegen sich gemeinsam um eine **Achse durch den Rippenhals**. Ihre Richtung bestimmt, wohin sich der Brustkorb weitet.' },
      { art: 'tabelle', titel: 'Atembewegung', kopf: ['Abschnitt', 'Achse des Rippenhalses', 'Erweiterung bei Einatmung'], zeilen: [
        ['Obere Rippen', 'Eher frontal (quer)', 'Vor allem **sagittal**: Das Sternum hebt sich nach vorn oben („Pumpenschwengel“)'], ['Untere Rippen', 'Eher sagittal', 'Vor allem **transversal**: Der Brustkorb wird breiter („Eimerhenkel“)'], ['Zwerchfell', 'Kuppeln senken sich', 'Nach unten, größter Anteil bei Ruheatmung'],
      ] },
      { art: 'tabelle', titel: 'Atemmuskeln', kopf: ['Phase', 'Hauptmuskeln', 'Hilfsmuskeln'], zeilen: [
        ['Einatmung', ['[[diaphragma|Diaphragma]]', '[[mm-intercostales-externi|Mm. intercostales externi]]', 'Mm. intercartilaginei'], ['[[m-scalenus-anterior|Mm. scaleni]] (auch bei Ruheatmung aktiv)', '[[m-sternocleidomastoideus|M. sternocleidomastoideus]]', '[[m-serratus-posterior-superior|M. serratus posterior superior]]', '[[m-pectoralis-major|Mm. pectorales]] bei aufgestütztem Arm']],
        ['Ausatmung', ['In Ruhe passiv durch die Rückstellkraft von Lunge und Thorax'], ['[[mm-intercostales-interni|Mm. intercostales interni]] und [[mm-intercostales-intimi|intimi]]', '[[m-transversus-thoracis|M. transversus thoracis]]', 'Bauchmuskeln', '[[m-latissimus-dorsi|M. latissimus dorsi]] („Hustenmuskel“)']],
      ] },
      { art: 'tabelle', titel: 'Aperturen und Orientierung', kopf: ['Struktur', 'Grenzen bzw. Lage'], zeilen: [
        ['[[apertura-thoracis-superior|Apertura thoracis superior]]', 'Th1, erstes Rippenpaar, Oberrand des Manubrium sterni'], ['Apertura thoracis inferior', 'Th12, Rippen XI und XII, Rippenbogen, Processus xiphoideus. Sie wird vom Zwerchfell verschlossen.'], ['Angulus sterni', 'Höhe Th4/Th5, Ansatz der 2. Rippe, Beginn und Ende des Aortenbogens, etwa Bifurcatio tracheae'], ['Senkrechte Linien', 'Linea medioclavicularis, axillaris anterior, media und posterior, scapularis, paravertebralis'],
      ] },
      { art: 'klinik', text: '**Punktion im Interkostalraum**: immer am Oberrand der unteren Rippe einstechen, denn am Unterrand der oberen Rippe liegen im [[spatium-intercostale|Sulcus costae]] Vene, Arterie und Nerv.' },
    ] },
  { id: 'rumpf-rueckenmuskeln', titel: 'Rückenmuskeln und Rückenfaszie', la: 'Musculi dorsi', kurz: 'Autochthone Muskeln nach Trakten und Systemen, dazu die Fascia thoracolumbalis.', b,
    modell: { ids: ['vertebrae-thoracicae', 'vertebrae-lumbales', 'os-sacrum', 'costae-verae', 'costae-spuriae', 'costae-fluctuantes', 'm-iliocostalis', 'm-longissimus', 'm-spinalis', 'mm-multifidi', 'm-semispinalis-thoracis', 'mm-rotatores', 'm-splenius-capitis', 'm-splenius-cervicis'], blick: 'hinten' },
    teile: [
      { art: 'text', text: 'Entscheidend ist die Innervation: **Autochthone** (ortsständige) Rückenmuskeln werden von **Rr. dorsales** der Spinalnerven versorgt. Alle anderen Muskeln am Rücken sind eingewandert und erhalten Rr. ventrales oder den N. accessorius.' },
      { art: 'tabelle', titel: 'Schichten von außen nach innen', kopf: ['Schicht', 'Muskeln', 'Innervation'], zeilen: [
        ['Schultergürtel- und Armmuskeln', ['[[m-trapezius|M. trapezius]]', '[[m-latissimus-dorsi|M. latissimus dorsi]]', '[[m-levator-scapulae|M. levator scapulae]]', '[[m-rhomboideus-major|Mm. rhomboidei]]'], 'N. accessorius und Plexus cervicalis (M. trapezius, M. levator scapulae) bzw. Äste des Plexus brachialis'],
        ['Rippenmuskeln', ['[[m-serratus-posterior-superior|M. serratus posterior superior]]', '[[m-serratus-posterior-inferior|M. serratus posterior inferior]]'], 'Rr. ventrales (Nn. intercostales)'],
        ['Autochthone Muskeln', ['Lateraler Trakt', 'Medialer Trakt', '[[thema:rumpf-nacken|Mm. suboccipitales]]'], 'Rr. dorsales'],
      ] },
      { art: 'tabelle', titel: 'Lateraler Trakt', kopf: ['System', 'Verlauf', 'Muskeln'], zeilen: [
        ['Sakrospinal', 'Vom Becken aufwärts, lange Züge', ['[[m-iliocostalis|M. iliocostalis]] (lumborum, thoracis, cervicis)', '[[m-longissimus|M. longissimus]] (thoracis, cervicis) und [[m-longissimus-capitis|capitis]]']],
        ['Spinotransversal', 'Vom Dornfortsatz nach oben zum Querfortsatz bzw. zum Schädel', ['[[m-splenius-cervicis|M. splenius cervicis]]', '[[m-splenius-capitis|M. splenius capitis]]']],
        ['Intertransversal', 'Von Querfortsatz zu Querfortsatz bzw. Rippe', ['[[mm-intertransversarii|Mm. intertransversarii]]', '[[mm-levatores-costarum|Mm. levatores costarum]]']],
      ] },
      { art: 'tabelle', titel: 'Medialer Trakt', kopf: ['System', 'Verlauf', 'Muskeln'], zeilen: [
        ['Spinal', 'Von Dornfortsatz zu Dornfortsatz', ['[[mm-interspinales|Mm. interspinales]]', '[[m-spinalis|M. spinalis]]']],
        ['Transversospinal', 'Vom Querfortsatz nach oben zum Dornfortsatz', ['[[mm-rotatores|Mm. rotatores breves und longi]] (1 bis 2 Segmente)', '[[mm-multifidi|Mm. multifidi]] (etwa 2 bis 4 Segmente)', '[[m-semispinalis-thoracis|M. semispinalis thoracis]], [[m-semispinalis-cervicis|cervicis]] und capitis (5 und mehr Segmente)']],
      ] },
      { art: 'tabelle', titel: 'Funktion', kopf: ['Einsatz', 'Lateraler Trakt', 'Medialer Trakt'], zeilen: [
        ['Beidseitig', 'Extension', 'Extension, Verspannung der einzelnen Segmente'], ['Einseitig', 'Lateralflexion zur gleichen Seite, sakrospinal und spinotransversal auch Rotation zur **gleichen** Seite', 'Transversospinal: Rotation zur **Gegenseite**'],
      ] },
      { art: 'text', text: '**M. erector spinae** ist der Sammelname für die langen Rückenstrecker. Meist sind damit M. iliocostalis, M. longissimus und M. spinalis gemeint, manche Bücher verwenden ihn für alle autochthonen Rückenmuskeln.' },
      { art: 'tabelle', titel: 'Fascia thoracolumbalis', kopf: ['Blatt', 'Lage', 'Ursprung für'], zeilen: [
        ['Lamina superficialis', 'Hinter dem M. erector spinae, von Dornfortsätzen und Crista iliaca', ['[[m-latissimus-dorsi|M. latissimus dorsi]]', '[[m-serratus-posterior-inferior|M. serratus posterior inferior]]']],
        ['Lamina profunda', 'Zwischen M. erector spinae und [[m-quadratus-lumborum|M. quadratus lumborum]], von den Processus costales', ['[[m-obliquus-internus-abdominis|M. obliquus internus]]', '[[m-transversus-abdominis|M. transversus abdominis]]']],
      ] },
      { art: 'merke', text: 'Die [[fascia-thoracolumbalis|Fascia thoracolumbalis]] bildet mit Wirbelbögen und Fortsätzen einen **osteofibrösen Kanal**. Internationale Bücher zählen drei Blätter, weil sie die Faszie vor dem M. quadratus lumborum dazurechnen.' },
      { art: 'klinik', text: 'Durch das [[trigonum-lumbale|Trigonum lumbale inferius]] (Petit) und das Trigonum lumbale superius (Grynfelt) können selten Lumbalhernien treten.' },
    ] },
  { id: 'rumpf-nacken', titel: 'Nackenregion', la: 'Regio cervicalis posterior', kurz: 'Tiefe Nackenmuskeln, Trigonum suboccipitale und die vier Nackennerven.', b,
    modell: { ids: ['os-occipitale', 'atlas', 'axis', 'vertebrae-cervicales', 'm-rectus-capitis-posterior-major', 'm-rectus-capitis-posterior-minor', 'm-obliquus-capitis-superior', 'm-obliquus-capitis-inferior', 'a-vertebralis', 'n-occipitalis-major', 'n-occipitalis-minor', 'a-occipitalis', 'trigonum-suboccipitale'], blick: 'hinten' },
    teile: [
      { art: 'liste', titel: 'Schichten von außen nach innen', punkte: ['Haut und Unterhaut mit den Hautnerven', '[[m-trapezius|M. trapezius]]', '[[m-splenius-capitis|M. splenius capitis]] und [[m-splenius-cervicis|cervicis]]', 'M. semispinalis capitis und [[m-longissimus-capitis|M. longissimus capitis]]', '[[m-semispinalis-cervicis|M. semispinalis cervicis]] und Mm. suboccipitales'] },
      { art: 'tabelle', titel: 'Mm. suboccipitales', breit: true, kopf: ['Muskel', 'Ursprung', 'Ansatz', 'Funktion'], zeilen: [
        ['[[m-rectus-capitis-posterior-major|M. rectus capitis posterior major]]', 'Processus spinosus des Axis', 'Mittleres Drittel der Linea nuchalis inferior', 'Extension, Rotation zur gleichen Seite'],
        ['[[m-rectus-capitis-posterior-minor|M. rectus capitis posterior minor]]', 'Tuberculum posterius des Atlas', 'Mediales Drittel der Linea nuchalis inferior', 'Extension'],
        ['[[m-obliquus-capitis-superior|M. obliquus capitis superior]]', 'Processus transversus des Atlas', 'Os occipitale oberhalb der Linea nuchalis inferior', 'Extension, Lateralflexion zur gleichen Seite'],
        ['[[m-obliquus-capitis-inferior|M. obliquus capitis inferior]]', 'Processus spinosus des Axis', 'Processus transversus des Atlas', 'Rotation zur gleichen Seite'],
      ] },
      { art: 'text', text: 'Alle vier werden vom [[n-suboccipitalis|N. suboccipitalis]] (R. dorsalis von C1) innerviert. Sie enthalten besonders viele Muskelspindeln und dienen der Feineinstellung des Kopfes.' },
      { art: 'tabelle', titel: 'Trigonum suboccipitale', kopf: ['Teil', 'Struktur'], zeilen: [
        ['Medial oben', '[[m-rectus-capitis-posterior-major|M. rectus capitis posterior major]]'], ['Lateral oben', '[[m-obliquus-capitis-superior|M. obliquus capitis superior]]'], ['Unten', '[[m-obliquus-capitis-inferior|M. obliquus capitis inferior]]'], ['Boden', 'Hinterer Atlasbogen und Membrana atlantooccipitalis posterior'], ['Dach', 'M. semispinalis capitis'], ['**Inhalt**', ['[[a-vertebralis|A. vertebralis]] (Pars atlantica)', '[[n-suboccipitalis|N. suboccipitalis]]', 'Plexus venosus suboccipitalis']],
      ] },
      { art: 'tabelle', titel: 'Nerven der Nackenregion', kopf: ['Nerv', 'Herkunft', 'Weg', 'Gebiet'], breit: true, zeilen: [
        ['[[n-suboccipitalis|N. suboccipitalis]]', 'C1, R. dorsalis', 'Zwischen A. vertebralis und Atlasbogen ins Dreieck', 'Motorisch: Mm. suboccipitales'],
        ['[[n-occipitalis-major|N. occipitalis major]]', 'C2, R. dorsalis', 'Um den Unterrand des M. obliquus capitis inferior, durch M. semispinalis capitis und Trapeziussehne', 'Hinterhaupt bis zum Scheitel'],
        ['[[n-occipitalis-tertius|N. occipitalis tertius]]', 'C3, R. dorsalis', 'Nahe der Mittellinie zur Haut', 'Oberer Nacken'],
        ['[[n-occipitalis-minor|N. occipitalis minor]]', 'C2 (C3), R. ventralis, Plexus cervicalis', 'Vom Punctum nervosum am Hinterrand des M. sternocleidomastoideus nach oben', 'Seitliches Hinterhaupt, hinter dem Ohr'],
      ] },
      { art: 'merke', text: 'N. suboccipitalis, N. occipitalis major und N. occipitalis tertius sind Rr. **dorsales** von C1, C2 und C3. Der N. occipitalis **minor** kommt dagegen aus dem Plexus cervicalis, also aus Rr. **ventrales**.' },
      { art: 'klinik', text: 'Die [[a-vertebralis|A. vertebralis]] verläuft auf dem Atlasbogen in einer Schleife und ist hier bei Verletzungen und Operationen gefährdet. Reizungen des N. occipitalis major verursachen einseitige Schmerzen vom Nacken bis zum Scheitel.' },
    ] },
  { id: 'rumpf-bauchwand', titel: 'Bauchwand und Rektusscheide', la: 'Paries abdominis', kurz: 'Bauchmuskeln, Bau der Rektusscheide und das Innenrelief mit seinen Falten.', b,
    modell: { ids: ['costae-verae', 'costae-spuriae', 'cartilagines-costales', 'corpus-sterni', 'processus-xiphoideus', 'vertebrae-lumbales', 'os-coxae', 'm-obliquus-externus-abdominis', 'm-obliquus-internus-abdominis', 'm-transversus-abdominis', 'm-rectus-abdominis', 'm-pyramidalis', 'linea-alba', 'lig-inguinale'], blick: 'schraeg' },
    teile: [
      { art: 'liste', titel: 'Schichten der seitlichen Bauchwand', punkte: ['Haut', 'Tela subcutanea mit Fettschicht (Camper) und membranöser Schicht (Scarpa)', '[[fascia-abdominis-superficialis|Oberflächliche Bauchfaszie]]', '[[m-obliquus-externus-abdominis|M. obliquus externus abdominis]]', '[[m-obliquus-internus-abdominis|M. obliquus internus abdominis]]', '[[m-transversus-abdominis|M. transversus abdominis]]', '[[fascia-transversalis|Fascia transversalis]]', 'Tela subserosa und Peritoneum parietale'] },
      { art: 'tabelle', titel: 'Muskeln und Faserrichtung', kopf: ['Muskel', 'Faserverlauf', 'Rotation'], zeilen: [
        ['[[m-obliquus-externus-abdominis|M. obliquus externus]]', 'Von oben außen nach unten innen', 'Zur Gegenseite'], ['[[m-obliquus-internus-abdominis|M. obliquus internus]]', 'Fächerförmig, überwiegend von unten außen nach oben innen', 'Zur gleichen Seite'], ['[[m-transversus-abdominis|M. transversus abdominis]]', 'Quer', 'Zur gleichen Seite, vor allem Bauchpresse'], ['[[m-rectus-abdominis|M. rectus abdominis]]', 'Längs, durch 3 bis 4 Intersectiones tendineae unterteilt', 'Keine, Flexion'], ['[[m-quadratus-lumborum|M. quadratus lumborum]]', 'Längs an der hinteren Bauchwand', 'Keine, Lateralflexion'],
      ] },
      { art: 'text', text: 'Der M. obliquus externus der einen und der M. obliquus internus der anderen Seite bilden eine **schräge Muskelschlinge**. Sie beugt und dreht den Rumpf gemeinsam. Alle Bauchmuskeln zusammen erzeugen die Bauchpresse und unterstützen die Ausatmung.' },
      { art: 'zeichnung', bild: 'rektusscheide' },
      { art: 'tabelle', titel: 'Rektusscheide', kopf: ['Blatt', 'Oberhalb der Linea arcuata', 'Unterhalb der Linea arcuata'], zeilen: [
        ['**Lamina anterior**', ['Aponeurose des M. obliquus externus', 'Vorderes Blatt der Aponeurose des M. obliquus internus'], ['Aponeurosen aller drei seitlichen Bauchmuskeln']],
        ['**Lamina posterior**', ['Hinteres Blatt der Aponeurose des M. obliquus internus', 'Aponeurose des M. transversus abdominis', 'Dahinter Fascia transversalis und Peritoneum'], ['Fehlt als Sehnenblatt', 'Nur Fascia transversalis und Peritoneum parietale']],
      ] },
      { art: 'merke', text: 'Die [[vagina-musculi-recti-abdominis|Linea arcuata]] liegt etwa **3 bis 5 cm unterhalb des Nabels**. Am Oberrand reicht das hintere Blatt nur bis zum Rippenbogen, darüber liegt der Muskel direkt auf den Rippenknorpeln.' },
      { art: 'tabelle', titel: 'Innenrelief: Falten', kopf: ['Plica', 'Anzahl', 'Inhalt'], zeilen: [
        ['Plica umbilicalis mediana', '1', 'Lig. umbilicale medianum (Rest des Urachus)'], ['Plica umbilicalis medialis', '2', 'Verödeter Teil der A. umbilicalis (Chorda arteriae umbilicalis)'], ['Plica umbilicalis lateralis', '2', '[[a-epigastrica-inferior|A.]] und [[v-epigastrica-inferior|V. epigastrica inferior]] (durchblutet)'],
      ] },
      { art: 'tabelle', titel: 'Innenrelief: Gruben', kopf: ['Fossa', 'Lage', 'Bedeutung'], zeilen: [
        ['[[fossa-supravesicalis|Fossa supravesicalis]]', 'Zwischen Plica mediana und medialis', 'Sehr selten supravesikale Hernie'], ['[[fossa-inguinalis-medialis|Fossa inguinalis medialis]]', 'Zwischen Plica medialis und lateralis', '**Direkte** Leistenhernie'], ['[[fossa-inguinalis-lateralis|Fossa inguinalis lateralis]]', 'Lateral der Plica lateralis', 'Anulus inguinalis profundus, **indirekte** Leistenhernie'],
      ] },
      { art: 'tabelle', titel: 'Schwachstellen der Bauchwand', kopf: ['Stelle', 'Hernie'], zeilen: [
        ['[[linea-alba|Linea alba]] oberhalb des Nabels', 'Epigastrische Hernie'], ['[[anulus-umbilicalis|Anulus umbilicalis]]', 'Nabelhernie'], ['Linea semilunaris in Höhe der Linea arcuata', 'Spieghel-Hernie'], ['[[canalis-inguinalis|Leistenkanal]]', 'Leistenhernie'], ['Operationsnarbe', 'Narbenhernie'],
      ] },
    ] },
  { id: 'rumpf-leistenkanal', titel: 'Leistenkanal und Hernien', la: 'Canalis inguinalis', kurz: 'Vier Wände, zwei Ringe, der Inhalt und warum hier Brüche entstehen.', b,
    modell: { ids: ['os-coxae', 'os-sacrum', 'lig-inguinale', 'm-obliquus-internus-abdominis', 'm-transversus-abdominis', 'fascia-transversalis', 'funiculus-spermaticus', 'a-testicularis', 'a-epigastrica-inferior', 'v-epigastrica-inferior', 'a-iliaca-externa', 'v-iliaca-externa', 'n-ilioinguinalis', 'n-genitofemoralis', 'canalis-inguinalis', 'anulus-inguinalis-profundus', 'anulus-inguinalis-superficialis'], blick: 'vorn' },
    teile: [
      { art: 'text', text: 'Der [[canalis-inguinalis|Leistenkanal]] ist etwa 4 bis 5 cm lang. Er durchsetzt die Bauchwand oberhalb des [[lig-inguinale|Lig. inguinale]] schräg von **lateral oben hinten** nach **medial unten vorn**. Beim Abstieg des Hodens nimmt dieser die Schichten der Bauchwand als Hüllen mit.' },
      { art: 'zeichnung', bild: 'leistenkanal' },
      { art: 'tabelle', titel: 'Wände', kopf: ['Wand', 'Gebildet von', 'Verstärkung'], zeilen: [
        ['Vorn', 'Aponeurose des [[m-obliquus-externus-abdominis|M. obliquus externus]]', 'Lateral: M. obliquus internus'], ['Hinten', '[[fascia-transversalis|Fascia transversalis]] und Peritoneum', 'Medial: Falx inguinalis und Lig. reflexum, lateral davon Lig. interfoveolare'], ['Oben (Dach)', 'Unterränder von [[m-obliquus-internus-abdominis|M. obliquus internus]] und [[m-transversus-abdominis|M. transversus abdominis]]', 'Spannen sich bei der Bauchpresse und engen den Kanal ein'], ['Unten (Boden)', '[[lig-inguinale|Lig. inguinale]]', 'Medial: Lig. lacunare'],
      ] },
      { art: 'tabelle', titel: 'Leistenringe', kopf: ['Ring', 'Lage', 'Begrenzung'], zeilen: [
        ['[[anulus-inguinalis-profundus|Anulus inguinalis profundus]]', 'Etwas oberhalb der Mitte des Leistenbands, in der Fossa inguinalis lateralis', 'Ausstülpung der Fascia transversalis, medial Vasa epigastrica inferiora'], ['[[anulus-inguinalis-superficialis|Anulus inguinalis superficialis]]', 'Oberhalb des Tuberculum pubicum', 'Crus mediale, Crus laterale, Fibrae intercrurales, Lig. reflexum'],
      ] },
      { art: 'tabelle', titel: 'Inhalt', kopf: ['Mann', 'Frau'], zeilen: [
        [['[[funiculus-spermaticus|Funiculus spermaticus]] mit Ductus deferens', '[[a-testicularis|A. testicularis]], A. ductus deferentis, A. cremasterica', 'Plexus pampiniformis', 'R. genitalis des [[n-genitofemoralis|N. genitofemoralis]]', 'Vegetative Nerven und Lymphgefäße (zu den Nll. lumbales)', '[[n-ilioinguinalis|N. ilioinguinalis]] (dem Samenstrang außen aufliegend)'], ['Lig. teres uteri (zieht ins Labium majus)', 'A. ligamenti teretis uteri', 'R. genitalis des [[n-genitofemoralis|N. genitofemoralis]]', 'Lymphgefäße vom Tubenwinkel des Uterus zu den oberflächlichen Leistenlymphknoten', '[[n-ilioinguinalis|N. ilioinguinalis]]']],
      ] },
      { art: 'tabelle', titel: 'Bauchwandschichten und Hüllen des Samenstrangs', kopf: ['Schicht der Bauchwand', 'Hülle von Samenstrang und Hoden'], zeilen: [
        ['Oberflächliche Bauchfaszie bzw. Externusaponeurose', 'Fascia spermatica externa'], ['M. obliquus internus (und transversus)', '[[m-cremaster|M. cremaster]] mit Fascia cremasterica'], ['Fascia transversalis', 'Fascia spermatica interna'], ['Peritoneum', 'Tunica vaginalis testis, dazwischen verödeter Processus vaginalis'],
      ] },
      { art: 'tabelle', titel: 'Hernien der Leiste', breit: true, kopf: ['Merkmal', 'Indirekte Leistenhernie', 'Direkte Leistenhernie', 'Schenkelhernie'], zeilen: [
        ['**Innere Bruchpforte**', '[[fossa-inguinalis-lateralis|Fossa inguinalis lateralis]] (Anulus inguinalis profundus)', '[[fossa-inguinalis-medialis|Fossa inguinalis medialis]] (Hesselbach-Dreieck)', 'Anulus femoralis, medial der V. femoralis in der Lacuna vasorum'],
        ['**Lage zu den Vasa epigastrica inferiora**', 'Lateral', 'Medial', 'Unterhalb des Leistenbands'],
        ['**Weg**', 'Durch den ganzen Kanal, kann bis ins Skrotum reichen', 'Gerade durch die Bauchwand', 'Durch den Canalis femoralis zum Hiatus saphenus'],
        ['**Lage zum Leistenband**', 'Oberhalb', 'Oberhalb', 'Unterhalb, lateral des Tuberculum pubicum'],
        ['**Entstehung**', 'Angeboren (offener Processus vaginalis) oder erworben', 'Immer erworben', 'Immer erworben'],
        ['**Wer?**', 'Häufigste Hernie, vor allem Männer und Kinder', 'Vor allem ältere Männer', 'Häufiger Frauen, hohe Einklemmungsgefahr'],
      ] },
      { art: 'merke', text: '**Lateral = indirekt, medial = direkt.** Bezugspunkt ist immer die [[a-epigastrica-inferior|A. epigastrica inferior]]. Beide Formen treten am Anulus inguinalis superficialis aus.' },
      { art: 'klinik', text: 'Ist eine Hernie nicht mehr zurückzudrängen und schmerzhaft, kann Darm eingeklemmt sein (**Inkarzeration**). Das ist ein chirurgischer Notfall.' },
    ] },
  { id: 'rumpf-zwerchfell', titel: 'Zwerchfell und seine Durchtritte', la: 'Diaphragma', kurz: 'Drei Ursprungsteile, drei große Öffnungen und die typischen Schwachstellen.', b,
    modell: { ids: ['diaphragma', 'vertebrae-thoracicae', 'vertebrae-lumbales', 'costae-spuriae', 'costae-fluctuantes', 'processus-xiphoideus', 'aorta-thoracica', 'aorta-abdominalis', 'v-cava-inferior', 'hiatus-aorticus', 'hiatus-oesophageus', 'foramen-venae-cavae', 'trigonum-sternocostale', 'trigonum-lumbocostale'], blick: 'unten' },
    teile: [
      { art: 'text', text: 'Das [[diaphragma|Diaphragma]] trennt Brust- und Bauchhöhle. Es ist der wichtigste Atemmuskel: Bei Kontraktion flachen die Kuppeln ab, der Brustraum wird größer und Luft strömt ein. Rechts steht es wegen der Leber etwas höher als links.' },
      { art: 'tabelle', titel: 'Ursprung', kopf: ['Teil', 'Ursprung'], zeilen: [
        ['Pars sternalis', 'Hinterfläche des Processus xiphoideus'], ['Pars costalis', 'Innenfläche der Rippenknorpel VII bis XII'], ['Pars lumbalis, Crus dextrum', 'Lendenwirbelkörper L1 bis L3 (L4)'], ['Pars lumbalis, Crus sinistrum', 'Lendenwirbelkörper L1 bis L2 (L3)'], ['Lig. arcuatum mediale (Psoasarkade)', 'Über dem [[m-psoas-major|M. psoas major]]'], ['Lig. arcuatum laterale (Quadratusarkade)', 'Über dem [[m-quadratus-lumborum|M. quadratus lumborum]]'], ['**Gemeinsamer Ansatz**', 'Centrum tendineum'],
      ] },
      { art: 'tabelle', titel: 'Große Öffnungen', kopf: ['Öffnung', 'Höhe', 'Lage', 'Inhalt'], breit: true, zeilen: [
        ['[[foramen-venae-cavae|Foramen venae cavae]]', '**Th8**', 'Centrum tendineum, rechts', ['[[v-cava-inferior|V. cava inferior]]', 'R. phrenicoabdominalis des [[n-phrenicus|N. phrenicus]] dexter']],
        ['[[hiatus-oesophageus|Hiatus oesophageus]]', '**Th10**', 'Muskulär, Pars lumbalis', ['Oesophagus', 'Truncus vagalis anterior und posterior']],
        ['[[hiatus-aorticus|Hiatus aorticus]]', '**Th12**', 'Hinter dem Lig. arcuatum medianum', ['Aorta', '[[ductus-thoracicus|Ductus thoracicus]]', 'Oft [[v-azygos|V. azygos]]']],
      ] },
      { art: 'tabelle', titel: 'Kleine Durchtritte', kopf: ['Stelle', 'Inhalt'], zeilen: [
        ['Spalten in der Pars lumbalis (Crura)', '[[nn-splanchnici|Nn. splanchnici major und minor]], V. azygos (rechts), V. hemiazygos (links)'], ['Unter dem Lig. arcuatum mediale bzw. zwischen den Schenkeln', '[[truncus-sympathicus|Truncus sympathicus]]'], ['Unter dem Lig. arcuatum laterale', '[[n-subcostalis|N.]] und [[a-subcostalis|A. subcostalis]]'], ['[[trigonum-sternocostale|Trigonum sternocostale]] (Larrey)', '[[a-epigastrica-superior|Vasa epigastrica superiora]]'], ['Linke Kuppel, nahe der Herzspitze', 'R. phrenicoabdominalis des N. phrenicus sinister'],
      ] },
      { art: 'merke', text: 'Höhen: **Cava 8, Oesophagus 10, Aorta 12**. Beim Einatmen wird das Foramen venae cavae weit gehalten, der Hiatus oesophageus verengt und die Aorta nicht beeinflusst.' },
      { art: 'tabelle', titel: 'Zwerchfellhernien', kopf: ['Hernie', 'Bruchpforte', 'Merkmal'], zeilen: [
        ['Axiale Hiatushernie', 'Hiatus oesophageus', 'Kardia gleitet nach oben, häufigste Form, Reflux'], ['Paraösophageale Hernie', 'Hiatus oesophageus', 'Magen neben dem Oesophagus, Einklemmung möglich'], ['Bochdalek-Hernie', '[[trigonum-lumbocostale|Trigonum lumbocostale]]', 'Angeboren, meist links, Lungenhypoplasie'], ['Morgagni-Hernie', '[[trigonum-sternocostale|Trigonum sternocostale]]', 'Selten, meist rechts'],
      ] },
      { art: 'tabelle', titel: 'Versorgung', kopf: ['Art', 'Struktur'], zeilen: [
        ['Motorisch', '[[n-phrenicus|N. phrenicus]] (C3–C5)'], ['Sensibel', 'Zentral N. phrenicus, am Rand untere [[nn-intercostales|Nn. intercostales]]'], ['Arterien von oben', '[[aa-phrenicae-superiores|Aa. phrenicae superiores]], A. pericardiacophrenica, [[a-musculophrenica|A. musculophrenica]]'], ['Arterien von unten', '[[a-phrenica-inferior|A. phrenica inferior]] (stärkster Zufluss)'],
      ] },
      { art: 'klinik', text: 'Der N. phrenicus stammt aus dem Hals (C3–C5), weil das Zwerchfell in der Entwicklung von dort herabsteigt. Darum strahlen Schmerzen vom Zwerchfell in die **Schulter** aus, und hohe Querschnittlähmungen oberhalb von C4 führen zum Atemstillstand.' },
    ] },
  { id: 'rumpf-leitungsbahnen', titel: 'Leitungsbahnen der Rumpfwand', la: 'Arteriae, venae et vasa lymphatica trunci', kurz: 'Arterien, Venen mit Umgehungskreisläufen und Lymphabfluss des Rumpfs.', b,
    modell: { ids: ['vertebrae-thoracicae', 'vertebrae-lumbales', 'os-sacrum', 'aorta-ascendens', 'arcus-aortae', 'aorta-thoracica', 'aorta-abdominalis', 'aa-intercostales-posteriores', 'aa-lumbales', 'a-subcostalis', 'a-thoracica-interna', 'a-musculophrenica', 'a-epigastrica-superior', 'a-epigastrica-inferior', 'v-cava-superior', 'v-cava-inferior', 'v-azygos', 'v-hemiazygos', 'v-hemiazygos-accessoria', 'v-lumbalis-ascendens', 'vv-lumbales'], blick: 'vorn' },
    teile: [
      { art: 'tabelle', titel: 'Aorta und ihre Wandäste', kopf: ['Abschnitt', 'Höhe', 'Äste zur Rumpfwand'], zeilen: [
        ['[[aorta-ascendens|Aorta ascendens]] und [[arcus-aortae|Arcus aortae]]', 'Bogen ab Th4/Th5', 'Indirekt: [[a-subclavia|A. subclavia]] mit [[a-thoracica-interna|A. thoracica interna]] und [[truncus-costocervicalis|Truncus costocervicalis]]'],
        ['[[aorta-thoracica|Aorta thoracica]]', 'Th4 bis Th12', ['[[aa-intercostales-posteriores|Aa. intercostales posteriores]] III bis XI', '[[a-subcostalis|A. subcostalis]]', '[[aa-phrenicae-superiores|Aa. phrenicae superiores]]']],
        ['[[aorta-abdominalis|Aorta abdominalis]]', 'Th12 bis L4', ['[[a-phrenica-inferior|A. phrenica inferior]]', '[[aa-lumbales|Aa. lumbales]] (4 Paare)', '[[a-sacralis-mediana|A. sacralis mediana]]']],
      ] },
      { art: 'weg', titel: 'Arterielle Längsverbindung der vorderen Rumpfwand', sys: 'arterien', schritte: [['Ursprung', '[[a-subclavia|A. subclavia]]'], ['Brustwand', '[[a-thoracica-interna|A. thoracica interna]]'], ['Obere Rektusscheide', '[[a-epigastrica-superior|A. epigastrica superior]]'], ['Untere Rektusscheide', '[[a-epigastrica-inferior|A. epigastrica inferior]]'], ['Anschluss', '[[a-iliaca-externa|A. iliaca externa]]']] },
      { art: 'klinik', text: 'Bei einer **Aortenisthmusstenose** fließt Blut über diese Längsverbindung und rückwärts über die Interkostalarterien in die Aorta. Die erweiterten Interkostalarterien hinterlassen Rippenusuren, der Blutdruck ist an den Armen höher als an den Beinen.' },
      { art: 'weg', titel: 'Azygossystem rechts', sys: 'venen', schritte: [['Beginn', '[[v-lumbalis-ascendens|V. lumbalis ascendens]] dextra'], ['Durch das Zwerchfell', '[[v-azygos|V. azygos]]'], ['Zufluss von links (Th7 bis Th9)', '[[v-hemiazygos|V. hemiazygos]] und [[v-hemiazygos-accessoria|V. hemiazygos accessoria]]'], ['Mündung bei Th4 bis Th5', '[[v-cava-superior|V. cava superior]]']] },
      { art: 'tabelle', titel: 'Kavokavale Anastomosen', kopf: ['Weg', 'Verbindung von der V. cava inferior zur V. cava superior'], zeilen: [
        ['Vordere Wand, tief', 'V. iliaca externa, [[v-epigastrica-inferior|V. epigastrica inferior]], [[vv-epigastricae-superiores|Vv. epigastricae superiores]], [[vv-thoracicae-internae|Vv. thoracicae internae]], V. brachiocephalica'],
        ['Vordere Wand, oberflächlich', 'V. femoralis, V. epigastrica superficialis, [[v-thoracoepigastrica|V. thoracoepigastrica]], V. thoracica lateralis, V. axillaris'],
        ['Hintere Wand', 'V. iliaca communis bzw. [[vv-lumbales|Vv. lumbales]], [[v-lumbalis-ascendens|V. lumbalis ascendens]], [[v-azygos|V. azygos]] bzw. V. hemiazygos'],
        ['Wirbelkanal', '[[plexus-venosi-vertebrales|Plexus venosi vertebrales]] vom Becken bis zum Schädel'],
      ] },
      { art: 'tabelle', titel: 'Portokavale Anastomosen', kopf: ['Ort', 'Pfortadergebiet', 'Hohlvenengebiet', 'Folge bei Pfortaderhochdruck'], breit: true, zeilen: [
        ['Oesophagus', 'V. gastrica sinistra', 'Vv. oesophageales zur V. azygos', 'Ösophagusvarizen, lebensgefährliche Blutung'],
        ['Nabel', '[[vv-paraumbilicales|Vv. paraumbilicales]]', 'Vv. epigastricae und V. thoracoepigastrica', 'Caput medusae'],
        ['Rektum', 'V. rectalis superior zur V. mesenterica inferior', 'Vv. rectales mediae und inferiores zur V. iliaca interna', 'Anorektale Varizen (keine Hämorrhoiden)'],
        ['Retroperitoneum', 'Venen von Colon ascendens und descendens', 'Vv. lumbales, V. renalis, Azygossystem', 'Meist klinisch stumm'],
      ] },
      { art: 'tabelle', titel: 'Lymphabfluss der Rumpfwand', kopf: ['Gebiet', 'Erste Station'], zeilen: [
        ['Haut vorn bis zum Nabel, hinten bis etwa zum Beckenkamm', 'Nodi lymphoidei axillares, siehe [[thema:rumpf-brust|Brust]]'], ['Haut unterhalb des Nabels, Gesäß, Damm', '[[nll-inguinales-superficiales|Nodi lymphoidei inguinales superficiales]]'], ['Vordere Brustwand, tief', '[[nll-parasternales|Nodi lymphoidei parasternales]]'], ['Hintere Brustwand, tief', '[[nll-intercostales|Nodi lymphoidei intercostales]]'], ['Hintere Bauchwand, tief', '[[nll-lumbales|Nodi lymphoidei lumbales]]'],
      ] },
      { art: 'weg', titel: 'Der Weg der Lymphe', sys: 'lymphe', schritte: [['Untere Körperhälfte', '[[nll-lumbales|Nll. lumbales]], Trunci lumbales'], ['Sammelpunkt L1 bis L2', '[[cisterna-chyli|Cisterna chyli]] mit Trunci intestinales'], ['Durch den Hiatus aorticus', '[[ductus-thoracicus|Ductus thoracicus]]'], ['Mündung', 'Linker Venenwinkel']] },
      { art: 'merke', text: 'Der **Ductus lymphaticus dexter** nimmt nur die Lymphe aus rechtem Arm, rechter Brusthälfte und rechter Kopf-Hals-Seite auf. Alles andere fließt über den Ductus thoracicus nach links.' },
    ] },
  { id: 'rumpf-dermatome', titel: 'Segmente, Dermatome und Rumpfnerven', la: 'Dermatomata et nervi trunci', kurz: 'Vom Spinalnerv zum Hautstreifen: Aufbau, Kennpunkte und Reflexe am Rumpf.', b,
    modell: { ids: ['vertebrae-thoracicae', 'vertebrae-lumbales', 'costae-verae', 'costae-spuriae', 'costae-fluctuantes', 'medulla-spinalis', 'cauda-equina', 'ganglion-spinale', 'radix-anterior', 'radix-posterior', 'nn-intercostales', 'truncus-sympathicus', 'n-iliohypogastricus', 'n-ilioinguinalis'], blick: 'schraeg' },
    teile: [
      { art: 'text', text: 'Ein **Dermatom** ist das Hautgebiet, das eine Spinalnervenwurzel sensibel versorgt. Am Rumpf ist die segmentale Ordnung am besten erhalten: Die Dermatome liegen wie Gürtel übereinander und überlappen sich.' },
      { art: 'tabelle', titel: 'Äste des Spinalnervs am Rumpf', kopf: ['Ast', 'Motorisch', 'Sensibel'], zeilen: [
        ['[[rr-dorsales-nn-spinalium|R. dorsalis]]', 'Autochthone Rückenmuskeln', 'Haut des Rückens neben der Wirbelsäule'], ['[[nn-intercostales|R. ventralis (N. intercostalis)]]', 'Interkostal- und Bauchmuskeln', 'R. cutaneus lateralis: seitliche Rumpfwand. R. cutaneus anterior: vordere Rumpfwand'], ['R. meningeus', 'Keine', 'Rückenmarkshäute, Bänder, äußere Bandscheibe'], ['Rr. communicantes', 'Vegetativ', 'Verbindung zum [[truncus-sympathicus|Truncus sympathicus]]'],
      ] },
      { art: 'tabelle', titel: 'Kennpunkte an der vorderen Rumpfwand', kopf: ['Segment', 'Kennpunkt'], zeilen: [
        ['[[dermatom-c4|C4]]', 'Schulterhöhe bzw. unterhalb der Clavicula. Danach folgt an der Brustwand direkt Th2.'], ['[[dermatom-th2|Th2]]', 'Achselhöhle und Brustwand etwa in Höhe des Angulus sterni'], ['[[dermatom-th4|Th4]]', '**Mamille** beim Mann'], ['[[dermatom-th6|Th6]]', '**Processus xiphoideus**'], ['[[dermatom-th8|Th8]]', 'Mitte zwischen Schwertfortsatz und Nabel'], ['[[dermatom-th10|Th10]]', '**Nabel**'], ['[[dermatom-th12|Th12]]', '**Leistenband**, oberhalb der Symphyse'], ['[[dermatom-l1|L1]]', 'Leiste, Ansatz des Skrotums bzw. der Labien'],
      ] },
      { art: 'merke', text: 'Zwischen C4 und Th2 klafft an der Brustwand ein **Segmentsprung**: C5 bis Th1 sind mit der Armknospe in den Arm gewandert.' },
      { art: 'tabelle', titel: 'Nerven der unteren Bauchwand', kopf: ['Nerv', 'Segment', 'Hautgebiet'], zeilen: [
        ['[[n-subcostalis|N. subcostalis]]', 'Th12', 'Oberhalb der Leiste, seitliche Hüfte'], ['[[n-iliohypogastricus|N. iliohypogastricus]]', 'Th12, L1', 'Oberhalb der Symphyse, seitliche Hüfte'], ['[[n-ilioinguinalis|N. ilioinguinalis]]', 'L1', 'Vorderes Skrotum bzw. Labium majus, angrenzender Oberschenkel'], ['[[n-genitofemoralis|N. genitofemoralis]]', 'L1, L2', 'R. genitalis: Skrotum bzw. Labium majus. R. femoralis: Haut unterhalb des Leistenbands'],
      ] },
      { art: 'tabelle', titel: 'Reflexe am Rumpf (Fremdreflexe)', kopf: ['Reflex', 'Segment', 'Auslösung und Antwort'], zeilen: [
        ['Bauchhautreflex', 'Th6 bis Th12', 'Bestreichen der Bauchhaut von außen nach innen, der Nabel verzieht sich zur gereizten Seite'], ['Kremasterreflex', 'L1, L2', 'Bestreichen des inneren Oberschenkels, der Hoden derselben Seite hebt sich'],
      ] },
      { art: 'tabelle', titel: 'Head-Zonen (Richtwerte)', kopf: ['Organ', 'Dermatom'], zeilen: [
        ['Zwerchfell', 'C4 (Schulter)'], ['Herz', 'Th3 bis Th4, oft links bis in den Arm'], ['Magen', 'Etwa Th8'], ['Leber und Gallenblase', 'Th8 bis Th11, dazu rechte Schulter (C4)'], ['Dünndarm', 'Etwa Th10'], ['Niere und Hoden', 'Th10 bis L1'],
      ] },
      { art: 'text', text: 'Bei Erkrankungen innerer Organe kann Schmerz in ein Hautsegment übertragen werden, weil viszerale und somatische Afferenzen im Hinterhorn zusammenlaufen. Die Segmentangaben zu den Head-Zonen unterscheiden sich je nach Quelle.' },
      { art: 'klinik', text: 'Bei einer Querschnittlähmung zeigt die oberste gestörte Hautzone die Höhe an. Beispiel: Fehlt das Gefühl ab dem Nabel abwärts, liegt die Schädigung im **Rückenmarkssegment** um Th10, der zugehörige Wirbel liegt höher.' },
    ] },
  { id: 'rumpf-brust', titel: 'Brust und axillärer Lymphabfluss', la: 'Mamma', kurz: 'Bau der Brustdrüse, Gefäße und Lymphknoten-Level mit Bedeutung beim Mammakarzinom.', b,
    modell: { ids: ['costae-verae', 'cartilagines-costales', 'corpus-sterni', 'manubrium-sterni', 'clavicula', 'scapula', 'm-pectoralis-major', 'm-pectoralis-minor', 'm-serratus-anterior', 'a-thoracica-interna', 'a-thoracica-lateralis', 'nll-parasternales', 'nll-interpectorales', 'nll-axillares-pectorales', 'nll-axillares-subscapulares', 'nll-axillares-humerales', 'nll-axillares-centrales', 'nll-axillares-apicales'], blick: 'vorn' },
    teile: [
      { art: 'text', text: 'Die [[mamma|Mamma]] liegt der Fascia pectoralis verschieblich auf, etwa von der 2. bzw. 3. bis zur 6. bzw. 7. Rippe. Sie besteht aus Drüsen-, Fett- und Bindegewebe. Ein Ausläufer reicht oft als **Processus axillaris** in die Achselhöhle. Die Brust selbst ist im Modell nicht dargestellt.' },
      { art: 'tabelle', titel: 'Bau', kopf: ['Struktur', 'Beschreibung'], zeilen: [
        ['Lobi glandulae mammariae', 'Etwa 10 bis 20 Lappen, radiär um die Mamille angeordnet'], ['Ductus lactiferi', 'Je Lappen ein Milchgang, vor der Mündung zum Sinus lactifer erweitert'], ['Terminale duktulolobuläre Einheit', 'Endgang mit Läppchen. Von hier gehen die meisten Karzinome aus.'], ['Papilla und Areola mammae', 'Mamille mit glatten Muskelfasern, Warzenhof mit Glandulae areolares (Montgomery)'], ['Ligg. suspensoria mammaria (Cooper)', 'Bindegewebszüge von der Haut zur Fascia pectoralis'],
      ] },
      { art: 'tabelle', titel: 'Leitungsbahnen', kopf: ['Art', 'Medial', 'Lateral'], zeilen: [
        ['Arterien', '[[a-thoracica-interna|A. thoracica interna]] mit Rr. mammarii mediales', '[[a-thoracica-lateralis|A. thoracica lateralis]] und [[aa-intercostales-posteriores|Aa. intercostales posteriores]] mit Rr. mammarii laterales'], ['Venen', '[[vv-thoracicae-internae|Vv. thoracicae internae]]', '[[v-thoracica-lateralis|V. thoracica lateralis]] zur V. axillaris, [[vv-intercostales-posteriores|Vv. intercostales posteriores]]'], ['Nerven', 'Rr. mammarii mediales der Rr. cutanei anteriores (Th2–Th6)', 'Rr. mammarii laterales der Rr. cutanei laterales (Th2–Th6), oben Nn. supraclaviculares'],
      ] },
      { art: 'tabelle', titel: 'Lymphabfluss', kopf: ['Weg', 'Anteil und Ziel'], zeilen: [
        ['Axillär', 'Rund drei Viertel und mehr, aus allen Quadranten, vor allem lateral'], ['Parasternal', 'Vor allem aus den medialen Quadranten zu den [[nll-parasternales|Nll. parasternales]] entlang der Vasa thoracica interna'], ['Interpektoral', 'Zwischen M. pectoralis major und minor direkt zu Level II und III'], ['Weitere', 'Über [[nll-intercostales|Nll. intercostales]], zur Gegenseite und zur Bauchwand, vor allem bei blockiertem Hauptweg'],
      ] },
      { art: 'tabelle', titel: 'Axilläre Lymphknoten nach Level (Bezug: M. pectoralis minor)', kopf: ['Level', 'Lage', 'Lymphknotengruppen'], zeilen: [
        ['**Level I** (untere Gruppe)', 'Lateral des M. pectoralis minor', ['Nll. paramammarii', '[[nll-axillares-pectorales|Nll. axillares pectorales (anteriores)]]', '[[nll-axillares-subscapulares|Nll. axillares subscapulares (posteriores)]]', '[[nll-axillares-humerales|Nll. axillares humerales (laterales)]]']],
        ['**Level II** (mittlere Gruppe)', 'Auf bzw. hinter dem M. pectoralis minor', ['[[nll-axillares-centrales|Nll. axillares centrales]]', '[[nll-interpectorales|Nll. interpectorales (Rotter)]]']],
        ['**Level III** (obere Gruppe)', 'Medial des M. pectoralis minor', ['[[nll-axillares-apicales|Nll. axillares apicales]] (infraklavikulär)']],
      ] },
      { art: 'weg', titel: 'Typischer Abflussweg aus dem oberen äußeren Quadranten', sys: 'lymphe', schritte: [['Level I', '[[nll-axillares-pectorales|Nll. pectorales]]'], ['Level II', '[[nll-axillares-centrales|Nll. centrales]]'], ['Level III', '[[nll-axillares-apicales|Nll. apicales]]'], ['Lymphstamm', 'Truncus subclavius'], ['Mündung', 'Venenwinkel, links meist über den [[ductus-thoracicus|Ductus thoracicus]]']] },
      { art: 'merke', text: 'Der **Wächterlymphknoten** (Sentinel) ist der erste Knoten im Abflussgebiet eines Tumors, meist in Level I. Ist er frei, sind weitere Metastasen unwahrscheinlich und die Achsel kann geschont werden.' },
      { art: 'klinik', text: 'Bei der Axilladissektion sind [[n-thoracicus-longus|N. thoracicus longus]] (Scapula alata), [[n-thoracodorsalis|N. thoracodorsalis]] (Ausfall des M. latissimus dorsi) und die Nn. intercostobrachiales (Taubheit am inneren Oberarm) gefährdet. Der gestörte Abfluss kann zum Lymphödem des Arms führen.' },
      { art: 'klinik', text: 'Venös gelangen Tumorzellen über die Interkostalvenen in die [[plexus-venosi-vertebrales|Wirbelvenengeflechte]]. Das erklärt frühe Metastasen in der Wirbelsäule.' },
    ] },
  { id: 'rumpf-roentgen', titel: 'Röntgenanatomie von Wirbelsäule und Thorax', la: 'Anatomia radiologica trunci', kurz: 'Was man in der a.-p.-, seitlichen und Schrägaufnahme sieht und wie man es systematisch prüft.', b,
    modell: { ids: [...WS, ...TH.slice(1)], blick: 'vorn' },
    teile: [
      { art: 'roentgen', titel: 'Rumpfskelett, Blick von vorn (simulierte Durchleuchtung)', ids: [...WS, ...TH.slice(1), 'clavicula', 'scapula'], blick: 'vorn' },
      { art: 'roentgen', titel: 'Wirbelsäule, Blick von der Seite (simulierte Durchleuchtung)', ids: WS, blick: 'links' },
      { art: 'text', text: 'Die Bilder sind aus dem 3D-Modell berechnet und zeigen nur Knochen. Grundregel: Dichte Strukturen erscheinen hell, Luft dunkel. Im Röntgenbild überlagert sich alles, was hintereinander liegt. Darum braucht man in der Regel **zwei Ebenen**.' },
      { art: 'tabelle', titel: 'Wirbelsäule nach Aufnahme', kopf: ['Aufnahme', 'Gut zu sehen', 'Worauf achten?'], breit: true, zeilen: [
        ['**a.-p.**', ['Wirbelkörper mit Deck- und Grundplatten', 'Pediculi als ovale „Augen“', 'Dornfortsätze als Tropfen in der Mitte', 'Processus transversi bzw. costales', 'Unci corporis der Halswirbel'], 'Achse und Seitverbiegung (Cobb-Winkel). Beide „Augen“ vorhanden? Der Abstand der Pediculi nimmt von L1 bis L5 meist etwas zu.'],
        ['**Seitlich**', ['Höhe und Form der Wirbelkörper', 'Zwischenwirbelräume', 'Lordosen und Kyphosen', 'Foramina intervertebralia von Brust- und Lendenwirbelsäule', 'Dornfortsätze'], 'Hilfslinien ohne Stufe? Wirbelkörper gleich hoch? Zwischenwirbelräume verschmälert?'],
        ['**Schräg, Lendenwirbelsäule**', ['Wirbelbogengelenke', 'Pars interarticularis'], '„Hündchenfigur“ vollständig?'],
        ['**Schräg, Halswirbelsäule**', ['Foramina intervertebralia'], 'Knöcherne Einengung der Foramina, z. B. durch Randzacken der Unkovertebralgelenke?'],
        ['**Densaufnahme (transoral, a.-p.)**', ['Dens axis', 'Massae laterales des Atlas'], 'Abstände zwischen Dens und Massae laterales symmetrisch? Fraktur des Dens?'],
      ] },
      { art: 'tabelle', titel: 'Hilfslinien in der seitlichen Halswirbelsäule', kopf: ['Linie', 'Verlauf'], zeilen: [
        ['1. Vordere Wirbelkörperlinie', 'Vorderkanten der Wirbelkörper (Lig. longitudinale anterius)'], ['2. Hintere Wirbelkörperlinie', 'Hinterkanten der Wirbelkörper, Vorderwand des Wirbelkanals'], ['3. Spinolaminäre Linie', 'Übergang der Laminae in die Dornfortsätze, Hinterwand des Wirbelkanals'], ['4. Dornfortsatzlinie', 'Spitzen der Dornfortsätze'],
      ] },
      { art: 'merke', text: 'Alle vier Linien sollen harmonisch lordotisch und **ohne Stufe** verlaufen. Der Abstand zwischen vorderem Atlasbogen und Dens (atlantodentale Distanz) beträgt beim Erwachsenen höchstens etwa 3 mm.' },
      { art: 'tabelle', titel: 'Hündchenfigur (Schrägaufnahme der Lendenwirbelsäule)', kopf: ['Teil des Hündchens', 'Anatomische Struktur'], zeilen: [
        ['Schnauze', 'Processus costalis'], ['Auge', 'Pediculus arcus vertebrae'], ['Ohr', 'Processus articularis superior'], ['Hals', 'Pars interarticularis (Isthmus)'], ['Vorderbein', 'Processus articularis inferior'], ['Körper', 'Lamina und Processus spinosus'], ['Schwanz und Hinterbein', 'Gelenkfortsätze der Gegenseite'],
      ] },
      { art: 'klinik', text: 'Trägt das Hündchen ein **Halsband**, liegt ein Spalt in der Pars interarticularis vor (Spondylolyse). Gleitet der Wirbel nach vorn (Spondylolisthesis), teilt man das Ausmaß nach Meyerding in Viertel der Deckplatte des unteren Wirbels ein (Grad I bis IV).' },
      { art: 'tabelle', titel: 'Typische Befunde der Wirbelsäule', kopf: ['Befund', 'Zeichen im Bild'], zeilen: [
        ['Degeneration', 'Verschmälerter Zwischenwirbelraum, verdichtete Deckplatten, Randzacken (Spondylophyten)'], ['Osteoporotische Fraktur', 'Keil-, Fisch- oder Plattwirbel'], ['Metastase', 'Fehlendes „Auge“, weil der Pediculus zerstört ist'], ['Spondylitis ankylosans', 'Verknöcherte Bandstrukturen (Syndesmophyten), im Spätstadium „Bambusstab“'], ['Skoliose', 'Seitverbiegung, Dornfortsätze zur Innenseite der Krümmung gedreht'],
      ] },
      { art: 'tabelle', titel: 'Thorax: was gehört wohin?', kopf: ['Struktur', 'Erscheinung in der Aufnahme von vorn bzw. hinten'], zeilen: [
        ['Hintere Rippenanteile', 'Verlaufen eher waagerecht, gut erkennbar'], ['Vordere Rippenanteile', 'Ziehen schräg nach unten innen und enden scheinbar frei, weil Knorpel kaum Schatten gibt'], ['Clavicula und Scapula', 'Überlagern die Lungenspitzen bzw. die seitliche Thoraxwand'], ['Sternum', 'Von der Wirbelsäule überlagert, besser seitlich beurteilbar'], ['Herz- und Gefäßschatten', 'Rechter Rand: V. cava superior, rechter Vorhof. Linker Rand: Aortenbogen, Truncus pulmonalis, linkes Herzohr, linker Ventrikel'], ['Zwerchfell', 'Rechte Kuppel meist 1 bis 2 cm höher, spitze Recessus costodiaphragmatici'],
      ] },
      { art: 'liste', titel: 'Thoraxaufnahme systematisch prüfen', punkte: ['**Aufnahmetechnik**: Bei symmetrischer Lage stehen die medialen Klavikulaenden gleich weit vom Dornfortsatz entfernt. In guter Einatmung projiziert sich das Zwerchfell etwa auf die 9. bis 10. hintere Rippe.', '**Knochen**: jede Rippe von hinten nach vorn verfolgen. Halsrippe, Fraktur, Rippenusuren?', '**Mediastinum und Herz**: In der p.-a.-Aufnahme ist das Herz höchstens halb so breit wie der Thorax.', '**Lunge und Pleura**: Verschattung, fehlende Gefäßzeichnung (Pneumothorax)?', '**Zwerchfell**: abgerundeter Recessus bei Erguss, Luftsichel bei freier Luft im Bauchraum?'] },
      { art: 'text', text: 'Thoraxbilder im Stehen werden **p.-a.** aufgenommen, das Herz liegt dann nah am Detektor und wird kaum vergrößert. Liegendaufnahmen entstehen a.-p. und lassen das Herz größer erscheinen. In der seitlichen Aufnahme beurteilt man den Raum hinter Sternum und Herz sowie die Brustwirbelsäule.' },
    ] },
];
