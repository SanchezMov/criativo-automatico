import { chromium } from 'playwright-core'; import { pathToFileURL } from 'url';
const f=process.argv[2]; const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--allow-file-access-from-files']});
const p=await b.newPage(); await p.goto(pathToFileURL(f).href);
const r=await p.evaluate(()=>{const im=document.querySelector('img');const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext('2d');x.drawImage(im,0,0);const g=(a,b)=>Array.from(x.getImageData(a,b,1,1).data);let t=0,n=0;const d=x.getImageData(0,0,c.width,c.height).data;for(let i=3;i<d.length;i+=4){n++;if(d[i]<250)t++}return {w:c.width,h:c.height,tl:g(5,5),tr:g(c.width-6,5),mid:g(c.width/2|0,c.height/2|0),transparentPct:Math.round(100*t/n)}});
console.log(JSON.stringify(r)); await b.close();
