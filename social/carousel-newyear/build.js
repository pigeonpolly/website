// Карусель Instagram «New year in bed»: новогодние картины Полли 2022–2025 и пасхалки (по историям Алины)
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const B='file:///home/user/website/site/images/bird/', D='file://'+__dirname+'/';
const S0='file:///home/user/website/site/images/';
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
const k22=1000/757;
const S=[
slide('2022-pigeon-polly-celebrates-new-year-first-time-in-the-bed',561/757,330,
 t(60,60,`every ${c(YEL,'new year')}<br>my pigeon spends ${c(PINK,'in bed')}`,'font-size:58px'),
 t(60,1180,`because she can 🛌 · 2022`,`font-size:38px;color:${YEL}`),
 [[640,240,'olivier salad,<br>of course',460*k22,350*k22,PINK,85]]),
slide('2023-pigeon-polly-celebrates-new-year',848/1280,330,
 t(60,60,`2023: ${c(PINK,'same bed')}`,'font-size:56px'),
 t(60,1230,`one of my favourite holidays 🎄`,`font-size:32px;color:${YEL}`),
 [[400,170,'photo of<br>mr. chew',640,60,YEL,45],[60,1060,'phone on silent.<br>burnout',110,620,'#fff',60],[560,1060,'the rookie<br>on the laptop',850,390,PINK,85],[740,170,'my vice:<br>dirty dishes',950,240,'#fff',50]]),
slide('2025-pigeon-polly-celebrates-new-year',869/1280,330,
 t(60,60,`2025: ${c(PINK,'still in bed')}`,'font-size:56px'),
 t(60,1230,`phone still on silent. still making salads 🥕`,`font-size:30px;color:${YEL}`),
 [[220,170,'a snake:<br>year of the snake',430,30,YEL,60],[700,180,'squid game<br>just came out',860,400,PINK,80],[60,1080,'cola became fanta',90,510,'#fff',50]]),
`<div class="bg" style="background-image:url(${S0}postcards/ny-tree.gif);filter:blur(30px) brightness(.45);transform:scale(1.2)"></div>
${t(60,60,`want polly to wish<br>your friend a ${c(YEL,'happy new year')}?`,'font-size:52px')}
<div style="position:absolute;left:60px;top:330px;width:960px;height:641px;border-radius:24px;background:url(${S0}postcards/ny-tree.gif) center/cover;image-rendering:auto;transform:rotate(-2deg);box-shadow:0 20px 50px rgba(0,0,0,.55)"></div>
${t(60,1060,`send a living postcard with a note<br>${c(PINK,'pigeonpolly.com/postcards')}`,'font-size:40px')}`];
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1350}});const f=path.join(__dirname,'_t.html');
for(let i=0;i<S.length;i++){fs.writeFileSync(f,`<html><head><meta charset="utf-8"><style>${css}</style></head><body>${S[i]}${i<4?wm(1300):''}</body></html>`);
await pg.goto('file://'+f,{waitUntil:'load'});await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(200);
await pg.screenshot({path:path.join(__dirname,`newyear-${i+1}.jpg`),type:'jpeg',quality:92});}
await b.close();fs.unlinkSync(f);})();
