// The page "Your paths": the map with a path for each region (map.js), the songs of a region behind it, and the two rounds, the line everybody starts with. The rules, what is open and what comes next, are in progress.js.
// Loaded a moment after the menu works (play.js), so that the first page stays small.
import { ROUND, ROUND2, REGIONS, PATH, ORDER, PETALS, played, playedIn, roundPlayed, roundDone, roundNext, nightNext, stopsDone, nextStop, mapOpen, regionOf } from './progress.js'; import { t as tr, num } from './texts.js'; import { draw, emblem } from './map.js'; import { SCORES } from './kotomen.js';
// A small padlock, drawn as a line like the other pictures.
const lockPic = () => { const NS = 'http://www.w3.org/2000/svg', v = document.createElementNS(NS, 'svg'); v.setAttribute('viewBox', '0 0 24 24'); v.setAttribute('class', 'lock'); v.setAttribute('aria-hidden', 'true'); const p = document.createElementNS(NS, 'path'); p.setAttribute('d', 'M5.5 11h13v8.5h-13zM8.5 11V8a3.5 3.5 0 0 1 7 0v3'); v.append(p); return v; };
// Where song i stands when a row holds `cols` of them, and where the line reaches it from: the rows run to the right and back to the left by turns, with a bend at the end of each.
export const place = (i, cols) => { const row = Math.floor(i / cols), k = i % cols, back = row % 2; return { row: row + 1, col: back ? cols - k : k + 1, from: !i ? '' : cols === 1 ? 'above' : k ? back ? 'right' : 'left' : back ? 'bend-right' : 'bend-left' }; };
// o: what the page has already (play.js). play(song, level) starts a song at full speed: practice earns nothing, so a song of the path is never played slowly.
export function pathsPage({ $, el, st, keep, petals, tricks, known, techsOf, stopName, needText, isOpen, regionOpen, waitsFor, allOpen, songOf, best13, scaleOf, petalsOf, mineOf, allPetals, withPetals, flowerOf, sealOf, mode, hush, preview, taste, regionNamed, toSchool, toRoad, menu, play }) {
  const sheet = document.createElement('link');
  sheet.rel = 'stylesheet';
  sheet.href = 'paths.css' + (globalThis.VERSION ?? '');
  const stylePath = () => { if (!sheet.isConnected) document.head.append(sheet); };
  let stopAt = ['sakura', 'easy']; const isRound = id => id === ROUND.id || id === ROUND2.id;
  const didStop = (id, level) => petals.passed.includes(`${id} ${level}`), adds = (id, level) => { const below = ORDER[ORDER.indexOf(level) - 1]; return techsOf(id, level).filter(k => !below || !techsOf(id, below).includes(k)); };      // adds: the techniques a harder version brings
  // The version of a song to play next: the first one that is open and not played yet, or else the hardest one that was played.
  const versionOf = id => ORDER.slice(0, 2).find(l => !didStop(id, l) && isOpen(petals.passed, id, l)) ?? ORDER.slice(0, 2).findLast(l => didStop(id, l)) ?? 'easy';
  const formOf = id => regionNamed(st.map)?.at?.[id] ?? (st.map !== ROUND.id ? versionOf(id) : st.ahead ? ORDER.slice(0, 2).find(l => !didStop(id, l) && isOpen(petals.passed, id, l)) ?? 'normal' : 'easy');      // the round: Easy, or up to Normal. at: the koto school, where each piece has one level
  function mapUp() {
    if (st.map !== 'map') return; const box = $('chart'), { svg, seats, sides } = draw(box.clientWidth, box.clientHeight), up = nextStop(petals.passed), all = PATH.length, n = PATH.filter(id => played(petals.passed, id)).length, held = document.activeElement?.dataset?.region;
    $('mapCount').textContent = [n === all ? tr('path.all', { all }) : tr('path.count', { n, all, left: all - n }), tr('path.petals', { n: allPetals(), all: 5 * withPetals().length })].join(' · ');
    box.replaceChildren(svg, ...REGIONS.map(q => { const b = el('button'), disc = el('span'), all = q.songs.length, n = playedIn(petals.passed, q), here = up && regionOf(up.song) === q; b.type = 'button'; b.dataset.region = q.id; b.className = ['land', sides[q.id], all ? '' : 'soon', here ? 'next' : '', all && !regionOpen(petals.passed, q) ? 'shut' : '', all && n === all ? 'done' : ''].filter(Boolean).join(' '); b.style.left = `${seats[q.id][0]}px`; b.style.top = `${seats[q.id][1]}px`; disc.className = 'disc'; disc.style.setProperty('--part', all ? n / all : 0); disc.append(emblem(q.id)); b.append(disc, el('b', tr(`region.${q.id}`)), el('small', !all ? tr('map.soon') : regionOpen(petals.passed, q) ? tr('map.few', { n, all }) : tr('lock.word'))); b.setAttribute('aria-label', `${tr(`region.${q.id}`)}: ${!all ? tr('map.soon') : regionOpen(petals.passed, q) ? tr('path.count', { n, all, left: all - n }) : tr('lock.word')}`); b.onclick = () => goRegion(q.id); return b; }));
    $('mapName').textContent = up ? tr('map.next', { name: stopName([up.song, up.level]) }) : tr('part.last'); $('mapText').textContent = !up ? '' : mapOpen(petals.passed) ? tr(`region.${regionOf(up.song).id}`) : tr('map.opens'); $('roundOpen').textContent = tr('round.open', { r: 1, n: roundPlayed(petals.passed), all: ROUND.songs.length }); $('nightOpen').textContent = tr('round.open', { r: 2, n: stopsDone(petals.passed), all: ROUND2.stops.length }); $('nightOpen').hidden = !night(); $('mapGo').hidden = !up; $('mapGo').onclick = () => play(up.song, up.level); if (held) box.querySelector(`[data-region=${held}]`)?.focus({ preventScroll: true });
  }
  // Round 2 shows once it has begun: after Round 1, or for everybody whose map is open.
  const night = () => roundDone(petals.passed) || mapOpen(petals.passed) || allOpen();
  // The Hungarian Route is loaded when it is opened. If that fails, the page stays where it is.
  let road = null; function goRegion(id) { if (regionNamed(id).free && !road) return void toRoad().then(m => { road = m; if (st.mode === 'menu') goRegion(id); }, () => {}); stylePath(); st.map = id; st.place = { screen: 'path', id }; mode('menu'); pathUp(); $('path').scrollTop = 0; seen(); $('stage').scrollIntoView({ block: 'start' }); $(regionNamed(id).songs.length ? 'pathGo' : 'pathBack').focus({ preventScroll: true }); }
  function pathUp() {
    const R = regionNamed(st.map), school = !!R.at, round = R === ROUND, line = R.stops, items = line ? line.filter(s => songOf(s[0])) : R.songs.filter(songOf).map(id => [id]), songs = items.map(s => s[0]), all = songs.length, passed = ([id, l]) => l ? didStop(id, l) : played(petals.passed, id), n = line ? items.filter(passed).length : playedIn(petals.passed, R), up = school ? (id => id && { song: id, level: R.at[id] })(songs.find(id => !played(petals.passed, id))) : round ? roundNext(petals.passed) : line ? nightNext(petals.passed) : nextStop(petals.passed, R.songs[0]), next = up && R.songs.includes(up.song) ? up : null, isNext = ([id, l]) => next?.song === id && (!l || next.level === l), forms = school || line ? [] : round ? st.ahead ? ORDER.slice(0, 2) : [] : ORDER, shut = !mapOpen(petals.passed);      // the round is a line on Easy: its harder versions show only to those who asked for them
    $('pathSign').replaceChildren(emblem(R.sign ?? R.id)); $('nightToo').hidden = !round || !night(); $('nightToo').textContent = tr('round.open', { r: 2, n: stopsDone(petals.passed), all: ROUND2.stops.length }); $('roundToo').hidden = !line; $('hungaryToo').hidden = !(round || line) || !shut; withBand(R); $('schoolToo').hidden = !round; $('kotomenToo').hidden = !round || !SCORES.length; $('pathBack').textContent = tr((round || line || school || R.free) && shut ? 'path.back' : 'path.map'); $('pathTitle').textContent = tr(`region.${R.id}`); $('pathAbout').textContent = tr(`region.${R.id}.about`); $('pathCount').textContent = all ? [n === all ? tr('path.all', { all }) : tr('path.count', { n, all, left: all - n }), !school && tr('path.petals', { n: [...new Set(songs)].reduce((a, id) => a + petalsOf(id), 0), all: 5 * new Set(songs).size })].filter(Boolean).join(' · ') : '';
    $('stops').classList.toggle('few', all < 3); $('stops').dataset.forms = forms.length; $('stops').dataset.line = line ? 'yes' : ''; $('pathGo').hidden = !all;
    $('stops').replaceChildren(...items.map(([id, at], i) => {
      const li = el('li'), b = el('button'), disc = el('span'), steps = el('div'), open = isOpen(petals.passed, id, at ?? 'easy'), done = passed([id, at]), here = isNext([id, at]), mine = petalsOf(id), forms_ = at ? [at] : forms; li.className = done ? 'done' : here ? 'next' : open ? 'later' : 'locked'; if (i && passed(items[i - 1]) && open) li.classList.add('gone'); li.dataset.stop = id; if (at) li.dataset.at = at;
      b.type = 'button'; b.className = 'song'; disc.className = 'disc'; disc.append(open ? flowerOf(mineOf(id)) : lockPic()); b.append(disc, el('b', tr(`song.${id}.title`))); b.setAttribute('aria-label', `${i + 1}. ${tr(`song.${id}.title`)}: ${at ? `${tr(`level.${at}.name`)}, ` : ''}${tr(done ? 'path.done' : here ? 'menu.next' : open ? 'path.later' : 'lock.word')}, ${tr('menu.petalsOf', { n: mine })}`); b.onclick = () => { const l = at ?? formOf(id); stopUp(id, l); seen(); taste(id, l); };
      steps.className = 'forms'; steps.append(...forms_.map(l => { const s = el('button'), was = didStop(id, l), may = isOpen(petals.passed, id, l), more = l === 'easy' ? [] : adds(id, l); s.type = 'button'; s.dataset.level = l; s.className = `${was ? 'was' : may ? 'may' : 'shut'}${more.length > 3 ? ' many most' : more.length > 2 ? ' many' : ''}`; s.append(el('span', tr(`level.${l}.name`)), ...more.map(k => sealOf(k, true))); s.setAttribute('aria-label', `${stopName([id, l])}: ${[tr(was ? 'path.done' : may ? 'path.later' : 'lock.word'), ...more.map(k => tr(`tech.${k}.name`))].join(tr('join.list'))}`); s.onclick = () => { stopUp(id, l); seen(); taste(id, l); }; return s; })); li.append(b, ...(forms_.length ? [steps] : [])); return li; }));
    if (!all) { $('stopName').textContent = tr('map.wait'); $('stopText').textContent = ''; return; } const at = next ?? (line ? { song: line[0][0], level: line[0][1] } : { song: songs.find(id => !school && petalsOf(id) < 5) ?? songs[0] }); stopUp(at.song, at.level ?? formOf(at.song)); rows();
  }
  // On the Hungarian Route the accompaniment can be switched off; hungary.js keeps that. A song that is just being tasted is heard anew.
  let band = null; function withBand(R) {
    if (!R.free) return void band?.remove(); if (!band) { const i = el('input'); band = el('label'); band.className = 'check'; band.id = 'withBand'; i.type = 'checkbox'; i.onchange = () => { road.backing.on = i.checked; taste(...stopAt); }; band.append(i, el('span', tr('road.backing'))); }
    band.firstChild.checked = road.backing.on; $('pathCount').before(band);
  }
  // The songs stand in rows of four (five of them in one row), and the line turns at the end of each: to the right, down, back to the left. On a phone held upright they are a list, or rows of three while no versions hang below them, and of two in Round 2, where each has one.
  const upright = matchMedia('(max-width: 620px)'); upright.addEventListener('change', () => { if (st.map && st.map !== 'map') rows(); });
  function rows() {
    const box = $('stops'), all = box.children.length, cols = Math.min(all, upright.matches ? +box.dataset.forms ? 1 : box.dataset.line ? 2 : 3 : all === 5 ? 5 : 4); box.style.setProperty('--cols', Math.max(1, cols)); box.classList.toggle('turns', cols > 1 && all > cols); box.classList.toggle('list', cols === 1 && upright.matches);
    [...box.children].forEach((li, i) => { const { row, col, from } = place(i, cols); li.style.gridArea = `${row} / ${col}`; li.dataset.from = from; });
  }
  // Scrolls only as far as needed to see the whole card of the chosen song above the bar at the bottom.
  function seen() { const p = $('path'), li = p.querySelector('#stops .chosen'); if (li) p.scrollTop = Math.max(li.offsetTop + li.offsetHeight - (p.clientHeight - p.lastElementChild.offsetHeight - 12), Math.min(p.scrollTop, li.offsetTop - 8)); }
  // The chosen song and version: what the song is, what a harder version adds to it, or what it still has to give, and the button that plays it.
  function stopUp(id, level) {
    stopAt = [id, level]; const done = didStop(id, level), wait = waitsFor(petals.passed, id, level), best = +keep.get(best13(id, level), 0), mine = mineOf(id), left = PETALS.filter((_, k) => !mine[k]), list = ks => ks.map(k => tr(`tech.${k}.name`).toLowerCase()).join(tr('join.list')), again = level !== 'easy', more = adds(id, level);
    for (const li of document.querySelectorAll('#stops li')) { const on = li.dataset.stop === id && (!li.dataset.at || li.dataset.at === level); li.classList.toggle('chosen', on); li.firstChild.setAttribute('aria-pressed', on); for (const b of li.querySelectorAll('.forms button')) b.setAttribute('aria-pressed', on && b.dataset.level === level); }
    const fresh = done || again && !regionNamed(st.map).at ? [] : [scaleOf(id) && !known.has(scaleOf(id)) && tr('path.newScale', { name: tr(`scale.${scaleOf(id)}.name`) }), ...more.filter(k => !tricks.has(k)).map(k => tr(`tech.${k}.name`).toLowerCase())].filter(Boolean);
    const R = regionNamed(st.map), link = R.link?.(id); $('stopName').textContent = R.at ? tr(`song.${id}.title`) : `${stopName([id, level])} · ${tr('menu.petalsOf', { n: 5 - left.length })}`;
    $('stopText').textContent = (done ? [best && tr('menu.best', { points: num(best) }), R.at ? tr(`song.${id}.about`) : left.length ? tr('path.missing', { what: left.map(k => tr(`petal.${k}`)).join(tr('join.list')) }) : tr('path.full')] : [wait && needText(wait, id), again && !R.at ? more.length ? tr('path.again', { what: list(more) }) : tr('path.notes') : !wait && tr(`song.${id}.about`), fresh.length > 0 && tr('path.new', { what: fresh.join(tr('join.list')) })]).filter(Boolean).join(tr('join.text'));
    if (link) { const a = el('a', link[1]); a.href = link[0]; a.target = '_blank'; a.rel = 'noopener'; $('stopText').append(' ', a); }
    $('pathGo').disabled = !!wait; $('pathGo').textContent = tr(wait ? 'lock.button' : done ? 'done.retry' : 'path.play');
  }
  $('pathGo').onclick = () => play(...stopAt); $('roundOpen').onclick = () => goRegion(ROUND.id); for (const b of ['nightOpen', 'nightToo']) $(b).onclick = () => goRegion(ROUND2.id); $('roundToo').onclick = () => goRegion(ROUND.id); $('hungaryToo').onclick = () => goRegion('hungary'); for (const id of ['school', 'kotomen']) $(`${id}Open`).onclick = $(`${id}Too`).onclick = () => toSchool().then(() => goRegion(id), () => {}); $('kotomenOpen').hidden = !SCORES.length; function toMap() { stylePath(); hush(); st.map = 'map'; st.place = { screen: 'path' }; mode('menu'); $('stage').scrollIntoView({ block: 'start' }); mapUp(); $('mapGo').focus({ preventScroll: true }); } new ResizeObserver(() => { if (st.map === 'map') mapUp(); }).observe($('chart'));
  $('pathBack').onclick = () => { const id = st.map, trial = id === 'school' || id === 'kotomen'; if (regionNamed(id).free && !mapOpen(petals.passed)) return goRegion(roundDone(petals.passed) ? ROUND2.id : ROUND.id); if ((isRound(id) || trial) && !mapOpen(petals.passed)) { hush(); $('mapBack').onclick(); return; } toMap(); (id === ROUND.id ? $('roundOpen') : id === ROUND2.id ? $('nightOpen') : trial ? $(`${id}Open`) : document.querySelector(`[data-region=${id}]`))?.focus({ preventScroll: true }); }; $('mapBack').onclick = () => { st.map = false; st.place = menu; mode('menu'); preview(); document.querySelector('#rounds [aria-current]')?.focus({ preventScroll: true }); };
  // open: what "Your paths" shows first: the round the player is in, until the map is open.
  function journey({ steps, path }, openPath, previewStage) {
    const japan = mapOpen(petals.passed), current = japan ? 2 : roundDone(petals.passed) ? 1 : 0;
    const hint = $('routeHint');
    hint.textContent = '';
    [ROUND, ROUND2, null].forEach((r, i) => {
      const button = $(['firstRound', 'secondRound', 'pathOpen'][i]);
      const name = r ? tr('journey.round', { r: i + 1 }) : tr('journey.japan');
      const badge = el('span'), locked = i > current;
      badge.append(r ? emblem(r.sign) : button.querySelector('svg'));
      button.classList.toggle('upcoming', locked);
      if (locked) badge.append(lockPic());
      else if (i < current) badge.append(el('b', '✓'));
      button.replaceChildren(badge, el('span', name));
      button.setAttribute('aria-label', name + (locked ? ' · ' + tr('lock.word') + ' · ' + tr('own.listen') : i < current ? ' ✓' : ''));
      if (locked) button.removeAttribute('aria-haspopup');
      else button.setAttribute('aria-haspopup', 'dialog');
      if (i === current) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
      button.onclick = () => {
        if (!locked) return openPath(r?.id);
        hint.textContent = i === 2 ? tr('map.opens') : tr('lock.after', { what: tr('region.round1') });
        previewStage(i === 2, hint.textContent, button);
      };
    });
    const count = tr('map.few', { n: steps.filter(s => s.done).length, all: steps.length });
    $('pathFew').textContent = japan ? tr('region.' + path) + ' · ' + count : count;
    $('homeSteps').hidden = japan;
    $('mini').replaceChildren();
    if (japan) {
      const { svg, seats } = draw(600, 185, 'mini-');
      const [x, y] = seats[path];
      // The nationwide and sea routes have no single location on land.
      const symbolic = ['japan', 'sea', 'hungary'].includes(path);
      const marker = symbolic ? emblem(path) : document.createElementNS(svg.namespaceURI, 'circle');
      const attrs = symbolic ? { x: x - 28, y: y - 28, width: 56, height: 56 }
        : { cx: x, cy: y, r: 14, fill: '#c52d36', stroke: 'white', 'stroke-width': 5 };
      for (const [k,v] of Object.entries(attrs)) marker.setAttribute(k, v);
      svg.append(marker);
      $('mini').append(svg);
      return;
    }
    $('homeSteps').replaceChildren(...steps.map(({ id, difficulty, done, current }, i) => {
      const node = el('li', done && !current ? '✓' : num(i + 1));
      node.title = !songOf(id) ? tr('menu.loading') : difficulty ? stopName([id, difficulty]) : tr(`song.${id}.title`);
      node.setAttribute('aria-label', node.title + (done ? ' ✓' : ''));
      node.classList.toggle('passed', done);
      if (current) node.setAttribute('aria-current', 'step');
      return node;
    }));
  }
  return { journey, emblem, map: toMap, region: goRegion, open() { if (mapOpen(petals.passed) || allOpen()) toMap(); else goRegion(roundDone(petals.passed) ? ROUND2.id : ROUND.id); } };
}
