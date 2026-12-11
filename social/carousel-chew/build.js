// Карусель Instagram про Мистера Чу — австралийскую почтовую улитку (история Алины)
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const N='file:///home/user/website/site/images/snail/', D='file://'+__dirname+'/';
const PINK='#F9B4D0', YEL='#F6E27A', BERRY='#C2185B', MUST='#B7791F', INK='#2A1B1E';
const css=`@font-face{font-family:D;src:url(${D}delius.ttf)}*{margin:0;box-sizing:border-box}
body{width:1080px;height:1350px;overflow:hidden;position:relative;background:#F4EEE5;font-family:D;color:#fff}
.bg{position:absolute;inset:0;background-size:cover;background-position:center;background-repeat:no-repeat}
.t{position:absolute;font-size:52px;line-height:1.22;letter-spacing:.04em;text-shadow:0 2px 10px rgba(0,0,0,.5)}
.p{color:${INK};text-shadow:none}
.wm{position:absolute;left:0;right:0;text-align:center;font-size:22px;letter-spacing:.12em;opacity:.6;top:1300px}
svg{position:absolute;overflow:visible}svg path{fill:none;stroke-width:5;stroke-linecap:round;stroke-linejoin:round}`;
const t=(x,y,html,st='',cls='')=>`<div class="t ${cls}" style="left:${x}px;top:${y}px;${st}">${html}</div>`;
const c=(col,s)=>`<span style="color:${col}">${s}</span>`;
const img=(n,x,y,w,h,st='')=>`<div class="bg" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background-image:url(${N}${n}.jpg);background-size:contain;${st}"></div>`;
const arrow=(x,y,d,head,col)=>`<svg style="left:${x}px;top:${y}px" width="10" height="10"><path stroke="${col}" d="${d}"/><path stroke="${col}" d="${head}"/></svg>`;
const S=[
// 1 обложка
`<div class="bg" style="background-image:url(${N}2025-mr-chew-opened-pumpkin-spice-latte-season.jpg);background-position:52% 50%"></div>
<div class="bg" style="background:linear-gradient(rgba(0,0,0,.6),transparent 30%,transparent 60%,rgba(0,0,0,.85))"></div>
${t(60,70,`my friend moved<br>to ${c(YEL,'australia')}`,'font-size:62px')}
${t(60,1090,`and ${c(PINK,'snails ate her letters')}<br>right in the mailbox 🐌✉️`,'font-size:46px')}
${arrow(720,1250,'M0 10 C 90 0, 180 -4, 280 6','M252 -12 L 282 6 L 250 24','#fff')}<div class="wm">pigeonpolly.com</div>`,
// 2 знакомство
`<div class="bg" style="background:#fff"></div>${t(60,70,`so i drew ${c(BERRY,'mr. chew')}`,'font-size:62px','p')}
${t(60,160,`the australian postal snail`,'font-size:42px','p')}
${img('2023-mr-chew-australian-postal-snail-introduction',-60,300,1200,780)}
${t(60,1110,`2023. “chew”, because,<br>well, ${c(BERRY,'he chews the mail')}`,'font-size:44px','p')}<div class="wm" style="color:${INK}">pigeonpolly.com</div>`,
// 3 выпуски
`${t(60,70,`now he has ${c(BERRY,'editions')}`,'font-size:58px','p')}
${[['2024-mr-chew-steamphunk-edition','steampunk'],['2024-mr-chew-dnd-edition','d&d'],['2023-mr-chew-coffee-passion','coffee passion'],['2023-mr-chew-be-careful-on-the-road','road safety']].map(([n,l],i)=>{
 const x=60+(i%2)*490,y=210+Math.floor(i/2)*500;
 return `<div style="position:absolute;left:${x}px;top:${y}px;width:470px;height:400px;border-radius:20px;background:#fff url(${N}${n}.jpg) center/contain no-repeat;box-shadow:0 8px 22px rgba(0,0,0,.12);transform:rotate(${[-1.5,1.2,1,-1.2][i]}deg)"></div>`+
  t(x+10,y+412,l,`font-size:34px;color:${i%2?BERRY:MUST}`,'p')}).join('')}
<div class="wm" style="color:${INK}">pigeonpolly.com</div>`,
// 4 на пенсию
`<div class="bg" style="background:#fff"></div>${img('2025-sometimes-mr-chew-wants-to-be-retired',-40,260,1160,750)}
${t(60,70,`sometimes mr. chew<br>wants to ${c(BERRY,'retire')}`,'font-size:56px','p')}
${t(60,1100,`knitting, tea, apples.<br>${c(MUST,'same, mr. chew. same')}`,'font-size:46px','p')}<div class="wm" style="color:${INK}">pigeonpolly.com</div>`,
// 5 найди Полли + сайт
`<div class="bg" style="background-image:url(${N}2025-mr-chew-travel-edition-can-you-find-polly.jpg);filter:blur(30px) brightness(.55);transform:scale(1.2)"></div>
${img('2025-mr-chew-travel-edition-can-you-find-polly',0,330,1080,702,'background-size:cover')}
${t(60,70,`travel edition.<br>${c(YEL,'can you find polly?')} 👀`,'font-size:56px')}
${t(60,1090,`all of mr. chew’s editions<br>${c(PINK,'pigeonpolly.com/art-portfolio/snail')}`,'font-size:38px')}<div class="wm">pigeonpolly.com</div>`];
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1350}});const f=path.join(__dirname,'_t.html');
for(let i=0;i<S.length;i++){fs.writeFileSync(f,`<html><head><meta charset="utf-8"><style>${css}</style></head><body>${S[i]}</body></html>`);
await pg.goto('file://'+f,{waitUntil:'load'});await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(200);
await pg.screenshot({path:path.join(__dirname,`slide-${i+1}.jpg`),type:'jpeg',quality:92});}
await b.close();fs.unlinkSync(f);})();
