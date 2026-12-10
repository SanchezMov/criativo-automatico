// gera overlay.html (camadas do vídeo anúncio) a partir de words.json
import fs from 'fs'; import path from 'path';
const dir = process.argv[2];
let raw = JSON.parse(fs.readFileSync(path.join(dir,'words.json'),'utf8'));
// limpeza: corrige "Rechão", junta "R$"+"29,90"
const w=[];
for(let i=0;i<raw.length;i++){
  let t=raw[i].t, s=raw[i].s, e=raw[i].e;
  if(/Rech/i.test(t)) t='região!';
  if(t==='R$' && raw[i+1]){ t='R$'+raw[i+1].t; e=raw[i+1].e; i++; }
  w.push({t,s,e});
}
// tempos monotônicos com mínimo de 0.12 s
for(let i=0;i<w.length;i++){ if(i>0 && w[i].s < w[i-1].s+0.12) w[i].s = w[i-1].s+0.12; }
for(let i=0;i<w.length;i++){ w[i].e = i<w.length-1 ? Math.max(w[i+1].s, w[i].s+0.12) : w[i].e+0.2; }
const chunks=[]; let cur=[];
const L=t=>t.replace(/[.,!?]/g,'').length; for(const x of w){ if(cur.length && cur.reduce((a,b)=>a+L(b.t),0)+L(x.t)>16){ chunks.push(cur); cur=[]; } cur.push(x); const punct=/[.!?,]$/.test(x.t); if(punct || cur.length>=3){ if(!punct && x.t.replace(/[.,!?]/g,'').length<=3 && cur.length>1){ cur.pop(); chunks.push(cur); cur=[x]; } else { chunks.push(cur); cur=[]; } } }
if(cur.length) chunks.push(cur);
const clean=t=>t.replace(/[.,!?]+$/,'').toUpperCase();
const data=chunks.map(c=>({a:c[0].s,b:c[c.length-1].e+0.1,w:c.map(x=>({t:clean(x.t),s:x.s,e:x.e}))}));
fs.writeFileSync(path.join(dir,'chunks.json'),JSON.stringify(data));
const html=`<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:M;font-weight:900;src:url(Montserrat-Black.ttf)}
@font-face{font-family:M;font-weight:800;src:url(Montserrat-ExtraBold.ttf)}
@font-face{font-family:M;font-weight:700;src:url(Montserrat-Bold.ttf)}
@font-face{font-family:M;font-weight:500;src:url(Montserrat-Medium.ttf)}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;background:transparent;overflow:hidden;font-family:M,sans-serif}
.abs{position:absolute}
#top{left:0;top:0;width:1080px;height:104px;background:#1E2A6B;border-bottom:8px solid #E8197A;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:40px;letter-spacing:5px}
#top b{color:#fff;background:#E8197A;padding:6px 16px;margin:0 14px;font-weight:900;letter-spacing:4px}
#lt{left:190px;top:1566px;width:700px;height:136px;background:#1E2A6B;border-bottom:8px solid #E8197A;border-radius:18px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;opacity:0}#lt b{font-weight:900;font-size:50px;letter-spacing:3px;line-height:1.1}#lt i{font-style:normal;font-weight:700;font-size:30px;letter-spacing:3px;color:#fff;opacity:.9}
#cap{left:60px;width:960px;top:1290px;height:240px;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:12px 14px;text-align:center}
.w{font-weight:900;font-size:72px;line-height:1;color:#fff;padding:10px 20px;border-radius:14px;text-shadow:0 4px 14px rgba(0,0,0,.65);letter-spacing:1px}
.w.on{background:#E8197A;text-shadow:none}
#dim{left:0;top:0;width:1080px;height:1920px;background:rgba(18,24,66,.62)}
#price{left:0;width:1080px;top:690px;text-align:center;color:#fff}
#price div{opacity:0}
.p1{font-weight:800;font-size:66px;letter-spacing:3px}
.p2{font-weight:500;font-size:48px;margin-top:6px}
.p3{font-weight:900;font-size:230px;line-height:1.02;letter-spacing:-4px}
.p3 small{font-size:84px;letter-spacing:0;margin-right:10px}
.p4{font-weight:800;font-size:44px;letter-spacing:4px;margin-top:6px;color:#fff}
.p4 span{background:#E8197A;padding:6px 20px;border-radius:10px}
#end{left:0;top:0;width:1080px;height:1920px;background:#fff;opacity:0}
#logo{left:220px;top:130px;width:640px}
#wm{left:0;width:1080px;top:520px;text-align:center;font-weight:900;font-size:78px;color:#1E2A6B;letter-spacing:2px}
#e1{left:0;width:1080px;top:690px;text-align:center;font-weight:900;font-size:104px;color:#1E2A6B;line-height:1}
#e2{left:0;width:1080px;top:830px;text-align:center;font-weight:500;font-size:52px;color:#1E2A6B}
#e3{left:0;width:1080px;top:900px;text-align:center;font-weight:900;font-size:210px;color:#E8197A;line-height:1.02;letter-spacing:-4px}
#e3 small{font-size:80px;letter-spacing:0;margin-right:8px}
#e4{left:0;width:1080px;top:1150px;text-align:center;font-weight:800;font-size:46px;color:#1E2A6B;letter-spacing:3px}
#btn{left:210px;top:1300px;width:660px;height:150px;border-radius:75px;background:#E8197A;color:#fff;font-weight:900;font-size:60px;display:flex;align-items:center;justify-content:center;box-shadow:0 14px 34px rgba(232,25,122,.35)}
#fine{left:0;width:1080px;top:1700px;text-align:center;font-weight:500;font-size:32px;color:#5a6075}
</style></head><body>
<div id="dim" class="abs" style="opacity:0"></div>
<div id="top" class="abs">ATENÇÃO,<b>CAMPINAS</b>E REGIÃO!</div>
<div id="lt" class="abs"><b>ÓTICAS META</b><i>CAMPINAS E REGIÃO</i></div>
<div id="cap" class="abs"></div>
<div id="price" class="abs"><div class="p1">EXAME DE VISTA</div><div class="p2">por apenas</div><div class="p3"><small>R$</small>29,90</div><div class="p4"><span>CAMPINAS E REGIÃO</span></div></div>
<div id="end" class="abs"></div>
<img id="logo" class="abs" src="logo-meta.png" style="opacity:0">

<div id="e1" class="abs" style="opacity:0">EXAME DE VISTA</div>
<div id="e2" class="abs" style="opacity:0">por apenas</div>
<div id="e3" class="abs" style="opacity:0"><small>R$</small>29,90</div>
<div id="e4" class="abs" style="opacity:0">CAMPINAS E REGIÃO</div>
<div id="btn" class="abs" style="opacity:0"><span id="btxt"></span></div>
<div id="fine" class="abs" style="opacity:0">*Consulte condições</div>
<script>
const CH=${JSON.stringify(data)};
const END=20.5, PS=12.3, PE=14.4;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const eo=x=>1-Math.pow(1-cl(x),3);
const $=id=>document.getElementById(id);
function show(el,o,y){el.style.opacity=o;el.style.transform='translateY('+y+'px)'}
function render(t){
  // faixa topo
  $('top').style.transform='translateY('+(-120*(1-eo(t/0.45)))+'px)';
  $('top').style.opacity = t<END? 1 : 0;
  { const lo=Math.min(eo((t-6.5)/0.35),1-eo((t-7.95)/0.15)); show($('lt'),lo,30*(1-eo((t-6.5)/0.35))); }
  // legenda
  const cap=$('cap'); let c=null; for(const k of CH){ if(t>=k.a && t<k.b){c=k;break} }
  if(c && t<END-0.05 && !(t>=PS+0.05 && t<PE-0.25)){
    let h=''; for(const x of c.w){ h+='<span class="w'+(t>=x.s&&t<x.e?' on':'')+'">'+x.t+'</span>'}
    if(cap.dataset.h!==h){cap.innerHTML=h;cap.dataset.h=h}
    cap.style.opacity=1;
  } else cap.style.opacity=0;
  // preço
  const dim=$('dim'); dim.style.opacity = 0.9*Math.min(eo((t-PS)/0.35), 1-eo((t-(PE-0.3))/0.35)) ;
  const ps=[...$('price').children];
  ps.forEach((el,i)=>{const a=PS+0.15+i*0.18; const o=Math.min(eo((t-a)/0.4),1-eo((t-(PE-0.3))/0.3)); show(el,o,40*(1-eo((t-a)/0.4)))});
  // tela final
  const E=$('end'); E.style.opacity=eo((t-END)/0.35);
  const items=[['logo',0.15],['e1',0.45],['e2',0.6],['e3',0.75],['e4',0.95],['btn',1.2],['fine',1.4]];
  items.forEach(([id,d])=>{const o=eo((t-END-d)/0.4); const el=$(id); el.style.opacity=o; el.style.transform='translateY('+(36*(1-o))+'px)'});
  // digitação do botão
  const full='Saiba mais'; const TS=END+1.9; const n=Math.floor(cl((t-TS)/0.9)*full.length);
  const cur = (t>=TS && Math.floor(t*2)%2===0) ? '|' : '';
  $('btxt').textContent = t>=TS ? full.slice(0,n)+cur : '';
}
window.render=render; render(0);
</script></body></html>`;
fs.writeFileSync(path.join(dir,'overlay.html'),html);
console.log('chunks',data.length, JSON.stringify(data.map(c=>c.w.map(x=>x.t).join(' '))));
