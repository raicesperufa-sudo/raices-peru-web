const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' });
  const shotDir = 'D:\\LISSETH\\RAICES\\_tmp_validation_20261202';
  fs.mkdirSync(shotDir, { recursive: true });
  const checks = [];
  for (const viewport of [{name:'desktop',width:1366,height:900},{name:'mobile',width:390,height:844}]) {
    const page = await browser.newPage({ viewport });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });

    await page.goto('http://127.0.0.1:8765/palabras-divertidas-raices.html', { waitUntil: 'domcontentloaded' });
    await page.locator('#word-hear').click();
    await page.locator('.letter-tile').first().click();
    await page.screenshot({ path: `${shotDir}\\palabras-${viewport.name}.png`, fullPage: true });
    checks.push([viewport.name,'palabras',await page.locator('.letter-tile').count(),errors.splice(0)]);

    await page.goto('http://127.0.0.1:8765/cuaderno-cognitivo-raices.html', { waitUntil: 'domcontentloaded' });
    await page.locator('[data-task="0"]').click();
    await page.locator('#cog-options button').nth(1).click();
    await page.screenshot({ path: `${shotDir}\\cuaderno-${viewport.name}.png`, fullPage: true });
    checks.push([viewport.name,'cuaderno',await page.locator('.manual-card').count(),errors.splice(0)]);

    await page.goto('http://127.0.0.1:8765/cuentos-quenal.html', { waitUntil: 'domcontentloaded' });
    await page.locator('[data-story="0"]').click();
    checks.push([viewport.name,'cuentos',await page.locator('.story-button').count(),errors.splice(0)]);

    await page.goto('http://127.0.0.1:8765/mapas-quenal.html', { waitUntil: 'domcontentloaded' });
    checks.push([viewport.name,'atlas',await page.locator('.why-opening').count(),errors.splice(0)]);

    await page.goto('http://127.0.0.1:8765/laboratorio-operaciones.html', { waitUntil: 'domcontentloaded' });
    checks.push([viewport.name,'matematicas',await page.locator('[data-mode]').count(),errors.splice(0)]);
    await page.close();
  }
  await browser.close();
  const failures = checks.filter(row => row[3].length || row[2] === 0);
  console.log(JSON.stringify(checks, null, 2));
  if (failures.length) process.exit(1);
})();
