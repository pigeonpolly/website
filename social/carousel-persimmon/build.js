// Карусель Instagram «I Cried Over a Persimmon»: 5 слайдов 1080×1350, стиль «фото + цветные капсы + стрелки от руки»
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
const S=[
// 1 селфи
`<div class="bg" style="background-image:url(${P}selfie_peace.jpg);background-position:50% 40%"></div>
<div class="bg" style="background:linear-gradient(rgba(0,0,0,.45),transparent 35%,transparent 70%,rgba(0,0,0,.5))"></div>
${t(60,70,`i ${c(PINK,'cried over')}<br>a ${c(PINK,'persimmon')}`,'',`font-size:64px`)}
${t(60,250,`and now watercolour<br>is my favourite thing`,'',`font-size:44px`)}
${arrow(720,1230,'M0 10 C 90 0, 180 -4, 280 6','M252 -12 L 282 6 L 250 24')}
${t(60,1140,`a little story · 2019 → 2026`,'d',`font-size:40px;color:${YEL}`)}${wm(1290)}`,
// 2 яйцо
`<div class="bg" style="background-image:url(${P}y19_egg.jpg)"></div>
<div class="bg" style="background:linear-gradient(rgba(0,0,0,.35),transparent 30%,transparent 70%,rgba(0,0,0,.45))"></div>
${t(60,70,`${c(YEL,'my very first drawing.')}<br>an egg. yes, really`)}
${t(640,1150,`july 2019`,'d',`text-align:right;color:${PINK};right:60px;left:auto`)}
${arrow(760,1110,'M120 0 C 60 -60, 20 -120, -20 -190','M-38 -158 L -20 -192 L 8 -168')}${wm(1290)}`,
// 3 хурма 2020
`<div class="bg" style="background-image:url(${P}persimmon_2020.jpg);background-position:62% 50%"></div>
<div class="bg" style="background:linear-gradient(transparent 55%,rgba(0,0,0,.6))"></div>
${t(640,70,`may 2020<br>${c(W,'online lesson')}`,'d',`right:60px;left:auto;text-align:right;color:${PINK}`)}
${t(60,960,`${c(YEL,'it didn’t work at all.')}<br>i cried and told my husband:<br>never again watercolour`,'',`font-size:46px`)}${wm(30)}`,
// 4 2025, фото как карточка
`<div class="bg" style="background-image:url(${P}persimmon_pages.jpg);filter:blur(30px) brightness(.7);transform:scale(1.2)"></div>
${t(60,80,`turns out it was<br>${c(PINK,'the paper')} 🙃`,'',`font-size:60px`)}
<div style="position:absolute;left:110px;top:430px;width:860px;height:694px;border-radius:26px;overflow:hidden;transform:rotate(-3deg);box-shadow:0 20px 50px rgba(0,0,0,.45);background:url(${P}persimmon_pages.jpg) center/cover"></div>
${t(640,1170,`2025<br>same fruit, no tears`,'d',`right:60px;left:auto;text-align:right;color:${YEL}`)}
${arrow(860,330,'M0 0 C 60 20, 90 60, 80 110','M58 88 L 80 112 L 100 86')}${wm(1300)}`,
// 5 артбук → сайт
`<div class="bg" style="background:linear-gradient(#ECE0CF,#DCCBB7)"></div><div class="bg" style="-webkit-mask-image:radial-gradient(closest-side,#000 75%,transparent);background-image:url(file:///home/user/website/artbooks/persimmon/kofi/kofi-1-cover.jpg);background-position:56% 58%;background-size:1400px auto;background-repeat:no-repeat;"></div>
${t(60,80,`so i made a ${c('#C2185B','book')}<br>about all of it`,'',`color:#2A1B1E;text-shadow:none;font-size:58px`)}
${t(60,1090,`250 pages · 2019 → 2026<br>${c('#C2185B','look inside on pigeonpolly.com')}`,'d',`color:#2A1B1E;text-shadow:none;font-size:38px`)}
<div class="wm" style="top:1300px;color:#2A1B1E">pigeonpolly.com</div>`];
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1350}});const f=path.join(__dirname,'_t.html');
for(let i=0;i<S.length;i++){fs.writeFileSync(f,`<html><head><meta charset="utf-8"><style>${css}</style></head><body>${S[i]}</body></html>`);
await pg.goto('file://'+f,{waitUntil:'load'});await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(200);
await pg.screenshot({path:path.join(__dirname,`persimmon-${i+1}.jpg`),type:'jpeg',quality:92});}
await b.close();fs.unlinkSync(f);})();
