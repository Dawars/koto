// Checks of what other people see of the game before they open it: the preview card in chat apps. node test/share.test.mjs
import { readFileSync, existsSync } from 'node:fs';
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; }, here = f => new URL('../' + f, import.meta.url), SITE = 'https://dawars.me/koto/';
const tags = html => Object.fromEntries([...html.matchAll(/<meta (?:property|name)="([^"]+)" content="([^"]*)"/g)].map(m => [m[1], m[2]]));
// width and height of a JPEG, from its first frame header
const jpegSize = b => { for (let i = 2; i < b.length;) { const m = b[i + 1], n = b.readUInt16BE(i + 2); if (m >= 0xc0 && m <= 0xc2) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; i += 2 + n; } return [0, 0]; };
export function card(file, url) {
  const t = tags(readFileSync(here(file), 'utf8')), pic = t['og:image'] ?? '', local = pic.startsWith(SITE) ? pic.slice(SITE.length) : '';
  ok(t['og:title'] && t['og:description']?.length >= 60 && t['og:description'].length <= 200 && t.description && t['og:url'] === url && t['twitter:card'] === 'summary_large_image', `${file}: title, text and address for preview cards`);
  if (!ok.pics?.has(local)) { (ok.pics ??= new Set()).add(local); const there = local && existsSync(here(local)), b = there ? readFileSync(here(local)) : Buffer.alloc(0), [w, h] = there ? jpegSize(b) : [0, 0]; ok(there && b.length < 300e3 && w === 1200 && h === 630 && +t['og:image:width'] === w && +t['og:image:height'] === h && t['og:image:alt'], `${file}: the picture ${local || pic} is in the site, ${w} × ${h}, ${Math.round(b.length / 1000)} kB (chat apps want less than 300)`); }
}
card('index.html', SITE); card('play.html', SITE + 'play.html');
// a page for each song, where challenge links point: its card names the song, and the page opens the game with what stands after the #
{ const { IDS } = await import('../replay.js'), { cardPage } = await import('../tools/make_cards.mjs'), old = IDS.filter(id => !existsSync(here(`c/${id}/index.html`)) || readFileSync(here(`c/${id}/index.html`), 'utf8') !== cardPage(id)); ok(!old.length, `every song has its page for challenge links${old.length ? `. Run node tools/make_cards.mjs for: ${old}` : ''}`);
  for (const id of IDS.slice(0, 2)) card(`c/${id}/index.html`, `${SITE}c/${id}/`); ok(/location\.replace\("\.\.\/\.\.\/play\.html" \+ location\.search \+ location\.hash\)/.test(cardPage('sakura')) && /Can you beat me at Sakura\?/.test(cardPage('sakura')), 'the page hands the performance on to the game'); }
console.log(fails ? `${fails} FAILED` : 'all checks passed'); process.exit(fails ? 1 : 0);
