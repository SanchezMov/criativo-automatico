// MODELO (artes premium escuro/dourado). ADAPTE os caminhos root/A/B para a sua pasta de cliente antes de rodar.
// gera os 4 HTMLs Cliente (1080x1440). uso: node villari-build.mjs
import fs from 'fs';
import path from 'path';
const root = 'C:/CAMINHO/Criativos AI/Clientes/Cliente/';
const A = root + 'Cidade - Oferta A/material/';
const B = root + 'Cidade - Oferta B/material/';

const wa = `<svg viewBox="0 0 24 24" width="62" height="62"><path fill="#fff" d="M12 2.2a9.8 9.8 0 0 0-8.4 14.8L2.3 21.8l4.9-1.3A9.8 9.8 0 1 0 12 2.2zm0 1.9a7.9 7.9 0 1 1-4.2 14.6l-.3-.2-2.9.8.8-2.8-.2-.3A7.9 7.9 0 0 1 12 4.1z"/><path fill="#fff" d="M17 14.3c-.3-.1-1.6-.8-1.9-.9s-.5-.1-.7.1-.8.9-.9 1.1-.3.2-.6.1c-1.6-.8-2.7-1.4-3.7-3.2-.3-.5.3-.5.8-1.5.1-.2 0-.4 0-.5l-.8-2c-.2-.5-.4-.5-.6-.5h-.5c-.2 0-.5.1-.7.4-.3.3-1 1-1 2.400s1 2.800 1.200 3 2 3 4.800 4.200c1.800.8 2.500.8 3.400.7.5-.1 1.600-.7 1.800-1.300s.2-1.200.2-1.300c-.1-.1-.3-.2-.6-.3z"/></svg>`;

const css = `
@font-face{font-family:M;font-weight:900;src:url(Montserrat-Black.ttf)}
@font-face{font-family:M;font-weight:800;src:url(Montserrat-ExtraBold.ttf)}
@font-face{font-family:M;font-weight:700;src:url(Montserrat-Bold.ttf)}
@font-face{font-family:M;font-weight:600;src:url(Montserrat-SemiBold.ttf)}
@font-face{font-family:M;font-weight:500;src:url(Montserrat-Medium.ttf)}
@font-face{font-family:M;font-weight:400;src:url(Montserrat-Regular.ttf)}
@font-face{font-family:P;font-weight:900;src:url(PlayfairDisplay-900.ttf)}
@font-face{font-family:P;font-weight:800;src:url(PlayfairDisplay-800.ttf)}
@font-face{font-family:P;font-weight:700;src:url(PlayfairDisplay-700.ttf)}
*{margin:0;padding:0;box-sizing:border-box}
:root{--navy:#050B26;--gold1:#F7DD8A;--gold2:#D4A63A;--gold3:#9C7220}
body{width:1080px;height:1440px;position:relative;overflow:hidden;font-family:M,sans-serif;color:#fff;background:var(--navy)}
.abs{position:absolute}
.bg{position:absolute;left:0;width:1080px;object-fit:cover}
.gt{background:linear-gradient(180deg,#FBE9A6 0%,#E3B94F 45%,#B98A2A 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.gbox{background:linear-gradient(135deg,#F7DD8A 0%,#DDB04A 50%,#B98A2A 100%);color:var(--navy)}
.h1{font-family:P,serif;font-weight:800;line-height:1.08}
.eyebrow{font-weight:700;letter-spacing:6px;font-size:30px;color:#F2D27A}
.wa{display:flex;align-items:center;gap:20px;border:3px solid #E3B94F;border-radius:22px;padding:12px 26px 12px 12px;background:rgba(5,11,38,.78)}
.wa .ic{width:84px;height:84px;border-radius:18px;background:linear-gradient(135deg,#F7DD8A,#B98A2A);display:flex;align-items:center;justify-content:center}
.wa .ic svg path{fill:#050B26}
.wa .t{font-weight:500;font-size:28px;line-height:1.18;color:#fff}
.wa .t b{font-weight:800;display:block;color:#F2D27A}
.lg{position:absolute;overflow:hidden}
.lg img{position:absolute;mix-blend-mode:lighten}
.cond{font-weight:500;font-size:24px;color:#D9D9E6}
`;
const lg = (w, extra = '') => `<div class="lg abs" style="width:${w}px;height:${Math.round(w*860/880)}px;${extra}"><img src="ref-obs.png" style="width:${Math.round(w*1254/880)}px;left:-${Math.round(w*190/880)}px;top:-${Math.round(w*140/880)}px"></div>`;
const waBtn = (style='') => `<div class="wa abs" style="${style}"><div class="ic">${wa}</div><div class="t">Garanta os seus<br>clicando em <b>WhatsApp</b></div></div>`;
const page = (body) => `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${body}</body></html>`;


