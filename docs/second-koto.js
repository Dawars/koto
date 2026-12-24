// A second koto for duets: its own strings and body, heard through the same microphone, room and clock as the first. Made only when a duet is first played; silent, it costs almost nothing.
import { meshFile } from './sound.js';
export function secondKoto(sound, { params, volume }) {
  let node = null, ready = null, here = null, there = null; const q = { get node() { return node; } };
  q.begin = lengths => ready ??= new Promise(ok => {
    if (sound.node.app) { node = sound.node.second(lengths, meshFile ? 'mesh' : 'sketch'); ok(); }      // in the iPhone app: from the app's own sound thread, as the first
    else { const c = sound.ctx; node = new AudioWorkletNode(c, 'koto', { numberOfInputs: 0, outputChannelCount: [2], processorOptions: { lengths, body: meshFile ? 'mesh' : 'sketch', mesh: meshFile } });
    here = new StereoPannerNode(c); there = new StereoPannerNode(c); sound.node.disconnect(); sound.node.connect(here).connect(sound.bus); node.connect(there).connect(sound.bus);
    node.port.onmessage = () => { node.port.onmessage = null; ok(); }; }                  // its first message: it is built and running
    q.later({ type: 'set', params: params() }); q.later({ type: 'volume', value: volume() });
  });
  q.later = m => { node?.port.postMessage(m); };
  q.watch = (f, only = null) => { if (!node || node.app) return; node.port.onmessage = f && (({ data }) => { if (data.look) f(data); }); q.later({ type: 'watch', on: !!f, keep: only }); };      // what its wood does, for the live glow (glow-live.js), as sound.watch for the first koto
  q.apart = on => { if (!node) return; if (node.app) { sound.node.port.postMessage({ type: 'pan', value: on ? -0.35 : 0 }); q.later({ type: 'pan', value: 0.35 }); } else { here.pan.value = on ? -0.35 : 0; there.pan.value = 0.35; } };      // sit the two kotos side by side
  return q;
}
