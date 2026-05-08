'use strict';

const path = require('path');
const fs = require('fs');
const Prerenderer = require('@prerenderer/prerenderer');
const PuppeteerRenderer = require('@prerenderer/renderer-puppeteer');

const DIST_DIR = path.join(__dirname, '..', 'dist');

// Paths to search for system Chrome (local + Netlify build environments)
const CHROME_PATHS = [
  process.env.CHROME_PATH,
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium-browser',
  '/usr/bin/chromium',
  '/snap/bin/chromium',
].filter(Boolean);

function findChrome() {
  for (const p of CHROME_PATHS) {
    if (fs.existsSync(p)) return p;
  }
  return undefined;
}

async function main() {
  const executablePath = findChrome();
  console.log('[prerender] Iniciando prerender para /');
  if (executablePath) {
    console.log('[prerender] Chrome:', executablePath);
  } else {
    console.log('[prerender] Chrome: bundled Puppeteer');
  }

  const prerenderer = new Prerenderer({
    staticDir: DIST_DIR,
    renderer: new PuppeteerRenderer({
      renderAfterTime: 5000,
      headless: true,
      ...(executablePath ? { executablePath } : {}),
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
      ],
    }),
  });

  try {
    await prerenderer.initialize();
    const routes = await prerenderer.renderRoutes(['/']);

    for (const route of routes) {
      const outputPath = path.join(
        DIST_DIR,
        route.route === '/' ? 'index.html' : route.route.replace(/^\//, '') + '/index.html'
      );
      const dir = path.dirname(outputPath);

      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      fs.writeFileSync(outputPath, route.html.trim());
      console.log(`[prerender] ✓ ${route.route} → ${path.relative(DIST_DIR, outputPath)}`);
    }

    console.log('[prerender] Concluído!');
  } catch (err) {
    // Non-blocking: log error but don't fail the build
    console.warn('[prerender] AVISO: prerender falhou —', err.message || err);
    console.warn('[prerender] O build continuará sem prerender (SEO head já está presente).');
  } finally {
    try {
      await prerenderer.destroy();
    } catch (_) {}
  }
}

main();
