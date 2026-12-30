/* Only keeps the little year on the toolbar icon up to date. */
if (typeof PTM === 'undefined') importScripts('core.js');

async function paint() {
  const s = await PTM.load();
  chrome.action.setBadgeBackgroundColor({ color: '#F6C453' });
  chrome.action.setBadgeTextColor({ color: '#2A2140' });
  chrome.action.setBadgeText({ text: s.on ? String(s.year) : '' });
}
chrome.runtime.onInstalled.addListener(paint);
chrome.runtime.onStartup.addListener(paint);
chrome.storage.onChanged.addListener(paint);
