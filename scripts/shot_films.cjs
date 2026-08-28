const puppeteer = require('puppeteer-core');
(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--disable-gpu', '--force-color-profile=srgb'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle0', timeout: 60000 });
  await page.evaluate(() => {
    const el = document.querySelector('.films-showcase');
    if (el) el.scrollIntoView({ block: 'center' });
  });
  await new Promise(r => setTimeout(r, 1800));
  const card = await page.$('.film-card');
  await card.screenshot({ path: '.workbuddy/screenshots/film-card.png' });
  const r = await card.boundingBox();
  await page.mouse.move(r.x + r.width / 2, r.y + r.height / 2);
  await new Promise(res => setTimeout(res, 1400));
  await card.screenshot({ path: '.workbuddy/screenshots/film-card-hover.png' });
  const fs = await page.$('.films-showcase');
  await fs.screenshot({ path: '.workbuddy/screenshots/films-section.png' });
  console.log('OK box=', JSON.stringify(r));
  await browser.close();
})().catch(e => { console.error('ERR', e); process.exit(1); });
