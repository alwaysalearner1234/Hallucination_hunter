// Bundle the extension into dist/, ready for "Load unpacked".
import { build } from 'esbuild';
import { cp, mkdir, rm } from 'node:fs/promises';

await rm('dist', { recursive: true, force: true });
await mkdir('dist');
await build({
  entryPoints: [
    'src/background/service-worker.ts', 'src/popup/popup.js',
    'src/sidepanel/sidepanel.ts', 'src/sidepanel/claim-detail.js',
    'src/content/adapters/chatgpt.js', 'src/content/adapters/claude.js',
    'src/content/adapters/gemini.js', 'src/content/adapters/perplexity.js',
  ],
  outbase: 'src', outdir: 'dist/src', bundle: true, format: 'iife', target: 'chrome114',
});
for (const f of ['src/popup/popup.html', 'src/popup/welcome.html', 'src/sidepanel/sidepanel.html',
  'src/sidepanel/claim-detail.html', 'assets', 'manifest.json']) {
  await cp(f, `dist/${f}`, { recursive: true });
}
console.log('Built dist/');
