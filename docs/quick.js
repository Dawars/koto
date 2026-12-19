// Can this browser calculate the koto live? Some cannot: GrapheneOS's Vanadium and the iPhone's Lockdown Mode switch the JavaScript compiler off, which makes calculations 20 to 50 times slower, and may lack WebAssembly or sound threads.
// ?light=1 in the address forces the light way, ?light=0 the full one.
import { fits } from './modal-kernel.js'; import { watchAlive } from './alive.js';
export const SLOW = 20;
export function stepTime() {                                                    // nanoseconds for one simple step, the best of a few short runs; stops as soon as it is clearly fast
  const a = new Float64Array(1024); let best = 1e9; for (let r = 0; r < 4 && best > 10; r++) { const t = performance.now(); for (let i = 0; i < 1e5; i++) a[i & 1023] = a[(i - 7) & 1023] * .99 + i * 1e-9; best = Math.min(best, (performance.now() - t) * 10); } return best;
}
const ask = typeof location === 'undefined' ? null : new URLSearchParams(location.search).get('light');
export const alive = typeof window === 'undefined' ? null : watchAlive({ getItem: k => localStorage.getItem(k), setItem: (k, v) => localStorage.setItem(k, v), removeItem: k => localStorage.removeItem(k) }, window, matchMedia('(pointer: coarse)').matches);
export const why = ask === '1' ? 'asked' : ask === '0' ? '' : alive?.why ? alive.why : !fits() ? 'no WebAssembly' : typeof AudioWorkletNode === 'undefined' ? 'no sound thread' : stepTime() > SLOW ? 'slow JavaScript' : '';
export const light = !!why;
