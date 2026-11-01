import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';
function offline() {
  return {
    name: 'offline-cache',
    closeBundle() {
      const files: string[] = ['./'];
      const walk = (dir: string) => {
        for (const file of fs.readdirSync(dir, { withFileTypes: true })) {
          const p = path.join(dir, file.name);
          if (file.isDirectory()) walk(p);
          else if (file.name !== 'sw.js') files.push('./' + p.split(path.sep).join('/').replace(/^dist\//, ''));
        }
      };
      walk('dist');
      const version = `netvrse-${Date.now()}`;
      fs.writeFileSync(
        'dist/sw.js',
        `const CACHE=${JSON.stringify(version)};const FILES=${JSON.stringify(files)};self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('netvrse-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;e.respondWith(caches.match(e.request,{ignoreVary:true}).then(r=>r||fetch(e.request)));});`,
      );
    },
  };
}
export default defineConfig({
  plugins: [react(), tailwindcss(), offline()],
  base: './',
  build: { chunkSizeWarningLimit: 1800 },
});
