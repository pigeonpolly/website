// рисует слайды по jobs.json (prep.py): фото на весь кадр, рукописные надписи, стрелки, ссылка на последнем
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const D='file://'+__dirname+'/';const COL={y:'#F6E27A',p:'#F9B4D0',b:'#9CC3FF'};
const mk=s=>s.replace(/\{([ypb]):([^}]*)\}/g,(m,c,t)=>`<span style="color:${COL[c]}">${t}</span>`);
const css=`@font-face{font-family:D;src:url(${D}delius.ttf)}*{margin:0;box-sizing:border-box}
body{width:1080px;height:1350px;overflow:hidden;position:relative;background:#222;font-family:D;color:#fff}
.bg{position:absolute;inset:0;background-size:cover;background-position:center}
.t{position:absolute;left:60px;right:60px;line-height:1.2;letter-spacing:.04em;text-shadow:0 2px 12px rgba(0,0,0,.55)}
.top{top:70px;font-size:62px}.bot{bottom:110px;font-size:50px}.lk{font-size:36px;margin-top:18px}
.wm{position:absolute;left:0;right:0;bottom:34px;text-align:center;font-size:22px;letter-spacing:.12em;opacity:.65}
svg{position:absolute;overflow:visible;filter:drop-shadow(0 2px 6px rgba(0,0,0,.45))}svg path{fill:none;stroke:#fff;stroke-width:5;stroke-linecap:round;stroke-linejoin:round}`;
const swipe=`<svg style="right:60px;bottom:28px" width="10" height="10"><path d="M-150 0 C -100 -30, -40 -25, 0 0"/><path d="M-22 -18 L0 0 L-26 10"/></svg>`;
(async()=>{const jobs=JSON.parse(fs.readFileSync(path.join(__dirname,'jobs.json')));
const only=process.argv[2];const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1350}});
for(const j of jobs){if(only&&!j.dir.includes(only))continue;
const g=`<div class="bg" style="background:linear-gradient(rgba(0,0,0,${j.top?.55:0}),transparent 30%,transparent ${j.last?55:65}%,rgba(0,0,0,${j.bot||j.last?.72:.25}))"></div>`;
let bot=j.bot?mk(j.bot):'';if(j.last)bot+=`<div class="lk">${bot?'':''}${mk('more: {b:'+j.link+'}')}</div>`;
const html=`<div class="bg" style="background-image:url(file://${j.bg})"></div>${g}
${j.top?`<div class="t top">${mk(j.top)}</div>`:''}${bot?`<div class="t bot">${bot}</div>`:''}
${j.first?swipe:''}<div class="wm">pigeonpolly.com</div>`;
const f=path.join(__dirname,'_t.html');fs.writeFileSync(f,`<html><head><meta charset="utf-8"><style>${css}</style></head><body>${html}</body></html>`);
await pg.goto('file://'+f,{waitUntil:'load'});await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(80);
await pg.screenshot({path:path.join(j.dir,`slide-${j.n}.jpg`),type:'jpeg',quality:90});}
await b.close();fs.unlinkSync(path.join(__dirname,'_t.html'));})();
