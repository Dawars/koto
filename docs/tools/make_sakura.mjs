// "Sakura Sakura" (traditional melody), arranged for this demo so that every technique appears. node tools/make_sakura.mjs
import { readTab } from '../score.js'; import { writeFileSync } from 'node:fs';
const tab = `
一 - 五○ - 七○ - 六ヒ -
二七 七 八 -   二七 七 八 -   三七 八 九 八   七 八/七 六ヒ -
一五 四 五 六   五 五/四 三 -   三七 八 九 八   七 八/七 六ヒ -
一五 四 五 六   五 五/四 三 -   二七 七 八オ -   二七 七 八 -   五 六 八/七 六ヒ   一五 - - -
七○ 七○ 八○ -   七○ 七○ 八○ -   三/七 八 四/九 八   三/七 八/七 二/六 -
五○ 四○ 五○ 六○   五○ 五○/四○ 三○ -
二/五/七/為 五/七 三/五/八/巾 五/八   二/五/七/為 五/七 三/五/八/巾 五/八   七為 八巾 九/オ九 八巾   七為 八/七 六斗ヒ -
五十 四九 五十 六斗   五十 五/四 三八 -   七 七 八オ -   七為 七為 八巾 -
五 六 八/七 六ヒ   五 - 四ヒ -   一五十○ - - -
`;
const p = readTab(tab, { bpm: 66, title: 'Sakura Sakura (さくらさくら)' }); p.about = 'Traditional melody, arranged for this demo to show every technique. Not taken from a recording or a published score.';
for (const [i, n] of p.notes.entries()) n.g = +(0.42 + 0.16 * Math.sin(i / 9) + (n.t % 3.64 < 0.5 ? 0.1 : 0)).toFixed(3); if (p.notes.some(n => n.s < 0)) throw 1; writeFileSync(new URL('../pieces/sakura.json', import.meta.url), JSON.stringify(p)); const c = {}; for (const n of p.notes) c[n.tech] = (c[n.tech] ?? 0) + 1; console.log(p.notes.length, 'notes', p.seconds.toFixed(0), 's', c);
