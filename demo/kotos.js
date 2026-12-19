// The fitted kotos: one per video, plus the shared average. Made by calibration/export_kotos.py.
export const loadKotos = () => fetch('kotos.json').then(r => r.ok ? r.json() : []).catch(() => []);
export function fillPicker(sel, list, apply) {
  const by = {}; for (const k of list) { const g = by[k.group] ??= Object.assign(document.createElement('optgroup'), { label: k.group }); g.append(new Option(k.label, k.id)); } sel.append(...Object.values(by)); if (!list.length) { sel.append(new Option('Standard', '')); sel.disabled = true; return; }
  const go = () => { const k = list.find(q => q.id === sel.value); if (!k) return; sel.title = k.about ?? ''; apply(k); try { localStorage.setItem('koto', k.id); } catch { /* private window */ } }; let old = null; try { old = localStorage.getItem('koto'); } catch { /* private window */ } if (list.some(k => k.id === old)) sel.value = old; sel.addEventListener('change', go); go();
}
