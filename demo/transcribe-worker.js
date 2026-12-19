import { transcribe } from './transcribe.js';
onmessage = ({ data }) => { try { postMessage({ done: transcribe(data.x, { quality: data.quality, scale: data.scale, progress: v => postMessage({ progress: v }) }) }); } catch (e) { postMessage({ error: e.message }); } };
