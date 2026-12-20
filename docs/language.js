// The language of the game. play.html has chosen it before anything else ran (the choice from the settings, else the first language of the browser that is here, else English) and written it into <html lang>.
// This module loads the one list that is needed and puts its words into the page. play.js imports it, so everything there starts with the right words. Without the list (no connection, for example) the game stays English.
import { language, fill } from './texts.js';
export const LANGUAGES = { en: 'English', de: 'Deutsch', es: 'Español', fr: 'Français', hu: 'Magyar', ja: '日本語' };      // each in its own words, so that everybody finds theirs
const root = globalThis.document?.documentElement;
if (root && root.lang !== 'en' && root.lang in LANGUAGES) {
  try { language(root.lang, (await import(`./texts.${root.lang}.js`)).default); fill(document); } catch (e) { root.lang = 'en'; console.warn('words:', e.message); }
}
root?.classList.remove('wait');      // until now the English words were hidden (play.css)
// Remembers a language and starts the page again with it, on the same screen. The address says it too, so a copied link opens in this language.
function speak(code, more) { try { localStorage.setItem('game-lang', code); } catch { /* private window: the address is enough */ } const q = new URLSearchParams(location.search); q.set('lang', code); history.replaceState({ ...history.state, ...more }, '', `${location.pathname}?${q}${location.hash}`); location.reload(); }
// "Back" may lead to an address from before the choice. The page stays in its language, and the address follows it.
globalThis.window?.addEventListener?.('popstate', () => { const q = new URLSearchParams(location.search); if (!q.has('lang') || q.get('lang') === root.lang) return; q.set('lang', root.lang); history.replaceState(history.state, '', `${location.pathname}?${q}${location.hash}`); });
// The choice in the menu, also on the very first screen.
const menu = globalThis.document?.getElementById?.('lang');
if (menu) { for (const [code, name] of Object.entries(LANGUAGES)) { const o = document.createElement('option'); o.value = code; o.lang = code; o.textContent = name; menu.append(o); } menu.value = root.lang; menu.onchange = () => speak(menu.value); }
// The choice in the settings. The page starts again with the new words and opens the settings once more, so that the choice can be seen and changed back.
export function chooser({ box, radio, el, keep, again = history.state?.settings }) {
  const d = el('div'); for (const [code, name] of Object.entries(LANGUAGES)) { const l = el('label'), i = radio('lang', code, () => speak(code, { settings: true })); i.checked = code === root.lang; l.lang = code; l.append(i, name); d.append(l); } box.append(d);
  if (again) history.replaceState({ ...history.state, settings: undefined }, '', location.href); return !!again;
}
