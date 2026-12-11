// Карусель Instagram «Painting outside scared me»: 5 слайдов 1080×1350, стиль «фото + цветные капсы + стрелки от руки»
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const P='file:///home/user/website/artbooks/persimmon/prep/', D='file://'+__dirname+'/';
const PINK='#F9B4D0', YEL='#F6E27A', W='#FFFFFF';
const css=`@font-face{font-family:D;src:url(${D}delius.ttf)}*{margin:0;box-sizing:border-box}
body{width:1080px;height:1350px;overflow:hidden;position:relative;background:#222;font-family:D;color:#fff}
.bg{position:absolute;inset:0;background-size:cover;background-position:center}
.t{position:absolute;font-size:52px;line-height:1.22;letter-spacing:.04em;text-shadow:0 2px 10px rgba(0,0,0,.45)}
.d{font-size:44px;line-height:1.15}.wm{position:absolute;left:0;right:0;text-align:center;font-size:22px;letter-spacing:.12em;opacity:.6}
svg{position:absolute;overflow:visible;filter:drop-shadow(0 2px 6px rgba(0,0,0,.4))}svg path{fill:none;stroke:#fff;stroke-width:5;stroke-linecap:round;stroke-linejoin:round}`;
const t=(x,y,html,cls='',st='')=>`<div class="t ${cls}" style="left:${x}px;top:${y}px;${st}">${html}</div>`;
const c=(col,s)=>`<span style="color:${col}">${s}</span>`;
const wm=y=>`<div class="wm" style="top:${y}px">pigeonpolly.com</div>`;
// стрелка от руки: путь + наконечник
const arrow=(x,y,d,head)=>`<svg style="left:${x}px;top:${y}px" width="10" height="10"><path d="${d}"/><path d="${head}"/></svg>`;
const G=(a,b)=>`<div class="bg" style="background:linear-gradient(rgba(0,0,0,${a}),transparent 33%,transparent 66%,rgba(0,0,0,${b}))"></div>`;
const S=[
// 1 селфи у пруда
`<div class="bg" style="background-image:url(${P}y23_pondselfie.jpg)"></div>${G(.55,.55)}
${t(60,70,`it took me ${c(PINK,'hours')}<br>to talk myself into<br>painting outside`,'',`font-size:58px`)}
${t(60,1150,`17 may 2023`,'d',`color:${YEL}`)}
${arrow(720,1180,'M0 10 C 90 0, 180 -4, 280 6','M252 -12 L 282 6 L 250 24')}${wm(1290)}`,
// 2 этюдник
`<div class="bg" style="background-image:url(${P}y23_pond.jpg)"></div>${G(.6,.65)}
${t(60,70,`it felt like saying out loud<br>${c(YEL,'“i’m an artist”')}<br>and i had a problem with that`,'',`font-size:48px`)}
${t(60,1060,`too shy, “too old”,<br>sure someone would say<br>i’m ${c(PINK,'wasting my time')}`,'d',`font-size:40px`)}${wm(1290)}`,
// 3 кирпичный дом
`<div class="bg" style="background-image:url(${P}y24_brick.jpg);background-position:52% 50%"></div>${G(.55,.6)}
${t(60,70,`${c(PINK,'1 april 2024.')}<br>not a joke`,'',`font-size:60px`)}
${t(60,1030,`the sketchbook leaves the house.<br>scary for a minute,<br>${c(YEL,'then you can’t stop')}`,'',`font-size:44px`)}
${arrow(780,330,'M0 0 C 40 40, 60 90, 40 150','M18 128 L 40 152 L 64 132')}${wm(1290)}`,
// 4 пленэр 2026
`<div class="bg" style="background-image:url(${P}plein_2.jpg)"></div>${G(.55,.35)}
${t(60,70,`riga, ${c(YEL,'9 august 2026')}`,'',`font-size:54px`)}
${t(60,160,`ink on the spot,<br>then colour. ${c(PINK,'fast')}`,'',`font-size:46px`)}${wm(1290)}`,
// 5 под мостом → сайт
`<div class="bg" style="background-image:url(${P}plein_4.jpg);background-position:50% 60%"></div>${G(.6,.7)}
${t(60,70,`then once more<br>${c(PINK,'under the bridge')},<br>for the record`,'',`font-size:54px`)}
${t(60,1110,`more of my sketchbook<br>${c(YEL,'pigeonpolly.com/sketchbook')}`,'d',`font-size:40px`)}${wm(1290)}`];
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1350}});const f=path.join(__dirname,'_t.html');
for(let i=0;i<S.length;i++){fs.writeFileSync(f,`<html><head><meta charset="utf-8"><style>${css}</style></head><body>${S[i]}</body></html>`);
await pg.goto('file://'+f,{waitUntil:'load'});await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(200);
await pg.screenshot({path:path.join(__dirname,`outside-${i+1}.jpg`),type:'jpeg',quality:92});}
await b.close();fs.unlinkSync(f);})();
