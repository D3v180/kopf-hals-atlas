// Komprimiert die Pakete aus export-koerper.py zu dist/modell-<paket>.js: node tools/modell-koerper.mjs <Arbeitsordner> [paket …]
import fs from 'node:fs'; import zlib from 'node:zlib';
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { weld, meshopt, prune, dedup } from '@gltf-transform/functions'; import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
import { strukturen, paketVon } from '../src/daten/index.js';
await MeshoptEncoder.ready; await MeshoptDecoder.ready; const [ordner, ...nur] = process.argv.slice(2);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
const pakete = [...new Set(strukturen.map(paketVon).filter(Boolean))].sort(); let ohne = [], summe = 0;
for (const p of pakete) {
  if (nur.length && !nur.includes(p)) continue;
  const doc = await io.read(`${ordner}/roh-${p}.glb`); await doc.transform(prune(), dedup(), weld(), meshopt({ encoder: MeshoptEncoder, level: 'high', quantizePosition: 14, quantizeNormal: 8, quantizationVolume: 'scene' }));
  const da = new Set(doc.getRoot().listNodes().map((n) => n.getName().split('__')[0])); ohne.push(...strukturen.filter((s) => paketVon(s) === p && !da.has(s.id)).map((s) => s.id));
  const gz = zlib.gzipSync(Buffer.from(await io.writeBinary(doc)), { level: 9 }); const d = `dist/modell-${p}.js`;
  fs.writeFileSync(d, `/* 3D-Modell: Z-Anatomy (CC BY-SA 4.0), beruht auf BodyParts3D (DBCLS). Angepasst: Auszug „${p}“, vereinfacht, zusammengefasst. Lizenz dieser Datei: CC BY-SA 4.0. */\n(window.KH_PAKETE??={})["${p}"]="${gz.toString('base64')}";\n`);
  summe += fs.statSync(d).size; console.log(p, doc.getRoot().listNodes().length, 'Knoten', (fs.statSync(d).size / 1e6).toFixed(2), 'MB');
}
console.log('zusammen', (summe / 1e6).toFixed(1), 'MB'); if (ohne.length) { console.error('Ohne Netz:', ohne.join(', ')); process.exit(1); }
