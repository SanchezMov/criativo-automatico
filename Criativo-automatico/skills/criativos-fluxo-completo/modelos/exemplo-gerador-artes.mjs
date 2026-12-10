import fs from 'fs'; import path from 'path';
// ADAPTE ESTES CAMINHOS ao seu computador (exemplo usado nas artes de óticas, 1080x1440)
const ROOT='C:/CAMINHO/Criativos AI/Clientes/<Cliente>';
const DL='C:/Users/<usuario>/Downloads/Downloads IA';
const OFL='C:/CAMINHO/pasta-temporaria-com-fundos';
const FONTS='C:/CAMINHO/_ferramentas/fontes';
const css=`
@font-face{font-family:M;font-weight:500;src:url(fonts/Montserrat-Medium.ttf)}
@font-face{font-family:M;font-weight:600;src:url(fonts/Montserrat-SemiBold.ttf)}
@font-face{font-family:M;font-weight:700;src:url(fonts/Montserrat-Bold.ttf)}
@font-face{font-family:M;font-weight:800;src:url(fonts/Montserrat-ExtraBold.ttf)}
@font-face{font-family:M;font-weight:900;src:url(fonts/Montserrat-Black.ttf)}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1440px;position:relative;overflow:hidden;font-family:M,sans-serif;color:#0B2A66;background:#EAF3FF}
.bg{position:absolute;inset:0;width:1080px;height:1440px;object-fit:cover}
.veil{position:absolute;inset:0}
.logo{position:absolute;overflow:hidden;width:230px;height:143px}
.logo img{position:absolute;width:359px;left:-69px;top:-111px;mix-blend-mode:multiply;filter:brightness(1.07) contrast(1.2)}
.pill{position:absolute;background:#0B2A66;color:#fff;font-weight:800;font-size:34px;padding:14px 34px;border-radius:50px;white-space:nowrap;box-shadow:0 8px 22px rgba(11,42,102,.25)}
.sub{position:absolute;font-weight:700;font-size:36px;line-height:1.25;color:#0B2A66}
.blue{color:#1479F0}
.box{display:inline-block;background:linear-gradient(135deg,#1A8CFF,#0B5BD8);color:#fff;border-radius:18px;padding:6px 26px 8px;font-weight:900;box-shadow:0 10px 26px rgba(20,121,240,.35)}
.bonus{position:absolute;display:flex;align-items:center;gap:16px;background:#fff;border-radius:22px;padding:18px 26px;font-weight:700;font-size:28px;line-height:1.25;box-shadow:0 8px 24px rgba(11,42,102,.15);color:#0B2A66}
.bonus i{flex:none;width:46px;height:46px;border-radius:50%;background:#1479F0;display:flex;align-items:center;justify-content:center}
.bonus i svg{width:26px;height:26px}
.wa{position:absolute;display:flex;align-items:center;gap:16px;background:#fff;border:3px solid #25D366;border-radius:60px;padding:14px 34px 14px 16px;font-weight:800;font-size:30px;color:#0B2A66;box-shadow:0 8px 24px rgba(11,42,102,.18);white-space:nowrap}
.wa i{width:60px;height:60px;border-radius:50%;background:#25D366;display:flex;align-items:center;justify-content:center}
.wa i svg{width:36px;height:36px}
.note{position:absolute;font-size:22px;font-weight:600;color:#33507F}
.person{position:absolute;bottom:0;height:930px}
`;
const WA='<svg viewBox="0 0 24 24"><path fill="#fff" d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>';
const CK='<svg viewBox="0 0 24 24"><path fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7"/></svg>';
const waBtn=(x,y,w)=>`<div class="wa" style="left:${x}px;top:${y}px;${w?`width:${w}px;justify-content:center`:''}"><i>${WA}</i>Agende pelo WhatsApp</div>`;
const bonusBox=(x,y,w)=>`<div class="bonus" style="left:${x}px;top:${y}px;width:${w}px"><i>${CK}</i><span>Facilitamos o agendamento do seu <span class="blue">exame de vista grátis!</span></span></div>`;

