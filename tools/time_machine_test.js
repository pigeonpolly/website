// node tools/time_machine_test.js [папка для снимков] — нужен сервер: cd site && python3 -m http.server 8766
// Архив, Wikipedia и HN подменены: проверяем правила дат, «не нашли», устаревшие ответы, вёрстку 390/1440.
const { chromium } = require('playwright'), assert = require('assert');
const out = process.argv[2], U = 'http://127.0.0.1:8766/time-machine/';
(async () => {
  const b = await chromium.launch(), errs = [];
  await Promise.all([390, 1440].map(async w => {
    const c = await b.newContext({ viewport: { width: w, height: w > 500 ? 1000 : 844 }, deviceScaleFactor: out ? 2 : 1 }), p = await c.newPage(); c.setDefaultTimeout(8000);
    p.on('pageerror', e => errs.push(w + ' ' + e.message));
    let down = false, asked = [];
    const J = (r, o) => r.fulfill({ json: o, headers: { 'access-control-allow-origin': '*' } });
    const px = { contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9"><path fill="#8AA9A0" d="M0 0h9v9H0z"/></svg>' };
    await c.route(u => !u.href.startsWith('http://127.0.0.1'), async r => {
      const u = new URL(r.request().url());
      if (down && !/google|gstatic/.test(u.host)) return r.abort();
      if (u.pathname === '/wayback/available') {
        const ts = u.searchParams.get('timestamp'), s = u.searchParams.get('url'); asked.push(ts);
        if (/shut/.test(s)) return J(r, { archived_snapshots: {}, error: { message: 'query failed with status_code=403' } });
        const saves = /old/.test(s) ? ['20130301000000', '20150102000000'] : /new\./.test(s) ? ['20200101000000'] : [];
        const near = saves.sort((x, y) => Math.abs(x.slice(0, 8) - ts.slice(0, 8)) - Math.abs(y.slice(0, 8) - ts.slice(0, 8)))[0];
        return J(r, { archived_snapshots: near ? { closest: { available: true, timestamp: near, status: '200' } } : {} });
      }
      if (u.host === 'web.archive.org') return r.fulfill({ contentType: 'text/html', body: '<body style="background:#fec;font:20px Verdana"><h1>Welcome to my old site!!!</h1><a id=x href="https://pigeonpolly.com" target="_top">leave</a>' });
      if (/wikipedia/.test(u.host)) { if (u.searchParams.get('srsearch') === 'slow') await new Promise(k => setTimeout(k, 900)); return J(r, { query: { search: u.searchParams.get('srsearch') === 'zzqq' ? [] : [{ title: 'Watercolor painting <b>' }] } }); }
      if (/algolia/.test(u.host)) return J(r, { hits: /zzqq/.test(u.href) ? [] : [{ title: 'Show HN: a frog', url: 'http://old.example/frog', created_at: '2013-02-03T00:00:00Z' }, { title: 'bad', url: 'javascript:alert(1)', created_at: '2013' }] });
      if (/commons/.test(u.host)) return J(r, { query: { pages: { 1: { index: 1, title: 'File:Old frog.jpg', imageinfo: [{ timestamp: '2010-01-01T00:00:00Z', thumburl: 'https://upload.wikimedia.org/a.jpg', descriptionurl: 'https://commons.wikimedia.org/a', extmetadata: { Artist: { value: '<img src=x onerror=boom()>Ann' }, LicenseShortName: { value: 'CC BY 3.0' } } }] }, 2: { index: 2, title: 'File:AI frog.jpg', imageinfo: [{ timestamp: '2024-01-01T00:00:00Z', thumburl: 'https://upload.wikimedia.org/b.jpg' }] } } } });
      if (/advancedsearch/.test(u.pathname)) return J(r, { response: { docs: [{ identifier: 'frog', title: 'Frog film', publicdate: '2009-01-01T00:00:00Z' }] } });
      if (/upload|services/.test(u.href)) return r.fulfill(px);
      return r.abort();
    });
    const shot = n => out && p.locator('.tm').screenshot({ path: `${out}/tm-${n}-${w}.png` });
    const see = t => p.getByText(t).first().waitFor();
    await p.goto(U); await see('Where to in 2014?'); await shot('hello');
    const go = async q => { await p.fill('#tm-q', q); await p.keyboard.press('Enter'); };
    await go('old.example'); await see('1 March 2013'); assert(asked.length > 1 && asked[0].startsWith('20141231'));
    const f = p.frameLocator('.tm-win iframe'); await f.locator('h1').waitFor(); await f.locator('#x').click(); await p.waitForTimeout(300);
    assert(p.url().startsWith(U), 'старый сайт не уводит со страницы'); await shot('site');
    await go('new.example'); await see('We haven’t found this one yet'); await shot('lost');
    asked = []; await go('shut.example'); await see('shut.example isn’t in any'); assert.equal(asked.length, 1);
    await go('watercolor frog'); await see('Show HN: a frog'); assert.equal(await p.locator('.tm-list li').count(), 2);
    await p.getByText('Show HN: a frog').click(); await see('Back to results'); await p.goBack(); await see('Show HN: a frog');
    await p.getByRole('button', { name: 'Pictures' }).click(); await p.locator('.tm-pics button').first().waitFor(); assert.equal(await p.locator('.tm-pics button').count(), 1);
    await p.locator('.tm-pics button').click(); await see('Ann, CC BY 3.0'); await p.getByRole('button', { name: 'Close' }).click();
    await p.getByRole('button', { name: 'Videos' }).click(); await see('Frog film'); await p.getByText('Frog film').click(); await p.locator('dialog iframe').waitFor(); await p.keyboard.press('Escape');
    await p.locator('dialog iframe').waitFor({ state: 'detached' });
    await p.getByRole('button', { name: 'Websites' }).click(); await see('Show HN: a frog'); await go('slow'); await see('Looking through'); await go('zzqq'); await see('Nothing on “zzqq”'); await p.waitForTimeout(1100); await see('Nothing on “zzqq”');
    down = true; await go('hello'); await see('isn’t answering'); assert.equal(await p.getByText('Open it anyway').count(), 0);
    await go('old.example'); await p.getByText('Open it anyway').click(); await see('Somewhere around 2014');
    assert.equal(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0, 'прокрутка вбок ' + w);
  }));
  await b.close(); assert.deepEqual(errs, []); console.log('ok');
})().catch(e => { console.error(e.message || e); process.exit(1); });
