// Baut dist/app.js und dist/stil.css. Alles liegt lokal, damit index.html per Doppelklick ohne Server läuft.
import { build } from 'esbuild';
import fs from 'node:fs';
const basis = { bundle: true, minify: true, target: ['es2022', 'chrome111', 'firefox115', 'safari16.4'], logLevel: 'warning' };
await build({ ...basis, entryPoints: ['src/start.js'], outfile: 'dist/app.js', format: 'iife', legalComments: 'eof' });
await build({ ...basis, entryPoints: ['src/stil.css'], outfile: 'dist/stil.css', loader: { '.woff2': 'dataurl' } });
for (const f of ['app.js', 'stil.css', 'modell.js']) console.log(f, fs.existsSync('dist/' + f) ? (fs.statSync('dist/' + f).size / 1024).toFixed(0) + ' KB' : 'FEHLT: erst tools/modell.mjs ausführen');