let NOTE="*Consulte condições";
const PILL='left:50%;transform:translateX(-50%);font-size:50px;padding:18px 48px;';
function personArt({bg,flip,person,side,pill,sub,head,bonus,dy=0,bonusY=960,waY=1230,hz=1}){
  const tx = side==='r'?60:440, tw=side==='r'?520:600;
  const px = side==='r'?'right:-100px':'left:-70px';
  const veil = side==='r'
   ? 'linear-gradient(90deg,rgba(255,255,255,.88) 0%,rgba(255,255,255,.55) 50%,rgba(255,255,255,0) 78%)'
   : 'linear-gradient(270deg,rgba(255,255,255,.88) 0%,rgba(255,255,255,.55) 50%,rgba(255,255,255,0) 78%)';
  return `<!doctype html><html><head><meta charset=utf-8><style>${css}</style></head><body>
<img class="bg" src="${bg}" style="${flip?'transform:scaleX(-1)':''}"><div class="veil" style="background:${veil}"></div>
<img class="person" src="${person}" style="${px}">
<div class="logo" style="left:425px;top:24px"><img src="logo.png"></div>
<div class="pill" style="${PILL}top:186px">${pill}</div>
<div class="sub" style="left:${tx}px;top:330px;width:${tw}px">${sub}</div>
<div style="position:absolute;left:${tx/hz}px;top:${((sub?470:350)+dy-60)/hz}px;width:${tw/hz}px;zoom:${hz}">${head}</div>
${bonus?bonusBox(tx,bonusY,Math.min(tw,520)):''}
${waBtn(tx,waY,tw)}
<div class="note" style="left:${tx}px;width:${tw}px;text-align:center;top:${waY+100}px">${NOTE}</div>
</body></html>`;
}
function centerArt({bg,pill,sub,head,dy=0}){
  return `<!doctype html><html><head><meta charset=utf-8><style>${css}</style></head><body>
<img class="bg" src="${bg}">
<div class="logo" style="left:425px;top:24px"><img src="logo.png"></div>
<div class="pill" style="${PILL}top:186px">${pill}</div>
<div class="sub" style="left:90px;top:330px;width:900px;text-align:center">${sub}</div>
<div style="position:absolute;left:60px;top:${(sub?450:380)+dy-60}px;width:960px;text-align:center">${head}</div>
${bonusBox(110,1195,860)}
${waBtn(270,1300,540)}
<div class="note" style="left:0;width:1080px;text-align:center;top:1400px">${NOTE}</div>
</body></html>`;
}
const hExame=(sub)=>`<div style="width:520px;color:#0B2A66;font-weight:900;text-align:center"><div style="font-size:136px;line-height:.92;letter-spacing:-2px">EXAME</div><div style="font-size:105px;line-height:.95;letter-spacing:-1px">DE VISTA</div><div class="box" style="display:block;margin-top:20px;font-size:43px;line-height:1.1;white-space:nowrap;text-align:center">com oftalmologista!</div><div style="font-weight:700;font-size:36px;line-height:1.25;margin-top:56px">${sub}</div></div>`;
const hOferta=(tipo,preco)=>`<div style="font-weight:800;font-size:46px;color:#0B2A66">Óculos Completo</div><div class="box" style="margin-top:8px;font-size:58px;white-space:nowrap">${tipo}</div><div style="font-weight:600;font-size:34px;margin-top:20px">a partir de</div><div style="display:flex;align-items:baseline;gap:12px;font-weight:900;color:#1479F0;line-height:1"><span style="font-size:56px">10x</span><span style="font-size:90px;letter-spacing:-2px">R$${preco}</span></div>`;
const hArm=`<div style="font-weight:800;font-size:66px;line-height:1.05">Armações</div><div style="font-weight:600;font-size:42px;margin-top:10px">a partir de</div><div class="box" style="margin-top:8px;font-size:108px;line-height:1.05;letter-spacing:-2px">R$00,00</div>`;
const hArmC=`<div style="font-weight:800;font-size:68px">Armações a partir de</div><div class="box" style="margin-top:14px;font-size:150px;line-height:1.05;letter-spacing:-2px">R$00,00</div>`;
const hOfertaC=(tipo,preco)=>`<div style="font-weight:800;font-size:52px">Óculos Completo <span class="box" style="font-size:52px;padding:4px 22px 6px;vertical-align:middle">${tipo}</span></div><div style="font-weight:600;font-size:36px;margin-top:20px">a partir de</div><div style="display:flex;align-items:baseline;justify-content:center;gap:16px;font-weight:900;color:#1479F0;line-height:1;margin-top:4px"><span style="font-size:70px">10x</span><span style="font-size:150px;letter-spacing:-3px">R$${preco}</span></div>`;