const cond=(style)=>`<div class="abs cond" style="${style}">*consulte condições</div>`;

// ===== TAREFA 1 — ARTE 1 =====
const t1a1 = page(`
<img class="bg" src="fundo-A.jpg" style="top:-210px;height:1600px;-webkit-mask-image:linear-gradient(180deg,#000 52%,transparent 86%);mask-image:linear-gradient(180deg,#000 52%,transparent 86%)">
<div class="abs eyebrow" style="left:70px;top:660px">ATENÇÃO,</div>
<div class="abs h1 gt" style="left:70px;top:702px;font-size:76px;width:940px">Cidade<br>e região!</div>
<div class="abs" style="left:70px;top:884px;font-weight:500;font-size:36px">Precisando renovar os seus óculos?</div>
<div class="abs gbox" style="left:70px;top:955px;width:650px;height:272px;border-radius:30px;padding:24px 34px;box-shadow:0 18px 50px rgba(0,0,0,.45)">
  <div style="font-family:P;font-weight:900;font-size:50px;line-height:1.02">ÓCULOS COMPLETO</div>
  <div style="font-weight:800;font-size:34px;letter-spacing:3px;margin-top:4px">VISÃO SIMPLES</div>
  <div style="font-weight:600;font-size:28px;margin-top:8px">por apenas</div>
  <div style="display:flex;align-items:flex-end;font-weight:900;line-height:1;margin-top:-4px"><span style="font-size:40px;margin:0 8px 14px 0">10x</span><span style="font-size:44px;margin:0 6px 12px 0">R$</span><span style="font-size:112px;letter-spacing:-3px">19</span><span style="font-size:56px;margin:0 0 54px 2px">,90</span></div>
</div>
<div class="abs" style="left:70px;top:1248px;font-weight:700;font-size:28px;color:#F2D27A">+ Facilitamos o seu exame de vista</div>
${waBtn('left:70px;top:1298px;transform:scale(.82);transform-origin:left top')}
${cond('left:72px;top:1398px;font-size:21px')}
${lg(250,'right:50px;top:1185px')}
`);

// ===== TAREFA 1 — ARTE 2 (modelo) =====
const t1a2 = page(`
<img class="bg" src="fundo-B.jpg" style="top:0;height:1440px">
<div class="abs" style="left:0;top:0;width:1080px;text-align:center">
 <div class="eyebrow" style="margin-top:62px">ATENÇÃO,</div>
 <div class="h1 gt" style="font-size:66px;margin-top:6px">Cidade e região!</div>
 <div style="font-weight:500;font-size:34px;margin-top:14px">Precisando renovar os seus óculos?</div>
</div>
<div class="abs gbox" style="left:60px;top:290px;width:500px;height:880px;border-radius:60px;overflow:hidden">
  <div class="abs" style="inset:0;background:radial-gradient(circle at 50% 30%,rgba(255,255,255,.35),rgba(255,255,255,0) 60%)"></div>
  <img class="abs" src="modelo.png" style="left:-52px;top:70px;width:620px">
</div>
<div class="abs gbox" style="left:600px;top:300px;width:430px;height:250px;border-radius:36px;text-align:center;padding-top:34px;box-shadow:0 14px 40px rgba(0,0,0,.45)">
  <div style="font-family:P;font-weight:900;font-size:62px;line-height:1">ÓCULOS</div>
  <div style="font-family:P;font-weight:900;font-size:62px;line-height:1.05">COMPLETO</div>
  <div style="font-weight:800;font-size:32px;letter-spacing:4px;margin-top:8px">VISÃO SIMPLES</div>
</div>
<div class="abs" style="left:600px;top:588px;width:430px;text-align:center;font-weight:600;font-size:34px">por apenas</div>
<div class="abs gt" style="left:580px;top:628px;width:470px;display:flex;align-items:flex-end;justify-content:center;font-weight:900;line-height:1">
  <span style="font-size:44px;margin:0 8px 18px 0;-webkit-text-fill-color:#F2D27A">10x</span><span style="font-size:50px;margin:0 4px 16px 0">R$</span><span style="font-size:158px;letter-spacing:-6px">19</span><span style="font-size:64px;margin:0 0 84px 2px">,90</span>
</div>
<div class="abs" style="left:600px;top:850px;width:430px;height:190px;border:4px solid #E3B94F;border-radius:36px;text-align:center;padding-top:34px;background:rgba(5,11,38,.7)">
  <div style="font-weight:800;font-size:40px;line-height:1.15;color:#fff">+ Facilitamos<br>o seu exame<br><span class="gt">de vista</span></div>
</div>
${cond('left:600px;top:1060px;width:430px;text-align:center')}
${waBtn('left:60px;top:1240px;transform:scale(.9);transform-origin:left top')}
${lg(250,'right:70px;top:1190px')}
`);

