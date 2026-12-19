# Euphonics 7.5: tonal adjustment in the violin (Woodhouse)

> **STATUS: COMPLETE** (2026-12-18). Link supplied by the user. Read via a fetch agent's summary of the full text of 7.5, 7.5.1, 7.5.2, 7.5.3.
> 7.5.4, 7.5.5 and 7.6 are covered in violin_bridge_body_physics.md.
> M = measured, S = simulated/fitted, O = author's view.

Sources: https://euphonics.org/7-5-tonal-adjustment-in-the-violin/ , /7-5-1-modelling-the-violin-bridge/ , /7-5-2-mass-compensation-and-other-details/ , /7-5-3-complications-in-the-bridge-model/

## Method
Measure the body admittance at the bridge feet, couple it to a simple bridge model (rocking + bouncing mode),
check against measured admittance and a bridge swap, then change bridge parameters virtually and synthesise audio.

## Numbers
- Bridge masses 2.4 g normal, 1.5 g light, 3.3 g epoxy-filled (M)
- Best fit: rocking frequency 2.9 kHz, I = 4.3e-7 kg m^2, effective height 19 mm; minimum RMS misfit 3.4 dB (S fitted to M)
- 7.5.1 extended fit: L = 20 mm (fitted), h = 13 mm, a = 16 mm, d = 30 mm (estimated from geometry)
- +/-30% virtual changes (S): rocking frequency up to ~5 dB (1-3 kHz one way, 4-8 kHz the other); inertia and effective length 2-3 dB; bouncing mode "quite small"
- Second violin (Curtin ultra-light): rocking frequency up to 2 dB, inertia/length slightly larger, bouncing more sensitive (S)
- Mute: 5 g lowers output by up to 12 dB (S)
- Measurement traps: 0.3 g accelerometer, uncompensated error ~5 dB at high frequency; foot position 2 mm shift ~3 dB, bass-foot differences up to 10 dB above ~1 kHz (M)
- Effective bridge mass ~0.64 g, extrapolated from 0.05 g added masses (M/S)

## Limits stated by the author
Highest frequencies unreliable (tangential force missing); rigid-top/pivot assumption of unknown accuracy;
fits sensitive to clamping, hammer line, sensor orientation and foot position; no single best microphone position.

## Not covered on these pages
Wood selection, scanning, plate thickness, bass bar.

## Relevance to scan-to-cut (inferred)
- The bridge is the smallest complete test of the loop: small part, replaceable, well-modelled, audible effect.
- Effect of a 30% bridge change (2-5 dB) is about the same size as the model's RMS misfit (3.4 dB). Predicting
  *differences* between two bridges may be more accurate than absolute response, but that must be tested.
- The bridge can be re-trimmed after assembly, so it can correct for errors in the plates.
