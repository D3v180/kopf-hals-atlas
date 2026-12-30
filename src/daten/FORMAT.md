# Datenformat der Bereiche

Jeder Bereich hat eine Datei `src/daten/<bereich>.js` und eine Datei `src/themen/<bereich>.js` (`rumpf`, `arm`, `bein`).

## Strukturen

```js
export const arm = { knochen: [], gelenke: [], hilfs: [], muskeln: [], arterien: [], venen: [], lymphe: [], nerven: [], wege: [] };
```

`hilfs` = Faszien, Retinacula, Bursen, Sehnenscheiden, Aponeurosen. `wege` = Lücken, Kanäle, Logen und Foramina (Marke im Modell statt Netz).

Pflicht in jedem Eintrag: `id` (klein, `a-z0-9-`, z. B. `m-biceps-brachii`, `a-axillaris`, `lig-coracoacromiale`), `la`, `de`, `en`, `grp` (Gruppe in der Liste, z. B. „Rotatorenmanschette“), `b` (Bereiche, z. B. `['arm']` oder `['rumpf', 'arm']`) und mindestens ein Textfeld.

`o` = Objektnamen im 3D-Modell, exakt wie in der Objektliste, ohne Seitenendung. Jedes Objekt darf nur bei einer Struktur stehen. Fehlt ein passendes Objekt, statt `o` das Feld `ohneNetz: true` setzen (nur Steckbrief). `wege` haben weder `o` noch `ohneNetz`, sondern `bei: '…'` mit einer Lagebeschreibung für die Marke.

Textfelder (nur ausfüllen, was sinnvoll und gesichert ist; Text oder Liste von Texten):
`lage`, `gelenkart`, `qualitaet` (Nerven: motorisch/sensibel), `segment` (z. B. `'C5, C6'`), `ursprung`, `ansatz`, `begrenzung`, `loch`, `verlauf`, `ziel`, `inhalt`, `zufluss`, `bau`, `teile`, `aeste`, `baender`, `verbindung`, `einzug`, `ab` (Vene/Lymphe mündet in), `innervation`, `versorgung`, `versorgt`, `bewegung` (Bewegungsumfang), `funktion`, `motorisch` (Nerv: Muskeln), `sensibel` (Nerv: Hautgebiet), `ausfall` (Funktionsausfall bzw. Lähmungsbild), `klinik`, `merke`, `syn` (Liste anderer Namen).

Sonderfelder:
- Arterien: `aus` = Gefäß, aus dem sie direkt entspringt (kurz, z. B. `'A. axillaris'`).
- `wege`: `knochen` (Liste von Kennungen), `inhalt` (Liste von Texten), `struktur` (Liste von Kennungen der Leitungsbahnen im Modell), `ziel`, `begrenzung` (Liste).
- Muskeln: `ursprung`, `ansatz`, `innervation` (voller Text mit Segmenten), `inn` (Kurzform nur mit dem Stammnerv, z. B. `'N. radialis'`, `'N. medianus'`, `'N. medianus und N. ulnaris'`), `funktion` als Liste nach dem Muster `'Gelenk: Bewegung, Bewegung'`, `ausfall`.
  - `uo` / `ao` = Namen der Ursprungs- bzw. Ansatzflächen aus `ua-flaechen.txt` (dort steht, ob U und/oder A vorhanden ist). Im Ausgangsmodell sind manche Flächen vertauscht benannt (bei Rumpf- und Schultermuskeln). Dann die Fläche ausdrücklich wählen: `Name.e*` = alle Ansatzobjekte (`.e`), `Name.o4` = nur das Objekt `.o4`. Ob es stimmt, zeigt der Knochen, an dem die Fläche hängt.
  - `nurFI: true`: im Trainer nur Funktion und Innervation abfragen (Thenar, Hypothenar, Fußmuskeln). `nurName: true`: nur benennen (autochthone Rückenmuskeln außer Mm. suboccipitales).
  - Gelenke: Schultergürtel, Schultergelenk, Ellenbogengelenk, Radioulnargelenke, Handgelenke, Fingergrundgelenke, Fingermittelgelenke, Fingerendgelenke, Daumensattelgelenk, Daumengrundgelenk, Daumenendgelenk, Kopfgelenke, Wirbelsäule, Rippen, Bauchwand, Becken, Hüftgelenk, Kniegelenk, Oberes Sprunggelenk, Unteres Sprunggelenk, Zehengrundgelenke, Zehengelenke, Großzehengrundgelenk, Großzehenendgelenk.
  - Bewegungen: Flexion, Extension, Abduktion, Adduktion, Innenrotation, Außenrotation, Anteversion, Retroversion, Elevation, Depression, Protraktion, Retraktion, Pronation, Supination, Opposition, Reposition, Radialabduktion, Ulnarabduktion, Dorsalextension, Palmarflexion, Plantarflexion, Lateralflexion, Rotation, Inspiration, Exspiration, Bauchpresse, Stabilisierung. Zusätze in Klammern sind erlaubt: `'Hüftgelenk: Extension, Außenrotation (Hauptfunktion)'`.

Strukturen, die es im Bereich Kopf-Hals schon gibt, werden übernommen, nicht neu angelegt: `{ teilt: 'clavicula', b: ['rumpf', 'arm'], grp: 'Schultergürtel', o: ['Clavicle'], … }`. `o` nennt hier alle Objekte für die vollständige Darstellung. Weitere Felder ersetzen den alten Text, also nur angeben, was für den neuen Bereich besser oder vollständiger sein muss.

## Themenseiten

```js
export const themenArm = [{ id: 'arm-schulter', titel: 'Schulter', la: 'Articulatio humeri', kurz: 'Ein Satz.', b: ['arm'],
  modell: { ids: ['scapula', 'humerus'], blick: 'vorn' }, teile: [ … ] }];
```

`blick`: vorn, schraeg, links, rechts, hinten, oben, unten. Das Modell zeigt nur `ids`. Es soll das Thema gut erkennbar zeigen und nicht überladen sein.

Teile: `{ art: 'text', text }`, `{ art: 'merke', text }`, `{ art: 'klinik', text }`, `{ art: 'tabelle', titel, kopf: [], zeilen: [[]], breit?: true }`, `{ art: 'weg', titel, sys, schritte: [['Station', 'Text'], …] }` (3 bis 6 Stationen), `{ art: 'liste', titel, punkte: [] }`, `{ art: 'zeichnung', bild: 'kennung' }`.

In allen Texten: `**fett**`, Verweis auf Strukturen `[[kennung|Text]]`, auf Themen `[[thema:kennung|Text]]`. In Steckbriefen sind Verweise ebenfalls erlaubt.

## Sprache

Deutsch mit korrekten Fachbegriffen in der Schreibweise deutscher Lehrbücher (Abduktion, Rr. ventrales, A. circumflexa humeri posterior). Kurze, vollständige Sätze, höchstens etwa drei je Feld. Kein Gedankenstrich als Satzzeichen, Bereiche mit Halbgeviertstrich (C5–Th1). Eigene Formulierungen, nichts aus Lehrbüchern oder Webseiten kopieren.