// ===== TAREFA 2 — ARTE 1 (armações, óculos central) =====
const t2a1 = page(`
<img class="bg" src="fundo-A.jpg" style="top:-30px;height:1500px;-webkit-mask-image:linear-gradient(180deg,transparent 0%,#000 14%,#000 78%,transparent 98%);mask-image:linear-gradient(180deg,transparent 0%,#000 14%,#000 78%,transparent 98%)">
<div class="abs" style="left:0;top:0;width:1080px;text-align:center">
 <div class="eyebrow" style="margin-top:80px">ATENÇÃO,</div>
 <div class="h1 gt" style="font-size:80px;margin-top:8px">Cidade<br>e região!</div>
 <div style="font-weight:500;font-size:38px;margin-top:18px">Precisando renovar os seus óculos?</div>
</div>
<div class="abs" style="left:0;top:910px;width:1080px;text-align:center;font-weight:600;font-size:40px">Armações por apenas</div>
<div class="abs gt" style="left:0;top:950px;width:1080px;text-align:center;font-weight:900;line-height:1;display:flex;justify-content:center;align-items:flex-end"><span style="font-size:76px;margin:0 8px 36px 0">R$</span><span style="font-size:230px;letter-spacing:-8px">49</span><span style="font-size:96px;margin:0 0 118px 2px">,90</span></div>
<div class="abs gbox" style="left:190px;top:1168px;width:700px;height:70px;border-radius:40px;text-align:center;line-height:70px;font-weight:800;font-size:33px">+ Facilitamos o seu exame de vista</div>
${waBtn('left:70px;top:1285px;transform:scale(.82);transform-origin:left top')}
${cond('left:72px;top:1392px;font-size:21px')}
${lg(190,'right:90px;top:1245px')}
`);

// ===== TAREFA 2 — ARTE 2 (óculos central, tipografia) =====
const t2a2 = page(`
<img class="bg" src="fundo-B.jpg" style="top:0;height:1440px">
<div class="abs" style="left:0;top:0;width:1080px;text-align:center">
 <div class="eyebrow" style="margin-top:62px">ATENÇÃO,</div>
 <div class="h1 gt" style="font-size:72px;margin-top:6px">Cidade<br>e região!</div>
</div>
<div class="abs" style="left:0;top:300px;width:1080px;text-align:center;font-weight:500;font-size:36px">Precisando renovar os seus óculos?</div>
<div class="abs" style="left:0;top:384px;width:1080px;text-align:center;font-weight:600;font-size:34px;color:#F2D27A">Aproveite nossa oferta de</div>
<div class="abs h1 gt" style="left:0;top:430px;width:1080px;text-align:center;font-weight:900;font-size:150px;letter-spacing:2px">ARMAÇÕES</div>
<div class="abs" style="left:0;top:612px;width:1080px;text-align:center;font-weight:600;font-size:38px">por apenas</div>
<div class="abs gt" style="left:0;top:648px;width:1080px;text-align:center;font-weight:900;line-height:1;display:flex;justify-content:center;align-items:flex-end"><span style="font-size:66px;margin:0 8px 30px 0">R$</span><span style="font-size:200px;letter-spacing:-8px">49</span><span style="font-size:84px;margin:0 0 100px 2px">,90</span></div>
<img class="abs" src="oculos.png" style="left:260px;top:600px;width:560px;transform:rotate(-6deg);filter:drop-shadow(0 26px 30px rgba(0,0,0,.6))">
<div class="abs gbox" style="left:0;bottom:0;width:1080px;height:92px;text-align:center;line-height:92px;font-weight:800;font-size:38px">+ Facilitamos o seu exame de vista</div>
${waBtn('left:60px;top:1160px;transform:scale(.9);transform-origin:left top')}
${cond('left:64px;top:1284px;font-size:21px')}
${lg(190,'right:70px;top:1150px')}
`);

const W=(d,f,h)=>fs.writeFileSync(d+f,h);
W(A,'arte1.html',t1a1);W(A,'arte2.html',t1a2);W(B,'arte1.html',t2a1);W(B,'arte2.html',t2a2);
console.log('ok');
