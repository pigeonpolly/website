// Карусель Instagram «a week of me, in five moods»: 3 селфи с Диска + 2 рисунка (герань, лобстер), 1080×1350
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
const FIT=(f,top=0,h=1350)=>`<div class="bg" style="background-image:url(${D}${f});filter:blur(30px) brightness(.6);transform:scale(1.15)"></div><div class="bg" style="background-image:url(${D}${f});background-size:contain;background-repeat:no-repeat;background-position:center;top:${top}px;height:${h}px"></div>`;
const S=[
`<div class="bg" style="background-image:url(${D}p-octopus.jpg)"></div>${G(.6,.7)}
${t(60,80,`new ${c(YEL,'winter hat')}.<br>the octopus ${c(PINK,'agreed')} 🐙`,'',`font-size:58px`)}
${t(40,1110,`a week<br>of me,<br>in ${c(YEL,'five')}<br>${c(YEL,'moods')} →`,'',`font-size:40px`)}${wm(1300)}`,
`<div class="bg" style="background-image:url(${D}p-captain.jpg)"></div>${G(.55,.75)}
${t(60,80,`${c(YEL,'monday:')}<br>captain mode`,'',`font-size:60px`)}
${t(60,1130,`full speed ahead<br>to the ${c(PINK,'sketchbook')}`,'',`font-size:48px`)}${wm(1300)}`,
`<div class="bg" style="background-image:url(${D}p-tree.jpg)"></div>${G(.6,.75)}
${t(60,80,`${c(YEL,'wednesday:')}<br>hiding in the tree`,'',`font-size:60px`)}
${t(60,1130,`from my ${c(PINK,'to-do list')}.<br>it hasn't found me yet`,'',`font-size:46px`)}${wm(1300)}`,
`<div class="bg" style="background-image:url(${D}a-geranium.jpg)"></div>${G(.6,.75)}
${t(60,80,`${c(YEL,'friday:')}<br>grey outside`,'',`font-size:60px`)}
${t(60,1130,`so i painted it<br>${c(PINK,'red')} ❤️`,'',`font-size:50px`)}${wm(1300)}`,
`<div class="bg" style="background-image:url(${D}a-lobster.jpg)"></div>${G(.55,.8)}
${t(60,80,`${c(YEL,'sunday:')}<br>drew a ${c(PINK,'lobster')}`,'',`font-size:60px`)}
${t(60,1100,`for no reason at all 🦞<br>more sketches: ${c('#9CC3FF','pigeonpolly.com/sketchbook')}`,'d',`font-size:40px`)}${wm(1300)}`];
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1350}});const f=path.join(__dirname,'_t.html');
for(let i=0;i<S.length;i++){fs.writeFileSync(f,`<html><head><meta charset="utf-8"><style>${css}</style></head><body>${S[i]}</body></html>`);
await pg.goto('file://'+f,{waitUntil:'load'});await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(200);
await pg.screenshot({path:path.join(__dirname,`moods-${i+1}.jpg`),type:'jpeg',quality:92});}
await b.close();fs.unlinkSync(f);})();
