// Komprimiert den Blender-Export und schreibt ihn als dist/modell.js, das auch ohne Server lädt.
// node tools/modell.mjs <kh-roh.glb>
import fs from 'node:fs';
import zlib from 'node:zlib';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { weld, meshopt, prune, dedup } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
import { strukturen } from '../src/daten/index.js';

await MeshoptEncoder.ready; await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
const doc = await io.read(process.argv[2]);
await doc.transform(prune(), dedup(), weld(), meshopt({ encoder: MeshoptEncoder, level: 'high', quantizePosition: 14, quantizeNormal: 8, quantizationVolume: 'scene' }));
const namen = new Set(doc.getRoot().listNodes().map((n) => n.getName().split('__')[0]));
const ohne = strukturen.filter((s) => !s.pos && !namen.has(s.id)).map((s) => s.id);
if (ohne.length) { console.error('Ohne Netz:', ohne.join(', ')); process.exit(1); }
const glb = Buffer.from(await io.writeBinary(doc));
const gz = zlib.gzipSync(glb, { level: 9 });
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/modell.js', `/* 3D-Modell: Z-Anatomy (CC BY-SA 4.0), beruht auf BodyParts3D (DBCLS). Angepasst: Ausschnitt Kopf und Hals, vereinfacht, um schematische Verläufe ergänzt. Lizenz dieser Datei: CC BY-SA 4.0. */\nwindow.KH_MODELL="${gz.toString('base64')}";\n`);
console.log('Knoten', doc.getRoot().listNodes().length, 'GLB', (glb.length / 1e6).toFixed(1), 'MB, gepackt', (gz.length / 1e6).toFixed(1), 'MB, Datei', (fs.statSync('dist/modell.js').size / 1e6).toFixed(1), 'MB');
