// Карусель Instagram «Things I noticed lately» (фото Алины с Диска + скетч бетономешалки 13.07.2024): 5 слайдов 1080×1350, стиль «фото + цветные капсы + стрелки от руки»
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
`<div class="bg" style="background-image:url(${D}p-selfie.jpg);background-size:125%;background-position:70% 20%"></div>${G(.55,.75)}
${t(60,80,`things i ${c(YEL,'noticed')}<br>lately`,'',`font-size:66px`)}
${t(60,1150,`artist eyes: on 👀`,'',`font-size:50px`)}
${arrow(650,1185,'M0 10 C 90 0, 180 -4, 280 6','M252 -12 L 282 6 L 250 24')}${wm(1300)}`,
`<div class="bg" style="background-image:url(${D}p-tree.jpg);background-position:50% 50%"></div>${G(.85,.75)}
${t(60,80,`one tree that ${c(PINK,'refused')}<br>to drop its leaves`,'',`font-size:54px`)}
${t(60,1150,`${c(YEL,'rust')} on white. already painting<br>it in my head`,'',`font-size:42px`)}${wm(1300)}`,
`<div class="bg" style="background-image:url(${D}p-window.jpg);background-size:150%;background-position:30% 75%"></div>${G(.7,.7)}
${t(60,80,`someone's window:<br>${c(PINK,'maximum')} christmas`,'',`font-size:58px`)}
${t(60,1150,`count the ${c(YEL,'gnomes')} 🎅`,'',`font-size:48px`)}${wm(1300)}`,
`<div class="bg" style="background-image:url(${D}p-veg.jpg);background-position:40% 60%"></div>${G(.7,.6)}
${t(60,80,`dinner, but first<br>a ${c(YEL,'still life')}`,'',`font-size:60px`)}
${t(60,1150,`purple + ${c(PINK,'green')}`,'',`font-size:48px`)}${wm(1300)}`,
`<div class="bg" style="background-image:url(${D}p-mixer.jpg);background-size:118%;background-position:0% 70%"></div>${G(.75,.8)}
${t(60,80,`and sometimes<br>i ${c(PINK,'actually draw it')}`,'',`font-size:60px`)}
${t(60,1130,`13.07.2024, a concrete mixer ✏️<br>${c(YEL,'pigeonpolly.com/sketchbook')}`,'d',`font-size:40px`)}${wm(1300)}`];
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1350}});const f=path.join(__dirname,'_t.html');
for(let i=0;i<S.length;i++){fs.writeFileSync(f,`<html><head><meta charset="utf-8"><style>${css}</style></head><body>${S[i]}</body></html>`);
await pg.goto('file://'+f,{waitUntil:'load'});await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(200);
await pg.screenshot({path:path.join(__dirname,`noticed-${i+1}.jpg`),type:'jpeg',quality:92});}
await b.close();fs.unlinkSync(f);})();
