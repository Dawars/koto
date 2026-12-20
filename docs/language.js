// The language of the game. play.html has chosen it before anything else ran (the choice from the settings, else the first language of the browser that is here, else English) and written it into <html lang>.
// This module loads the one list that is needed and puts its words into the page. play.js imports it, so everything there starts with the right words. Without the list (no connection, for example) the game stays English.
import { language, fill } from './texts.js';
export const LANGUAGES = { en: 'English', de: 'Deutsch', es: 'Español', fr: 'Français', hu: 'Magyar', ja: '日本語' };      // each in its own words, so that everybody finds theirs
const root = globalThis.document?.documentElement;
if (root && root.lang !== 'en' && root.lang in LANGUAGES) {
  try { language(root.lang, (await import(`./texts.${root.lang}.js`)).default); fill(document); } catch (e) { root.lang = 'en'; console.warn('words:', e.message); }
}
root?.classList.remove('wait');      // until now the English words were hidden (play.css)
// The choice in the settings. The page starts again with the new words and opens the settings once more, so that the choice can be seen and changed back.
export function chooser({ box, radio, el, keep, again = history.state?.settings }) {
  const d = el('div'); for (const [code, name] of Object.entries(LANGUAGES)) { const l = el('label'), i = radio('lang', code, () => { keep.set('game-lang', code); const q = new URLSearchParams(location.search); q.delete('lang'); history.replaceState({ settings: true }, '', location.pathname + (`${q}` && `?${q}`)); location.reload(); }); i.checked = code === root.lang; l.lang = code; l.append(i, name); d.append(l); } box.append(d);
  if (again) history.replaceState(null, '', location.href); return !!again;
}
