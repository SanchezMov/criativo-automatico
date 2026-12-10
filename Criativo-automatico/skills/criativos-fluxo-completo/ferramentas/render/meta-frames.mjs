// uso: node meta-frames.mjs <dir-material> <fps> <dur> [t0 t1 para amostras]
import { chromium } from 'playwright-core';
import { pathToFileURL } from 'url'; import path from 'path'; import fs from 'fs';
const [dir, fpsS, durS, ...samples] = process.argv.slice(2);
const fps=+fpsS, dur=+durS;
const out=path.join(dir,'frames'); fs.mkdirSync(out,{recursive:true});
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--allow-file-access-from-files'] });
const ctx = await browser.newContext({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
await page.goto(pathToFileURL(path.resolve(dir,'overlay.html')).href);
await page.evaluate(() => document.fonts.ready);
await new Promise(r=>setTimeout(r,500));
if(samples.length){ // amostras: gera PNG sobre fundo cinza p/ inspeção
  for(const s of samples){ await page.evaluate(t=>render(t), +s); await page.screenshot({path:path.join(dir,`prev_${s}.png`),omitBackground:true}); console.log('prev',s); }
} else {
  const n=Math.ceil(dur*fps); const t0=Date.now();
  for(let i=0;i<n;i++){ await page.evaluate(t=>render(t), i/fps); await page.screenshot({path:path.join(out,`f${String(i).padStart(4,'0')}.png`),omitBackground:true}); if(i%60===0)console.log(i,'/',n,(Date.now()-t0)+'ms'); }
}
await browser.close();
