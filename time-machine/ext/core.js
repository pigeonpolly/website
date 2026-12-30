/* Shared by the popup, the background script and the search pages. No network, no DOM. */
var PTM = {
  MIN: 2005,
  MAX: 2022,
  DEFAULTS: { on: true, year: 2019, mode: 'until' }, // mode: 'until' = up to and including the year, 'only' = that year

  // Google and YouTube both understand before:/after: with ISO dates, in any interface language.
  // 2022 stops the day before ChatGPT was released (30 Nov 2022).
  operators(s) {
    const before = 'before:' + (s.year >= 2022 ? '2022-11-30' : (s.year + 1) + '-01-01');
    return s.mode === 'only' ? `after:${s.year}-01-01 ${before}` : before;
  },

  strip(q) {
    return q.replace(/(^|\s)(?:before|after):\d{4}(?:[-/]\d{1,2}){0,2}(?=\s|$)/gi, '$1').replace(/\s+/g, ' ').trim();
  },

  // Where this search page should go instead, or null if it is already right (or is not a search).
  // s.on === false returns the page to the present.
  rewrite(href, s) {
    const u = new URL(href), p = u.searchParams;
    const yt = /(^|\.)youtube\.com$/.test(u.hostname);
    const google = /^www\.google\./.test(u.hostname);
    if (!(yt && u.pathname === '/results') && !(google && u.pathname === '/search')) return null;
    const key = yt ? 'search_query' : 'q';
    if (google && (p.get('tbm') === 'shop' || p.get('udm') === '28')) return null; // shopping has no dates
    const was = p.get(key) || '', clean = PTM.strip(was);
    if (!clean) return null;
    const want = s.on ? clean + ' ' + PTM.operators(s) : clean;
    let changed = false;
    if (was !== want) { p.set(key, want); changed = true; }
    if (google) {
      // udm=14 is Google's plain "Web" tab, without AI Overviews; udm=50 is AI Mode
      const udm = p.get('udm');
      if (s.on && !p.get('tbm') && (!udm || udm === '50')) { p.set('udm', '14'); changed = true; }
      if (!s.on && udm === '14') { p.delete('udm'); changed = true; }
      if (changed) p.delete('start');
    }
    return changed ? u.href : null;
  },

  link(where, q, s) {
    const e = encodeURIComponent(q);
    const base = {
      web: 'https://www.google.com/search?q=' + e,
      images: 'https://www.google.com/search?udm=2&q=' + e,
      youtube: 'https://www.youtube.com/results?search_query=' + e
    }[where];
    return (s.on && PTM.rewrite(base, s)) || base;
  },

  async load() {
    const s = Object.assign({}, PTM.DEFAULTS, await chrome.storage.local.get(['on', 'year', 'mode']));
    s.year = Math.min(PTM.MAX, Math.max(PTM.MIN, Math.round(+s.year) || PTM.DEFAULTS.year));
    return s;
  }
};
if (typeof module !== 'undefined') module.exports = PTM;
