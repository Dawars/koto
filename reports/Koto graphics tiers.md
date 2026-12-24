# Koto graphics: what needs WebGL 1, WebGL 2 or WebGPU

As of 2026-12-23. Code read: `docs/` on branch `claude/mobile-quality-034d6d` (the game) and `claude/concert-lan-ded967` at 7e5111f (the "Together" big screen).

**In short:** the only thing that really uses WebGPU's extra power is the live glow of the koto: a compute pass that, every frame, adds up the shapes of the resonances sounding just then at each point of the body. In the game the koto itself stands still: that pass only colours it, from the 119 resonances that show most, at 4523 points (`body-glow.bin`). The body moves only in the 3D view on the lab and player pages, with all 718 resonances at 8252 points (`body-motion.bin`). Everything else that is drawn in 3D today uses WebGL 2. None of it uses WebGL 1, though most of it could: the still koto, the falling bridges and picks, and a simple version of the Together hall. Without WebGL 2 the game falls back to flat 2D canvas pictures. Those work everywhere, but cost a lot of pixel drawing on weak graphics chips.

## The pictures today

| Picture | File | Uses now | Without it |
|---|---|---|---|
| Live 3D koto with the live colour glow ("High quality") | `body-view.js`, `rigid: true` | WebGPU: compute shader, storage buffers, depth compare. The koto is drawn once and kept; each frame only the glow is laid over it | still koto |
| The lab's 3D view: the body moves and glows | `body-view.js` (`foldView`, on the lab and player pages) | WebGPU, as above, and the pass also moves the mesh | no 3D view |
| Still 3D koto, baked glow ("Optimized") | `still-view.js` | WebGL 2, drawn once when the camera, a bridge or the look changes | flat koto |
| Flat koto, bridges from plain faces ("Minimal") | `game-stage.js`, `ji-draw.js` | 2D canvas | always works |
| Falling bridges and picks | `loose.js` | WebGL 2 with depth (hidden behind the koto); 2D faces without it | 2D faces |
| Strings, rings, blossoms, sky; the baked glow | `game-stage.js`, `glow-bake.js` | 2D canvas, on top of the koto picture | always works |
| Together: hall, festival, Zen garden, audience | `together-world.js` | WebGL 2: shadow map, audience drawn in one call, mirror picture | painted 2D stage |
| Together: painted stage and audience | `together-stages.js`, `together-crowd.js` | 2D canvas | always works |

The order of fallback for the koto is in `game-stage.js` `start3d()`: WebGPU live view, then the WebGL 2 still koto, then the flat drawing. `quick.js` `decide()` picks the mode at page load, and the settings can change it.

## Feature by feature

| Feature | Uses now | Least it could need | Why |
|---|---|---|---|
| Live colour glow (game): how much each range moves each point | WebGPU compute over 119 shapes × 4523 points (`body-glow.bin`, 1.7 MB, 394 kB packed). Only resonances loud enough are summed | WebGL 2: the same sums in a fragment pass into a small texture (4523 points × 5 ranges, one amplitude each), read by the glow pass with `texelFetch` | WebGL 1 can do it too, with vertex texture reads (optional, though most chips have them), loops with a fixed upper bound, and 8-bit textures in place of signed ones. Precision is often only medium. The real limit is speed: up to 540,000 texture reads a frame, heavy for a TV chip. Summing only the 30 loudest resonances, or doing it 15 times a second, would fit. Without any of that, see "Glow without WebGPU" |
| Moving mesh (lab and player pages) | Same pass, the 3D movement as well | WebGL 2, as above, with a float texture of positions | WebGL 1 only with float textures in the vertex shader; not worth it for the lab |
| Lacquer gloss and glittering gold dust (moving light) | WebGPU | WebGL 2; WebGL 1 with care | The shader is long; `lacquer.js` already turns the WGSL into GLSL 300 es for the still koto. GLSL 100 lacks `flat`, integer maths and loops of unknown length |
| Lacquer and gold dust, light standing still | WebGL 2 (still koto) | WebGL 1 | A one-off picture: speed matters little |
| Paulownia grain, wood light, bridges, string ends | WebGL 2 (still koto) | WebGL 1 | Ordinary shading; the vertex array object is the only WebGL 2 call (`OES_vertex_array_object`, or bind each draw) |
| Bridges and picks hidden behind the koto while they fall | WebGL 2 depth | WebGL 1 | Plain depth test in one context |
| Together: stage, walls, lanterns, cranes, prints | WebGL 2 | WebGL 1 | Ordinary meshes and textures; `texStorage2D` becomes `texImage2D` |
| Together: audience (one draw for everybody) | WebGL 2 instancing | WebGL 1 + `ANGLE_instanced_arrays` | That extension is on nearly every WebGL 1 browser |
| Together: shadows | WebGL 2 depth texture, hardware compare (`sampler2DShadow`) | WebGL 1 + `WEBGL_depth_texture`, or depth packed into colour | Doable; see "Shadows and mirrors" |
| Together: lacquered kotos mirror the audience | WebGL 2 render to texture, mipmaps, `textureLod` | WebGL 1 + `EXT_shader_texture_lod` | Doable; see "Shadows and mirrors" |
| Together: petals, leaves, light motes | WebGL 2 | WebGL 1 | Points and quads; `gl_VertexID` (2 uses) becomes an index attribute |
| Blossoms, rings, strings, glow, sky | 2D canvas | 2D canvas | Already the least |

