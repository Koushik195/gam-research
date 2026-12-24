// Check a results-update page: screenshots each page, prints an A4 PDF (page count), and scans the text for
// NaN / undefined / Infinity / raw {{tokens}}. Usage: node tools/snap-update.js TCS <outDir> [Q2FY27]
const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');
(async () => {
  const [sym = 'TCS', out = '.', q = ''] = process.argv.slice(2);
  fs.mkdirSync(out, { recursive: true });
  const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 1100, height: 1000 });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => m.type() === 'error' && errors.push(m.text()));
  await page.goto(`http://localhost:5180/static/update.html?s=${sym}${q ? `&q=${q}` : ''}`, { waitUntil: 'networkidle0', timeout: 120000 });
  await page.waitForSelector('.page', { timeout: 120000 });
  const n = (await page.$$('.page')).length;
  for (let i = 0; i < n; i++) await (await page.$$('.page'))[i].screenshot({ path: path.join(out, `update-p${i + 1}.png`) });
  const txt = await page.$eval('#app', e => e.innerText);
  const bad = txt.match(/.{0,40}(NaN|undefined|Infinity|\{\{).{0,30}/g) || [];
  const pdf = path.join(out, `${sym}-update.pdf`);
  await page.pdf({ path: pdf, format: 'A4', printBackground: true, margin: { top: '10mm', bottom: '10mm', left: '10mm', right: '10mm' } });
  const pages = (fs.readFileSync(pdf, 'latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  console.log(`screen pages: ${n}; printed A4 pages: ${pages}; bad tokens: ${bad.length ? bad.join(' | ') : 'none'}`);
  console.log('errors:', errors.length ? errors : 'none');
  await browser.close();
})();
