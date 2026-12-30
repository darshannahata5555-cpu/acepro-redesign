// Only needed after editing src/scene.src.js. Bundles it with three.js into src/scene.js.
// Needs three + esbuild: run npm install first, or point at an existing copy: TOOLS=/path/to/node_modules node build-scene.mjs
import { createRequire } from 'node:module';
const here = new URL('./node_modules/', import.meta.url).pathname;
const tools = process.env.TOOLS || here;
const { build } = createRequire(tools + '/x.js')('esbuild');
const r = await build({ entryPoints: ['src/scene.src.js'], outfile: 'src/scene.js', bundle: true, minify: true, format: 'iife', target: 'es2020', nodePaths: [tools], legalComments: 'eof', metafile: true });
console.log('scene.js', Math.round(Object.values(r.metafile.outputs)[0].bytes / 1024), 'KB');
