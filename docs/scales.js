// The scales a player collects. What the card says about each one is in texts.js (scale.hira.about); the names are repeated there. The first song in a new scale starts with a card and a tuning that cannot be skipped.
// Hirajoshi and Nogijoshi are standard koto tunings; the others were set for these songs. Background: ndl.go.jp/kaleido/entry/24/3.html, japanese-music.com/about-koto, mtosmt.org 30.4 (Koizumi, translated by Hynes-Tawa). The story of the E sharp: Japanese Wikipedia, 荒城の月 (told by Kazuya Mori about Kunihiko Hashimoto).
export const SCALES = {
  hira: { name: 'Hirajōshi', kanji: '平調子', seal: '平', songs: ['sakura', 'sakura-long'] },
  miyako: { name: 'Miyako-bushi', kanji: '都節', seal: '都', songs: ['usagi', 'edo'] },
  nogi: { name: 'Nogijōshi', kanji: '乃木調子', seal: '乃', songs: ['kagome', 'hotaru', 'tetsudo'] },
  gate: { name: 'Miyako-bushi from A', kanji: '都節', seal: '通', songs: ['toryanse'] },
  shade: { name: 'Light and shade', kanji: '明暗', seal: '明', songs: ['zuizui'] },
  castle: { name: 'Castle minor', kanji: '荒城', seal: '月', songs: ['kojo'] },
  clear: { name: 'Clearing sky', kanji: '晴れ間', seal: '晴', songs: ['ameagari'] },      // Hirajōshi with one note raised; the piece loads after the menu (duets.js)
  skip: { name: 'Skip four and seven', kanji: '四七抜き', seal: '四', songs: ['mushi', 'soran'] },
  major: { name: 'Do re mi', kanji: '長音階', seal: '洋', songs: ['furusato', 'ode'] },
};
export const scaleOf = song => Object.keys(SCALES).find(k => SCALES[k].songs.includes(song));
