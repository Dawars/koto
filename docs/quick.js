// Can this browser calculate the koto live? Some cannot: GrapheneOS's Vanadium and the iPhone's Lockdown Mode switch the JavaScript compiler off, which makes calculations 20 to 50 times slower, and may lack WebAssembly or sound threads.
// The player can also choose in the settings. ?light=1 in the address forces the light way, ?light=0 the full one.
import { fits } from './modal-kernel.js'; import { watchAlive } from './alive.js';
export const SLOW = 20;
// Safari itself, on an iPhone or iPad? All browsers there share its engine, but for the Home Screen the game sends people to Safari: others, and the small browsers inside apps, may lack "Add to Home Screen" or hide it. They add their own name, or leave out "Version" or "Safari".
export const isSafari = ({ userAgent: ua, brave }) => /Version\/[\d.]+.*Safari\//.test(ua) && !brave && !/CriOS|FxiOS|Focus|Klar|EdgiOS|OPiOS|OPT\/|OPX|DuckDuckGo|Ddg\/|GSA\/|YaBrowser|Ecosia|Vivaldi|Brave|Whale|MiuiBrowser|UCBrowser|Instagram|FBA[NV]|Line\/|; wv/.test(ua);
export function stepTime() {                                                    // nanoseconds for one simple step, the best of a few short runs; stops as soon as it is clearly fast
  const a = new Float64Array(1024); let best = 1e9; for (let r = 0; r < 4 && best > 10; r++) { const t = performance.now(); for (let i = 0; i < 1e5; i++) a[i & 1023] = a[(i - 7) & 1023] * .99 + i * 1e-9; best = Math.min(best, (performance.now() - t) * 10); } return best;
}
const ask = typeof location === 'undefined' ? null : new URLSearchParams(location.search).get('light');
export const alive = typeof window === 'undefined' ? null : watchAlive({ getItem: k => localStorage.getItem(k), setItem: (k, v) => localStorage.setItem(k, v), removeItem: k => localStorage.removeItem(k) }, window, matchMedia('(pointer: coarse)').matches);
// What to use, and why not the full way: graphics and sound are '' (full) or a reason. The glow is drawn from the live sound, so stored notes always come with the simple glow.
export function decide({ ask = null, fell = '', cannot = '', slow = () => false, graphics = 'auto', sound = 'auto' }) {
  const flat = fell === 'stopped twice' || ask !== '0' && graphics === 'flat', both = w => ({ graphics: w, sound: w, flat }); if (ask === '1') return both('asked'); if (ask === '0') return { ...both(''), flat: false }; if (fell || cannot) return both(fell || cannot);
  const s = sound === 'stored' ? 'chosen' : sound === 'live' || !slow() ? '' : 'slow JavaScript', g = graphics === 'light' || graphics === 'flat' ? 'chosen' : s === 'chosen' ? 'stored notes' : s || (graphics === 'auto' && slow() ? 'slow JavaScript' : ''); return { graphics: g, sound: s, flat };
}
// Over http some browsers have the node but not the thread it runs on, so ask for both.
export const threads = g => typeof g.AudioWorkletNode === 'function' && 'audioWorklet' in ((g.BaseAudioContext ?? g.AudioContext)?.prototype ?? {});
const kept = k => { try { return localStorage.getItem(k) || 'auto'; } catch { return 'auto'; } }; let pace = 0;
// Asked again when the settings change; way is then filled anew.
export const choose = () => decide({ ask, fell: alive.why, cannot: !fits() ? 'no WebAssembly' : !threads(globalThis) ? 'no sound thread' : '', slow: () => (pace ||= stepTime()) > SLOW, graphics: kept('game-graphics'), sound: kept('game-sound') });
export const way = typeof window === 'undefined' ? decide({}) : choose();
