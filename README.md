# Anatomie-Atlas

Lernwebsite zur Anatomie für Medizinstudierende: 3D-Atlas, Steckbriefe, Themenseiten, Karteikarten, Quiz und UAFI-Trainer (Ursprung, Ansatz, Funktion, Innervation).

Auf der Startseite wählt man einen oder mehrere Themenbereiche. Alle anderen Seiten zeigen dann nur deren Inhalte:

- **Kopf und Hals**
- **Bewegungsapparat:** Allgemeine Anatomie, Rumpf, Obere Extremität, Untere Extremität

**Online:** https://d3v180.github.io/kopf-hals-atlas/

**Lokal öffnen:** Doppelklick auf `index.html`. Es braucht keinen Server, kein Internet und kein Konto. Zum Weitergeben genügen `index.html` und der Ordner `dist`.

## Weiterentwickeln

- `npm install`, dann `npm test` (Daten, Lernlogik, Trainer, 3D-Pakete) und `npm run build` (erzeugt `dist/app.js` und `dist/stil.css`). `npm start` startet einen lokalen Server.
- Fachtexte: `src/daten/*.js`, Aufbau der Felder: `src/daten/FORMAT.md`. Themenseiten: `src/themen/*.js`. Schemazeichnungen: `src/zeichnungen/*.js`. `node tools/pruefe.mjs <allgemein|rumpf|arm|bein>` meldet Formatfehler. Nach jeder Änderung testen und bauen.
- 3D-Modell Kopf und Hals neu erzeugen: `tools/liste.mjs`, dann `tools/export.py` in Blender, dann `tools/modell.mjs`.
- 3D-Pakete Bewegungsapparat neu erzeugen: `tools/liste-koerper.mjs`, dann `tools/export-koerper.py` in Blender mit einem Paketnamen, dann `tools/modell-koerper.mjs`. Immer nur ein Paket gleichzeitig exportieren, Blender braucht dafür bis zu 1,5 GB Arbeitsspeicher.
- Für beides ist der Z-Anatomy-Export nötig, der hier nicht beiliegt.

## Lizenzen

- `dist/modell*.js`: bearbeitet aus [Z-Anatomy](https://www.z-anatomy.com/), CC BY-SA 4.0, beruht auf BodyParts3D (© The Database Center for Life Science). Hirnnerven und Foramina: University of Dundee, CAHID, CC BY 4.0. Das bearbeitete Modell steht ebenfalls unter [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.de).
- three.js, meshoptimizer: MIT. Schriften Spectral und Public Sans: SIL OFL 1.1.
- Vollständige Lizenztexte: [dist/LIZENZEN.txt](dist/LIZENZEN.txt).
- Texte und Schemazeichnungen sind eigens für dieses Projekt erstellt.

Der Atlas dient dem Lernen. Er ersetzt kein Lehrbuch und keine ärztliche Beurteilung. Die Texte wurden mit KI geschrieben und nicht von einer Fachperson geprüft.