## Shadows and mirrors on WebGL 1 vs 2

Both can be done on WebGL 1. They are mainly a question of cost on a weak chip, not of the API.

**Shadows.** The hall draws the scene from the light into a 2048 × 2048 depth picture each frame. Each pixel then checks whether it lies behind something.
- WebGL 2 keeps depth as a texture and compares in hardware: `sampler2DShadow` with `TEXTURE_COMPARE_MODE` gives a soft 2 × 2 edge from one lookup.
- WebGL 1 needs `WEBGL_depth_texture` to read depth at all. Without it, depth is written into an ordinary colour picture, packed into its four 8-bit channels.
- There is no hardware compare: the shader reads the depth and compares itself. A soft edge takes 4–9 reads instead of one.
- High precision in fragment shaders is optional in WebGL 1, and many phone and TV chips have only medium. Packed depth then shows bands and speckles ("shadow acne").
- The stage, hall and garden never move. Their shadows could be drawn once and kept, and only the audience would need small soft spots under it.

**Mirrors.** For lacquered kotos the hall draws the audience a second time, from the kotos' side, into a 1024 × 512 picture with mipmaps. The kotos show it blurred by `textureLod`.
- Drawing into a texture works in WebGL 1; 1024 × 512 has power-of-two sides, so mipmaps work too.
- `textureLod` in a fragment shader needs `EXT_shader_texture_lod`. Without it only a mipmap bias is left, which blurs less evenly.
- WebGL 1 has no antialiasing for pictures drawn off screen (`renderbufferStorageMultisample` is WebGL 2 only), so the mirrored picture has rougher edges.
- The real cost is the second drawing of the scene in every frame. That nearly doubles the work, which a TV chip feels most.

## Glow without WebGPU

Where the live glow can't run (the still and the flat koto, and every koto on the together big screen, which always uses the still koto), the glow is worked out beforehand (`glow-bake.js`, `tools/bake_glow.mjs`, 2026-12-23).
- **The bake:** each string is plucked once on the simulated koto: all 718 resonances, in hirajoshi tuning. The body's movement is split into the same five ranges as for the live glow, and the glow of `body-view.js` is worked out on the top of the wood from the same 119 shapes and colours. Resonances driven by the same overtone are added in step, as the live view keeps them.
- **The files:** `glow.png` (one 120 × 16 strip per string, 54 kB) and `glow.json` (how strong each string glows over 3 s). They are loaded only where the live glow is missing, so they're not part of the first load.
- **Drawing:** a canvas of its own at half the dots. The sounding strings' strips are added together, laid on the top of the wood in 48 triangles, and added to the wood with `mix-blend-mode: plus-lighter` (`screen` where that is missing). Only 2D canvas is needed, so it works with WebGL 1 or no WebGL at all.
- **What it can't show:** bridges moved for another tuning, strings ringing along with each other, and the slow shimmer of the live glow. It looks more golden and less orange than the live glow.
- **It replaced** the round warm spot that was drawn at the bridge of each plucked string. The first load went down from 249.2 to 249.0 kB.

## Together big screen in a WebGL 1-only browser

Measured on this Mac with a copy of `claude/concert-lan-ded967` at 7e5111f, 1920 × 1080, one dot per pixel, WebGL 2 and WebGPU refused, one phone joined:
- All three WebGL 2 requests (the hall and two kotos) were refused, so everything fell back to the painted 2D stage. It looked complete.
- JavaScript took about 0.4 ms a frame.
- Every frame the full-screen audience canvas was cleared and redrawn from about 107 pictures. Both note layers (1162 × 1080 each, about 80 strokes and 40 fills) were redrawn too. That is about 4.6 million pixels a frame, with about 9 million pixels of canvas layers stacked.
- Frame rates there are not meaningful: the browser pane was hidden, which throttles drawing.

## Devices

Approximate, from general knowledge; to be checked on the devices themselves.

