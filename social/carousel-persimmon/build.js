const {chromium}=require('playwright');const path=require('path');
const F='file:///home/user/website/artbooks/fonts/', P='file:///home/user/website/artbooks/persimmon/prep/', B='file:///home/user/website/site/images/bird/';
const css=`@font-face{font-family:Fraunces;src:url(${F}fraunces.woff2)}@font-face{font-family:Fraunces;font-style:italic;src:url(${F}fraunces-italic.woff2)}
@font-face{font-family:Caveat;src:url(${F}caveat-latin-400-normal.woff2)}@font-face{font-family:Caveat;font-weight:700;src:url(${F}caveat-latin-700-normal.woff2)}
@font-face{font-family:Karla;src:url(${F}karla-latin-400-normal.woff2)}@font-face{font-family:Karla;font-weight:700;src:url(${F}karla-latin-700-normal.woff2)}
*{margin:0;box-sizing:border-box}body{width:1080px;height:1350px;overflow:hidden;font-family:Karla;color:#2A1B1E;position:relative}
.k{font:700 26px Karla;letter-spacing:.22em;text-transform:uppercase}.h{font-family:Fraunces;font-weight:600;line-height:1.02;letter-spacing:-.01em}
.p{font-size:36px;line-height:1.38}.hand{font-family:Caveat;font-weight:700}.img{position:absolute;background-size:cover;background-position:center}
.n{position:absolute;right:56px;bottom:44px;font:700 24px Karla;letter-spacing:.15em;opacity:.55}.sig{position:absolute;left:64px;bottom:44px;font:italic 26px Fraunces;opacity:.7}`;
const T=7, n=i=>`<div class="n">${i} / ${T}</div><div class="sig">@pigeonpolly</div>`;
const S=[
// 1 cover
`<body style="background:#2A1B1E;color:#FBEFE3">
<div class="img" style="left:0;top:0;width:1080px;height:860px;background-image:url(${P}persimmon_2020.jpg);background-position:58% 50%"></div>
<div style="position:absolute;left:0;top:560px;width:1080px;height:300px;background:linear-gradient(transparent,#2A1B1E)"></div>
<div style="position:absolute;left:64px;top:800px;right:64px">
<div class="k" style="color:#E9B872">7 years of learning to draw</div>
<div class="h" style="font-size:104px;margin-top:22px">I cried over<br><i>this persimmon.</i></div>
<div class="hand" style="font-size:50px;color:#F4A26B;margin-top:26px">here's what happened next →</div></div>${n(1)}</body>`,
// 2 egg
`<body style="background:#F3EEE6">
<div style="position:absolute;left:64px;top:90px;right:64px"><div class="k" style="color:#9A6B4F">July 2019</div>
<div class="h" style="font-size:96px;margin-top:18px">It started<br><i>with an egg.</i></div></div>
<div class="img" style="left:150px;top:420px;width:780px;height:600px;background-image:url(${P}y19_egg.jpg);transform:rotate(-2deg);box-shadow:0 18px 40px rgba(0,0,0,.18)"></div>
<div class="p" style="position:absolute;left:64px;right:64px;top:1080px">Spheres, cubes, shadows. The alphabet before the first letter — boring, and absolutely necessary.</div>${n(2)}</body>`,
// 3 the persimmon story
`<body style="background:#C9572C;color:#FBEFE3">
<div style="position:absolute;left:64px;top:90px;right:64px"><div class="k" style="color:#FFD9BE">May 2020</div>
<div class="h" style="font-size:92px;margin-top:18px">My first online lesson.<br><i>A persimmon in watercolour.</i></div></div>
<div class="p" style="position:absolute;left:64px;right:80px;top:540px;font-size:50px;line-height:1.32">It didn't work. Not even a little.<br><br>I sat there crying and told my husband: once I hand this one in, I'm never touching watercolour again.</div>
<div class="hand" style="position:absolute;left:64px;top:1090px;font-size:84px;color:#FFE3C9;transform:rotate(-3deg)">spoiler: I lied.</div>${n(3)}</body>`,
// 4 the twist
`<body style="background:#F3EEE6">
<div class="img" style="left:0;top:0;width:1080px;height:700px;background-image:url(${P}persimmon_pages.jpg);background-position:50% 30%"></div>
<div class="hand" style="position:absolute;right:56px;top:640px;font-size:44px;color:#C9572C;background:#F3EEE6;padding:4px 22px;transform:rotate(-2deg)">2025 · same fruit, no tears</div>
<div style="position:absolute;left:64px;top:770px;right:64px"><div class="k" style="color:#9A6B4F">The plot twist</div>
<div class="h" style="font-size:84px;margin-top:16px">It was <i>the paper.</i></div>
<div class="p" style="margin-top:28px">Good paints, “brand-name” paper — and the paper was terrible. Today watercolour is my favourite medium.</div></div>${n(4)}</body>`,
// 5 polly 2019
`<body style="background:#EDE3F0">
<div style="position:absolute;left:64px;top:90px;right:64px"><div class="k" style="color:#6E4E7E">Also 2019</div>
<div class="h" style="font-size:92px;margin-top:18px">A pigeon moved into<br><i>my sketchbook.</i></div></div>
<div class="img" style="left:64px;top:430px;width:952px;height:692px;background-image:url(${P}polly2019_hi.jpg);box-shadow:0 18px 40px rgba(0,0,0,.18)"></div>
<div class="hand" style="position:absolute;left:64px;top:1150px;font-size:46px;color:#6E4E7E">Pigeon Polly, writing her diploma. She never left.</div>${n(5)}</body>`,
// 6 2026
`<body style="background:#2E3A52;color:#F3EEE6">
<div style="position:absolute;left:64px;top:90px;right:64px"><div class="k" style="color:#E9B872">2026</div>
<div class="h" style="font-size:96px;margin-top:18px">Seven years later.</div></div>
<div class="img" style="left:64px;top:330px;width:952px;height:754px;background-image:url(${B}2026-pigeon-polly-seven-years-later.jpg);box-shadow:0 18px 40px rgba(0,0,0,.35)"></div>
<div class="p" style="position:absolute;left:64px;right:64px;top:1120px;font-size:34px">Diplomas on the wall, a university application on the screen, a bag of Worm Chips on the desk. Some things never change.</div>${n(6)}</body>`,
// 7 CTA
`<body style="background:#2A1B1E;color:#FBEFE3">
<div style="position:absolute;left:64px;top:120px;right:64px">
<div class="h" style="font-size:100px">This is not<br>a story <i style="color:#F4A26B">about talent.</i></div>
<div class="p" style="margin-top:50px;font-size:40px;color:#EADCCF">It's an egg, a persimmon, a pigeon — and a few thousand crooked pages in between.</div>
<div class="hand" style="font-size:72px;line-height:1.15;color:#E9B872;margin-top:90px;transform:rotate(-2deg)">If your first try made you cry —<br>keep going. Mine did too.</div></div>
<div style="position:absolute;left:64px;right:64px;top:1020px;border-top:2px solid rgba(251,239,227,.25);padding-top:36px">
<div class="k" style="color:#E9B872;font-size:24px">Save this for the day you want to quit</div>
<div style="font:600 34px Fraunces;margin-top:18px">Look inside my artbook <i>I Cried Over a Persimmon</i>: pigeonpolly.com/persimmon</div></div>${n(7)}</body>`];
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1350}});
for(let i=0;i<S.length;i++){const f=path.join(__dirname,'_t.html');require('fs').writeFileSync(f,`<html><head><style>${css}</style></head>${S[i]}</html>`);await pg.goto('file://'+f,{waitUntil:'load'});await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(300);
await pg.screenshot({path:path.join(__dirname,`slide-${i+1}.jpg`),type:'jpeg',quality:92});}
await b.close();require('fs').unlinkSync(path.join(__dirname,'_t.html'));})();
