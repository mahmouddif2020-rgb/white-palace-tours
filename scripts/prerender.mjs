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
    // The template carries the homepage FAQPage and TravelAgency blocks.
    // A service page keeps neither duplicate: FAQ is homepage-only, and the
    // business entity is referenced by @id instead of repeated.
    const orgRef = `<script type="application/ld+json">\n${JSON.stringify({'@context': 'https://schema.org', '@id': 'https://www.whitepalacetours.com/#organization'}, null, 2)}\n    </script>`;
    out = out.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, block);
    out = out.replace(/<script type="application\/ld\+json">(?:(?!<\/script>)[\s\S])*?"@type": "TravelAgency"(?:(?!<\/script>)[\s\S])*?<\/script>/, orgRef);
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
    // Vite hashes bundled assets (e.g. /assets/umrah-kaaba-2026-D4yM8tjE.jpg), but the
  // dev-mode SSR render emits the source paths (/src/assets/images/....jpg), which do
  // not exist in dist/ and fall through to the index.html rewrite. Map every source
  // asset path in the prerendered HTML to its built file so images load for crawlers
  // and before the client bundle mounts.
  const builtAssets = fs.existsSync(path.join(dist, 'assets'))
    ? fs.readdirSync(path.join(dist, 'assets'))
    : [];
  const assetByName = new Map();
  for (const file of builtAssets) {
    const m = file.match(/^(.+)-[A-Za-z0-9_-]{8}\.([^.]+)$/);
    if (m) assetByName.set(`${m[1]}.${m[2]}`, `/assets/${file}`);
  }
  const fixAssetUrls = (html) =>
    html.replace(/\/src\/assets\/([^"'\s)]+)/g, (match, rel) => {
      const name = rel.split('/').pop();
      return assetByName.get(name) ?? match;
    });
  const ctx = await server.ssrLoadModule('/src/context/LanguageContext.tsx');
  const home = await server.ssrLoadModule('/src/pages/HomePage.tsx');
  const flights = await server.ssrLoadModule('/src/pages/FlightsPage.tsx');
  const wrap = (page) =>
    React.createElement(ctx.LanguageProvider, null, React.createElement(page));

  // The first hero image is the largest thing above the fold. React renders it with
  // fetchpriority="high" and also emits a preload hint for it, but that hint has no
  // href, so rebuild it as a proper preload and put it in the head of the home page
  // only (the flights page does not use the hero rotator).
  const homePreload = (html) => {
    const re = /<link rel="preload" as="image" imageSrcSet="([^"]+)" imageSizes="([^"]+)" fetchPriority="high"\s*\/>/;
    const m = html.match(re);
    if (!m) return html;
    const srcset = m[1];
    const sizes = m[2];
    const href = srcset.split(',')[0].trim().split(/\s+/)[0];
    const tag = `<link rel="preload" as="image" href="${href}" imagesrcset="${srcset}" imagesizes="${sizes}" fetchpriority="high" />`;
    return html.replace(m[0], '').replace('</head>', `    ${tag}\n  </head>`);
  };

  const homeMarkup = renderToString(wrap(home.HomePage));
  fs.writeFileSync(
    path.join(dist, 'index.html'),
    homePreload(fixAssetUrls(withRoot(template, homeMarkup))),
  );
  console.log(`prerendered home page: ${homeMarkup.length} bytes of HTML`);

  const flightsMarkup = renderToString(wrap(flights.FlightsPage));
  const flightsHtml = withRoot(applyHead(template, FLIGHTS_HEAD), flightsMarkup);
  fs.mkdirSync(path.join(dist, 'flights'), {recursive: true});
  fs.writeFileSync(path.join(dist, 'flights', 'index.html'), fixAssetUrls(flightsHtml));
  console.log(`prerendered flights page: ${flightsMarkup.length} bytes of HTML`);
} finally {
  await server.close();
}
