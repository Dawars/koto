# Koto sound: what each tier calculates, and what it needs

As of 2026-12-23. Code read: `docs/` on `main` at 7862253 (`quick.js`, `sound.js`, `koto-processor.js`, `light-sound.js`, `second-koto.js`, `saver.js`, `together*.js`) and `ios/`. The graphics side is in [Koto graphics tiers](Koto%20graphics%20tiers.md).

**Since then:** the iPhone app was given up on 2026-12-25 and its code removed from the repository. iPhones play the website in Safari. What this report says about the app is history.

**In short:** there are four ways the koto is heard.
1. **The live koto, calculated in full:** 13 strings joined to all 718 body resonances, on the browser's audio thread in WebAssembly.
2. **The same on phones, but sized to the phone:** it starts at the 289 resonances heard most, and grows or shrinks with the time the phone has.
3. **Stored notes:** recordings of the same simulation, made beforehand, for browsers too slow to calculate.
4. **The iPhone app:** the same C engine runs natively on iOS's real-time audio thread, with all 718 resonances and a 5 ms buffer.

What a tier needs is mostly CPU speed with a working JavaScript compiler, WebAssembly and an audio thread (`AudioWorklet`). The graphics chip plays no part in the sound.

## The tiers

| Tier | Where | Resonances | Needs | Missing compared with full |
|---|---|---|---|---|
| Full live | computers; `?light=0` anywhere | 718 | WebAssembly, `AudioWorkletNode`, a JavaScript compiler (step test under 20 ns) | nothing |
| Phone live | touch screens (`FEW` in `play.js`) | 289 at the start, then 60–718 as the phone allows | the same | the quieter resonances, while the phone can't afford them; they come back between songs |
| Battery saver | Low Power Mode or the setting | at most 180 (`EASY` in `sound.js`) | the same | as above, fixed lower |
| Stored notes | slow JavaScript, no WebAssembly, no audio thread, a phone that can't keep 60 resonances, `?light=1`, or the setting | none calculated; 506 kB of notes (`notes.mp3`) | only the browser's own sound player | strings ringing along with each other; the pick's tone changing with strength |
| iPhone app | `ios/`, the native app | 718 (the duet partner 289) | iOS; nothing from the web view | nothing; lower delay than the website |

How the tier is chosen at page load (`quick.js` `decide()`):
- `?light=1` forces stored notes and `?light=0` the full live koto. The settings menu can choose "live" or "stored" too.
- With no WebAssembly or no audio thread, the game uses stored notes.
- `stepTime()` times a short loop. Over 20 ns a step means the JavaScript compiler is off, as on GrapheneOS's Vanadium without JIT or with iPhone Lockdown Mode, where code runs 20 to 50 times slower. Then stored notes are used.
- If the live koto stopped twice before on this device (`alive.js`), it starts with stored notes.

## The live koto

**The engine:**
- `docs/engine/koto.c` (605 lines), built to WebAssembly for the website and compiled natively for the iPhone app.
- 13 strings × 2 directions × 2 segments of digital waveguides, joined to a modal body. The bridge equations are solved exactly on every sample.
- The body's 718 resonances come from the finite-element model (`body-mesh.bin`, 1.8 MB packed). It is loaded after the game starts and is not part of the 250 kB first load.
- `koto-engine.js` is the same engine in JavaScript, kept line by line in step, for the tests.

**Where the finger plucks** (`pluckAt` in `docs/strings.js`, 2026-12-23): in free play and in songs a finger plucks the string at the place it touched. At the rings it plucks where the pick always did, 1.15 cm from the end; further along it plucks as much further along, at most a little short of the middle, and from the rings towards the end bridge it moves evenly closer, down to 6 mm at the bridge. A tap on or past the end bridge plucks 6 mm from it, so the whole end of the koto can be tapped. Keys, MIDI and the koto's own notes use the usual place. The same force plucks louder further along (19 dB from 1 to 15 cm), so the strength is made up for (`evenly`) and only the colour changes: at 15 cm the sound is rounder and less bright (brightness 371 Hz against 971 Hz at the rings), as loud within 1 dB.

**After the engine** (`sound.js`): a convolution room (`ConvolverNode`), a tone filter, a soft limiter and the volume. The duet partner shares the room and the clock.

