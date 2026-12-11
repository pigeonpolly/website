// Карусель Instagram «Steal my colours»: палитры из картин Алины (HEX из content/palettes.json) → книга палитр
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const SITE='file:///home/user/website/site/', D='file://'+__dirname+'/';
const PAL=JSON.parse(fs.readFileSync('/home/user/website/content/palettes.json','utf8'));
const PINK='#F9B4D0', YEL='#F6E27A';
const css=`@font-face{font-family:D;src:url(${D}delius.ttf)}*{margin:0;box-sizing:border-box}
body{width:1080px;height:1350px;overflow:hidden;position:relative;background:#1d1a22;font-family:D;color:#fff}
.bg{position:absolute;inset:0;background-size:cover;background-position:center;background-repeat:no-repeat}
.t{position:absolute;font-size:52px;line-height:1.22;letter-spacing:.04em;text-shadow:0 2px 10px rgba(0,0,0,.5)}
.wm{position:absolute;left:0;right:0;text-align:center;font-size:22px;letter-spacing:.12em;opacity:.6;top:1300px}
.dab{position:absolute;width:130px;height:120px;box-shadow:inset -8px -10px 18px rgba(0,0,0,.18),0 6px 14px rgba(0,0,0,.35)}
.hx{position:absolute;width:300px;text-align:center;font-size:26px;letter-spacing:.06em;text-shadow:0 2px 6px rgba(0,0,0,.7)}
svg{position:absolute;overflow:visible;filter:drop-shadow(0 2px 6px rgba(0,0,0,.4))}svg path{fill:none;stroke:#fff;stroke-width:5;stroke-linecap:round;stroke-linejoin:round}`;
const t=(x,y,html,st='')=>`<div class="t" style="left:${x}px;top:${y}px;${st}">${html}</div>`;
const c=(col,s)=>`<span style="color:${col}">${s}</span>`;
const RAD=['58% 42% 55% 45% / 50% 60% 40% 50%','45% 55% 40% 60% / 55% 45% 60% 40%','52% 48% 62% 38% / 42% 58% 45% 55%','60% 40% 48% 52% / 48% 52% 58% 42%','42% 58% 52% 48% / 60% 40% 50% 50%','50% 50% 40% 60% / 45% 55% 52% 48%'];
// слайд-палитра: арт сверху, 6 «мазков» с именем и HEX
function pal(key,title,sub){
  const p=PAL.find(x=>x.key===key); const img=SITE+p.img;
  const dabs=p.colors.slice(0,6).map((col,i)=>{const cx=180+(i%3)*360, y=840+Math.floor(i/3)*212;
    return `<div class="dab" style="left:${cx-65}px;top:${y}px;background:${col.hex};border-radius:${RAD[i]};transform:rotate(${(i*37%17)-8}deg)"></div>
<div class="hx" style="left:${cx-150}px;top:${y+126}px">${col.en.toLowerCase()}<br><span style="opacity:.8">${col.hex}</span></div>`}).join('');
  return `<div class="bg" style="background-image:url(${img});filter:blur(34px) brightness(.4);transform:scale(1.2)"></div>
<div class="bg" style="left:60px;top:200px;width:960px;height:610px;background-image:url(${img});background-size:contain"></div>
${t(60,60,title,'font-size:54px')}${sub?t(60,128,sub,`font-size:34px;color:${YEL}`):''}${dabs}<div class="wm">pigeonpolly.com</div>`;
}
const S=[
pal('2025-pigeon-polly-romantizing-coffee-and-trains-in-autumn-vibes',`${c(PINK,'steal')} my colours 🎨`,'palettes from my real paintings →'),
pal('details-persimmon-pages',`${c(PINK,'persimmons')}, 2025`,'poppy, marigold and a lot of teal'),
pal('2025-mr-chew-travel-edition-can-you-find-polly',`mr. chew, ${c(PINK,'travel edition')}`,'cherry, cobalt, moss'),
pal('2026-pigeon-polly-seven-years-later',`polly, ${c(PINK,'seven years later')}`,'pumpkin, denim, salmon'),
`<div class="bg" style="background:#1d1a22"></div>
${t(60,60,`i counted:<br>${c(YEL,'172 palettes')} 🤯`,'font-size:62px')}
<div style="position:absolute;left:40px;top:330px;width:1000px;height:562px;border-radius:22px;background:url(${SITE}images/palette-book/01.jpg) center/cover;transform:rotate(-2deg);box-shadow:0 20px 50px rgba(0,0,0,.55)"></div>
${t(60,960,`so i put them all in one book.<br>swatches for ${c(PINK,'procreate')}, .ase, krita, hex`,'font-size:40px')}
${t(60,1150,`${c(YEL,'pigeonpolly.com/palette-book')}`,'font-size:40px')}<div class="wm">pigeonpolly.com</div>`];
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1350}});const f=path.join(__dirname,'_t.html');
for(let i=0;i<S.length;i++){fs.writeFileSync(f,`<html><head><meta charset="utf-8"><style>${css}</style></head><body>${S[i]}</body></html>`);
await pg.goto('file://'+f,{waitUntil:'load'});await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(200);
await pg.screenshot({path:path.join(__dirname,`palettes-${i+1}.jpg`),type:'jpeg',quality:92});}
await b.close();fs.unlinkSync(f);})();
