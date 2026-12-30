import { allgemein } from '../daten/allgemein.js';

const regionen = allgemein.regionen.filter((r) => r.o).map((r) => r.id);
const b = ['allgemein'];
const dermatome = allgemein.dermatome.map((d) => [`[[${d.id}|${d.la.replace('Dermatom ', '')}]]`, d.lage.replace('Kennpunkt: ', ''), d.motorisch ?? 'kein Kennmuskel festgelegt', d.funktion?.replace(/^Reflexe?: /, '') ?? 'kein Eigenreflex üblich']);

export const themenAllgemein = [
  {
    id: 'allg-regionen', titel: 'Körperregionen und Orientierung', la: 'Regiones corporis', kurz: 'Wie der Körper gegliedert ist und wie man Lage und Richtung eindeutig benennt.', b,
    modell: { ids: regionen, blick: 'schraeg' },
    teile: [
      { art: 'text', text: 'Alle Angaben beziehen sich auf die **anatomische Normalposition**: aufrechter Stand, Blick nach vorn, Arme hängen, Handflächen zeigen nach vorn. Rechts und links gelten immer aus der Sicht der untersuchten Person.' },
      { art: 'zeichnung', bild: 'ebenen' },
      { art: 'tabelle', titel: 'Ebenen und Achsen', kopf: ['Ebene', 'Verlauf', 'Bewegungen in dieser Ebene', 'Zugehörige Achse'], zeilen: [
        ['Sagittalebene', 'von vorn nach hinten, parallel zur Medianebene', 'Flexion und Extension, Ante- und Retroversion', 'Transversalachse (quer)'],
        ['Frontalebene', 'parallel zur Stirn', 'Abduktion und Adduktion, Lateralflexion', 'Sagittalachse (von vorn nach hinten)'],
        ['Transversalebene', 'quer zur Körperlängsachse', 'Innen- und Außenrotation, Rumpfrotation', 'Longitudinalachse (senkrecht)'],
      ] },
      { art: 'tabelle', titel: 'Gliederung und wichtige Regionen', kopf: ['Abschnitt', 'Regionen', 'Warum wichtig'], zeilen: [
        ['Brust (Regiones thoracicae)', '[[regio-presternalis|Regio presternalis]], [[fossa-infraclavicularis|Fossa infraclavicularis]], [[regio-pectoralis|Regio pectoralis]], [[regio-mammaria|Regio mammaria]]', 'Auskultation des Herzens, zentrale Venenzugänge, Untersuchung der Brust'],
        ['Bauch (Regiones abdominales)', '[[regio-epigastrica|Epigastrium]], [[regio-hypochondriaca|Hypochondrium]], [[regio-umbilicalis|Regio umbilicalis]], [[regio-lateralis-abdominis|Regio lateralis]], [[regio-inguinalis|Regio inguinalis]], [[regio-pubica|Regio pubica]]', 'Neun-Felder-Gliederung zur Beschreibung von Schmerzen und Tastbefunden'],
        ['Rücken (Regiones dorsales)', '[[regio-vertebralis|Regio vertebralis]], [[regio-interscapularis|Regio interscapularis]], [[regio-scapularis|Regio scapularis]], [[regio-lumbalis|Regio lumbalis]], [[regio-sacralis|Regio sacralis]]', 'Orientierung für Wirbelhöhen, Lumbalpunktion, Druckgeschwüre'],
        ['Arm (Regiones membri superioris)', '[[regio-deltoidea|Regio deltoidea]], [[regio-axillaris|Regio axillaris]], [[regio-cubitalis-anterior|Regio cubitalis anterior]], [[regio-carpalis-anterior|Regio carpalis anterior]]', 'Impfung, Lymphknoten, Blutabnahme, Pulse und Nervenengpässe'],
        ['Bein (Regiones membri inferioris)', '[[regio-glutealis|Regio glutealis]], [[regio-femoris-anterior|Trigonum femorale]], [[regio-genus-posterior|Fossa poplitea]], [[regio-talocruralis|Regiones talocrurales]]', 'Injektion, Gefäßzugang, Pulse'],
        ['Damm (Regio perinealis)', '[[regio-urogenitalis|Regio urogenitalis]], [[regio-analis|Regio analis]]', 'Zugang zu Beckenboden, äußerem Genitale und Analkanal'],
      ] },
      { art: 'tabelle', titel: 'Orientierungslinien am Rumpf', kopf: ['Linie', 'Verlauf'], zeilen: [
        ['Linea mediana anterior', 'durch die Mitte des Sternums'], ['Linea sternalis', 'am Seitenrand des Sternums'], ['Linea parasternalis', 'in der Mitte zwischen Sternalrand und Medioklavikularlinie'], ['Linea medioclavicularis', 'durch die Mitte der Clavicula'],
        ['Lineae axillares anterior, media, posterior', 'an vorderer Achselfalte, Achselmitte und hinterer Achselfalte'], ['Linea scapularis', 'durch den Angulus inferior scapulae'], ['Linea paravertebralis', 'in Höhe der Querfortsätze'], ['Linea mediana posterior', 'über den Dornfortsätzen'],
      ] },
      { art: 'merke', text: 'Tastbare Höhen: **C7** Vertebra prominens, **Th3** Spina scapulae, **Th7** Angulus inferior scapulae, **L4** (oder L4/L5) Beckenkämme, **S2** Spinae iliacae posteriores superiores. Der Angulus sterni zeigt den Ansatz der 2. Rippe.' },
    ],
  },
  {
    id: 'allg-muskellehre', titel: 'Allgemeine Muskellehre', la: 'Myologia generalis', kurz: 'Bau und Formen der Skelettmuskeln, motorische Einheit, Querschnitte und Drehmoment.', b, motto: 'biceps · triceps<br>unipennatus<br>multipennatus',
    teile: [
      { art: 'text', text: 'Ein Skelettmuskel besteht aus **Muskelbauch** (Venter) und **Sehnen** (Tendines). Als **Ursprung** (Origo) gilt an den Gliedmaßen die proximale Befestigung, als **Ansatz** (Insertio) die distale. Am Rumpf ist der Ursprung meist das weniger bewegliche Ende, die Zuordnung ist hier teils Übereinkunft. Punctum fixum und Punctum mobile beschreiben dagegen, welches Ende sich bei einer Bewegung gerade nicht oder doch bewegt. Beides kann sich vertauschen.' },
      { art: 'weg', titel: 'Vom Muskel zum Sarkomer', sys: 'muskeln', schritte: [['Muskel', 'umhüllt von Faszie und **Epimysium**'], ['Faserbündel', 'umhüllt vom **Perimysium**, darin Gefäße und Nerven'], ['Muskelfaser', 'vielkernige Zelle, umhüllt vom **Endomysium**'], ['Myofibrille', 'Kette hintereinandergeschalteter Sarkomere'], ['Sarkomer', 'Abschnitt zwischen zwei Z-Scheiben, etwa 2,0 bis 2,2 µm Ruhelänge. Aktin und Myosin gleiten ineinander.']] },
      { art: 'zeichnung', bild: 'muskelformen' },
      { art: 'tabelle', titel: 'Muskelformen', kopf: ['Form', 'Kennzeichen', 'Beispiel'], zeilen: [
        ['Spindelförmig, parallelfaserig (M. fusiformis)', 'lange Fasern, großer Hubweg, eher geringe Kraft', '[[m-biceps-brachii|M. biceps brachii]]'],
        ['Einfach gefiedert (M. unipennatus)', 'Fasern setzen von einer Seite schräg an der Sehne an', '[[m-flexor-pollicis-longus|M. flexor pollicis longus]]'],
        ['Doppelt gefiedert (M. bipennatus)', 'Fasern setzen von zwei Seiten an', '[[m-rectus-femoris|M. rectus femoris]]'],
        ['Mehrfach gefiedert (M. multipennatus)', 'viele Sehnenblätter, sehr große Kraft', '[[m-deltoideus|M. deltoideus]] (Pars acromialis), [[m-subscapularis|M. subscapularis]]'],
        ['Mehrköpfig (M. biceps, triceps, quadriceps)', 'mehrere Ursprünge, gemeinsame Ansatzsehne', '[[m-triceps-brachii|M. triceps brachii]]'],
        ['Mehrbäuchig (M. digastricus) und durch Schaltsehnen gegliedert', 'Bäuche hintereinander', '[[m-digastricus|M. digastricus]], [[m-rectus-abdominis|M. rectus abdominis]]'],
        ['Platt (M. planus)', 'flächige Sehne (Aponeurose)', '[[m-obliquus-externus-abdominis|M. obliquus externus abdominis]]'],
        ['Ringförmig (M. orbicularis, M. sphincter)', 'umgibt eine Öffnung', '[[m-orbicularis-oris|M. orbicularis oris]]'],
      ] },
      { art: 'zeichnung', bild: 'querschnitt' },
      { art: 'tabelle', titel: 'Anatomischer und physiologischer Querschnitt', kopf: ['Begriff', 'Bedeutung', 'Folge'], zeilen: [
        ['Anatomischer Querschnitt', 'Schnittfläche senkrecht zur Längsachse des Muskels an der dicksten Stelle', 'Bei gefiederten Muskeln werden nicht alle Fasern erfasst.'],
        ['Physiologischer Querschnitt', 'Summe der Querschnitte aller Muskelfasern, senkrecht zum Faserverlauf', 'Er bestimmt die Kraft des Muskels.'],
        ['Fiederungswinkel', 'Winkel zwischen Fasern und Zugrichtung der Sehne', 'Nur der Anteil Kraft · cos(Winkel) wirkt in Sehnenrichtung. Trotzdem gewinnt der Muskel Kraft, weil mehr Fasern Platz haben.'],
      ] },
      { art: 'merke', text: 'Kraft hängt vom **physiologischen Querschnitt** ab, die Hubhöhe von der **Faserlänge**. Nur beim parallelfaserigen Muskel sind anatomischer und physiologischer Querschnitt etwa gleich.' },
      { art: 'zeichnung', bild: 'drehmoment' },
      { art: 'text', text: 'Ein Muskel erzeugt am Gelenk ein **Drehmoment**: M = F · h. Dabei ist F die Muskelkraft und h der **virtuelle Hebelarm**, also der senkrechte Abstand zwischen Wirkungslinie und Drehachse. Er ändert sich mit der Gelenkstellung. Sesambeine wie die [[patella|Patella]] vergrößern ihn.' },
      { art: 'text', text: 'Eine **motorische Einheit** ist ein α-Motoneuron mit allen Muskelfasern, die es innerviert. Kleine Einheiten mit wenigen Fasern erlauben feine Bewegungen (äußere Augenmuskeln, Handmuskeln), große Einheiten mit vielen hundert Fasern liefern Kraft (M. quadriceps femoris). Die Kraft steigt, wenn mehr Einheiten rekrutiert werden und wenn sie häufiger entladen.' },
      { art: 'tabelle', titel: 'Zusammenspiel der Muskeln', kopf: ['Begriff', 'Bedeutung', 'Beispiel'], zeilen: [
        ['Agonist', 'führt die betrachtete Bewegung aus', 'M. brachialis bei der Ellenbogenbeugung'], ['Antagonist', 'führt die Gegenbewegung aus', 'M. triceps brachii'], ['Synergist', 'unterstützt den Agonisten', 'M. brachioradialis'],
        ['Aktive Insuffizienz', 'Ein mehrgelenkiger Muskel kann sich nicht so weit verkürzen, dass alle Gelenke ihre Endstellung erreichen.', 'Kniebeugung bei gestreckter Hüfte durch die ischiokruralen Muskeln'], ['Passive Insuffizienz', 'Ein mehrgelenkiger Muskel lässt sich nicht weit genug dehnen.', 'Rumpfbeuge mit gestreckten Knien'],
        ['Isometrisch, isotonisch, auxotonisch', 'gleiche Länge, gleiche Spannung, Änderung von beidem', 'Halten, Heben einer konstanten Last, die meisten Alltagsbewegungen'],
      ] },
      { art: 'tabelle', titel: 'Hilfseinrichtungen', kopf: ['Einrichtung', 'Aufgabe', 'Beispiel'], zeilen: [
        ['Faszie (Fascia)', 'hüllt Muskeln ein, trennt Muskellogen, dient als Ursprung und Ansatz', '[[fascia-thoracolumbalis|Fascia thoracolumbalis]]'],
        ['Schleimbeutel (Bursa synovialis)', 'verteilt Druck und mindert Reibung zwischen Sehne und Knochen', '[[bursa-subacromialis|Bursa subacromialis]]'],
        ['Sehnenscheide (Vagina tendinis)', 'Führungsrohr mit äußerem Stratum fibrosum und innerem Stratum synoviale, das aus zwei Blättern besteht. Das Mesotendineum führt Gefäße zu.', 'Sehnenscheiden der langen Fingerbeuger'],
        ['Halteband (Retinaculum)', 'verhindert, dass Sehnen vom Knochen abspringen', '[[retinaculum-musculorum-flexorum|Retinaculum musculorum flexorum]] der Hand'],
        ['Sesambein (Os sesamoideum)', 'vergrößert den Hebelarm und schützt die Sehne vor Druck', '[[patella|Patella]], [[os-pisiforme|Os pisiforme]]'],
        ['Hypomochlion', 'knöcherne Umlenkstelle, ändert die Zugrichtung', 'Malleolus lateralis für die Sehnen der Mm. fibulares'],
      ] },
      { art: 'tabelle', titel: 'Zug- und Gleitsehne', kopf: ['Sehnentyp', 'Bau', 'Beanspruchung'], zeilen: [['Zugsehne', 'straffes, parallelfaseriges Bindegewebe', 'Zug in Längsrichtung'], ['Gleitsehne', 'auf der Knochenseite Faserknorpel, dort gefäßarm', 'Zug und zusätzlich Druck am Hypomochlion. Hier reißen Sehnen bevorzugt.']] },
    ],
  },
  {
    id: 'allg-knochenlehre', titel: 'Allgemeine Knochenlehre', la: 'Osteologia generalis', kurz: 'Knochenbau, Leichtbauweise, Zuggurtung, Blutversorgung und Knochentypen.', b,
    modell: { ids: ['femur', 'tibia', 'fibula', 'patella', 'os-coxae'], blick: 'schraeg' },
    teile: [
      { art: 'zeichnung', bild: 'roehrenknochen' },
      { art: 'tabelle', titel: 'Abschnitte eines Röhrenknochens', kopf: ['Abschnitt', 'Bau', 'Besonderheit'], zeilen: [
        ['Epiphyse', 'innen Spongiosa, dünne Kortikalis, Gelenkfläche mit hyalinem Knorpel', 'eigener Knochenkern im Wachstum'],
        ['Epiphysenfuge', 'hyaliner Knorpel zwischen Epi- und Metaphyse', 'Längenwachstum bis zum Schluss der Fuge, danach Linea epiphysialis'],
        ['Metaphyse', 'Übergang, reich an Spongiosa', 'Wachstumszone, häufiger Ort der hämatogenen Osteomyelitis bei Kindern'],
        ['Diaphyse', 'Rohr aus dicker Kompakta um die Markhöhle', 'Cavitas medullaris mit gelbem Knochenmark beim Erwachsenen'],
        ['Apophyse', 'Knochenvorsprung mit eigenem Kern als Ansatz von Sehnen', 'Trochanter major, Tuberositas tibiae'],
      ] },
      { art: 'tabelle', titel: 'Knochentypen', kopf: ['Typ', 'Kennzeichen', 'Beispiel'], zeilen: [
        ['Os longum (Röhrenknochen)', 'Diaphyse mit Markhöhle, zwei Epiphysen', '[[humerus|Humerus]], [[femur|Femur]], Phalangen'], ['Os breve (kurzer Knochen)', 'würfelähnlich, innen Spongiosa', 'Handwurzel- und Fußwurzelknochen'], ['Os planum (platter Knochen)', 'zwei Kompaktaplatten mit Spongiosa dazwischen', '[[scapula|Scapula]], [[corpus-sterni|Sternum]], Schädeldach (Spongiosa heißt hier Diploë)'],
        ['Os irregulare', 'keiner anderen Form zuzuordnen', 'Wirbel'], ['Os pneumaticum', 'enthält lufthaltige, mit Schleimhaut ausgekleidete Räume', '[[maxilla|Maxilla]], [[os-frontale|Os frontale]], [[os-ethmoidale|Os ethmoidale]]'], ['Os sesamoideum', 'in eine Sehne eingelagert', '[[patella|Patella]]'], ['Os accessorium', 'überzählig, im Röntgenbild mit einer Fraktur verwechselbar', 'Os trigonum am Talus'],
      ] },
      { art: 'text', text: '**Leichtbauweise:** Knochen erreicht mit wenig Material hohe Festigkeit. Die Röhre der Diaphyse legt das Material dorthin, wo die Biegespannung am größten ist, nämlich nach außen. In den Epiphysen ordnen sich die Spongiosabälkchen entlang der Spannungslinien (**trajektorielle Bauweise**). Ändert sich die Belastung, baut sich der Knochen um (**Wolff-Gesetz**).' },
      { art: 'zeichnung', bild: 'zuggurtung' },
      { art: 'text', text: '**Zuggurtung:** Wird ein Knochen außermittig belastet, entsteht auf einer Seite Druck und auf der anderen Zug. Knochen verträgt Druck besser als Zug. Ein Muskel oder Band auf der Zugseite wirkt wie ein Gurt: Er erzeugt eine Gegenbiegung und verringert die Biegespannung. Der [[tractus-iliotibialis|Tractus iliotibialis]] tut dies am Femur. In der Chirurgie nutzt man dasselbe Prinzip bei Brüchen von Patella und Olecranon.' },
      { art: 'tabelle', titel: 'Feinbau', kopf: ['Bestandteil', 'Beschreibung'], zeilen: [
        ['Osteon (Havers-System)', '4 bis 20 konzentrische Speziallamellen um einen Havers-Kanal mit Gefäßen und Nerven'], ['Volkmann-Kanäle', 'verlaufen quer und verbinden Havers-Kanäle mit Periost und Markhöhle'], ['Schaltlamellen', 'Reste abgebauter Osteone zwischen den intakten Osteonen'], ['Generallamellen', 'umgeben den ganzen Schaft außen und innen'],
        ['Zellen', '**Osteoblasten** bauen auf, **Osteozyten** erhalten, **Osteoklasten** bauen ab.'], ['Matrix', 'Kollagen Typ I für die Zugfestigkeit, Hydroxylapatit für die Druckfestigkeit'], ['Periost', 'Stratum fibrosum mit Sharpey-Fasern, Stratum osteogenicum mit Vorläuferzellen. Reich an Nerven und deshalb sehr schmerzempfindlich.'],
      ] },
      { art: 'tabelle', titel: 'Blutversorgung', kopf: ['Gefäße', 'Versorgungsgebiet'], zeilen: [['Aa. nutriciae (Vasa nutricia)', 'treten durch das Foramen nutricium ein, versorgen das Mark und die inneren zwei Drittel der Kompakta'], ['Periostale Gefäße', 'äußeres Drittel der Kompakta'], ['Epiphysäre und metaphysäre Gefäße', 'Knochenenden. Vor dem Fugenschluss sind beide Gebiete weitgehend getrennt.']] },
      { art: 'klinik', text: 'Knochen mit kritischer Durchblutung heilen nach Brüchen schlecht oder sterben teilweise ab (avaskuläre Nekrose). Typisch sind Femurkopf, [[os-scaphoideum|Os scaphoideum]] und [[talus|Talus]].' },
      { art: 'tabelle', titel: 'Knochenbildung', kopf: ['Art', 'Ablauf', 'Beispiel'], zeilen: [['Desmale Ossifikation', 'Knochen entsteht direkt aus Mesenchym', 'Schädeldach, Clavicula (größtenteils)'], ['Chondrale Ossifikation', 'Knorpelmodell wird ersetzt: perichondral an der Diaphyse (Knochenmanschette), enchondral im Inneren', 'Röhrenknochen, Wirbel']] },
    ],
  },
  {
    id: 'allg-gelenklehre', titel: 'Allgemeine Gelenklehre', la: 'Arthrologia generalis', kurz: 'Gelenkbau, Gelenktypen, Freiheitsgrade und die Neutral-Null-Methode.', b,
    modell: { ids: ['scapula', 'clavicula', 'humerus', 'ulna', 'radius', 'art-humeri', 'art-cubiti'], blick: 'schraeg' },
    teile: [
      { art: 'tabelle', titel: 'Unechte Gelenke (Synarthrosen)', kopf: ['Typ', 'Verbindendes Gewebe', 'Beispiel'], zeilen: [
        ['Syndesmose (Junctura fibrosa)', 'straffes Bindegewebe', '[[membrana-interossea-cruris|Membrana interossea cruris]], Schädelnähte (Suturen), Gomphosis der Zähne'], ['Synchondrose', 'hyaliner Knorpel', 'Epiphysenfuge, 1. Rippe am Sternum'], ['Symphyse', 'Faserknorpel', '[[symphysis-pubica|Symphysis pubica]], Bandscheiben'], ['Synostose', 'Knochen', 'Os sacrum, verschlossene Epiphysenfuge'],
      ] },
      { art: 'zeichnung', bild: 'gelenkbau' },
      { art: 'tabelle', titel: 'Bau eines echten Gelenks (Diarthrose)', kopf: ['Baustein', 'Bau', 'Aufgabe'], zeilen: [
        ['Gelenkknorpel', 'meist hyaliner Knorpel ohne Perichondrium, Gefäße und Nerven, ernährt durch Diffusion', 'gleitet reibungsarm und verteilt Druck'], ['Gelenkhöhle', 'kapillarer Spalt mit Synovia', 'Beweglichkeit'], ['Gelenkkapsel, Membrana fibrosa', 'straffes Bindegewebe, oft durch Bänder verstärkt', 'Führung und Hemmung'], ['Gelenkkapsel, Membrana synovialis', 'Synovialzellen, Zotten und Falten, gut durchblutet und innerviert', 'bildet und resorbiert Synovia'],
        ['Hilfseinrichtungen', 'Disci, Menisken, Gelenklippen (Labra), Bänder, Bursen', 'gleichen Unebenheiten aus, vergrößern Flächen, sichern das Gelenk'],
      ] },
      { art: 'zeichnung', bild: 'gelenktypen' },
      { art: 'tabelle', titel: 'Einteilung nach Form und Freiheitsgraden', breit: true, kopf: ['Gelenktyp', 'Achsen (Freiheitsgrade der Rotation)', 'Bewegungen', 'Beispiel'], zeilen: [
        ['Kugelgelenk (Art. sphaeroidea)', '3', 'Flexion/Extension, Abduktion/Adduktion, Rotation', '[[art-humeri|Schultergelenk]]. Beim Nussgelenk (Enarthrosis) umgreift die Pfanne den Kopf über den Äquator hinaus: [[art-coxae|Hüftgelenk]]'],
        ['Eigelenk (Art. ellipsoidea)', '2', 'Flexion/Extension, Abduktion/Adduktion', 'proximales Handgelenk (Art. radiocarpalis)'], ['Sattelgelenk (Art. sellaris)', '2', 'Flexion/Extension, Abduktion/Adduktion, kombiniert Opposition', 'Daumensattelgelenk'],
        ['Scharniergelenk (Ginglymus)', '1', 'Flexion/Extension', 'Art. humeroulnaris, Fingermittelgelenke, oberes Sprunggelenk'], ['Zapfengelenk (Art. conoidea)', '1', 'Rotation eines Zapfens', 'Art. radioulnaris proximalis'], ['Radgelenk (Art. trochoidea)', '1', 'Rotation eines Knochens um den anderen', 'Art. radioulnaris distalis, Art. atlantoaxialis mediana'],
        ['Drehscharniergelenk (Art. bicondylaris)', '2', 'Flexion/Extension, in Beugung Rotation', '[[art-genus|Kniegelenk]]'], ['Ebenes Gelenk (Art. plana)', 'keine Drehachse, Gleiten', 'Verschieben', 'Wirbelbogengelenke'], ['Straffes Gelenk (Amphiarthrose)', 'kaum beweglich', 'Federn', '[[art-sacroiliaca|Art. sacroiliaca]]'],
      ] },
      { art: 'text', text: 'Rein mechanisch hat ein freier Körper **sechs Freiheitsgrade**: drei der Verschiebung (Translation) und drei der Drehung (Rotation). Im Gelenk begrenzen **Knochen-, Band-, Kapsel-, Muskel- und Weichteilhemmung** die Bewegung.' },
      { art: 'zeichnung', bild: 'neutralnull' },
      { art: 'text', text: 'Die **Neutral-Null-Methode** misst den Bewegungsumfang ausgehend von der Neutralstellung: aufrechter Stand, Arme hängen, Daumen zeigen nach vorn, Füße parallel. Notiert werden drei Zahlen: Bewegung vom Körper weg, Nullstellung, Bewegung zum Körper hin.' },
      { art: 'tabelle', titel: 'Notation lesen', kopf: ['Befund am Knie', 'Extension / Null / Flexion', 'Bedeutung'], zeilen: [['Normal', '5° / 0° / 140°', 'Die Nullstellung wird durchlaufen und steht in der Mitte.'], ['Streckdefizit', '0° / 20° / 140°', 'Das Knie erreicht die Nullstellung nicht. Die Null rückt an den Rand, es fehlen 20° Streckung.'], ['Versteifung (Ankylose)', '0° / 20° / 20°', 'Das Knie steht unbeweglich in 20° Beugung.']] },
      { art: 'merke', text: 'Steht die **Null in der Mitte**, wird die Neutralstellung erreicht. Steht sie **außen**, liegt eine Kontraktur vor.' },
    ],
  },
  {
    id: 'allg-haut', titel: 'Haut', la: 'Integumentum commune', kurz: 'Schichten, Anhangsgebilde, Sinneskörperchen und Hauttypen.', b, motto: 'Epidermis<br>Dermis<br>Tela subcutanea',
    teile: [
      { art: 'text', text: 'Die Haut ist mit etwa **1,5 bis 2 m²** eines der größten Organe. Sie schützt vor Austrocknung, Verletzung, UV-Licht und Erregern, regelt die Temperatur, speichert Fett, bildet Vitamin D und ist Sinnesorgan. **Cutis** heißen Epidermis und Dermis zusammen, darunter liegt die Subcutis.' },
      { art: 'zeichnung', bild: 'haut' },
      { art: 'tabelle', titel: 'Schichten', kopf: ['Schicht', 'Bau', 'Inhalt'], zeilen: [
        ['Epidermis (Oberhaut)', 'mehrschichtiges verhorntes Plattenepithel, gefäßfrei. Von innen nach außen: Stratum basale, spinosum, granulosum, lucidum (nur Leistenhaut), corneum.', 'Keratinozyten, Melanozyten, Langerhans-Zellen, Merkel-Zellen'],
        ['Dermis (Lederhaut)', 'Stratum papillare (locker) und Stratum reticulare (straff, geflechtartig)', 'Kapillarschlingen, Meissner- und Ruffini-Körperchen, Haarfollikel, Drüsen'],
        ['Tela subcutanea (Unterhaut)', 'Fettgewebe, durch Retinacula cutis gekammert', 'epifasziale Venen, Hautnerven, Vater-Pacini-Körperchen'],
      ] },
      { art: 'tabelle', titel: 'Felderhaut und Leistenhaut', kopf: ['Merkmal', 'Felderhaut', 'Leistenhaut'], zeilen: [['Vorkommen', 'fast der ganze Körper', 'Handfläche, Fußsohle'], ['Haare und Talgdrüsen', 'vorhanden', 'fehlen'], ['Schweißdrüsen', 'ekkrin, in Achsel und Genitalregion auch apokrine Duftdrüsen', 'ekkrin, sehr zahlreich'], ['Relief', 'Felder', 'Papillarleisten, individuell (Fingerabdruck)']] },
      { art: 'tabelle', titel: 'Mechanorezeptoren', kopf: ['Rezeptor', 'Lage', 'Reiz'], zeilen: [['Merkel-Zellen', 'Stratum basale', 'Druck, langsam adaptierend'], ['Meissner-Körperchen', 'Stratum papillare der Leistenhaut', 'Berührung, schnell adaptierend'], ['Ruffini-Körperchen', 'Stratum reticulare', 'Dehnung, langsam adaptierend'], ['Vater-Pacini-Körperchen', 'Subcutis', 'Vibration, sehr schnell adaptierend'], ['Freie Nervenendigungen', 'bis in die Epidermis', 'Schmerz, Temperatur']] },
      { art: 'klinik', text: 'Die **Spaltlinien (Langer-Linien)** folgen der Hauptrichtung der Kollagenfasern. Schnitte entlang dieser Linien klaffen weniger und heilen unauffälliger. Injektionen werden nach der Tiefe benannt: intrakutan, subkutan, intramuskulär.' },
    ],
  },
  {
    id: 'allg-nervensystem', titel: 'Allgemeine Anatomie des Nervensystems', la: 'Systema nervosum', kurz: 'Gliederung, Spinalnerv, Plexusbildung, Dermatome und vegetatives Nervensystem.', b, motto: 'Radix anterior<br>Radix posterior<br>N. spinalis',
    teile: [
      { art: 'tabelle', titel: 'Gliederung', kopf: ['Einteilung', 'Teile', 'Merkmal'], zeilen: [
        ['nach Lage', '**Zentrales** Nervensystem: Gehirn und Rückenmark. **Peripheres** Nervensystem: Hirnnerven, Spinalnerven, Ganglien', 'Markscheiden im ZNS von Oligodendrozyten, im PNS von Schwann-Zellen'],
        ['nach Funktion', '**Somatisches** Nervensystem: bewusste Wahrnehmung und Willkürmotorik. **Vegetatives** Nervensystem: innere Organe, Gefäße, Drüsen', 'vegetativ: Sympathikus, Parasympathikus, enterisches Nervensystem'],
        ['nach Leitungsrichtung', '**Afferent** (zum ZNS, sensibel) und **efferent** (vom ZNS, motorisch)', 'Perikarya der Afferenzen im Spinalganglion, der Motoneurone im Vorderhorn'],
      ] },
      { art: 'zeichnung', bild: 'spinalnerv' },
      { art: 'text', text: 'Es gibt **31 Spinalnervenpaare**: 8 zervikale, 12 thorakale, 5 lumbale, 5 sakrale und meist 1 kokzygeales. C1 bis C7 treten **oberhalb** des gleichnamigen Wirbels aus, C8 zwischen C7 und Th1, alle weiteren **unterhalb** ihres Wirbels.' },
      { art: 'tabelle', titel: 'Äste des Spinalnervs', kopf: ['Ast', 'Zielgebiet'], zeilen: [['Ramus anterior (ventralis)', 'vordere und seitliche Rumpfwand, Arme und Beine. Bildet außer in Höhe Th2 bis Th11 Plexus.'], ['Ramus posterior (dorsalis)', 'autochthone Rückenmuskeln und Haut des Rückens, segmental gegliedert'], ['Ramus meningeus', 'zurück in den Wirbelkanal zu Dura, hinterem Längsband und äußerer Bandscheibe'], ['Rami communicantes', 'Verbindung zum Grenzstrang. Albus (nur C8/Th1 bis L2/L3): präganglionär, griseus: postganglionär.']] },
      { art: 'tabelle', titel: 'Plexus', kopf: ['Plexus', 'Segmente', 'Versorgt'], zeilen: [['Plexus cervicalis', 'C1–C4', 'Hals, Zwerchfell (N. phrenicus)'], ['[[plexus-brachialis|Plexus brachialis]]', 'C5–Th1', 'Arm und Schultergürtel'], ['Plexus lumbalis', '(Th12) L1–L4', 'untere Bauchwand, Vorder- und Innenseite des Oberschenkels'], ['Plexus sacralis', 'L4–S4', 'Gesäß, Rückseite des Oberschenkels, Unterschenkel und Fuß, Damm']] },
      { art: 'merke', text: '**Radikulär** heißt: Ausfall einer Wurzel, also Dermatom, Kennmuskel und Reflex. **Peripher** heißt: Ausfall eines Nervs, der Fasern mehrerer Segmente enthält. Benachbarte Dermatome überlappen für die Berührung stärker als für den Schmerz, deshalb prüft man bei Wurzelläsionen besser die Schmerzempfindung.' },
      { art: 'tabelle', titel: 'Sympathikus und Parasympathikus', breit: true, kopf: ['Merkmal', 'Sympathikus', 'Parasympathikus'], zeilen: [
        ['Ursprung', 'Seitenhorn C8/Th1 bis L2/L3 (thorakolumbal)', 'Hirnstamm (III, VII, IX, X) und S2–S4 (kraniosakral)'], ['Umschaltung', 'Grenzstrang oder prävertebrale Ganglien, organfern', 'organnah oder in der Organwand'], ['Transmitter präganglionär', 'Acetylcholin', 'Acetylcholin'], ['Transmitter postganglionär', 'Noradrenalin (Schweißdrüsen: Acetylcholin)', 'Acetylcholin'], ['Wirkung', 'Leistung: Herzfrequenz steigt, Bronchien und Pupillen weit, Darm träge', 'Erholung: Verdauung aktiv, Herzfrequenz sinkt, Pupillen eng'], ['Rumpfwand und Gliedmaßen', 'innerviert Hautgefäße, Schweißdrüsen, Haarbalgmuskeln', 'keine Versorgung'],
      ] },
      { art: 'weg', titel: 'Eigenreflex am Beispiel des Patellarsehnenreflexes', sys: 'nerven', schritte: [['Reiz', 'Schlag auf das [[lig-patellae|Lig. patellae]] dehnt die Muskelspindeln des M. quadriceps'], ['Afferenz', 'Ia-Fasern im [[n-femoralis|N. femoralis]] zum Hinterhorn'], ['Umschaltung', 'eine einzige Synapse auf das α-Motoneuron, Segmente L3 und L4'], ['Efferenz', 'α-Motoneuron im N. femoralis'], ['Antwort', 'Der M. quadriceps zuckt, der Antagonist wird gehemmt.']] },
    ],
  },
  {
    id: 'allg-dermatome', titel: 'Dermatome, Kennmuskeln und Reflexe', la: 'Dermatomata et myotomata', kurz: 'Prüfpunkte für die Rückenmarksegmente C2 bis S5.', b: ['allgemein', 'rumpf', 'arm', 'bein'], motto: 'C6 Daumen · Th4 Mamille<br>Th10 Nabel · L4 Innenknöchel<br>S1 Ferse',
   
    teile: [
      { art: 'text', text: 'Ein **Dermatom** ist das Hautgebiet, das von einem Rückenmarksegment sensibel versorgt wird. Am Rumpf verlaufen die Dermatome gürtelförmig, an den Gliedmaßen sind sie durch das Auswachsen der Extremitätenknospen längs ausgezogen. **Kennmuskeln** werden überwiegend von einem Segment versorgt.' },
      { art: 'merke', text: '**C6** Daumen, **C7** Mittelfinger, **C8** Kleinfinger, **Th4** Mamillen, **Th10** Nabel, **L3** Innenseite des Knies, **L4** Innenknöchel, **L5** Fußrücken und Großzehe, **S1** Außenrand des Fußes und Ferse.' },
      { art: 'tabelle', titel: 'Kennpunkte, Kennmuskeln, Reflexe', breit: true, kopf: ['Segment', 'Kennpunkt', 'Kennmuskel', 'Reflex'], zeilen: dermatome },
      { art: 'text', text: 'Die Kennpunkte folgen dem internationalen Untersuchungsstandard bei Querschnittlähmung (ISNCSCI). Dermatomkarten weichen je nach Lehrbuch voneinander ab, weil sich benachbarte Gebiete überlappen und von Mensch zu Mensch verschieden sind.' },
    ],
  },
  {
    id: 'allg-kreislauf', titel: 'Allgemeine Anatomie des Herz-Kreislauf-Systems', la: 'Systema cardiovasculare', kurz: 'Großer und kleiner Kreislauf, Wandbau der Gefäße, Kollateralen und venöser Rückstrom.', b, motto: 'Arteria<br>Vas capillare<br>Vena',
    teile: [
      { art: 'zeichnung', bild: 'kreislauf' },
      { art: 'weg', titel: 'Großer Kreislauf (Körperkreislauf)', sys: 'arterien', schritte: [['Linker Ventrikel', 'pumpt sauerstoffreiches Blut in die Aorta'], ['Arterien und Arteriolen', 'verteilen das Blut. Arteriolen sind die Widerstandsgefäße.'], ['Kapillaren', 'Austausch von Gasen, Nährstoffen und Wasser'], ['Venolen und Venen', 'Kapazitätsgefäße, enthalten etwa zwei Drittel des Blutvolumens'], ['Rechter Vorhof', 'über V. cava superior und inferior']] },
      { art: 'weg', titel: 'Kleiner Kreislauf (Lungenkreislauf)', sys: 'venen', schritte: [['Rechter Ventrikel', 'pumpt sauerstoffarmes Blut in den Truncus pulmonalis'], ['Aa. pulmonales', 'führen **sauerstoffarmes** Blut zur Lunge'], ['Lungenkapillaren', 'Gasaustausch an den Alveolen'], ['Vv. pulmonales', 'führen **sauerstoffreiches** Blut zum linken Vorhof']] },
      { art: 'merke', text: 'Arterien führen vom Herzen weg, Venen zum Herzen hin. Der Sauerstoffgehalt spielt für den Namen keine Rolle.' },
      { art: 'tabelle', titel: 'Wandbau', kopf: ['Schicht', 'Arterie', 'Vene'], zeilen: [['Tunica intima', 'Endothel, subendotheliales Bindegewebe, deutliche Membrana elastica interna', 'Endothel, dünn. Bildet die **Venenklappen**.'], ['Tunica media', 'dick, glatte Muskulatur, bei elastischen Arterien viele elastische Membranen', 'dünn, locker angeordnete Muskelzellen'], ['Tunica externa (Adventitia)', 'Bindegewebe mit Vasa vasorum und Nerven', 'meist die dickste Schicht']] },
      { art: 'tabelle', titel: 'Gefäßtypen', kopf: ['Typ', 'Aufgabe', 'Beispiel'], zeilen: [['Arterien vom elastischen Typ', 'Windkessel: speichern in der Systole Volumen und geben es in der Diastole ab', '[[aorta-thoracica|Aorta]], A. carotis communis, A. subclavia'], ['Arterien vom muskulären Typ', 'verteilen das Blut und regeln den Durchmesser', '[[a-brachialis|A. brachialis]], [[a-femoralis|A. femoralis]]'], ['Kapillaren', 'Stoff- und Gasaustausch', 'kontinuierlich (Muskel, Haut), fenestriert (Niere, Darm), diskontinuierlich (Leber, Milz)'], ['Arteriovenöse Anastomosen', 'Kurzschluss zwischen Arteriole und Venole zur Wärmeregulation', 'Finger- und Zehenspitzen']] },
      { art: 'tabelle', titel: 'Verbindungen zwischen Arterien', kopf: ['Begriff', 'Bedeutung', 'Beispiel'], zeilen: [['Anastomose', 'Verbindung zweier Gefäße', 'Hohlhandbogen'], ['Kollateralkreislauf', 'Umgehungsweg, der bei langsamem Verschluss ausreicht', 'Rete articulare genus und cubiti'], ['Anatomische Endarterie', 'keine Anastomosen zu Nachbarn, ein Verschluss führt zum Infarkt', 'A. centralis retinae'], ['Funktionelle Endarterie', 'Anastomosen vorhanden, aber zu klein', 'Koronararterien']] },
      { art: 'liste', titel: 'Was das venöse Blut zum Herzen bringt', punkte: ['**Muskelpumpe:** Muskeln pressen die tiefen Venen aus.', '**Venenklappen** verhindern den Rückfluss. Sie fehlen in den Vv. cavae und im Pfortadersystem.', '**Arteriovenöse Kopplung:** Der Puls der Arterie komprimiert die Begleitvenen in der gemeinsamen Gefäßscheide.', '**Atmung:** Der Unterdruck im Thorax bei Inspiration saugt Blut an.', '**Ventilebenenmechanismus** des Herzens saugt Blut in die Vorhöfe.'] },
      { art: 'text', text: 'Venen der Gliedmaßen bilden zwei Systeme: **epifasziale** (oberflächliche) Venen im Unterhautfett und **subfasziale** (tiefe) Venen neben den Arterien, meist paarig. **Perforansvenen** leiten das Blut von oberflächlich nach tief.' },
      { art: 'klinik', text: 'Schließen die Klappen der Perforans- oder Stammvenen nicht mehr, staut sich Blut in den oberflächlichen Venen: Es entstehen **Varizen**. Eine **tiefe Beinvenenthrombose** kann eine Lungenembolie auslösen.' },
    ],
  },
  {
    id: 'allg-lymphsystem', titel: 'Allgemeine Anatomie des Lymphsystems', la: 'Systema lymphoideum', kurz: 'Lymphbahnen, Lymphknoten, Lymphstämme und lymphatische Organe.', b, motto: 'Nodus lymphoideus<br>Ductus thoracicus',
    teile: [
      { art: 'zeichnung', bild: 'lymphabfluss' },
      { art: 'weg', titel: 'Weg der Lymphe', sys: 'lymphe', schritte: [['Lymphkapillaren', 'beginnen blind im Gewebe, nehmen Flüssigkeit, Eiweiß, Zellen und im Darm Fette auf'], ['Kollektoren', 'mit Klappen und glatter Muskulatur'], ['Lymphknoten', 'regionäre Knoten für ein Organ oder eine Region, danach Sammelknoten'], ['Lymphstämme', 'Trunci lumbales, intestinales, bronchomediastinales, subclavii, jugulares'], ['Hauptgänge', '[[ductus-thoracicus|Ductus thoracicus]] und Ductus lymphaticus dexter'], ['Venenwinkel', 'Zusammenfluss von [[v-subclavia|V. subclavia]] und [[v-jugularis-interna|V. jugularis interna]]']] },
      { art: 'merke', text: 'Der **rechte Venenwinkel** erhält nur die Lymphe des rechten oberen Quadranten: rechter Arm, rechte Kopf-, Hals- und Brusthälfte. Alles andere fließt über den Ductus thoracicus in den **linken Venenwinkel**.' },
      { art: 'tabelle', titel: 'Bau des Lymphknotens', kopf: ['Abschnitt', 'Inhalt'], zeilen: [['Kapsel', 'durchbohrt von mehreren **Vasa afferentia**'], ['Rinde (Cortex)', 'Lymphfollikel mit B-Lymphozyten'], ['Paracortex', 'T-Lymphozyten, hochendotheliale Venolen als Eintrittsort für Lymphozyten'], ['Mark (Medulla)', 'Markstränge mit Plasmazellen, Marksinus mit Makrophagen'], ['Hilum', 'Austritt der wenigen **Vasa efferentia**, Ein- und Austritt der Blutgefäße']] },
      { art: 'tabelle', titel: 'Wichtige regionäre Lymphknoten', kopf: ['Lymphknoten', 'Einzugsgebiet'], zeilen: [['Nll. cervicales', 'Kopf und Hals'], ['Nll. axillares', 'Arm, vordere und seitliche Brustwand, Mamma (etwa drei Viertel), Rücken bis etwa zum Beckenkamm'], ['Nll. inguinales superficiales', 'Bein, Bauchwand unterhalb des Nabels, Gesäß, äußeres Genitale (nicht der Hoden), unterer Analkanal'], ['Nll. poplitei', 'Unterschenkel und Fuß entlang der V. saphena parva'], ['Nll. parasternales', 'mediale Mamma, vordere Brustwand']] },
      { art: 'tabelle', titel: 'Lymphatische Organe', kopf: ['Gruppe', 'Organe', 'Aufgabe'], zeilen: [['Primär', 'Knochenmark, Thymus', 'Bildung und Prägung von B- und T-Lymphozyten'], ['Sekundär', 'Lymphknoten, Milz, Tonsillen, Peyer-Plaques, Appendix (MALT)', 'Kontakt mit Antigenen, Immunantwort']] },
      { art: 'klinik', text: 'Der **Wächterlymphknoten** (Sentinel) ist der erste Knoten im Abflussgebiet eines Tumors. Ist er frei, sind weitere Knoten meist ebenfalls frei. Nach Entfernung vieler Lymphknoten kann ein **Lymphödem** entstehen. Ein vergrößerter Knoten in der linken Supraklavikulargrube (**Virchow-Drüse**) kann auf einen Tumor im Bauchraum hinweisen.' },
    ],
  },
];
