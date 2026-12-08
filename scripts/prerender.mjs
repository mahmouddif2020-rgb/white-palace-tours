// Runs after `vite build`. Renders the React pages to HTML on the server and puts
// them inside <div id="root"> of the built index.html, so crawlers that do not run
// JavaScript still get the real page text. The browser app still mounts on top with
// createRoot, so the page looks and behaves the same for people.
//
// Two pages are produced from the same bundle:
//   dist/index.html          the home page
//   dist/flights/index.html  the flights page, served at /flights
import fs from 'node:fs';
import path from 'node:path';
import {createServer} from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import React from 'react';
import {renderToString} from 'react-dom/server';

const root = process.cwd();
const dist = path.join(root, 'dist');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

const FLIGHTS_HEAD = {
  title: 'تذاكر طيران من القاهرة | وايت بالاس للسياحة',
  description:
    'تذاكر طيران من القاهرة إلى جدة والمدينة ودبي والخليج وأوروبا، مع تأشيرة العمرة أو الزيارة والباركود والتأمين الطبي. وايت بالاس للسياحة، ترخيص وزارة السياحة 476 فئة (أ).',
  canonical: 'https://www.whitepalacetours.com/flights',
  breadcrumb: {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'الرئيسية',
        item: 'https://www.whitepalacetours.com/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'تذاكر طيران',
        item: 'https://www.whitepalacetours.com/flights',
      },
    ],
  },
};

function applyHead(html, {title, description, canonical, breadcrumb}) {
  let out = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`);
  out = out.replace(
    /<meta name="description" content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${description}" />`,
  );
  out = out.replace(
    /<meta property="og:title" content="[\s\S]*?"\s*\/>/,
    `<meta property="og:title" content="${title}" />`,
  );
  out = out.replace(
    /<meta property="og:description" content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description" content="${description}" />`,
  );
  out = out.replace(
    /<link rel="canonical" href="[\s\S]*?"\s*\/>/,
    `<link rel="canonical" href="${canonical}" />`,
  );
  if (breadcrumb) {
    const block = `<script type="application/ld+json">\n${JSON.stringify(breadcrumb, null, 2)}\n    </script>`;
    out = out.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, block);
  }
  return out;
}

function withRoot(html, markup) {
  if (!html.includes('<div id="root"></div>')) throw new Error('root div not found');
  return html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
}

const server = await createServer({
  root,
  configFile: false,
  plugins: [react(), tailwindcss()],
  server: {middlewareMode: true},
  appType: 'custom',
  logLevel: 'error',
});

try {
  const ctx = await server.ssrLoadModule('/src/context/LanguageContext.tsx');
  const home = await server.ssrLoadModule('/src/pages/HomePage.tsx');
  const flights = await server.ssrLoadModule('/src/pages/FlightsPage.tsx');
  const wrap = (page) =>
    React.createElement(ctx.LanguageProvider, null, React.createElement(page));

  const homeMarkup = renderToString(wrap(home.HomePage));
  fs.writeFileSync(path.join(dist, 'index.html'), withRoot(template, homeMarkup));
  console.log(`prerendered home page: ${homeMarkup.length} bytes of HTML`);

  const flightsMarkup = renderToString(wrap(flights.FlightsPage));
  const flightsHtml = withRoot(applyHead(template, FLIGHTS_HEAD), flightsMarkup);
  fs.mkdirSync(path.join(dist, 'flights'), {recursive: true});
  fs.writeFileSync(path.join(dist, 'flights', 'index.html'), flightsHtml);
  console.log(`prerendered flights page: ${flightsMarkup.length} bytes of HTML`);
} finally {
  await server.close();
}
