const { chromium } = require('playwright');

const base = process.env.RAICES_TEST_BASE || 'http://127.0.0.1:8765';
const pages = [
  'tdah-familia-escuela.html',
  'dua-inclusion-real.html',
  'cuando-las-notas-pesan.html',
  'liderar-aula-sin-gritar.html',
  'desaprobar-no-es-excluir.html'
];

async function verifyPage(browser, file, viewport) {
  const context = await browser.newContext({ viewport, serviceWorkers: 'block' });
  const page = await context.newPage();
  const errors = [];
  page.on('console', message => {
    if (message.type() === 'error' && !message.text().includes('Failed to load resource')) {
      errors.push(`console: ${message.text()}`);
    }
  });
  page.on('pageerror', error => errors.push(`page: ${error.message}`));
  page.on('response', response => {
    if (response.status() >= 400 && !response.url().endsWith('/favicon.ico')) {
      errors.push(`recurso ${response.status()}: ${response.url()}`);
    }
  });
  const response = await page.goto(`${base}/${file}`, { waitUntil: 'domcontentloaded' });
  if (!response || !response.ok()) throw new Error(`${file}: no carga (${response && response.status()})`);
  await page.waitForSelector('[data-article-body] h2');
  await page.waitForFunction(() => {
    const image = document.querySelector('[data-article-image]');
    return image && image.complete && image.naturalWidth > 0;
  }, null, { timeout: 15000 });
  const title = (await page.locator('h1').textContent()).trim();
  const sourceCount = await page.locator('[data-article-sources] a').count();
  const imageReady = await page.locator('[data-article-image]').evaluate(image => image.complete && image.naturalWidth > 0);
  const conceptMaps = await page.locator('.concept-map').count();
  const recommendations = await page.locator('.editorial-recommendation').count();
  const philosophyClouds = await page.locator('.raices-cloud').count();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2);
  if (!title) throw new Error(`${file}: título vacío`);
  if (sourceCount < 2) throw new Error(`${file}: faltan fuentes`);
  if (!imageReady) throw new Error(`${file}: portada no cargó`);
  if (conceptMaps !== 1 || recommendations !== 1 || philosophyClouds !== 1) throw new Error(`${file}: falta mapa, recomendación o nube RAÍCES`);
  if (overflow) throw new Error(`${file}: desborde horizontal en ${viewport.width}px`);
  if (errors.length) throw new Error(`${file}: ${errors.join(' | ')}`);
  await context.close();
  return { file, title, sourceCount, viewport: viewport.width };
}

(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
  });
  const results = [];
  for (const file of pages) {
    results.push(await verifyPage(browser, file, { width: 1365, height: 900 }));
    results.push(await verifyPage(browser, file, { width: 390, height: 844 }));
  }
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
  const page = await context.newPage();
  await page.goto(`${base}/blog.html`, { waitUntil: 'domcontentloaded' });
  const newCards = await page.locator('#nuevos-articulos-titulo + p, [aria-labelledby="nuevos-articulos-titulo"] .blog-card').count();
  const editorialLinks = await page.locator('[aria-labelledby="nuevos-articulos-titulo"] .blog-card a').count();
  const firstEditorialLink = await page.locator('[aria-labelledby="nuevos-articulos-titulo"] .blog-card a').first().getAttribute('href');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2);
  if (newCards < 5 || editorialLinks !== 5) throw new Error('blog.html: no aparecen las cinco publicaciones');
  if (firstEditorialLink !== 'desaprobar-no-es-excluir.html') throw new Error('blog.html: las publicaciones no están ordenadas de la más reciente a la más antigua');
  if (overflow) throw new Error('blog.html: desborde horizontal en celular');
  await context.close();
  await browser.close();
  console.log(JSON.stringify({ verified: results.length, articles: pages.length, editorialLinks }, null, 2));
})().catch(error => {
  console.error(error.stack || error.message);
  process.exit(1);
});
