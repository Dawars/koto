# Show pieces: one for each stage

Fifteen backdrops of "Your koto" are also stages of "Play together", with a place, a season and listeners of their own: cats in a park at dusk, ghosts in a graveyard, fish in kimono. Each has one piece of about two minutes that shows the place, the listeners, and one thing a koto can do. Fourteen are our own from the first note. The fifteenth, Lánchíd, sets four old Hungarian folk songs; its page says where the tunes come from.

Two kotos are played by people (with more players both are doubled), and **both parts have to be fun to play**: the tunes belong to the kotos, and neither of them only accompanies (see below). Shakuhachi, shamisen and bass koto accompany, and nobody plays them.

Each piece is one file, `<id>.mjs`, with its story in `<id>.md`. `../show.mjs` loads them. Since 25 December 2026 they are in "Play together", as provisional pieces that are still being revised. After every change run `node scores/bundle.mjs`, which puts them into the game.

| Piece | Stage | Length | With the two kotos | The idea | How the two kotos share it |
|---|---|---|---|---|---|
| `hatsuhi` Hatsuhi, the first sunrise | `newyear` | 2:15 | shakuhachi, shamisen, bass koto | Two throws of a fifth, a tumble, two claps. The F sharp is the sun and is missing until it rises | The throws go to and fro, and whoever rests sends each one back. In the dark both pluck far in; the light comes with the tone |
| `yukimi` Yukimi, looking at the snow | `winter` | 2:16 | shamisen, bass koto | Nobody plays on the first beat, it belongs to the snow, until a load of it falls from a branch | *Yuki ga* from one koto, *furu* from the other; the long line changes hands from bar to bar |
| `hina-no-yoru` Hina no yoru, the night of the dolls | `dolls` | 1:59 | shakuhachi, shamisen, bass koto | A small hop climbs the seven steps of the doll stand, one string higher each time | One koto runs up, the other lands. The empress sings on koto 1, the emperor on koto 2, lower and rounder |
| `taki-nobori` Taki-nobori, up the waterfall | `carp` | 2:17 | shamisen, bass koto | Three climbs in the rhythm of the cheering clap, 3 3 7; the third goes over | The child is koto 1, mother and father are koto 2; a climb and its mirror image |
| `amadare` Amadare, drops from the eaves | `rain` | 2:12 | shakuhachi | Drops are counted in threes over a beat in fours; an F becomes an E when the sun comes | The count is shared drop by drop, a clear one and a round one; the tunes change hands after almost every line |
| `hoshiai` Hoshiai, the meeting of the stars | `stars` | 2:12 | shakuhachi | A poem of 5 7 5 7 7 notes over a river | They never strike together until they meet. The far star plucks far in, comes nearer, and goes away again |
| `hanabi` Hanabi, fireworks | `fireworks` | 2:10 | shakuhachi, shamisen, bass koto | A shot, a wait, a burst half a tone brighter; the crowd calls the names of the makers | One shoots, the other calls. On the river koto 1 is the reflection of koto 2, half a bar later |
| `chiru-momiji` Chiru momiji, falling maple leaves | `autumn` | 2:17 | shakuhachi | A leaf with a bright and a dark side falls from koto to koto, closer and closer together | The leaf lands on A in koto 1, clear, and on A flat in koto 2, round |
| `ryugu` Ryūgū, the palace under the sea | `ryugu` | 2:15 | shakuhachi, bass koto | The rhythm of a name, and the same tune suddenly old when the box is opened | They call each other, koto 2 from the deep. In the sea the echo comes closer, a bar, half a bar, a beat |
| `taketori` Taketori, the bamboo cutter | `kaguya` | 2:25 | shakuhachi | A tune that grows note by note like the child, and two tunes at once in the farewell | Each says what the other has said and adds a note. The axe is hard, its echo round |
| `hyakki-yagyo` Hyakki yagyō, the night parade of a hundred spirits | `spirits` | 2:25 | shamisen, bass koto | A march in five whose echo is one beat too short; daylight gives the beat back | One marches, the other is the echo, and they change every two bars; the umbrella is koto 1, the lantern koto 2 |
| `hyu-dorodoro` Hyū-dorodoro, what ghosts sound like | `graves` | 2:13 | shakuhachi, shamisen, bass koto | A waltz with nothing on ONE, because ghosts have no feet | One is the skeleton, hard, and one the floating lady, round; then they change, then both at once |
| `buranko` Hitori buranko, alone on the swing | `playground` | 2:22 | shakuhachi | A swing in six beside an empty one in seven, and a call that is answered at the end | The girl and the empty swing, whose chain creaks; half way they change swings |
| `zwiefacher` Zwiefacher, a Bavarian dance in two and three | `wiesn` | 1:59 | shakuhachi, shamisen, bass koto | A leap that lands one string too low, and is right in the shorter bar | The leap goes to and fro, whoever does not have it stamps and claps; koto 2 is the tuba, and the mountains |
| `lanchid` Lánchíd, the Chain Bridge at dusk | `budapest` | 2:29 | shakuhachi, shamisen, bass koto | Four Hungarian folk songs, slow first, then faster, and two of them at the same time | Line by line, then two songs at once. The other bank echoes, and the tone gets clearer lamp by lamp |

