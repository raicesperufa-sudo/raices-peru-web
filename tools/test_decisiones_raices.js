const { chromium } = require('playwright');

const base = process.env.RAICES_TEST_BASE || 'http://127.0.0.1:8765';

async function openChecked(browser, viewport) {
  const context = await browser.newContext({ viewport, serviceWorkers: 'block' });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(`page: ${error.message}`));
  page.on('console', message => { if (message.type() === 'error' && !message.text().includes('Failed to load resource')) errors.push(`console: ${message.text()}`); });
  page.on('response', response => { if (response.status() >= 400 && !response.url().endsWith('/favicon.ico')) errors.push(`${response.status()}: ${response.url()}`); });
  const response = await page.goto(`${base}/decisiones-raices.html`, { waitUntil: 'domcontentloaded' });
  if (!response || !response.ok()) throw new Error(`La aventura no cargó: ${response && response.status()}`);
  await page.waitForSelector('[data-start]');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2);
  if (overflow) throw new Error(`Desborde horizontal a ${viewport.width}px`);
  const visible = await page.locator('body').innerText();
  if (visible.includes('El amigo que necesita más tiempo')) throw new Error('Se expuso una historia en borrador');
  if (/respuesta correcta|respuesta incorrecta|calificaci[oó]n:/i.test(visible)) throw new Error('La interfaz convirtió el dilema en calificación');
  if (errors.length) throw new Error(errors.join(' | '));
  return { context, page, errors };
}

(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe' });
  const desktop = await openChecked(browser, { width: 1365, height: 900 });
  const page = desktop.page;
  await page.locator('[data-start]').first().click();
  await page.waitForSelector('.step-panel[data-step="0"]:not([hidden])');
  await page.locator('[data-next]').first().click();
  await page.locator('[data-need="juego"]').click();
  await page.locator('.step-panel[data-step="1"] [data-next]').click();
  await page.locator('[data-choice="turnos"]').click();
  await page.locator('[data-choice="espacios"]').click();
  await page.locator('[data-other-toggle]').click();
  await page.locator('#other-text').fill('Crear una zona móvil que cambie según lo que el grupo necesite.');
  await page.locator('.step-panel[data-step="2"] [data-next]').click();
  await page.locator('#reflection-grid button').first().click();
  await page.locator('#reflection-text').fill('Las necesidades pueden convivir si el espacio se organiza.');
  await page.locator('.step-panel[data-step="3"] [data-next]').click();
  const summaryRows = await page.locator('#choice-summary p').count();
  if (summaryRows !== 3) throw new Error(`Resumen incompleto: ${summaryRows} posibilidades`);
  await page.locator('#explain-text').fill('Combiné ideas para que más personas puedan participar.');
  await page.locator('.step-panel[data-step="4"] [data-next]').click();
  await page.locator('#journal-text').fill('Recordar preguntar antes de decidir.');
  await page.locator('[data-save-journal]').click();
  if (await page.locator('#journal-list li').count() !== 1) throw new Error('La bitácora local no guardó la idea');
  await page.locator('[data-finish]').click();
  if (!await page.locator('#completion').isVisible()) throw new Error('No apareció el cierre natural');
  const session = await page.evaluate(() => JSON.parse(sessionStorage.getItem('raices-demo-evidence-v1') || 'null'));
  if (!session || session.activity.id !== 'RA-AV-001' || session.status !== 'CREATING') throw new Error('No se registró el cierre pedagógico esperado');
  if (!session.events.some(event => event.type === 'decision')) throw new Error('No se registraron decisiones contextuales');
  if (desktop.errors.length) throw new Error(desktop.errors.join(' | '));
  await desktop.context.close();

  const mobile = await openChecked(browser, { width: 390, height: 844 });
  await mobile.context.close();

  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
  const adventure = await context.newPage();
  await adventure.goto(`${base}/aventuras-quenal.html`, { waitUntil: 'domcontentloaded' });
  if (await adventure.locator('a[href="decisiones-raices.html"]').count() !== 1) throw new Error('Falta la entrada desde Aventuras con Queñal');
  const adventureOverflow = await adventure.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2);
  if (adventureOverflow) throw new Error('Aventuras con Queñal desborda en celular');
  await context.close();
  await browser.close();
  console.log(JSON.stringify({ viewports: 2, combinedChoices: summaryRows, evidenceEvents: session.events.length, integrationLink: true }, null, 2));
})().catch(error => { console.error(error.stack || error.message); process.exit(1); });
