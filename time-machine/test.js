// node time-machine/test.js [folder for screenshots]
// Loads the real extension in Chromium; Google and YouTube are replaced by local stand-in pages.
const assert = require('assert'), path = require('path'), os = require('os'), fs = require('fs');
const P = require('./ext/core.js'), { chromium } = require('playwright');
const S = (o) => Object.assign({}, P.DEFAULTS, o), q = (h, k = 'q') => h && new URL(h).searchParams.get(k);
const G = 'https://www.google.com/search?', Y = 'https://www.youtube.com/results?search_query=';
assert.equal(q(P.rewrite(G + 'q=cats', S())), 'cats before:2020-01-01');
assert.equal(q(P.rewrite(G + 'q=cats', S()), 'udm'), '14');
assert.equal(q(P.rewrite(G + 'q=cats&udm=2', S()), 'udm'), '2');
assert.equal(q(P.rewrite(G + 'q=cats&udm=50', S()), 'udm'), '14');
assert.equal(P.rewrite(G + 'q=cats&udm=28', S()), null);
assert.equal(P.rewrite('https://www.google.com/maps?q=cats', S()), null);
assert.equal(P.rewrite('https://www.youtube.com/watch?v=1', S()), null);
assert.equal(P.rewrite(G + 'q=', S()), null);
assert.equal(q(P.rewrite(Y + 'cats+before:2020-01-01', S({ year: 2014, mode: 'only' })), 'search_query'), 'cats after:2014-01-01 before:2015-01-01');
assert.equal(q(P.rewrite(G + 'q=cats', S({ year: 2022 }))), 'cats before:2022-11-30');
assert.equal(q(P.rewrite(G + 'q=what+came+before:+the+egg', S())), 'what came before: the egg before:2020-01-01');
for (const u of [G + 'q=c%2B%2B+%26+%C4%81', Y + 'a%20b', G + 'q=x&tbm=nws']) for (const mode of ['until', 'only']) {
  const once = P.rewrite(u, S({ mode })); assert(once); assert.equal(P.rewrite(once, S({ mode })), null, 'must settle');
}
assert.equal(P.rewrite(P.rewrite(G + 'q=cats', S()), S({ on: false })), G + 'q=cats');

(async () => {
  const ext = path.join(__dirname, 'ext'), out = process.argv[2];
  const ctx = await chromium.launchPersistentContext(fs.mkdtempSync(path.join(os.tmpdir(), 'ptm-')), {
    channel: 'chromium', headless: true, deviceScaleFactor: 2, viewport: { width: 1000, height: 640 },
    args: [`--disable-extensions-except=${ext}`, `--load-extension=${ext}`]
  });
  await ctx.route(/google\.|youtube\.com/, r => r.fulfill({ contentType: 'text/html', body: '<body><h1>stand-in results</h1>' }));
  const sw = ctx.serviceWorkers()[0] || await ctx.waitForEvent('serviceworker');
  const id = new URL(sw.url()).host, errors = [];
  const badge = () => sw.evaluate(() => chrome.action.getBadgeText({}));
  ctx.setDefaultTimeout(8000);
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message));
  const at = (k, v) => page.waitForURL(u => u.searchParams.get(k) === v, { timeout: 5000 });
  const ticket = page.locator('button', { hasText: 'Back to today' });

  await page.goto(G + 'q=cats').catch(() => {}); await at('q', 'cats before:2020-01-01'); await ticket.waitFor();
  if (out) await page.screenshot({ path: out + '/ticket.png' });
  assert.equal(await badge(), '2019');

  // YouTube: home, then a search without a reload
  await page.goto('https://www.youtube.com/'); assert.equal(await ticket.count(), 0);
  await page.evaluate(() => { history.pushState({}, '', '/results?search_query=dogs'); document.dispatchEvent(new Event('yt-navigate-finish')); });
  await at('search_query', 'dogs before:2020-01-01'); await ticket.waitFor();

  // popup
  const pop = await ctx.newPage(); pop.on('pageerror', e => errors.push(e.message));
  await pop.setViewportSize({ width: 340, height: 600 }); await pop.goto(`chrome-extension://${id}/popup.html`);
  await pop.waitForTimeout(700);
  const h = await pop.evaluate(() => [document.body.offsetHeight, document.documentElement.scrollWidth]); console.log('popup', h);
  assert(h[0] <= 600 && h[1] <= 340, 'Chrome popups are at most 600px tall');
  if (out) await pop.screenshot({ path: out + '/popup-on.png' });
  await pop.locator('#dial').evaluate(d => { d.value = 2014; d.dispatchEvent(new Event('input')); d.dispatchEvent(new Event('change')); });
  await pop.getByLabel('Only 2014').check(); await pop.waitForTimeout(700);
  if (out) await pop.screenshot({ path: out + '/popup-2014.png' });
  assert.equal(await badge(), '2014');
  await pop.fill('#q', 'watercolor frog');
  const [img] = await Promise.all([ctx.waitForEvent('page'), pop.getByRole('button', { name: 'Images' }).click()]);
  await img.waitForURL(/google/); assert.equal(q(img.url()), 'watercolor frog after:2014-01-01 before:2015-01-01'); assert.equal(q(img.url(), 'udm'), '2');

  // back to today from the ticket
  await img.bringToFront(); await img.locator('button', { hasText: 'Back to today' }).click();
  await img.waitForURL(u => u.searchParams.get('q') === 'watercolor frog');
  assert.equal(await badge(), '');
  await page.goto(G + 'q=cats'); await page.waitForTimeout(400); assert.equal(q(page.url()), 'cats');
  await pop.reload(); await pop.waitForTimeout(500); if (out) await pop.screenshot({ path: out + '/popup-off.png' });
  assert.deepEqual(errors, []);
  await ctx.close(); console.log('all good');
})().catch(e => { console.error(e); process.exit(1); });