## Both kotos are fun to play
After the first listening the user said: "each player koto need to be fun to play, not just accompaniment. I feel like the main tune is played on other instruments." Measured, that was right: koto 2 was in front for a tenth of the time, and in some parts the shakuhachi sang for most of it. So:
1. **Every tune belongs to the kotos**, the first, the second and the third. In every bar one of them has it, or both. The others hold a tone, shadow a line softly, answer in a hole with two or three notes, or keep the beat. They never have a tune of their own.
2. **Each koto has the tune for at least half of the time**, alone or with the other. They change places often, mostly after every line of two or four bars, and nobody waits for it longer than 16 seconds.
3. **Ways to share a tune**, most of them old:
   - *line by line* (kakeai 掛合): one asks, the other answers; first every four bars, then two, one, half a bar.
   - *note by note* (uchi-chigai 打って違い): it is only there when both play. One has the front halves of the beats, the other the back halves; or every third note is the other's.
   - *a little apart* (zure ずれ): the same tune a bar, a beat or half a beat later, or an octave lower.
   - *two tunes at once* (dan-awase 段合せ), each heard alone before, and then the players change places (dan-gaeshi 段返し).
   - *together*: in octaves, or with a second voice in the same rhythm. For the high points.
4. **Whoever does not have the tune has something one can hum:** the answer in its holes, the hook slower or upside down, a bass that walks with the chord after the beat, a rhythm of its own, stamps and claps. Never the same broken chord for more than two bars. It has to work on Easy, too: the notes without `_` alone make a line.
5. **Each koto gets something to show off:** a slide, a run, a tremolo, a scrape, pushes on long notes.
6. **The last line and the last chord belong to both.**
7. **Whoever listens plucks a little further in.** Near the end bridge a string sounds hard and clear, further along the string soft and round. Teachers pluck 2 to 3 cm from the end, and go further in for upbeats and for the accompaniment. So whoever does not have the tune is 3.5 dB softer and 5 cm further along, by itself (`LISTEN` in `../../docs/duets.js`). Where a story asks for more, the score says so: `place`, and the signs `o`, `oo` and `'`. An echo, a reflection, the dark, the deep sea are round; an axe, a bone, a clock, an iron chain are hard. Where both kotos have the same line they pluck at the same place, so that they sound alike.

Every part says bar by bar who has the tune (`lead`), and `node scores/lead.mjs <id>` checks the shares. With sound (`try.mjs <id> sound`) it also listens: the two kotos together are the loudest for at least 85 % of the time (80 % when all three others play), and the koto with the tune is at least 4 dB above all others. `lanchid.mjs` is the example.

## Two fingers, and the shape of a line
The third version of all fifteen is by Codex (25 December 2026), taken over note for note at the user's wish. It moves no beat and leaves every tune with the kotos. What it adds is one tool with values for each piece, `phrased` in `../../docs/shows.js`:
- **Two strings at once at most**, in the music itself, three to eight strings apart (`grips` moves the second string where the written pair lies closer or further). The game would allow more: where the music has three at once the koto plays the middle one by itself, so that a third string is a question of sound and not of fingers. A held note ends where an answer comes that a second finger could not reach. The distance is a proposal for phones and has not been measured.
- **Pressure:** the first stroke of a bar is a little stronger, the middle of the bar carries, the end gives way. Every part has an arc in decibels, bar by bar, for whoever leads (`arcs`).
- **The left hand** leans on long notes only after they have been struck and is back before they end (`sway`), on strings 4 to 10.
- **The shakuhachi breathes:** a tone comes from a little below and ends before the next breath (`breath`), and where a koto has the last word it lets go.

