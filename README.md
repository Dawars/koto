# Koto simulator

A Japanese koto simulated in the browser: 13 strings, moving bridges, and a 3D body computed with finite elements. Pluck, push, pull, play harmonics, retune, play whole pieces, and watch the wood and strings vibrate in slow motion.

```
node demo/serve.mjs        # then open http://localhost:8123 (needs WebGPU for the 3D views)
cd demo && npm test        # physics checks
```

| Folder | Contents |
|---|---|
| `demo/` | The website and sound engine. Details, checks and known faults: `demo/README.md` |
| `body_fem/` | Koto body: resonances, sound radiation, export to the demo |
| `calibration/` | Fits the simulator to recordings (recordings not included) |
| `room/` | Room shape and echoes |
| `research_notes/`, `reports/` | Sources and the research report |

It is a simulation for playing and learning, not a measured copy of a real instrument. Recordings, video pictures and sheet music used for measuring belong to their owners and are not in this repository, so the calibration scripts need your own.
