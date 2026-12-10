import { chromium } from 'playwright-core'; import { pathToFileURL } from 'url'; import fs from 'fs'; import path from 'path';
const [inp,out,reg]=process.argv.slice(2);
const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--allow-file-access-from-files']});
const p=await b.newPage();await p.addInitScript(r=>{window.__region=r},reg?JSON.parse(reg):null); await p.goto(pathToFileURL(path.resolve(inp)).href);
const data=await p.evaluate(()=>{const im=document.querySelector('img');const W=im.naturalWidth,H=im.naturalHeight;const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(im,0,0);const id=x.getImageData(0,0,W,H);const d=id.data;
const bg=i=>{const r=d[i],g=d[i+1],bb=d[i+2];const mx=Math.max(r,g,bb),mn=Math.min(r,g,bb);return mx-mn<14&&mn>170};
const seen=new Uint8Array(W*H);const st=[];for(let x0=0;x0<W;x0++){st.push(x0);st.push((H-1)*W+x0)}for(let y=0;y<H;y++){st.push(y*W);st.push(y*W+W-1)}
while(st.length){const q=st.pop();if(seen[q])continue;if(!bg(q*4))continue;seen[q]=1;const xx=q%W,yy=(q/W)|0;if(xx>0)st.push(q-1);if(xx<W-1)st.push(q+1);if(yy>0)st.push(q-W);if(yy<H-1)st.push(q+W)}
const R=window.__region;if(R){for(let yy=(H*R.y)|0;yy<H;yy++)for(let xx=(W*R.x)|0;xx<W;xx++){const i=(yy*W+xx)*4;const mx=Math.max(d[i],d[i+1],d[i+2]),mn=Math.min(d[i],d[i+1],d[i+2]);if(mx-mn<14&&mn>170)d[i+3]=0}}
// dilate 1px for edge halo
let cnt=0;for(let q=0;q<W*H;q++){if(seen[q]){d[q*4+3]=0;cnt++}}
// soften: pixels adjacent to removed and light-ish -> semi
for(let y=1;y<H-1;y++)for(let xx=1;xx<W-1;xx++){const q=y*W+xx;if(seen[q])continue;if(seen[q-1]||seen[q+1]||seen[q-W]||seen[q+W]){const i=q*4;const mn=Math.min(d[i],d[i+1],d[i+2]);if(mn>150)d[i+3]=120}}
x.putImageData(id,0,0);return {url:c.toDataURL('image/png'),pct:Math.round(100*cnt/(W*H))}});
fs.writeFileSync(path.resolve(out),Buffer.from(data.url.split(',')[1],'base64'));console.log('removed%',data.pct);await b.close();