## The file
```js
// Name, in one line. The task of the piece in one sentence.
export const hook = ['drops', 0, 4];      // part, from beat, to beat: the figure that should stay in the ear, where it stands for the first time
export default function ({ piece, bend, strings, flute, sangen, bass, bars, times, rests, up, soft, plain }) {
  const ONE = strings('D3 G3 A3 A#3 D4 D#4 G4 A4 A#4 D5 D#5 G5 A5'), TWO = strings('D3 G3 A3 A#3 D4 D#4 G4 A4 A#4 D5 D#5 G5 A5');      // 13 strings each, between D3 and D#6. The two may differ
  const HOOK = 'A4 .5,n:A4 .5,r .5,D5+n:D4 .5,r .5,n:A#4 .5,A4 .5,n:G4 .5';
  return bend(piece({
    id: 'example', title: 'Example', scene: 'rain', even: true, expressed: true, strings: ONE, second: TWO,
    both: true,                                   // two people play, and neither only accompanies
    bar: 4,                                       // beats in a bar; a part may have its own (bar: 3.5). For 6/8 write bar: 3 with notes of .5, for a swung 4/4 bar: 6 with pairs of 1 and .5
    taste: [1, 0, 15.9],                          // the line the menu plays: number of the part (from 0), from beat, to beat. 3 to 9 seconds with 8 notes or more
    players: [flute(.6), sangen(1.15), bass(.09)], // how loud; these are good values to begin with, with the shakuhachi written soft (`_`). flute(.5, { lowest: 64 }) is the shakuhachi in E, sangen(.95, strings('D3 G3 D4')) another tuning, bass(.08, strings('… 17 names')). Leave out who does not play
    sections: [
      { name: 'eaves', bpm: 96, mark: 'mp', lead: '1 1 1/2 2', one: [bars(HOOK, 'r 4'), rests(2, 4)], two: bars('D3 1,A3_ 1,D4_ 1,A3_ 1', 'G3 1,D4_ 1,G4_ 1,D4_ 1'), band: [rests(2, 4), rests(2, 4), rests(2, 4)] },
      { name: 'drops', bpm: 96, lead: '…', one: ['…', '…'], two: ['…', '…'], band: ['…', '…', '…'] },
    ],
  }), { eaves: [[0, 84], [8, 92]], drops: [[0, 92], [28, 92], [32, 80]] }, [['eaves', 4], ['drops', 24]]);
}
```
- **`bpm` is the same in every part:** the fastest the piece ever goes. How fast it really goes stands in the second argument of `bend`, as points `[beat in the part, speed]`; between two points it changes evenly, and a part that is not named goes on as the one before ended. No point may be faster than `bpm`.
- **`mark`** (`pp p mp mf f ff`) holds for the kotos from the start of its part on. Always mark the first part. The third argument of `bend` lists swells, `[part, beat]` or `[part, beat, mark]`: from there the loudness moves evenly to the next mark. In an `f` or `ff` part shamisen and bass koto play louder by themselves, like the kotos. In a soft part the band knows nothing of the marks: there the shakuhachi is louder than the koto unless it is written `_`. On the bass koto a bare finger (`p`) is 12 dB softer than a pick.
- **`place`** says for every bar where along the strings each koto plucks: `place: ['0', '1 1 .5 0']`, koto 1 and koto 2. `0` as usual, `1` ten centimetres further in (a fifth of a short string), `2` twice that, dark and hollow, `-1` close to the end bridge; `0>1` moves within the bar, `0/1` changes in its middle, and the last one holds to the end of the part. `null`: by itself, as `lead` asks for.
- **`lead`** says for every bar who has the tune: `1` koto 1, `2` koto 2, `12` both at once, `1/2` koto 1 in the first half of the bar and koto 2 in the second (for a pick-up), `-` nobody. Whoever does not have it is played about 3.5 dB softer, by itself.
- **Several lines in `one` or `two`** sound together. The first is what the player plucks on every level, the second what lies under it.
- **`phrased(piece({ … }), { grips, sway, breath, arcs, … })`** shapes the finished notes, before `bend` gives them their speed. What each value means stands beside the function in `../../docs/shows.js`. A piece without it is played as it is written.
- **Helpers:** `bars(a, b, c)` joins bars, `times(4, a)` repeats, `rests(8, 4)` eight empty bars of 4, `up(text, 5)` the same five half tones higher, `soft(text)` and `plain(text)` with and without `_` on every note, `round(text)` with `o` on every note.

## How notes are written
Bars are separated by `|`, notes by `,`. Only sharps: B flat is `A#`, E flat is `D#`. Every bar has to be full.

