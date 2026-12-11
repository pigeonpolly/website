// Карусель Instagram «A year vs one night»: 5 слайдов 1080×1350, стиль «фото + цветные капсы + стрелки от руки»
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const P='file:///home/user/website/artbooks/persimmon/prep/', D='file://'+__dirname+'/';
const R='file:///home/user/website/site/images/rolleicord/';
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
`<div class="bg" style="background-image:url(${P}y26_blue2.jpg)"></div>${G(.65,.75)}
${t(60,70,`this one took me<br>${c(PINK,'a year')} 🫐`,'',`font-size:66px`)}
${t(60,1150,`blueberries`,'d',`font-size:42px;color:${YEL}`)}
${arrow(720,1250,'M0 10 C 90 0, 180 -4, 280 6','M252 -12 L 282 6 L 250 24')}${wm(1300)}`,
`<div class="bg" style="background-image:url(${P}y25_blue1.jpg)"></div>${G(.65,.75)}
${t(60,70,`july 2025:<br>${c(YEL,'started')}`,'',`font-size:62px`)}
${t(60,1130,`july 2026: finished.<br>${c(PINK,'a year, give or take')}`,'',`font-size:46px`)}${wm(1300)}`,
`<div class="bg" style="background-image:url(${R}07.jpg)"></div>${G(.7,.75)}
${t(60,70,`and this one took<br>${c(PINK,'one night')} 📷`,'',`font-size:62px`)}
${t(60,1110,`11 june, ${c(YEL,'23:07')}: ink.<br>next morning: colour`,'',`font-size:46px`)}${wm(1300)}`,
`<div class="bg" style="background-image:url(${R}06.jpg)"></div>${G(.65,.7)}
${t(60,70,`a vintage ${c(YEL,'rolleicord')}`,'',`font-size:60px`)}
${t(60,1110,`orange and teal washes,<br>like ${c(PINK,'light leaking into film')}`,'',`font-size:44px`)}${wm(1300)}`,
`<div class="bg" style="background-image:url(${R}print.jpg);background-position:50% 50%"></div>${G(.65,.85)}
${t(60,70,`now it’s a ${c(PINK,'print')}`,'',`font-size:62px`)}
${t(60,1110,`a file to print at home<br>${c(YEL,'pigeonpolly.com/rolleicord')}`,'d',`font-size:40px`)}${wm(1300)}`];
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1350}});const f=path.join(__dirname,'_t.html');
for(let i=0;i<S.length;i++){fs.writeFileSync(f,`<html><head><meta charset="utf-8"><style>${css}</style></head><body>${S[i]}</body></html>`);
await pg.goto('file://'+f,{waitUntil:'load'});await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(200);
await pg.screenshot({path:path.join(__dirname,`speed-${i+1}.jpg`),type:'jpeg',quality:92});}
await b.close();fs.unlinkSync(f);})();
