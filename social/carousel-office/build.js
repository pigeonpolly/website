// Карусель Instagram «I still work in an office»: 5 слайдов 1080×1350, стиль «фото + цветные капсы + стрелки от руки»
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
// 1 уставшее селфи
`<div class="bg" style="background-image:url(${P}selfie_tired.jpg);background-position:50% 35%"></div>${G(.55,.6)}
${t(60,70,`i still work<br>in an ${c(PINK,'office')}`,'',`font-size:66px`)}
${t(60,1120,`so when do i ${c(YEL,'actually draw?')}`,'d',`font-size:44px`)}
${arrow(720,1215,'M0 10 C 90 0, 180 -4, 280 6','M252 -12 L 282 6 L 250 24')}${wm(1290)}`,
// 2 автобус
`<div class="bg" style="background-image:url(${P}bus_ink.jpg);background-position:50% 50%"></div>${G(.8,.85)}
${t(60,70,`on the way ${c(YEL,'to work')}`,'',`font-size:60px`)}
${t(60,1090,`30 march 2026, the bus.<br>a pole, a pen,<br>${c(PINK,'a lot of wires')}`,'d',`font-size:42px`)}${wm(1290)}`,
// 3 стол с котом
`<div class="bg" style="background-image:url(${P}y26_desk.jpg);background-position:50% 50%"></div>${G(.6,.6)}
${t(60,70,`${c(PINK,'between work calls')}`,'',`font-size:60px`)}
${t(60,160,`a laptop, a paint box,<br>a ginger cat`,'',`font-size:46px`)}
${t(640,1180,`may 2026`,'d',`right:60px;left:auto;text-align:right;color:${YEL}`)}${wm(1290)}`,
// 4 вечер
`<div class="bg" style="background-image:url(${P}y25_desk.jpg)"></div>${G(.55,.65)}
${t(60,70,`${c(YEL,'in the evenings')}`,'',`font-size:60px`)}
${t(60,1030,`friends on the laptop,<br>the cat in the window,<br>${c(PINK,'fairy lights on')}`,'',`font-size:44px`)}
${t(60,1210,`6 september 2025`,'d',`font-size:36px;color:${YEL}`)}${wm(1290)}`,
// 5 челлендж на сайте
`<div class="bg" style="background-image:url(${P}y26_desk.jpg);filter:blur(28px) brightness(.55);transform:scale(1.2)"></div>
${t(60,70,`no time ${c(PINK,'either?')}`,'',`font-size:60px`)}
<div style="position:absolute;left:300px;top:200px;width:480px;height:936px;border-radius:44px;overflow:hidden;transform:rotate(3deg);box-shadow:0 24px 60px rgba(0,0,0,.55);border:10px solid #111;background:url(${D}challenge.png) top/cover"></div>
${t(60,1170,`one theme a day + a 15 min timer<br>${c(YEL,'pigeonpolly.com/challenge')}`,'d',`font-size:38px`)}${wm(1300)}`];
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1350}});const f=path.join(__dirname,'_t.html');
for(let i=0;i<S.length;i++){fs.writeFileSync(f,`<html><head><meta charset="utf-8"><style>${css}</style></head><body>${S[i]}</body></html>`);
await pg.goto('file://'+f,{waitUntil:'load'});await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(200);
await pg.screenshot({path:path.join(__dirname,`office-${i+1}.jpg`),type:'jpeg',quality:92});}
await b.close();fs.unlinkSync(f);})();
