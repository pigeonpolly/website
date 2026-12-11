// Карусель Instagram «Someone paid me for this»: 5 слайдов 1080×1350, стиль «фото + цветные капсы + стрелки от руки»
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
`<div class="bg" style="background-image:url(${P}y20_yoda.jpg);background-position:40% 50%"></div>${G(.65,.8)}
${t(60,70,`someone ${c(PINK,'paid money')}<br>for a thing i painted 😳`,'',`font-size:58px`)}
${t(60,1040,`april 2020, oil. my husband’s friend<br>bought this ${c(YEL,'baby yoda')}.<br>what a boost to keep going`,'',`font-size:40px`)}
${arrow(720,1250,'M0 10 C 90 0, 180 -4, 280 6','M252 -12 L 282 6 L 250 24')}${wm(1300)}`,
`<div class="bg" style="background-image:url(${P}y22_desk.jpg);background-position:72% 50%"></div>${G(.65,.8)}
${t(60,70,`january 2022:<br>two cats flew to ${c(YEL,'spain')} 🇪🇸`,'',`font-size:56px`)}
${t(60,1110,`one in a ${c(PINK,'tie')},<br>one in a ${c(YEL,'yellow t-shirt')}`,'',`font-size:46px`)}${wm(1300)}`,
`<div class="bg" style="background-image:url(${P}y22_postcrossman.jpg);filter:blur(30px) brightness(.5);transform:scale(1.2)"></div><div class="bg" style="top:300px;height:720px;background-image:url(${P}y22_postcrossman.jpg);background-size:contain"></div>
${t(60,70,`and some go to ${c(PINK,'strangers')}<br><span style="font-size:38px">february 2022, postcards</span>`,'',`font-size:58px`)}
${t(60,1080,`a painting leaves riga and lands<br>in a stranger’s mailbox on the<br>${c(YEL,'other side of the world')} ✉️`,'',`font-size:40px`)}${wm(1300)}`,
`<div class="bg" style="background-image:url(${P}y22_cats.jpg);filter:blur(30px) brightness(.45);transform:scale(1.2)"></div>
${t(60,60,`your turn:<br>${c(YEL,'what should i draw?')}`,'',`font-size:58px`)}
<div style="position:absolute;left:300px;top:250px;width:480px;height:936px;border-radius:44px;overflow:hidden;transform:rotate(3deg);box-shadow:0 24px 60px rgba(0,0,0,.55);border:10px solid #111;background:url(${D}requests.png) top/cover"></div>
${t(60,1200,`${c(PINK,'pigeonpolly.com/requests')}`,'d',`font-size:40px`)}${wm(1300)}`];
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1350}});const f=path.join(__dirname,'_t.html');
for(let i=0;i<S.length;i++){fs.writeFileSync(f,`<html><head><meta charset="utf-8"><style>${css}</style></head><body>${S[i]}</body></html>`);
await pg.goto('file://'+f,{waitUntil:'load'});await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(200);
await pg.screenshot({path:path.join(__dirname,`firstsale-${i+1}.jpg`),type:'jpeg',quality:92});}
await b.close();fs.unlinkSync(f);})();
