const { chromium } = require('playwright'); const fs=require('fs');
(async () => { const d='/tmp/claude-0/s/125358087111/scratchpad/mock/';
  const b = await chromium.launch(); const p = await b.newPage({ viewport:{width:1600,height:1200}, deviceScaleFactor:1 });
  await p.goto('file://'+d+'closed.html'); await p.waitForTimeout(500); await p.screenshot({path:d+'m_closed.png'});
  for (const i of process.argv[2].split(',')) { fs.writeFileSync(d+'o.html', fs.readFileSync(d+'open.html','utf8').replace('SPREAD','s'+i+'.jpg'));
    await p.goto('file://'+d+'o.html'); await p.waitForTimeout(500); await p.screenshot({path:d+'m_open'+i+'.png'}); }
  await b.close(); })();
