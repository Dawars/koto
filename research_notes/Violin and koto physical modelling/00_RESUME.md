# Resume file: Violin and koto physical modelling

Started 2026-12-18. If the run was interrupted, read this first.

**Question:** Deep research into violin sound synthesis based on simulating the vibration in the
instrument body, especially the bridge. Also look into the Japanese koto.

**End goal (user, 2026-12-18):** CT (or other) scan a piece of wood, then find the exact location in it
and the thickness to cut each part to, so as to build the best possible instrument. Simulation and
synthesis serve this: they predict and let you hear the result before cutting. The report must be
organised around this goal and say which steps are proven, which are plausible, and which are open.

**Direction (user, 2026-12-18):** the user thinks the koto is simpler to build and easier to simulate.
The notes mostly support this, so the report leads with the koto as the scan-to-cut case and treats the
violin as the better-documented comparison. Caveats to keep: koto wood constants disagree (EL 4.5 / 7.3 /
8.4 GPa), no published bridge admittance or modal damping found, finite-element results are very sensitive to grain
direction, and the body does not behave like a thin beam or plate.

**Scope (user, 2026-12-18, supersedes any physical-build advice):** the user cannot cut or test wood. This is
simulation and theory only, "like an interactive toy demo". So the report should:
- end in a design for an interactive demo (virtual wood -> choose cut and thickness -> modes -> hear it), koto first;
- drop recommendations that need a workshop, or keep them only as notes on how the theory was validated by others;
- turn unmeasured quantities (bridge mass and response, damping) into labelled assumptions with adjustable ranges;
- say clearly what the demo can show (relative differences, trends) and cannot (the sound of a real instrument).

Each strand has one notes file, written incrementally. Its `STATUS` block at the top says what is
done and what to do next. A strand is finished only when STATUS says `COMPLETE`.

| Strand | File |
|---|---|
| Violin bridge and body physics, measured data | `violin_bridge_body_physics.md` |
| Bowed string, bridge coupling, time-domain synthesis methods | `violin_synthesis_methods.md` |
| Full-body numerical simulation (FEM etc.), radiation, recent work | `violin_body_numerical_simulation.md` |
| Koto acoustics and measured data | `koto_acoustics.md` |
| Koto and related zither synthesis | `koto_zither_synthesis.md` |
| Software, datasets, admittance data, implementation options | `software_data_implementation.md` |
| Wood scan to cutting plan: CT, property maps, optimisation, CNC | `wood_scan_to_cut_optimisation.md` |
| User-supplied page: Woodhouse on bridge adjustment (7.5.4, 7.5.5, 7.6 are in violin_bridge_body_physics.md) | `euphonics_7_5_tonal_adjustment.md` |
| Real wood data: scans and measured properties, with licences | `wood_property_datasets.md` |

**Progress (2026-12-18):** all strands COMPLETE; 12 key claims checked in `claim_checks.md`, which overrides the other
notes where they disagree. Report written and read through.
Demo steps 1-3 done, plus a full 3-D koto body (part of step 5) and calibration against a real recording: see `../../demo/README.md`. Added 2026-12-19: multi-recording fit, harmonics/push/pull, piece player with note detector, per-video kotos, room from a video picture. Also 2026-12-19: real bridge shape and refit, live 3D view, game page with koto skins, concert tips. Next: step 4 (change the wood) by re-running `body_fem/`.
Data downloads are not needed before step 8; none have been made.

**After all strands are COMPLETE:** write the report to `../../reports/Violin and koto physical modelling.md`.
To resume a strand: give a new agent its notes file and tell it to continue from STATUS.

**Environment:** conda env `sound-synthesis` (Python 3.12, arm64), defined in `../../environment.yml`. Run with `~/miniconda3/envs/sound-synthesis/bin/python`.
