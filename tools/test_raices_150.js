const { chromium } = require('playwright');

const base = process.env.RAICES_TEST_BASE || 'http://127.0.0.1:8765';

async function collectTab(page, name) {
  await page.click(`[data-tab="${name}"]`);
  const total = Number((await page.locator('#activity-pager span').textContent()).match(/·\s*(\d+)/)[1]);
  const pages = Number((await page.locator('#activity-pager span').textContent()).match(/de\s*(\d+)/)[1]);
  let shown = 0, free = 0, plus = 0;
  for (let p = 1; p <= pages; p++) {
    shown += await page.locator('.activity-card').count();
    free += await page.locator('.activity-card.is-free').count();
    plus += await page.locator('.activity-card.is-plus').count();
    if (p < pages) await page.click('[data-page="next"]');
  }
  if (shown !== total) throw new Error(`${name}: ${shown} tarjetas visibles, se esperaban ${total}`);
  return { total, free, plus, pages };
}

(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe' });
  const context = await browser.newContext({ serviceWorkers: 'block' });
  await context.addInitScript(() => {
    Object.defineProperty(window, 'RaicesAccess', { value: { require: () => false }, configurable: false });
  });
  const page = await context.newPage();
  await page.goto(`${base}/retos-atencion-raices.html`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.activity-card');
  const attention = await collectTab(page, 'atencion');
  const concentration = await collectTab(page, 'concentracion');
  const drawing = await collectTab(page, 'dibujo');
  if (attention.total !== 35 || concentration.total !== 55 || drawing.total !== 60) throw new Error('Conteos de catálogo incorrectos');
  if (attention.free + concentration.free + drawing.free !== 10) throw new Error('La colección no tiene exactamente 10 actividades libres');
  if (attention.plus + concentration.plus + drawing.plus !== 140) throw new Error('La colección no tiene exactamente 140 actividades Plus');

  await page.click('[data-tab="atencion"]');
  await page.click('.activity-card.is-free button');
  if (!await page.locator('#activity-dialog').evaluate(el => el.open)) throw new Error('Una actividad libre no abrió');
  await page.click('#activity-close');
  await page.click('.activity-card.is-plus button');
  if (await page.locator('#activity-dialog').evaluate(el => el.open)) throw new Error('Una actividad Plus abrió sin acceso');

  await page.click('[data-tab="dibujo"]');
  await page.click('.activity-card.is-free button');
  await page.waitForSelector('#activity-stage canvas');
  const canvas = page.locator('#activity-stage canvas');
  const box = await canvas.boundingBox();
  await page.mouse.move(box.x + 40, box.y + 60);
  await page.mouse.down();
  await page.mouse.move(box.x + 150, box.y + 130, { steps: 12 });
  await page.mouse.up();
  await page.click('#activity-close');

  await page.click('[data-tab="manuales"]');
  if (await page.locator('#manual-grid article').count() !== 3) throw new Error('No aparecen los tres manuales');
  for (const href of await page.locator('#manual-grid a').evaluateAll(nodes => nodes.map(n => n.getAttribute('href')))) {
    const response = await page.request.get(`${base}/${href}`);
    if (!response.ok()) throw new Error(`Descarga no disponible: ${href}`);
  }

  const mobile = await context.newPage();
  await mobile.setViewportSize({ width: 390, height: 844 });
  await mobile.goto(`${base}/retos-atencion-raices.html`, { waitUntil: 'domcontentloaded' });
  await mobile.waitForSelector('.activity-card');
  const overflow = await mobile.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  if (overflow) throw new Error('La vista móvil tiene desbordamiento horizontal');

  console.log(JSON.stringify({ attention, concentration, drawing, free: 10, plus: 140, manuals: 3, mobileOverflow: false }, null, 2));
  await browser.close();
})().catch(error => { console.error(error); process.exit(1); });
