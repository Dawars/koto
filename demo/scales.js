// The scales a player collects. The first song in a new scale starts with a card and a tuning that cannot be skipped.
// Hirajoshi and Nogijoshi are standard koto tunings; the others were set for these songs. Background: ndl.go.jp/kaleido/entry/24/3.html, japanese-music.com/about-koto, mtosmt.org 30.4 (Koizumi, translated by Hynes-Tawa).
export const SCALES = {
  hira: { name: 'Hirajōshi', kanji: '平調子', seal: '平', songs: ['sakura', 'sakura-long'], about: 'The classic koto tuning, credited to the blind master Yatsuhashi some 350 years ago. Two tiny half steps give it that moonlit sigh. If a koto ever made you think “ah, Japan”, it was probably this one.' },
  miyako: { name: 'Miyako-bushi', kanji: '都節', seal: '都', songs: ['usagi', 'edo'], about: '“City melody”, the sound of old Edo’s koto and shamisen. Dark, a bit mysterious, like a street lit by paper lanterns. One extra note drops in as a guest: D.' },
  nogi: { name: 'Nogijōshi', kanji: '乃木調子', seal: '乃', songs: ['kagome', 'hotaru'], about: 'Five sunny notes without a single half step, so nothing can clash. Run your finger across all the strings: whatever you hit, you meant to do that.' },
  gate: { name: 'Miyako-bushi from A', kanji: '都節', seal: '通', songs: ['toryanse'], about: 'Same city, different gate. The dark melody now starts from A, and G sneaks through as a guest. The song says going in is easy and coming back is scary. Tuning is a bit like that.' },
  shade: { name: 'Light and shade', kanji: '明暗', seal: '明', songs: ['zuizui'], about: 'Set just for this song. Two notes come twice, once dark and once bright: C with C sharp, F with F sharp. Mix them up and the mouse in the song will hear you.' },
  major: { name: 'Do re mi', kanji: '長音階', seal: '洋', songs: ['furusato', 'ode'], about: 'Seven different notes instead of the usual five. The major scale came to Japan with Western music, and school songs fell in love with it.' },
};
export const scaleOf = song => Object.keys(SCALES).find(k => SCALES[k].songs.includes(song));
