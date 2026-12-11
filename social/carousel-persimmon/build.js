// Карусель Instagram «I Cried Over a Persimmon»: 5 слайдов 1080×1350, вид «сделала сама в телефоне»
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const P='file:///home/user/website/artbooks/persimmon/prep/', B='file:///home/user/website/site/images/bird/';
const css=`*{margin:0;box-sizing:border-box}body{width:1080px;height:1350px;overflow:hidden;position:relative;background:#111;font-family:Inter}
.bg{position:absolute;inset:0;background-size:cover;background-position:center}
.t{position:absolute;left:60px;right:60px;font-size:46px;line-height:1.5;font-weight:500;letter-spacing:-.01em}
.t span{background:#fff;color:#111;padding:4px 16px;border-radius:10px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.s span{font-size:34px}`;
const t=(top,html,cls='',style='')=>`<div class="t ${cls}" style="top:${top}px;${style}"><span>${html}</span></div>`;
const S=[
`<div class="bg" style="background-image:url(${P}persimmon_2020.jpg);background-position:62% 50%"></div>
${t(1020,'i cried over this persimmon 🥲')}${t(1110,'may 2020','s')}`,
`<div class="bg" style="background-image:url(${P}y19_egg.jpg)"></div>
${t(90,'it all started in july 2019<br>with an egg')}${t(1180,'yes, an egg','s')}`,
`<div class="bg" style="background-image:url(${P}y20_koi.jpg);background-position:50% 50%"></div>
${t(80,'online drawing lessons, may 2020. we had to paint a persimmon in watercolour')}
${t(1000,'it didn’t work at all. i told my husband i’m never touching watercolour again')}${t(1230,'(this koi is from the same week)','s')}`,
`<div class="bg" style="height:675px;background-image:url(${P}persimmon_2020.jpg);background-position:50% 45%"></div>
<div class="bg" style="top:675px;height:675px;background-image:url(${P}persimmon_pages.jpg);background-position:50% 40%"></div>
${t(40,'2020','s')}${t(715,'2025','s')}
${t(560,'turns out it was the paper 🙃')}${t(1180,'now watercolour is my favourite')}`,
`<div class="bg" style="background-image:url(${B}2026-pigeon-polly-seven-years-later.jpg);filter:blur(40px) brightness(.8);transform:scale(1.2)"></div>
<div class="bg" style="background-image:url(${B}2026-pigeon-polly-seven-years-later.jpg);background-size:contain;background-repeat:no-repeat"></div>
${t(110,'oh and a pigeon moved into my sketchbook in 2019. she never left')}
${t(1150,'whole story in my artbook<br>pigeonpolly.com/persimmon','s')}`];
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1350}});const f=path.join(__dirname,'_t.html');
for(let i=0;i<S.length;i++){fs.writeFileSync(f,`<html><head><meta charset="utf-8"><style>${css}</style></head><body>${S[i]}</body></html>`);
await pg.goto('file://'+f,{waitUntil:'load'});await pg.waitForTimeout(200);
await pg.screenshot({path:path.join(__dirname,`slide-${i+1}.jpg`),type:'jpeg',quality:92});}
await b.close();fs.unlinkSync(f);})();
