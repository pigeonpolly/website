// Карусель Instagram «Every season has its own vibe» (зима, фото Алины + акварель 25.12.2021): 5 слайдов 1080×1350, стиль «фото + цветные капсы + стрелки от руки»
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
const sw=(col,name,x,y)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:200px;text-align:center"><div style="width:150px;height:150px;margin:0 auto;border-radius:46% 54% 50% 50%/55% 45% 55% 45%;background:${col};box-shadow:0 4px 14px rgba(0,0,0,.35);border:4px solid #fff"></div><div class="t" style="position:static;font-size:30px;margin-top:10px">${name}</div></div>`;
const S=[
`<div class="bg" style="background-image:url(${D}p-selfie.jpg);background-position:50% 60%"></div>${G(.55,.75)}
${t(60,80,`every season has<br>its ${c(YEL,'own vibe')}`,'',`font-size:64px`)}
${t(60,1130,`especially if you're<br>an ${c(PINK,'artist')} ❄`,'',`font-size:54px`)}
${arrow(820,1215,'M0 10 C 70 0, 130 -2, 200 8','M172 -10 L 202 8 L 170 26')}${wm(1300)}`,
`<div class="bg" style="background-image:url(${D}p-stop.jpg);background-position:22% 50%"></div>${G(.6,.75)}
${t(60,80,`winter:<br>everything goes ${c(YEL,'quiet')}`,'',`font-size:60px`)}
${t(60,1140,`and the city turns<br>into a ${c(PINK,'watercolor')}`,'',`font-size:50px`)}${wm(1300)}`,
`<div class="bg" style="background-image:url(${D}p-cobbles.jpg);background-position:50% 50%"></div>${G(.7,.55)}
${t(60,80,`then it melts —<br>and the street is a ${c(YEL,'pattern')}`,'',`font-size:54px`)}
${t(560,820,`free ${c(PINK,'pink stripe')}`,'',`font-size:44px`)}
${arrow(700,890,'M0 0 C 30 70, 10 150, -50 210','M-34 184 L -52 212 L -18 218')}${wm(1300)}`,
`<div class="bg" style="background-image:url(${D}p-boots.jpg);background-position:50% 50%"></div>${G(.75,.6)}
${t(60,80,`my ${c(YEL,'december palette')}<br>is standing on it`,'',`font-size:56px`)}
${sw('#C9A033','jacket',30,300)}${sw('#D7A066','boots',250,300)}${sw('#8FA3AE','jeans',470,300)}${sw('#4B4B4D','asphalt',690,300)}
${t(60,1160,`grey outside, ${c(YEL,'mustard')} on me`,'',`font-size:46px`)}${wm(1300)}`,
`<div class="bg" style="background-image:url(${P}y21_winter.jpg);filter:blur(28px) brightness(.55);transform:scale(1.15)"></div>
<img src="${P}y21_winter.jpg" style="position:absolute;left:70px;top:330px;width:940px;transform:rotate(-2deg);border:10px solid #fff;box-shadow:0 10px 30px rgba(0,0,0,.5)">
${t(60,80,`and this is winter<br>${c(PINK,'on paper')}`,'',`font-size:60px`)}
${t(640,1040,`25.12.2021`,'',`font-size:36px`)}
${t(60,1130,`a palette for every season<br>${c(YEL,'pigeonpolly.com/palettes')}`,'d',`font-size:42px`)}${wm(1300)}`];
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1350}});const f=path.join(__dirname,'_t.html');
for(let i=0;i<S.length;i++){fs.writeFileSync(f,`<html><head><meta charset="utf-8"><style>${css}</style></head><body>${S[i]}</body></html>`);
await pg.goto('file://'+f,{waitUntil:'load'});await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(200);
await pg.screenshot({path:path.join(__dirname,`seasons-${i+1}.jpg`),type:'jpeg',quality:92});}
await b.close();fs.unlinkSync(f);})();
