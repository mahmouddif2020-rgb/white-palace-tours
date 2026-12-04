// Runs after `vite build`. Renders the React home page to HTML on the server and
// puts it inside <div id="root"> of dist/index.html, so crawlers that do not run
// JavaScript still get the real page text. The browser app still mounts on top
// with createRoot, so the page looks and behaves the same for people.
import fs from 'node:fs';
import path from 'node:path';
import {createServer} from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import React from 'react';
import {renderToString} from 'react-dom/server';

const root = process.cwd();
const server = await createServer({
  root,
  configFile: false,
  plugins: [react(), tailwindcss()],
  server: {middlewareMode: true},
  appType: 'custom',
  logLevel: 'error',
});
try {
  const mod = await server.ssrLoadModule('/src/App.tsx');
  const html = renderToString(React.createElement(mod.default));
  const file = path.join(root, 'dist', 'index.html');
  const page = fs.readFileSync(file, 'utf8');
  if (!page.includes('<div id="root"></div>')) throw new Error('root div not found');
  fs.writeFileSync(file, page.replace('<div id="root"></div>', `<div id="root">${html}</div>`));
  console.log(`prerendered home page: ${html.length} bytes of HTML`);
} catch (e) {
  // Never break the deploy: fall back to the normal client-only page.
  console.warn('prerender skipped:', e && e.message ? e.message : e);
} finally {
  await server.close();
}
