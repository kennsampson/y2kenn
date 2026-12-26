import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages only serves files that exist. Each address gets its own copy of
// index.html, so opening or refreshing it works. 404.html catches the rest,
// including any route missing from this list.
const routes = [
  'exp',
  'work',
  'work/zippypaws',
  'projects',
  'projects/spindle',
  'projects/unwrapped',
  'projects/snes-room',
  'resume',
  'about',
  'contact',
];

function pagesFallback() {
  let dist;
  return {
    name: 'pages-fallback',
    apply: 'build',
    configResolved(config) {
      dist = join(config.root, config.build.outDir);
    },
    closeBundle() {
      for (const route of [...routes, '404']) {
        const file = join(dist, `${route}.html`);
        mkdirSync(dirname(file), { recursive: true });
        copyFileSync(join(dist, 'index.html'), file);
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), pagesFallback()],
  server: { port: 5199 },
});