**Cost:** the work grows roughly as 176 + K, for K resonances (timed in Safari's and Chrome's engines).
- A Mac in the browser at 718 resonances used 27% of the time each audio block allows.
- An iPhone 13 Pro in Safari at 289, with No 3D, used 43%.

## Phones: sized to the device

`koto-processor.js` `balance()` measures the audio thread every 2 seconds (750 blocks; the clock there counts whole milliseconds).
- **Time to spare** (under 60%): it adds resonances up to what should take under 45%, but never again as many as were once too many. New ones are added only while no string sounds, because changing them mid-note could click.
- **Too busy, first:** it asks the page once to draw less. The game then gives up the live 3D koto for the still one.
- **Too busy, then:** the quietest resonances go, down to 60.
- **Hopeless:** if even 60 are over 85% twice, the page switches to stored notes.
- The order of the resonances, the loudest first, is in `order.json`, made by `tools/order_modes.mjs`.

**Battery saver** (`saver.js`): a page may not ask whether the device saves battery, so the game looks at what it can see.
- Safari halves the frame rate in Low Power Mode.
- Chrome's Energy Saver lowers it too, and Chrome tells how full the battery is.
- Vanadium always says "full and charging", so there the switch in the settings is the only way.
- While saving, the koto keeps at most 180 resonances.

## Stored notes

`light-sound.js` plays notes worked out beforehand by the same simulation (`tools/make_notes.mjs`), through the browser's own sound player. It takes the same messages as the audio thread, so the game doesn't know the difference.
- The whole set is 506 kB, loaded only for this tier.
- Loudness was matched to the live koto (1.5 dB), and so was plucking without the pick.
- Missing: strings that ring along with each other, the pick's tone changing with strength, and where the finger plucks.
- The live glow on the wood comes from the live sound, so stored notes always come with the glow worked out beforehand (`glow-bake.js`).

## Duets and together mode

**Duet partner** (`second-koto.js`): it has its own strings and body, heard through the same room and clock. It is made only when a duet is first played and costs almost nothing while silent.

| Where | Partner |
|---|---|
| Computers | live, from the same audio thread |
| Phones in the browser | stored notes, so that the player's own koto keeps the phone's time |
| iPhone app | live, from the app's audio thread, 289 resonances |

**Together mode:**
- The sound plays either on the big screen or on each phone (`VOICES = ['screen', 'phones']`), chosen in the room's setup on any phone.
- The big screen also plays what nobody plays: the koto's own notes and the parts of players who are away.
- The big screen uses the same tier choice as the game (`way.sound`). On a TV with slow JavaScript, that means stored notes.
- The phones don't send where a finger plucked, so with the sound on the big screen every note is plucked at the usual place.

## Delay

- **Website:** an `AudioContext` with `latencyHint: 'interactive'` at 48 kHz, and the worklet works in blocks of 128 samples (2.7 ms). On top of that comes the browser's and the system's own output buffer, which a page can't change. It differs between browsers and devices.
- **Delay setting:** it shifts the blossoms against the sound, and `delay.js` helps to set it by tapping along. It can make up for a steady delay but not for a varying one.
- **iPhone app:** a 5 ms buffer on iOS's real-time audio thread. That's why the app feels quicker than Safari.
- **TVs:** picture and sound processing can add a lot of delay; the TV's Game mode helps. The delay setting covers what is steady.

## Devices

Approximate, from general knowledge and the measurements above; to be checked on the devices themselves.

| Device | Likely sound tier |
|---|---|
| Mac, Windows or Linux computer, current browser | full live, 718 |
| iPhone 13 Pro, Safari | phone live, about 289, sometimes more between songs |
| iPhone, the app | 718 |
| Pixel 8a, Vanadium with JIT | phone live |
| Pixel 8a, Vanadium without JIT | stored notes |
| Steam Deck, Xbox (Edge) | full live, likely |
| Smart TV browser | stored notes, likely: slow processors; a few may run phone-sized live sound |

## Open questions

- Delay of the output path on each device, in ms, measured with the delay wizard.
- How many resonances a Pixel 8a with JIT settles at, and an iPhone after a few songs.
- Whether any TV browser passes the 20 ns step test and runs the live koto.
- Whether a smaller live tier would beat stored notes on TVs: fewer than 60 resonances, or the strings with a simple body.
