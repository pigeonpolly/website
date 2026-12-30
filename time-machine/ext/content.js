/* Runs on Google and YouTube search pages: sends the search to the chosen year and shows a small ticket. */
(() => {
  let ticket = null;

  // Never bounce to the same address twice in a row, in case a site rewrites it back
  function go(to) {
    const k = 'ptm-last', now = Date.now();
    try {
      const last = JSON.parse(sessionStorage.getItem(k) || 'null');
      if (last && last.to === to && now - last.t < 4000) return false;
      sessionStorage.setItem(k, JSON.stringify({ to, t: now }));
    } catch (e) { /* storage blocked: go anyway */ }
    location.replace(to);
    return true;
  }

  const isSearch = () => location.pathname === '/search' || location.pathname === '/results';
  const inPast = () => /(^|\s)before:\d{4}/.test(new URLSearchParams(location.search).get(location.pathname === '/results' ? 'search_query' : 'q') || '');

  async function apply() {
    const s = await PTM.load();
    if (s.on) {
      const to = PTM.rewrite(location.href, s);
      if (to && go(to)) return;
    }
    show(s);
  }

  function show(s) {
    if (ticket) { ticket.remove(); ticket = null; }
    if (!s.on || !isSearch() || !inPast()) return;
    if (!document.body) return document.addEventListener('DOMContentLoaded', () => show(s), { once: true });
    ticket = document.createElement('div');
    const root = ticket.attachShadow({ mode: 'open' });
    const css = document.createElement('style');
    css.textContent = `
      :host{all:initial;position:fixed;left:20px;bottom:20px;z-index:2147483000}
      div{display:flex;align-items:center;gap:10px;padding:6px 8px 6px 6px;border-radius:99px;background:#3B3054;color:#FBF4E9;font:500 14px/1.2 system-ui,sans-serif;box-shadow:0 6px 20px rgba(42,33,64,.35)}
      img{width:36px;height:36px;display:block}
      button{font:inherit;font-weight:600;cursor:pointer;border:0;border-radius:99px;padding:8px 12px;background:#F6C453;color:#2A2140}
      button:hover{background:#FFD572}
      button:focus-visible{outline:2px solid #FBF4E9;outline-offset:2px}`;
    const box = document.createElement('div'), img = document.createElement('img');
    img.src = chrome.runtime.getURL('img/icon48.png');
    img.alt = '';
    const text = document.createElement('span');
    text.textContent = s.mode === 'only' ? `You're in ${s.year}` : `Nothing newer than ${s.year}`;
    const back = document.createElement('button');
    back.textContent = 'Back to today';
    back.addEventListener('click', () => chrome.storage.local.set({ on: false }));
    box.append(img, text, back);
    root.append(css, box);
    document.body.append(ticket);
  }

  // The year changed in the popup: re-run the search the person is looking at
  chrome.storage.onChanged.addListener(async () => {
    if (document.visibilityState !== 'visible') return;
    const s = await PTM.load();
    const to = PTM.rewrite(location.href, s);
    if (to) location.replace(to); else show(s);
  });

  // YouTube changes pages without reloading
  document.addEventListener('yt-navigate-finish', apply);
  apply();
})();
