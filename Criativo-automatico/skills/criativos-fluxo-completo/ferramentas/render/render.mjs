// uso: node render.mjs <largura> <altura> <html1> <png1> [<html2> <png2> ...]
// Requer: npm install (playwright-core) e o Google Chrome instalado (ou defina CHROME_PATH).
import { chromium } from 'playwright-core';
import { pathToFileURL } from 'url';
import path from 'path';
import fs from 'fs';
const candidatos = [process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  (process.env.LOCALAPPDATA || '') + '/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome'].filter(Boolean);
const executablePath = candidatos.find(p => fs.existsSync(p));
if (!executablePath) { console.error('Chrome não encontrado. Instale o Google Chrome ou defina CHROME_PATH.'); process.exit(1); }
const [w, h, ...pairs] = process.argv.slice(2);
const t0 = Date.now();
const browser = await chromium.launch({ executablePath, args: ['--allow-file-access-from-files'] });
const ctx = await browser.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 });
for (let i = 0; i < pairs.length; i += 2) {
  const page = await ctx.newPage();
  await page.goto(pathToFileURL(path.resolve(pairs[i])).href, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.resolve(pairs[i + 1]), clip: { x: 0, y: 0, width: +w, height: +h } });
  await page.close();
  console.log('ok', pairs[i + 1], (Date.now() - t0) + 'ms');
}
await browser.close();
console.log('total', Date.now() - t0, 'ms');
