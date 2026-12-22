# The koto as an iPhone app

The same game as the website, with better sound on the iPhone:

- **The screen is the website itself.** The app carries a copy of `docs/` and shows it in a web view at `koto://app/play.html`, so every change to the game is in the app at its next build.
- **The koto's sound comes from the app.** `docs/engine/koto.c` runs on the phone's real-time audio thread with a 5 ms buffer. It calculates all 718 resonances, where the phone's browser manages 289 or falls back to stored notes. The website runs the same C, built into WebAssembly (`docs/koto-wasm.js`), so both play one engine. In duets the second koto also plays from the app's sound thread, on the same clock, with up to 289 resonances.

What is where:

| File | What it does |
|---|---|
| `Koto/App.swift` | the app: the web view on the whole screen, the audio session (plays with the silent switch on, 5 ms buffer), calls and alarms |
| `Koto/Bridge.swift` | the page's messages to the sound thread and its answers back; serves the game's files |
| `Koto/host.c` | the sound thread: the notes on time, then volume, trim, microphone tone, room and the soft limit, as `koto-processor.js` and `sound.js` do in the browser |
| `../docs/native-koto.js` | in the page: sends the koto's messages to the app instead of the browser's audio thread |
| `../docs/engine/` | the koto engine in C; `build.mjs` builds the WebAssembly for the website |

## Putting it on your iPhone

You need the Mac with Xcode, the iPhone and its USB cable, and an Apple account (a free one works; the app then runs for 7 days at a time and is installed again from Xcode).

1. In Xcode, open **Settings > Accounts** and add your Apple account if it is not there. Select it and note the team's ID (ten letters and digits).
2. Copy `ios/Local.xcconfig.example` to `ios/Local.xcconfig` and put your team's ID after `DEVELOPMENT_TEAM =`. Git leaves this file out, so the ID stays off GitHub. (Picking the team under *Signing & Capabilities* also works, but it writes the ID into the project file: do not commit that.)
3. Open `ios/Koto.xcodeproj`. Connect the iPhone, unlock it and tap **Trust** if it asks.
4. Only the first time: on the iPhone, turn on **Settings > Privacy & Security > Developer Mode**. The phone restarts and asks once more.
5. In Xcode, choose the iPhone at the top of the window and press **Run** (⌘R).
6. Only the first time: the iPhone says the developer is not trusted. Open **Settings > General > VPN & Device Management**, tap your Apple account and **Trust**. Then start Koto from the home screen.

If Xcode says the app id `me.dawars.koto` is taken, set another one in `Local.xcconfig` (`KOTO_BUNDLE_ID = com.yourname.koto`).

Settings and songs played are kept apart from the website's, as with another browser.

## Tests

- `node ios/test/host.test.mjs`: the sound thread against what the page does with the same engine. The samples match to about 2e-7, with buffer sizes as on a phone, and notes come in time order.
- `sh ios/test/app.test.sh`: the app's own code on the Mac with the real game page in WebKit, silent. The page opens the app's koto, keys and a song are played by it, and the strings' levels come back.
- `node docs/test/c-engine.test.mjs` (part of `npm test` in `docs/`): the C engine against `koto-engine.js` in 19 scenes, and the native build against the WebAssembly.

## Not yet

- No sound? Run the app from Xcode and look in its console (View > Debug Area) for lines that start with `Koto:`. They say when the sound output did not start, stood still and was started again, or when iOS refused the audio settings.

- High graphics shows the koto still: the body's moving glow comes from pictures of the vibration that the app's sound does not send yet.
- The delay has not been measured on a phone. The app asks iOS for a 5 ms buffer; the game's delay setting may want a fresh run of its wizard in the app.