| Device | WebGPU | WebGL 2 | WebGL 1 | Graphics chip | Likely mode |
|---|---|---|---|---|---|
| iPhone, iPad (Safari 26 and later) | yes | yes | yes | strong | High |
| iPhone, iPad (older Safari) | no | yes | yes | strong | Optimized |
| Android phones (recent Chrome) | most | yes | yes | from weak to strong | High or Optimized |
| Desktop Chrome, Edge (Windows, macOS) | yes | yes | yes | strong | High |
| Desktop Firefox, Linux browsers | some | yes | yes | strong | Optimized or High |
| Xbox Series X/S (Edge) | unknown | yes | yes | strong | Optimized or High |
| Steam Deck (desktop browser) | unknown | yes | yes | medium | Optimized |
| Smart TVs (Samsung, LG, Google TV) | no | some models | yes | weak | flat today; a WebGL 1 tier would help |
| PlayStation 5, Nintendo Switch | no browser | | | | |

## Spec: a WebGL 1 tier

Goal: on a browser with WebGL 1 only (smart TVs), a simple 3D koto and a simple 3D Together hall instead of the flat pictures, at 30–60 pictures a second on a weak chip.

The order to try in each view: WebGPU, then WebGL 2, then WebGL 1, then 2D canvas.

**Still koto (`still-view.js`)**
- Shaders in GLSL 100: `attribute`/`varying`, `gl_FragColor`, no `flat`.
- The vertex array object through `OES_vertex_array_object`, or the attributes bound each draw.
- The lacquer and cloth looks as now. They are drawn only when something changes, so their cost is small.
- This also helps the normal game's "Optimized" mode on such browsers.

**Falling bridges and picks (`loose.js`)**: the same changes (GLSL 100 without its 4 `flat`, the vertex array object); the depth test needs nothing extra.

**Together hall (`together-world.js`), simple tier**
- Keep: stage, hall, festival and garden meshes, lanterns, cranes, the woodblock prints, petals and leaves (fewer), the audience in one draw with `ANGLE_instanced_arrays`.
- Leave out: the shadow map each frame (draw the still scene's shadows once, or none), the mirror for lacquered kotos (keep the polish without the reflection), antialiasing of off-screen pictures.
- Replace: `texStorage2D` with `texImage2D`, `gl_VertexID` with an index attribute, `textureLod` with `EXT_shader_texture_lod` or a mipmap bias.
- Keep `frameOf()`, `seen()` and `lookFrom()` as they are, so the kotos still line up with the hall to the pixel.
- The existing step down in resolution (`shrink`, down to about half) stays. Below that, change to the painted 2D stage while playing, as is already done when the WebGL context is lost.

**Painted 2D stage (the last fallback)**, cheaper:
- Redraw the audience at 20–30 pictures a second, or only the part of it that moves.
- Make each note layer only as big as its koto.
- Draw the audience into the same canvas as the painted hall, so fewer full-size layers are stacked.

**Testing**
- A small script loaded first in the page's `<head>`. It makes `getContext` return `null` for `webgl2` and `webgpu`, deletes `Navigator.prototype.gpu`, and sets `devicePixelRatio` to 1. Use it in a scratch copy only.
- Check that `getContext('webgl')` is used and the 3D tier shows, with the kotos lined up with the hall.
- Count the pixels redrawn per frame, and time frames with the window in view.
- Then check on a real TV: the frame rate with 1, 2 and 4 players, and that the WebGL context survives a song.

## Open questions

- Which TV models have WebGL 2, and which WebGL 1 extensions they offer (`ANGLE_instanced_arrays`, `OES_vertex_array_object`, `WEBGL_depth_texture`, `EXT_shader_texture_lod`, high-precision fragment shaders).
- Frame rates of the painted stage and of a WebGL 1 hall on a real TV, with 1, 2 and 4 players.
- Whether the Xbox's Edge has WebGPU.
- Whether TV browsers can start the pages at all: they use top-level `await` and `.at()`, which need about Chrome 92 or later, whatever the WebGL.

## Status

- 2026-12-23: the WebGL 1 tier is built on branch `claude/concert-lan-ded967`, commit c467bd3, not yet merged. Each view tries WebGL 2, then WebGL 1, then the painted stage; `?webgl=1` forces WebGL 1 on any computer. `docs/old-gl.js` maps the WebGL 2 calls to the WebGL 1 extensions and rewrites the shaders in GLSL 100; the still koto uses it too.
- On the WebGL 1 tier: no mirror in the polish; a 1024 shadow map compared in the shader, and no shadows without `WEBGL_depth_texture`; at most one dot per CSS pixel for the hall; what stands still is drawn once and kept.
- Checked on this Mac with `?webgl=1` at 1920 × 1080: the hall and both kotos drew on WebGL 1 contexts and the picture was complete. Not measured: frame rates, and anything on a real TV.
- Not changed: the note layers (`.fly`) and the painted audience.
- The first load of `play.html` is 249 kB of the 250 kB allowed.
