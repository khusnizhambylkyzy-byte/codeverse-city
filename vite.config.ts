import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { createHash } from 'node:crypto'; import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
/** Lists every built file for the service worker, so the app also opens without internet. */
const sw = () => ({ name: 'cvc-sw', apply: 'build' as const, closeBundle() {
  const all = (readdirSync('dist', { recursive: true, withFileTypes: true }) as any[]).filter(f => f.isFile()).map(f => `${f.parentPath}/${f.name}`.replace(/^dist\//, '')).filter(f => !/^(sw|config)\.js$|^index\.html$|^_headers$/.test(f)).sort(), h = createHash('sha256');
  for (const f of ['index.html', ...all]) h.update(f).update(readFileSync('dist/' + f)); writeFileSync('dist/sw.js', readFileSync('scripts/sw.js', 'utf8').replace('__VERSION__', h.digest('hex').slice(0, 12)).replace('__FILES__', JSON.stringify(all)));
} });
export default defineConfig({ base: './', plugins: [react(), sw()], build: { chunkSizeWarningLimit: 2500 } });