| Koto | |
|---|---|
| `F#4 .5` | a note of half a beat; `r 1` a rest |
| `D5+n:D4 1` | two strings at once, the first is the tune |
| `G3/D4/A4/D5 2` | a rolled chord; the last note falls on the beat |
| `n:` `f:` before a note | the player's from Normal on, only on Hard, in both kotos. What a level leaves out the koto plays by itself. In a chord each note may have its own: `D3!+n:A3+f:D4 1` |
| `_` `!` after it | soft (accompaniment, never the player's on Easy), stressed |
| `D3- 1` | a little softer, and still the player's on Easy: for the line of whoever accompanies |
| `A4° 1` | harmonic, sounds an octave higher; only with `n:` or `f:` |
| `A4^1 2` `D5^2~ 2` | push after the pluck by a half or whole tone; `~` lets it go again; `^1@.5` after half a beat. Held longer than its note, into the next bar: `D5^2@1 1 3` is written as one beat and stays pressed for three |
| `A4v1 1` | pull: it sinks a half tone and comes back |
| `A4t1 1` `D5t2 1` | a quick touch of the left hand after the pluck |
| `D5w 2` | the left hand sways a long note |
| `*A4 4` `*D4+A4 4` | tremolo; only with `n:` or `f:` |
| `>13-1 2` `>1-13 1.5` | slide over the strings, in two beats |
| `~G3 4 4` | four scrapes in four beats, always Hard |
| `A4p 1` `A4- .25` | plucked with the bare finger; back-stroke |
| `A4o 1` `A4oo 1` `A4' 1` | plucked further along the string, round; twice as far, dark; close to the end bridge, hard. Before other signs: `D5ow! 2`, `E4po_ 1`. For a whole rolled chord it stands on the last note (`G3/D4/A4o 2`), also `*D4+A4o 4`, `>13-1o 2`. Inside single quotes write `\'` |

| Shakuhachi | |
|---|---|
| `A5 2` `-G5 1` | a tone with its own breath; the breath goes on |
| `/G5 1` | the pitch slides there |
| `=G5 2` | nothing new begins, the tone before is held on, also over a bar line and into the next part. (`-G5` after G5 is the same breath with a tap of the finger) |
| after it | `^` from half a tone below, `w` sway, `_` very soft, `!` blast of air, `'` sharp start, `<` swells, `>` sinks, `.` short |

| Shamisen | |
|---|---|
| `D3 1` `D3+A3 1` | a stroke down; two strings |
| after it | `u` up-stroke, `h` plucked by the left hand, `t` hammered, `x` stopped at once, `!` strong, `_` soft; `/A3 1` slides there |

| Bass koto (17 strings, C2 to E4 unless tuned otherwise) | |
|---|---|
| `D2 2` `D2+A2 1` | a note; two strings |
| after it | `p` bare finger, `°` harmonic, `^1` push, `x` stopped at once, `!` strong, `_` soft; `*D2 4` tremolo, `>1-9 2` slide |

## What the hands can do
`node scores/check.mjs <id>` says when one of these is broken.
- **Levels, the same for both kotos.** Easy: one string at a time, at least .36 s from note to note, and the tune can be recognised from it. Normal: more than .24 s, two strings at once, 1.3 times as many notes as Easy. Hard: more than .143 s, 1.2 times as many as Normal. More than two strings at once are never asked for, because phones are the main device and leave two thumbs and two index fingers: where the music has three, the koto plays the middle one by itself. So half beats are for Easy up to 84 beats a minute (above that every second one gets `n:`), for Normal up to 124, and quarter beats for Hard up to 104. On Easy each player has something to pluck at least every seven seconds, and on every level koto 2 has 70 to 143 % of the notes of koto 1.
- **The left hand** presses, touches, sways and pulls only on strings 4 to 10, in both kotos. A second and a half lie between a push or pull and the next push, pull or harmonic.
- **Easy has slides and pushes**, Normal harmonics, pulls and tremolos too, Hard also scrapes. Each piece has at least one slide on Easy. No other note of the same koto falls into a slide, a tremolo or a scrape.
- **No string twice within a tenth of a second.**
- **Started together, no two players make a second, seventh or tritone.** One after the other everything is allowed. A piece that wants such a clash says how many: `rough: 4`.
- **Shakuhachi:** a breath lasts less than 9 seconds, with a rest after it now and then; from its lowest note (D4; E4 on the shorter one) two octaves up. Its open notes sound best: D F G A C on the usual one, E G A B D on the shorter.
- **Shamisen:** up to an octave above each open string; the hand does not leap more than five half tones in .4 s.
- **A note at the start of a tremolo of the same koto** (`D3- 3` in one line, `n:*A3+D4 3` in the other) is plucked on Easy, where the koto rolls the tremolo; from Normal on the player rolls it.

## Worth knowing
Found out by the composers while they measured.
- **A soft note (`_`) is accompaniment:** on Easy the koto always plays it. What an Easy player is to pluck is written without `_`.
- **A quick note without a string of its own** can be pressed: `A4^1@.1 .5 .4` is a B flat for half a beat, on the string of A.
- **To accompany is not to disappear.** When the tunes had moved to the kotos the shamisen lay ten decibels behind them, and the user asked at once whether it had been removed. Aim for 4 to 8 dB below the louder koto for the shamisen, 8 to 12 for the shakuhachi (it holds while the kotos die away: at 7 it leads again in every quiet part), 5 to 10 for the bass koto (`lead.mjs` says how far it is, measured in each ear and added: some strings of the koto are in opposite phase left and right, and in mono they lose up to 10 dB), and let the shakuhachi sound for more than a third of the piece: long tones, a second voice in slow notes, a short answer in a hole.
- **A blown tone lasts and a plucked one dies**, so a shakuhachi that is as loud as the koto on paper covers the tune.
- **Marks:** two marks within a tenth of a second become one. A swell towards a new part has to end a little earlier.
- **Further along the string** (`o`) the fundamental gets stronger and everything above the fourth partial 10 to 30 dB weaker. A low string then sounds about 3 dB softer to the ear, a middle one as loud, a high one 1 to 3 dB softer. `oo` costs a low string 8 dB: for echoes, not for a tune.
- **A bare finger** changes the colour of a koto, not its loudness. On the bass koto it is 12 dB softer, and the bass koto's B2 and C3 sound far louder than its other strings.
- **A push** takes a tenth of a second and is heard best half a beat after the pluck. High strings fade quickly, D6 by 30 dB in a second.
- **A slide of the shakuhachi** lasts .22 s at most; a slow glide is a chain of half steps.
- **`x` on the bass koto** stops the string at the end of the written length: a dry stroke is `D2x .25,r .75`.
- **A long note that sways** does so in the game under the finger of whoever holds it. The recordings let it sway as written.

## What makes them worth hearing
From the notes on composing (`../composing.md`) and from listening to earlier songs of ours.
1. **One picture, one task.** The task is one sentence, written down first.
2. **A hook** of one or two bars with a rhythm that is recognised when it is only clapped, a hole or a note off the beat, and one step that is not expected. It is heard within ten seconds and comes back at least six times, a little different each time.
3. **Questions and answers.** Phrases come in pairs, one open, one closed. A second tune contrasts: longer notes, higher, another rhythm. The highest note of the piece is kept for one place.
4. **The bass goes somewhere.** Each bar has a lowest note, and those notes make a line of their own.
5. **Few notes, many colours.** Most strings are in five-note scales. Ornaments of the left hand on 14 to 22 % of the tune's notes, on those that matter.
6. **The pulse goes through.** Nobody stops it except where the story means it, and then the bars before prepare it: softer, slower, one tone held across.
7. **Speed is a curve, never a step.** Not more than about 15 % from bar to bar.
8. **A new part grows out of the old one.** Its figure begins under the end of the one before.
9. **Who has begun stays**, softer if need be. Nobody disappears for half a minute.
10. **A piece arrives.** It does not thin out or stop. The end is written first: the hook once more with everybody, slower over five bars and more, a way down or up to the home note, one last chord that all play together, and time for it to ring. How it rings out belongs to the story of the piece: the lamps go on from bank to bank, a clock ticks once more, the last drop falls. (The first versions all ended with the same gesture, koto 2 upwards and the shakuhachi down to the home note. That was a formula.)
11. **Nothing is said twice.** An event that a koto makes is not doubled by the others, a silence stays silent, and the shakuhachi does not finish a phrase that the kotos have already finished.
12. **The listeners are in the music.** What they do is heard: they call, clap, drum on their bellies, sit down one by one.

## Scripts
All from the root of the repository.
- `node scores/try.mjs <id>` runs all the checks at once in two seconds; `node scores/try.mjs <id> sound` also plays the piece into a file and measures how loud everybody is, in about twenty.
- `node scores/lead.mjs <id>` who has the tune; `node scores/lead.mjs <id> <folder of the sound> <part>` how loud everybody is in every bar of that part.
- `node scores/roll.mjs <id> [part]` writes the score as text, everybody under each other. `node scores/sheet.mjs <id>` writes a page to read.
- `node scores/joins.mjs <id>` speed of every bar, open places, who is silent for long, the end. `node scores/hooks.mjs <id>` counts the hook. `node scores/alike.mjs [folder] <id>` compares the tune with the others here.
