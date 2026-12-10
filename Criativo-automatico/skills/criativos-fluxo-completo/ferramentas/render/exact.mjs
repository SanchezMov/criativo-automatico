import { chromium } from 'playwright-core'; import { pathToFileURL } from 'url';
const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--allow-file-access-from-files']});
const p=await b.newPage(); await p.goto(pathToFileURL(process.argv[2]).href);
console.log(await p.evaluate(()=>{const im=document.querySelector('img');const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext('2d');x.drawImage(im,0,0);const d=x.getImageData(0,0,c.width,c.height).data;const m={};for(let i=0;i<d.length;i+=4){const r=d[i],g=d[i+1],bb=d[i+2];if(r>235&&g>235&&bb>235)continue;const k=[r,g,bb].join(',');m[k]=(m[k]||0)+1}
const hex=k=>'#'+k.split(',').map(n=>(+n).toString(16).padStart(2,'0')).join('').toUpperCase();
const red=Object.entries(m).filter(([k])=>{const [r,g,b]=k.split(',').map(Number);return r>140&&g<60&&b<60}).sort((a,b)=>b[1]-a[1])[0];
const org=Object.entries(m).filter(([k])=>{const [r,g,b]=k.split(',').map(Number);return r>220&&g>100&&g<150&&b<60}).sort((a,b)=>b[1]-a[1])[0];
return 'vermelho '+hex(red[0])+' ('+red[1]+') | laranja '+hex(org[0])+' ('+org[1]+')'}));
await b.close();
