// Карусель Instagram «My pigeon is basically me»: пасхалки из жизни Алины в картинах Полли (по её историям)
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const B='file:///home/user/website/site/images/bird/', D='file://'+__dirname+'/';
const PINK='#F9B4D0', YEL='#F6E27A';
const css=`@font-face{font-family:D;src:url(${D}delius.ttf)}*{margin:0;box-sizing:border-box}
body{width:1080px;height:1350px;overflow:hidden;position:relative;background:#1d1a22;font-family:D;color:#fff}
.bg{position:absolute;inset:0;background-size:cover;background-position:center}
.t{position:absolute;font-size:52px;line-height:1.22;letter-spacing:.04em;text-shadow:0 2px 10px rgba(0,0,0,.5)}
.l{position:absolute;font-size:30px;line-height:1.15;letter-spacing:.03em;text-shadow:0 2px 6px rgba(0,0,0,.9),0 0 14px rgba(0,0,0,.6)}
.wm{position:absolute;left:0;right:0;text-align:center;font-size:22px;letter-spacing:.12em;opacity:.6}
svg.a{position:absolute;left:0;top:0;width:1080px;height:1350px;overflow:visible;filter:drop-shadow(0 2px 4px rgba(0,0,0,.7))}
svg.a path,svg.a ellipse{fill:none;stroke:#fff;stroke-width:4;stroke-linecap:round;stroke-linejoin:round}`;
const t=(x,y,html,st='')=>`<div class="t" style="left:${x}px;top:${y}px;${st}">${html}</div>`;
const c=(col,s)=>`<span style="color:${col}">${s}</span>`;
const wm=y=>`<div class="wm" style="top:${y}px">pigeonpolly.com</div>`;
// арт во всю ширину на размытом фоне; точки в координатах превью шириной 1000
function slide(img,ratio,y0,top,bottom,labels){
  const k=1.08, H=Math.round(1080*ratio);
  let svg='', lab='';
  for(const [lx,ly,txt,px,py,col,rx] of labels){
    const X=px*k, Y=y0+py*k, r=rx||46;
    // начало стрелки — у подписи, конец — у края кружка
    const sx=lx+60, sy=ly<Y?ly+ (txt.split('<br>').length*36)+8:ly-10;
    const ang=Math.atan2(Y-sy,X-sx), ex=X-Math.cos(ang)*(r+8), ey=Y-Math.sin(ang)*(r*.75+8);
    const mx=(sx+ex)/2+(ey-sy)*.25, my=(sy+ey)/2-(ex-sx)*.25;
    const a2=Math.atan2(ey-my,ex-mx), h=22;
    svg+=`<ellipse cx="${X}" cy="${Y}" rx="${r}" ry="${r*.75}" transform="rotate(-8 ${X} ${Y})"/>`+
      `<path d="M${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}"/>`+
      `<path d="M${ex-h*Math.cos(a2-.5)} ${ey-h*Math.sin(a2-.5)} L ${ex} ${ey} L ${ex-h*Math.cos(a2+.5)} ${ey-h*Math.sin(a2+.5)}"/>`;
    lab+=`<div class="l" style="left:${lx}px;top:${ly}px;color:${col||'#fff'}">${txt}</div>`;
  }
  return `<div class="bg" style="background-image:url(${B}${img}.jpg);filter:blur(30px) brightness(.45);transform:scale(1.2)"></div>
<div style="position:absolute;left:0;top:${y0}px;width:1080px;height:${H}px;background:url(${B}${img}.jpg) center/cover"></div>
${top}${bottom}<svg class="a">${svg}</svg>${lab}`;
}
const S=[
slide('2019-pigeon-polly-writing-diploma',1014/1280,300,
 t(60,60,`my ${c(PINK,'pigeon')} is<br>basically ${c(YEL,'me')}`,'font-size:62px'),
 t(60,1200,`2019: brooklyn 99 + my thesis = polly`,`font-size:36px;color:${YEL}`),
 [[640,215,'worm chips<br>(100% potato)',750,250,PINK,70],[80,240,'my diploma thesis',440,360,YEL,90]]),
slide('2024-pigeon-polly-bath-relax',849/1280,330,
 t(60,60,`i’m a ${c(YEL,'shower')} person.<br>but this ${c(PINK,'sponge')} is real`,'font-size:52px'),
 t(60,1220,`2024 · bath relax`,`font-size:34px;color:${YEL}`),
 [[600,215,'i really have it',480,205,PINK,50],[60,1060,'friends,<br>my favourite show',320,320,YEL,60],[560,1080,'and this mug',290,430,'#fff',55]]),
slide('2025-pigeon-polly-romantizing-coffee-and-trains-in-autumn-vibes',879/1280,330,
 t(60,60,`${c(YEL,'autumn')}, coffee<br>and ${c(PINK,'trains')}`,'font-size:58px'),
 t(60,1220,`2025 · i love travelling by train`,`font-size:34px;color:${YEL}`),
 [[760,1070,'milka’s tail',905,555,PINK,75],[60,1070,'worm chips<br>again',260,520,YEL,65],[420,1070,'jelly = a nod<br>to the office',560,420,'#fff',70],[330,215,'sleep mask like<br>my husband’s',360,95,'#fff',60]]),
slide('2026-pigeon-polly-sam-milka-cat-and-horse-of-the-year-celebrates-new-year',954/1280,300,
 t(60,50,`new year ${c(PINK,'2026')}`,'font-size:56px'),
 t(60,1230,`ribs, pancakes, fish, ballet on the laptop`,`font-size:30px;color:${YEL}`),
 [[690,140,'this seagull is<br>my husband 😂',860,300,PINK,80],[40,140,'friends figure<br>from mcdonald’s.<br>i collected them all',330,85,YEL,40],[40,1110,'year of the horse',100,230,'#fff',80]]),
// 5 → галерея
`<div class="bg" style="background:#1d1a22"></div>
${t(60,60,`every polly painting<br>has a ${c(PINK,'little story')}`,'font-size:54px')}
${['2023-pigeon-polly-thinking-about-relocation-to-mars','2026-pigeon-polly-fired-changing-remote-work-to-office-job-after-6-years','2022-pigeon-polly-celebrates-new-year-first-time-in-the-bed','2026-pigeon-polly-seven-years-later','2026-pigeon-polly-and-rat-tuna-are-scared-of-last-news-about-drones-and-hantavirus','2022-pigeon-polly-celebrates-dia-de-muertos'].map((n,i)=>
 `<div style="position:absolute;left:${60+(i%2)*490}px;top:${250+Math.floor(i/2)*290}px;width:470px;height:270px;border-radius:18px;background:url(${B}${n}.jpg) center/cover;transform:rotate(${[-2,1.5,1,-1.5,-1,2][i]}deg);box-shadow:0 10px 26px rgba(0,0,0,.5)"></div>`).join('')}
${t(60,1150,`see them all<br>${c(YEL,'pigeonpolly.com/art-portfolio/bird')}`,'font-size:38px')}${wm(1300)}`];
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1350}});const f=path.join(__dirname,'_t.html');
for(let i=0;i<S.length;i++){fs.writeFileSync(f,`<html><head><meta charset="utf-8"><style>${css}</style></head><body>${S[i]}${i<4?wm(1300):''}</body></html>`);
await pg.goto('file://'+f,{waitUntil:'load'});await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(200);
await pg.screenshot({path:path.join(__dirname,`polly-${i+1}.jpg`),type:'jpeg',quality:92});}
await b.close();fs.unlinkSync(f);})();
