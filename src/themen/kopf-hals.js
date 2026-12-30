// Themenseiten. In Texten verweist [[kennung|Text]] auf eine Struktur.
// modell = Gruppe, die im 3D-Atlas gezeigt wird.
import { strukturen } from '../daten/index.js';

const f = strukturen.filter((s) => s.pos && s.b.includes('kopf-hals'));
const hn = strukturen.filter((s) => s.nr);
const link = (id, text) => `[[${id}|${text}]]`;
const grube = (g) => f.filter((x) => x.grp === g).map((x) => [link(x.id, x.la), x.inhalt, x.ziel]);

export const themen = [
  { id: 'schaedelbasis', titel: 'Schädelbasis und Foramina', la: 'Basis cranii', kurz: 'Was zieht wo hindurch? Alle wichtigen Öffnungen, nach Schädelgruben geordnet.',
    modell: { ids: ['os-frontale', 'os-ethmoidale', 'os-sphenoidale', 'os-temporale', 'os-occipitale', 'os-parietale', ...f.filter((x) => x.grp.endsWith('grube')).map((x) => x.id)], blick: 'oben', schnitt: 'kalotte' },
    teile: [
      { art: 'text', text: 'Die innere Schädelbasis (Basis cranii interna) besteht aus drei Stufen. In der **vorderen Schädelgrube** liegt der Frontallappen, in der **mittleren** der Temporallappen und die Hypophyse, in der **hinteren** liegen Kleinhirn und Hirnstamm.' },
      ...['Vordere Schädelgrube', 'Mittlere Schädelgrube', 'Hintere Schädelgrube', 'Äußere Schädelbasis', 'Gesichtsschädel'].map((g) => ({ art: 'tabelle', titel: g, kopf: ['Öffnung', 'Inhalt', 'Führt nach'], zeilen: grube(g) })),
      { art: 'merke', text: 'Im Os sphenoidale liegen hintereinander Foramen rotundum (V2), Foramen ovale (V3) und Foramen spinosum (A. meningea media). V1 nimmt die Fissura orbitalis superior.' },
    ] },
  { id: 'hirnnerven', titel: 'Die zwölf Hirnnerven', la: 'Nervi craniales', kurz: 'Kerne, Durchtritt, Funktion und Ausfall von I bis XII im Vergleich.',
    modell: { ids: ['mandibula', 'mesencephalon', 'pons', 'medulla-oblongata', 'sclera', 'lingua', ...hn.map((x) => x.id), 'n-ophthalmicus', 'n-maxillaris', 'n-mandibularis'], blick: 'links' },
    teile: [
      { art: 'tabelle', titel: 'Übersicht', kopf: ['Nr.', 'Nerv', 'Durchtritt', 'Funktion', 'Ausfall und Klinik'], breit: true, zeilen: hn.map((x) => [`**${x.nr}**`, link(x.id, x.la.replace(/ \(.*/, '')), x.loch, x.funktion, x.klinik]) },
      { art: 'tabelle', titel: 'Parasympathische Hirnnerven', kopf: ['Nerv', 'Kern', 'Ganglion', 'Erfolgsorgan'], zeilen: [
        [link('n-oculomotorius', 'III'), 'Nucleus accessorius n. oculomotorii (Edinger-Westphal)', link('ganglion-ciliare', 'Ganglion ciliare'), 'M. sphincter pupillae, M. ciliaris'],
        [link('n-facialis', 'VII'), 'Nucleus salivatorius superior', `${link('ganglion-pterygopalatinum', 'Ganglion pterygopalatinum')}, ${link('ganglion-submandibulare', 'Ganglion submandibulare')}`, 'Tränen-, Nasen-, Gaumendrüsen; Unterkiefer- und Unterzungendrüse'],
        [link('n-glossopharyngeus', 'IX'), 'Nucleus salivatorius inferior', link('ganglion-oticum', 'Ganglion oticum'), 'Glandula parotidea'],
        [link('n-vagus', 'X'), 'Nucleus dorsalis nervi vagi', 'Organnahe Ganglien', 'Brust- und Bauchorgane bis nahe der linken Kolonflexur'],
      ] },
      { art: 'tabelle', titel: 'Schlundbogennerven', kopf: ['Bogen', 'Nerv', 'Typische Muskeln'], zeilen: [
        ['1. (Mandibularbogen)', link('n-mandibularis', 'N. mandibularis (V3)'), 'Kaumuskeln, M. mylohyoideus, vorderer Digastrikusbauch, M. tensor tympani, M. tensor veli palatini'],
        ['2. (Hyoidbogen)', link('n-facialis', 'N. facialis (VII)'), 'Mimische Muskeln, M. stylohyoideus, hinterer Digastrikusbauch, M. stapedius'],
        ['3.', link('n-glossopharyngeus', 'N. glossopharyngeus (IX)'), 'M. stylopharyngeus'],
        ['4.', link('n-laryngeus-superior', 'N. laryngeus superior (X)'), 'M. cricothyroideus, Pharynx- und Gaumenmuskeln (Plexus pharyngeus)'],
        ['6.', link('n-laryngeus-recurrens', 'N. laryngeus recurrens (X)'), 'Innere Kehlkopfmuskeln'],
      ] },
      { art: 'merke', text: 'Merkspruch für die Reihenfolge: „**O**nkel **O**tto **o**rgelt **t**ag**t**äglich, **a**ber **f**reitags **v**erspeist er **g**erne **v**iele **a**lte **H**amburger.“' },
    ] },
  { id: 'halsdreiecke', titel: 'Halsdreiecke', la: 'Regiones cervicales', kurz: 'Grenzen und Inhalt der vorderen und seitlichen Halsregion.',
    modell: { ids: ['mandibula', 'os-hyoideum', 'clavicula', 'manubrium-sterni', 'm-sternocleidomastoideus', 'm-trapezius', 'm-digastricus', 'm-omohyoideus', 'm-stylohyoideus', 'a-carotis-communis', 'a-carotis-interna', 'a-carotis-externa', 'v-jugularis-interna', 'gl-submandibularis', 'n-accessorius', 'plexus-brachialis', 'cartilago-thyroidea', 'gl-thyroidea', 'trachea'], blick: 'links' },
    teile: [
      { art: 'text', text: 'Der [[m-sternocleidomastoideus|M. sternocleidomastoideus]] teilt den Hals in ein vorderes und ein seitliches Dreieck. [[m-digastricus|M. digastricus]] und [[m-omohyoideus|M. omohyoideus]] unterteilen diese weiter.' },
      { art: 'tabelle', titel: 'Vorderes Halsdreieck (Regio cervicalis anterior)', kopf: ['Dreieck', 'Grenzen', 'Wichtiger Inhalt'], zeilen: [
        ['**Trigonum submandibulare**', 'Unterrand der Mandibula, vorderer und hinterer Digastrikusbauch', [link('gl-submandibularis', 'Glandula submandibularis'), link('a-facialis', 'A. und V. facialis'), link('n-hypoglossus', 'N. hypoglossus (XII)'), link('n-mylohyoideus', 'N. mylohyoideus')]],
        ['**Trigonum submentale**', 'Beide vorderen Digastrikusbäuche, Os hyoideum', [link('nll-submentales', 'Nodi lymphoidei submentales')]],
        ['**Trigonum caroticum**', 'M. sternocleidomastoideus, hinterer Digastrikusbauch, Venter superior des M. omohyoideus', [link('a-carotis-communis', 'Karotisgabel') + ' mit Glomus caroticum', link('v-jugularis-interna', 'V. jugularis interna'), link('n-vagus', 'N. vagus (X)'), link('n-hypoglossus', 'N. hypoglossus (XII)'), link('ansa-cervicalis', 'Radix superior der Ansa cervicalis')]],
        ['**Trigonum musculare (omotracheale)**', 'Medianlinie, Venter superior des M. omohyoideus, M. sternocleidomastoideus', [link('cartilago-thyroidea', 'Kehlkopf'), link('gl-thyroidea', 'Glandula thyroidea'), link('trachea', 'Trachea'), 'Infrahyale Muskeln']],
      ] },
      { art: 'tabelle', titel: 'Seitliches Halsdreieck (Regio cervicalis lateralis)', kopf: ['Dreieck', 'Grenzen', 'Wichtiger Inhalt'], zeilen: [
        ['**Trigonum omotrapezoideum**', 'M. sternocleidomastoideus, M. trapezius, Venter inferior des M. omohyoideus', [link('n-accessorius', 'N. accessorius (XI)'), 'Hautäste des Plexus cervicalis am Punctum nervosum', link('plexus-brachialis', 'Oberer Teil des Plexus brachialis')]],
        ['**Trigonum omoclaviculare**', 'M. sternocleidomastoideus, Venter inferior des M. omohyoideus, Clavicula', [link('a-subclavia', 'A. subclavia (3. Abschnitt)'), link('plexus-brachialis', 'Trunci des Plexus brachialis'), link('nll-supraclaviculares', 'Nodi lymphoidei supraclaviculares')]],
      ] },
      { art: 'tabelle', titel: 'Halsfaszie (Fascia cervicalis)', kopf: ['Blatt', 'Umhüllt'], zeilen: [
        ['Lamina superficialis', 'M. sternocleidomastoideus und M. trapezius, umgibt den ganzen Hals'],
        ['Lamina pretrachealis', 'Infrahyale Muskeln (muskulärer Teil), Schilddrüse, Kehlkopf, Trachea, Oesophagus (viszeraler Teil)'],
        ['Lamina prevertebralis', 'Tiefe Halsmuskeln, Mm. scaleni, N. phrenicus, Wurzeln des Plexus brachialis. Der Truncus sympathicus liegt ihr vorn auf, hinter der Vagina carotica.'],
        ['Vagina carotica', 'A. carotis communis bzw. interna, V. jugularis interna, N. vagus'],
      ] },
      { art: 'merke', text: 'Zwischen Pharynx und Lamina prevertebralis liegt das Spatium retropharyngeum. Entzündungen können sich darin bis ins Mediastinum ausbreiten.' },
    ] },
  { id: 'carotis-externa', titel: 'Äste der A. carotis externa', la: 'Rami arteriae carotidis externae', kurz: 'Acht Äste, geordnet nach Richtung, mit Verlauf und Versorgungsgebiet.',
    modell: { ids: ['mandibula', 'os-hyoideum', 'os-temporale', 'maxilla', 'os-zygomaticum', 'a-carotis-communis', 'a-carotis-interna', 'a-carotis-externa', 'a-thyroidea-superior', 'a-lingualis', 'a-facialis', 'a-pharyngea-ascendens', 'a-occipitalis', 'a-auricularis-posterior', 'a-maxillaris', 'a-temporalis-superficialis', 'a-meningea-media', 'a-infraorbitalis', 'a-alveolaris-inferior', 'aa-labiales', 'a-angularis', 'a-submentalis', 'a-transversa-faciei'], blick: 'links' },
    teile: [
      { art: 'tabelle', titel: 'Nach Richtung geordnet', kopf: ['Gruppe', 'Arterie', 'Versorgungsgebiet'], zeilen: [
        ...['a-thyroidea-superior', 'a-lingualis', 'a-facialis'].map((id) => ['Vordere Äste', id]), ['Medialer Ast', 'a-pharyngea-ascendens'], ...['a-occipitalis', 'a-auricularis-posterior'].map((id) => ['Hintere Äste', id]), ...['a-maxillaris', 'a-temporalis-superficialis'].map((id) => ['Endäste', id]),
      ].map(([g, id]) => { const s = strukturen.find((x) => x.id === id); return [g, link(id, s.la), s.versorgt]; }) },
      { art: 'tabelle', titel: 'Abschnitte der A. maxillaris', kopf: ['Abschnitt', 'Lage', 'Äste'], zeilen: [
        ['Pars mandibularis', 'Hinter dem Collum mandibulae', ['A. auricularis profunda', 'A. tympanica anterior', link('a-meningea-media', 'A. meningea media'), link('a-alveolaris-inferior', 'A. alveolaris inferior')]],
        ['Pars pterygoidea', 'Am M. pterygoideus lateralis', ['A. masseterica', link('aa-temporales-profundae', 'Aa. temporales profundae'), 'Rr. pterygoidei', link('a-buccalis', 'A. buccalis')]],
        ['Pars pterygopalatina', 'In der Fossa pterygopalatina', [link('a-alveolaris-superior-posterior', 'A. alveolaris superior posterior'), link('a-infraorbitalis', 'A. infraorbitalis'), link('a-palatina-descendens', 'A. palatina descendens'), link('a-canalis-pterygoidei', 'A. canalis pterygoidei'), link('a-sphenopalatina', 'A. sphenopalatina')]],
      ] },
      { art: 'merke', text: 'Merkspruch: „**Th**eo **Li**ngen **fa**briziert **ph**antastische **O**chsenschwanzsuppe **au**s **t**oten **M**äusen.“ Das steht für Thyroidea superior, Lingualis, Facialis, Pharyngea ascendens, Occipitalis, Auricularis posterior, Temporalis superficialis, Maxillaris.' },
    ] },
  { id: 'speicheldruesen', titel: 'Drüsen und ihre Innervation', la: 'Glandulae et innervatio autonomica', kurz: 'Vom Kern über das Ganglion zur Drüse: die vier parasympathischen Wege im Kopf.',
    modell: { ids: ['mandibula', 'gl-parotidea', 'gl-submandibularis', 'gl-sublingualis', 'gl-lacrimalis', 'ganglion-oticum', 'ganglion-submandibulare', 'ganglion-pterygopalatinum', 'ganglion-ciliare', 'n-facialis', 'n-glossopharyngeus', 'chorda-tympani', 'n-lingualis', 'lingua', 'sclera'], blick: 'links' },
    teile: [
      { art: 'text', text: 'Jeder Weg hat zwei Nervenzellen. Die erste (**präganglionär**) beginnt im Hirnstamm, die zweite (**postganglionär**) im Ganglion. Dazwischen nutzen die Fasern oft Äste des N. trigeminus als „Mitfahrgelegenheit“.' },
      { art: 'weg', titel: 'Glandula parotidea', sys: 'druesen', schritte: [['Kern', 'Nucleus salivatorius inferior'], ['Präganglionär', '[[n-glossopharyngeus|N. glossopharyngeus (IX)]], N. tympanicus, N. petrosus minor'], ['Umschaltung', '[[ganglion-oticum|Ganglion oticum]]'], ['Postganglionär', 'N. auriculotemporalis (V3)'], ['Ziel', '[[gl-parotidea|Glandula parotidea]]']] },
      { art: 'weg', titel: 'Glandula submandibularis und sublingualis', sys: 'druesen', schritte: [['Kern', 'Nucleus salivatorius superior'], ['Präganglionär', '[[n-facialis|N. facialis (VII)]], [[chorda-tympani|Chorda tympani]], [[n-lingualis|N. lingualis]]'], ['Umschaltung', '[[ganglion-submandibulare|Ganglion submandibulare]]'], ['Postganglionär', 'Rr. glandulares, teils über den N. lingualis'], ['Ziel', '[[gl-submandibularis|Glandula submandibularis]], [[gl-sublingualis|Glandula sublingualis]]']] },
      { art: 'weg', titel: 'Glandula lacrimalis', sys: 'druesen', schritte: [['Kern', 'Nucleus salivatorius superior'], ['Präganglionär', '[[n-facialis|N. facialis (VII)]], N. petrosus major, N. canalis pterygoidei'], ['Umschaltung', '[[ganglion-pterygopalatinum|Ganglion pterygopalatinum]]'], ['Postganglionär', 'N. zygomaticus (V2), dann N. lacrimalis (V1)'], ['Ziel', '[[gl-lacrimalis|Glandula lacrimalis]]']] },
      { art: 'weg', titel: 'Innere Augenmuskeln', sys: 'nerven', schritte: [['Kern', 'Nucleus accessorius n. oculomotorii (Edinger-Westphal)'], ['Präganglionär', '[[n-oculomotorius|N. oculomotorius (III)]]'], ['Umschaltung', '[[ganglion-ciliare|Ganglion ciliare]]'], ['Postganglionär', 'Nn. ciliares breves'], ['Ziel', 'M. sphincter pupillae, M. ciliaris']] },
      { art: 'tabelle', titel: 'Große Speicheldrüsen im Vergleich', kopf: ['Drüse', 'Sekret', 'Mündung'], zeilen: [
        [link('gl-parotidea', 'Glandula parotidea'), 'Rein serös', 'Gegenüber dem 2. oberen Molaren'], [link('gl-submandibularis', 'Glandula submandibularis'), 'Gemischt, überwiegend serös', 'Caruncula sublingualis'], [link('gl-sublingualis', 'Glandula sublingualis'), 'Gemischt, überwiegend mukös', 'Caruncula und Plica sublingualis'] ] },
      { art: 'merke', text: 'Der Sympathikus schaltet für den ganzen Kopf im Ganglion cervicale superius um. Seine Fasern gelangen mit den Arterien zu den Zielorganen.' },
    ] },
  { id: 'zunge', titel: 'Innervation der Zunge', la: 'Innervatio linguae', kurz: 'Fünf Hirnnerven für ein Organ: Motorik, Sensibilität und Geschmack.',
    modell: { ids: ['mandibula', 'os-hyoideum', 'lingua', 'n-lingualis', 'chorda-tympani', 'n-glossopharyngeus', 'n-hypoglossus', 'n-vagus', 'm-genioglossus', 'm-hyoglossus', 'm-styloglossus', 'a-lingualis'], blick: 'links' },
    teile: [
      { art: 'tabelle', titel: 'Wer macht was?', kopf: ['Bereich', 'Sensibilität', 'Geschmack'], zeilen: [
        ['Vordere zwei Drittel', link('n-lingualis', 'N. lingualis (V3)'), link('chorda-tympani', 'Chorda tympani (VII)')],
        ['Hinteres Drittel mit Papillae vallatae', link('n-glossopharyngeus', 'N. glossopharyngeus (IX)'), link('n-glossopharyngeus', 'N. glossopharyngeus (IX)')],
        ['Zungengrund nahe der Epiglottis', link('n-laryngeus-superior', 'N. laryngeus superior (X)'), link('n-vagus', 'N. vagus (X)')],
      ] },
      { art: 'text', text: '**Motorik:** Alle Zungenmuskeln versorgt der [[n-hypoglossus|N. hypoglossus (XII)]]. Einzige Ausnahme ist der M. palatoglossus, den der Plexus pharyngeus (X) versorgt.' },
      { art: 'merke', text: 'Die Papillae vallatae liegen vor dem Sulcus terminalis, werden aber vom N. glossopharyngeus versorgt.' },
    ] },
  { id: 'augenmuskeln', titel: 'Augenmuskeln', la: 'Musculi externi bulbi oculi', kurz: 'Funktion, Innervation und typische Ausfälle der äußeren Augenmuskeln.',
    modell: { ids: ['sclera', 'cornea', 'iris', 'm-rectus-superior', 'm-rectus-inferior', 'm-rectus-medialis', 'm-rectus-lateralis', 'm-obliquus-superior', 'm-obliquus-inferior', 'm-levator-palpebrae', 'anulus-tendineus', 'n-opticus', 'n-oculomotorius', 'n-trochlearis', 'n-abducens', 'gl-lacrimalis'], blick: 'schraeg' },
    teile: [
      { art: 'tabelle', titel: 'Übersicht', kopf: ['Muskel', 'Innervation', 'Funktion'], zeilen: ['m-rectus-superior', 'm-rectus-inferior', 'm-rectus-medialis', 'm-rectus-lateralis', 'm-obliquus-superior', 'm-obliquus-inferior', 'm-levator-palpebrae'].map((id) => { const s = strukturen.find((x) => x.id === id); return [link(id, s.la), s.innervation, s.funktion]; }) },
      { art: 'tabelle', titel: 'Paresen erkennen', kopf: ['Nerv', 'Stellung des Auges', 'Doppelbilder'], zeilen: [
        [link('n-oculomotorius', 'N. oculomotorius (III)'), 'Nach unten außen, dazu Ptosis und oft weite Pupille', 'Oft durch die Ptosis verdeckt'],
        [link('n-trochlearis', 'N. trochlearis (IV)'), 'Leicht nach oben innen', 'Vor allem beim Blick nach unten zur Gegenseite, z. B. Treppabgehen'],
        [link('n-abducens', 'N. abducens (VI)'), 'Nach innen', 'Stärker beim Blick zur kranken Seite'],
      ] },
      { art: 'merke', text: '**LR6 SO4 R3**: M. rectus lateralis VI, M. obliquus superior IV, alle übrigen III.' },
    ] },
  { id: 'kehlkopf', titel: 'Kehlkopf', la: 'Larynx', kurz: 'Knorpel, Muskeln, Nerven und Etagen, von der Stimmbildung bis zur Koniotomie.',
    modell: { ids: ['os-hyoideum', 'cartilago-thyroidea', 'cartilago-cricoidea', 'cartilago-arytenoidea', 'epiglottis', 'lig-cricothyroideum', 'membrana-thyrohyoidea', 'membrana-quadrangularis', 'plica-vocalis', 'm-cricothyroideus', 'm-cricoarytenoideus-posterior', 'm-cricoarytenoideus-lateralis', 'm-thyroarytenoideus', 'm-arytenoideus', 'trachea', 'n-laryngeus-superior', 'n-laryngeus-recurrens'], blick: 'schraeg' },
    teile: [
      { art: 'tabelle', titel: 'Etagen', kopf: ['Etage', 'Ausdehnung', 'Sensible Innervation'], zeilen: [
        ['Supraglottis', 'Kehlkopfeingang bis zu den Stimmlippen (mit Taschenfalten und Ventrikel)', link('n-laryngeus-superior', 'N. laryngeus superior, R. internus')], ['Glottis', 'Stimmlippen und Stimmritze (Rima glottidis)', 'Übergangszone beider Nerven'], ['Subglottis', 'Unterhalb der Stimmlippen bis zum Unterrand des Ringknorpels', link('n-laryngeus-recurrens', 'N. laryngeus recurrens')] ] },
      { art: 'tabelle', titel: 'Muskeln und Stimmritze', kopf: ['Muskel', 'Wirkung', 'Innervation'], zeilen: [
        [link('m-cricoarytenoideus-posterior', 'M. cricoarytenoideus posterior'), '**Öffnet** die Stimmritze', 'N. laryngeus recurrens'], [link('m-cricoarytenoideus-lateralis', 'M. cricoarytenoideus lateralis'), 'Schließt den vorderen Teil', 'N. laryngeus recurrens'], [link('m-arytenoideus', 'Mm. arytenoidei'), 'Schließen den hinteren Teil', 'N. laryngeus recurrens'], [link('m-thyroarytenoideus', 'M. thyroarytenoideus und M. vocalis'), 'Schließt die Stimmritze, Feinspannung', 'N. laryngeus recurrens'], [link('m-cricothyroideus', 'M. cricothyroideus'), '**Spannt** die Stimmbänder', 'N. laryngeus superior, R. externus'] ] },
      { art: 'merke', text: 'Koniotomie: durch das [[lig-cricothyroideum|Lig. cricothyroideum medianum]] zwischen Schild- und Ringknorpel. Tracheotomie: tiefer, in der Trachea.' },
    ] },
  { id: 'ohr', titel: 'Ohr', la: 'Auris', kurz: 'Äußeres Ohr, Mittelohr und Innenohr als eigene schematische Zeichnung.', bild: 'ohr',
    teile: [
      { art: 'bild', bild: 'ohr' },
      { art: 'tabelle', titel: 'Drei Abschnitte', kopf: ['Abschnitt', 'Bestandteile', 'Aufgabe'], zeilen: [
        ['Äußeres Ohr (Auris externa)', 'Auricula, Meatus acusticus externus, Membrana tympanica als Grenze', 'Sammelt und leitet Schall'],
        ['Mittelohr (Auris media)', 'Cavitas tympani mit Malleus, Incus, Stapes; M. tensor tympani (V3), M. stapedius (VII); [[tuba-auditiva|Tuba auditiva]]; Cellulae mastoideae', 'Überträgt und verstärkt den Schalldruck'],
        ['Innenohr (Auris interna)', 'Cochlea (Hören), Sacculus und Utriculus (Linearbeschleunigung), Ductus semicirculares (Drehbeschleunigung)', 'Wandelt Schall und Bewegung in Nervensignale um'],
      ] },
      { art: 'weg', titel: 'Weg des Schalls', sys: 'organe', schritte: [['1', 'Trommelfell (Membrana tympanica)'], ['2', 'Hammer (Malleus)'], ['3', 'Amboss (Incus)'], ['4', 'Steigbügel (Stapes)'], ['5', 'Ovales Fenster (Fenestra vestibuli)'], ['6', 'Cochlea, Corti-Organ, [[n-vestibulocochlearis|N. cochlearis (VIII)]]']] },
      { art: 'merke', text: 'Hohe Töne werden an der Basis der Cochlea abgebildet, tiefe am Apex (Tonotopie). Bei einer Fazialisparese kann durch Ausfall des M. stapedius eine Hyperakusis entstehen.' },
    ] },
  { id: 'fachbegriffe', motto: 'cranialis · caudalis<br>medialis · lateralis<br>ventralis · dorsalis', titel: 'Fachbegriffe', la: 'Termini generales', kurz: 'Lage, Richtung, Ebenen, Bewegungen und Wortbausteine, die überall vorkommen.',
    teile: [
      { art: 'tabelle', titel: 'Lage und Richtung', kopf: ['Fachbegriff', 'Bedeutung', 'Beispiel'], zeilen: [
        ['kranial (cranialis), superior', 'zum Kopf hin, oben', 'Der Pharynx liegt kranial des Oesophagus.'], ['kaudal (caudalis), inferior', 'zum Steiß hin, unten', 'Die Clavicula liegt kaudal des Os hyoideum.'], ['rostral (rostralis)', 'zur Schnauze hin; am Gehirn: nach vorn', 'Das Mittelhirn liegt rostral der Pons.'], ['anterior, ventral', 'vorn, bauchwärts', 'Die Trachea liegt ventral des Oesophagus.'], ['posterior, dorsal', 'hinten, rückenwärts', 'Der N. trochlearis tritt dorsal aus.'], ['medial', 'zur Mitte hin', 'Die A. carotis liegt medial der V. jugularis interna.'], ['lateral', 'zur Seite hin', 'Das Os zygomaticum liegt lateral der Maxilla.'], ['median', 'genau in der Mittelebene', 'Das Lig. cricothyroideum medianum.'], ['superficialis / profundus', 'oberflächlich / tief', 'A. temporalis superficialis, Aa. temporales profundae.'], ['ipsilateral / kontralateral', 'auf derselben / auf der Gegenseite', 'Bei Hypoglossusparese weicht die Zunge ipsilateral ab.'] ] },
      { art: 'tabelle', titel: 'Ebenen', kopf: ['Ebene', 'Teilt den Körper in'], zeilen: [['Sagittalebene', 'links und rechts (Medianebene: genau in der Mitte)'], ['Frontalebene (Koronarebene)', 'vorn und hinten'], ['Transversalebene (Axialebene)', 'oben und unten']] },
      { art: 'tabelle', titel: 'Abkürzungen', kopf: ['Kürzel', 'Steht für', 'Mehrzahl'], zeilen: [['A.', 'Arteria, Schlagader', 'Aa.'], ['V.', 'Vena, Blutader', 'Vv.'], ['N.', 'Nervus, Nerv', 'Nn.'], ['M.', 'Musculus, Muskel', 'Mm.'], ['R.', 'Ramus, Ast', 'Rr.'], ['Lig.', 'Ligamentum, Band', 'Ligg.'], ['Gl.', 'Glandula, Drüse', 'Gll.'], ['Ncl.', 'Nucleus, Kern', 'Ncll.'], ['Nl.', 'Nodus lymphoideus, Lymphknoten', 'Nll.']] },
      { art: 'tabelle', titel: 'Formen am Knochen', kopf: ['Begriff', 'Bedeutung'], zeilen: [['Foramen', 'Loch'], ['Canalis', 'Kanal'], ['Fissura', 'Spalte'], ['Meatus / Porus', 'Gang / Öffnung'], ['Fossa / Fovea', 'Grube / kleine Grube'], ['Sulcus', 'Furche'], ['Incisura', 'Einschnitt'], ['Processus', 'Fortsatz'], ['Spina', 'Stachel'], ['Tuberculum / Tuber', 'Höckerchen / Höcker'], ['Condylus', 'Gelenkknorren'], ['Linea / Crista', 'Linie / Leiste']] },
      { art: 'tabelle', titel: 'Bewegungen', kopf: ['Begriff', 'Bedeutung'], zeilen: [['Flexion / Extension', 'Beugung / Streckung'], ['Abduktion / Adduktion', 'Abspreizen / Heranführen; am Auge: Blick zur Schläfe / zur Nase; am Kiefer: Öffnen / Schließen'], ['Rotation', 'Drehung'], ['Protrusion / Retrusion', 'Vorschieben / Zurückziehen'], ['Elevation / Depression', 'Heben / Senken']] },
      { art: 'tabelle', titel: 'Nervenfasern', kopf: ['Begriff', 'Bedeutung'], zeilen: [['afferent / efferent', 'zum Zentralnervensystem hin / vom Zentralnervensystem weg'], ['somatisch / viszeral', 'Haut, Muskeln, Gelenke / Organe, Drüsen, Gefäße'], ['branchiomotorisch', 'zu Muskeln, die aus den Schlundbögen entstanden sind'], ['prä- / postganglionär', 'vor / nach der Umschaltung im Ganglion'], ['sympathisch / parasympathisch', 'Leistung und Alarm / Ruhe und Verdauung']] },
    ] },
];