const offers=[
 {dir:'Cidade - Exame oftalmologista',arts:[
  {kind:'p',bg:'bokeh-1',person:'op-oftalmologista',side:'r',pill:'Atenção, Cidade e região!',sub:'',head:hExame('Com dificuldades para enxergar? Vista cansada ou embaçada?'),dy:210},
  {kind:'p',bg:'bokeh-2',person:'op-paciente50',side:'r',pill:'Moradores de Cidade e região!',sub:'',head:hExame('Vista cansada ou embaçada?'),dy:210}]},
 {dir:'Cidade - Armações 00,00',arts:[
  {kind:'c',bg:'navy-5',pill:'Atenção, Cidade e região!',sub:'Renovar o visual nunca foi tão acessível!',head:hArmC,dy:150},
  {kind:'p',bg:'abs-7',person:'op-mulher28-armacao',side:'r',pill:'Cidade e região!',sub:'',head:hArm,bonus:1,dy:215}]},
 {dir:'Cidade - Multifocal 10x 00,00',arts:[
  {kind:'p',bg:'abs-8',person:'op-homem55-bracos',side:'r',pill:'Atenção, Cidade e região!',sub:'Dificuldades para enxergar de perto e de longe?',head:hOferta('Multifocal','00,00'),bonus:1,dy:110},
  {kind:'c',bg:'black-3',pill:'Moradores de Cidade e região!',sub:'',head:hOfertaC('Multifocal','00,00'),dy:110}]},
 {dir:'Cidade - Visão simples 10x 00,00',arts:[
  {kind:'p',bg:'abs-8',flip:1,person:'op-homem27-oculos',side:'r',pill:'Atenção, Cidade e região!',sub:'Dificuldades para enxergar de perto ou de longe?',head:hOferta('Visão Simples','00,00'),bonus:1,dy:110,vs:1},
  {kind:'p',bg:'abs-7',flip:1,person:'op-mulher30-aponta',side:'l',pill:'Moradores de Cidade e região!',sub:'',head:hOferta('Visão Simples','00,00'),bonus:1,dy:250,hz:1.18,bonusY:1110,waY:1280}]},
];
for(const o of offers){
  const m=path.join(ROOT,o.dir,'material'); fs.mkdirSync(path.join(m,'fonts'),{recursive:true});
  for(const f of fs.readdirSync(FONTS).filter(f=>f.startsWith('Montserrat'))) fs.copyFileSync(path.join(FONTS,f),path.join(m,'fonts',f));
  NOTE=o.dir.includes("Armações")?"*Na compra das lentes. Consulte condições":"*Consulte condições";
  o.arts.forEach((a,i)=>{
    fs.copyFileSync(`${OFL}/bg-${a.bg}.jpg`, path.join(m,`fundo-${a.bg}.jpg`));
    if(a.person) fs.copyFileSync(`${DL}/${a.person}.png`,path.join(m,`${a.person}.png`));
    const a2={...a,bg:`fundo-${a.bg}.jpg`,person:a.person&&`${a.person}.png`};
    fs.writeFileSync(path.join(m,`arte${i+1}.html`),(a.kind==='p'?personArt:centerArt)(a2));
  });
}
console.log('ok');
