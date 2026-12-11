// Карусель Instagram «Breakfasts of the world»: 5 слайдов 1080×1350, стиль «фото + цветные капсы + стрелки от руки»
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
`<div class="bg" style="background-image:url(${P}y25_bfcover.jpg)"></div>${G(.6,.65)}
${t(60,70,`${c(YEL,'breakfasts')}<br>of the world 🍳`,'',`font-size:66px`)}
${t(60,1080,`one country per page.<br>ink first, ${c(PINK,'colour later')}`,'',`font-size:46px`)}
${t(60,1215,`october 2025`,'d',`font-size:36px;color:${YEL}`)}
${arrow(720,1240,'M0 10 C 90 0, 180 -4, 280 6','M252 -12 L 282 6 L 250 24')}${wm(1300)}`,
`<div class="bg" style="background-image:url(${P}y25_bflv.jpg)"></div>${G(.6,.88)}
${t(60,70,`${c(PINK,'latvia')} first 🇱🇻`,'',`font-size:62px`)}
${t(60,1080,`sprats on rye,<br>semolina mousse,<br>${c(YEL,'curd snack')}`,'',`font-size:46px`)}${wm(1300)}`,
`<div class="bg" style="background-image:url(${P}y25_bfus_cat.jpg);background-position:50% 60%"></div>${G(.6,.55)}
${t(60,70,`usa, ${c(YEL,'19 october')}`,'',`font-size:60px`)}
${t(60,160,`14:00, in progress`,'',`font-size:42px`)}
${t(560,1150,`my ${c(PINK,'supervisor')}`,'',`font-size:50px`)}
${arrow(640,1010,'M40 120 C 20 80, 10 40, 30 0','M8 22 L 30 -2 L 50 24')}${wm(1300)}`,
`<div class="bg" style="background-image:url(${P}y25_bfus.jpg)"></div>${G(.6,.88)}
${t(60,70,`16:57. ${c(YEL,'done')} ✓`,'',`font-size:62px`)}
${t(60,1030,`pancakes, a waffle, a donut,<br>bacon, an egg<br>and a ${c(PINK,'mug of coffee')}`,'',`font-size:44px`)}${wm(1300)}`,
`<div class="bg" style="background-image:url(${P}y25_bfus_ink.jpg)"></div>${G(.7,.9)}
${t(60,70,`the ink pages became<br>a ${c(YEL,'free colouring book')}`,'',`font-size:54px`)}
${t(60,1110,`colour your own breakfast<br>${c(PINK,'pigeonpolly.com/world-breakfasts')}`,'d',`font-size:40px`)}${wm(1300)}`];
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1350}});const f=path.join(__dirname,'_t.html');
for(let i=0;i<S.length;i++){fs.writeFileSync(f,`<html><head><meta charset="utf-8"><style>${css}</style></head><body>${S[i]}</body></html>`);
await pg.goto('file://'+f,{waitUntil:'load'});await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(200);
await pg.screenshot({path:path.join(__dirname,`breakfasts-${i+1}.jpg`),type:'jpeg',quality:92});}
await b.close();fs.unlinkSync(f);})();
