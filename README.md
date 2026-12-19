# Koto simulator

**Play the game:** `docs/play.html`. **Koto lab:** `docs/lab.html`. `docs/index.html` opens the game.

Online: GitHub Pages serves the folder `docs/` of the branch `main` (Settings > Pages > Source: Deploy from a branch, `main`, `/docs`). GitHub only offers `/` and `/docs`, which is why the website lives there.

A Japanese koto simulated in the browser: 13 strings, moving bridges, and a 3D body computed with finite elements. Pluck, push, pull, play harmonics, retune, play whole pieces, and watch the wood and strings vibrate in slow motion.

```
node docs/serve.mjs        # then open http://localhost:8123 (needs WebGPU for the 3D views)
cd docs && npm test        # physics and game checks
```

| Folder | Contents |
|---|---|
| `docs/` | The website and sound engine. Details, checks and known faults: `docs/README.md` |
| `body_fem/` | Koto body: resonances, sound radiation, export to the demo |
| `calibration/` | Fits the simulator to recordings (recordings not included) |
| `room/` | Room shape and echoes |
| `research_notes/`, `reports/` | Sources and the research report |

Plans: `TODO.md` and `reports/Koto game design.md`.

It is a simulation for playing and learning, not a measured copy of a real instrument. Recordings, video pictures and sheet music used for measuring belong to their owners and are not in this repository, so the calibration scripts need your own.
