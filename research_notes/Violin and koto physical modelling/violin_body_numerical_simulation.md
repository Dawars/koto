# Violin body and bridge: full numerical simulation and use for sound synthesis

> **STATUS: COMPLETE** (2026-12-18). All 11 questions have a section; open gaps are listed in each.
> - User end goal (added mid-run): scan a piece of wood (CT etc.), choose where to cut each part and how thick, to get the best instrument. The scan, inverse problem, optimisation and manufacture are in `wood_scan_to_cut_optimisation.md`.
> - If more time is available, read these by hand (they block automated reading): Meza Pérez PhD 2025 https://theses.hal.science/tel-05802491v1/file/158527_MEZA_PEREZ_2025_archivage.pdf (most important: FE of finished Bilbao violins + synthesis + perception); Meza-Pérez 2025 https://doi.org/10.1051/aacus/2024080 ; Nandalal 2025 https://doi.org/10.1051/aacus/2025040 ; Pyrkosz PhD 2013 https://digitalcommons.mtu.edu/etds/634 ; Viala PhD 2018 (HAL tel-02877895); Akar & Willner 2024 https://doi.org/10.1080/09298215.2024.2321869 ; MIT supplement Tables S1-S2 and S9.
>
> **Evidence tags:** [FT] read in full text (or the stated part); [FT*] full page read through a fetch tool whose reader model extracted the numbers, so check before quoting critically; [ABS] abstract or metadata only; [SNIP] search-result summary only; [INF] my inference.

## Q1. Which complete-violin models exist, and up to what frequency do they match measurements?

### Takeaway
Whole-violin FE models are routine and match the few signature modes (A0, CBR, B1-, B1+) to about 3-5 %. The only one with a published band to 4 kHz, two-way air coupling and a statistical check against real violins is MIT 2026. Above ~1 kHz, agreement is statistical (levels and bridge hill), not mode by mode.

### Cited Findings
| Model | Scope | Size / band | Check against reality |
|---|---|---|---|
| [Knott 1987](https://www.scribd.com/document/461193597/87Mar-Knott-pdf) [SNIP] | Strad shape, MSC/NASTRAN on a Cray X-MP | - | - |
| [Bretos et al. 1999](https://pubs.aip.org/asa/jasa/article-abstract/105/3/1942/558477/) [SNIP] | free plates and box | - | vs other authors' data, "good agreement" per a later paper |
| [Pyrkosz 2013](https://digitalcommons.mtu.edu/etds/634) [ABS] | CT of a Strad + modal test + FE + acoustic synthesis | - | not read |
| [Gough 2015](https://doi.org/10.1121/1.4913458) [ABS] | generic shell model (COMSOL) | explains physics below ~1 kHz | not meant to copy one violin |
| [Torres 2020](https://doi.org/10.1121/10.0001952) [ABS], [Torres 2024](https://scielo.org.mx/j/rmf/a/mDX6ZcDXbG9STtcDXYQgwfK/?lang=en) [FT*] | parametric Titian soundbox; air = 2 mass-springs; no neck or strings | ~30,300 nodes, 12 mm; 150 modes to 5 kHz | measured mobility of a real replica, damping tuned to it; air part valid below ~650 Hz |
| [Wang 2022](https://val.npust.edu.tw/wp-content/uploads/2023/03/373-Vibro-Acoustic-Analysis-for-Violin-and-Discussions-on-Sound-Generation.pdf) [FT] | inside + outside air | ~1 kHz | modal test; "slight discrepancy", no numbers |
| [Akar & Willner 2024](https://doi.org/10.1080/09298215.2024.2321869) [ABS] | 3D-scanned parts -> full corpus, constants identified per wood | modal | 2D laser vibrometry, good agreement claimed |
| [Viala 2024](https://www.nature.com/articles/s41598-024-79497-7) [FT*] | complete mounted violin, no air | ~106,000 quadratic tets, ~300,000 DOF, 5 mm; admittance to 4 kHz | only "in accordance" with literature |
| [Asada 2024](https://doi.org/10.1121/10.0034938) [ABS] | CT of two Cremonese violins, string preload, radiation | - | A0, CBR, B1-, B1+ shapes match laser data |
| [MIT 2026](https://www.nature.com/articles/s44384-026-00049-6) [FT*] | CT Titian, strings, bridge, post, inside and outside air | Abaqus; air mesh 10 mm (2 mm at f-holes); **to 4 kHz** | modes 3-5 % from ensemble, admittance within 1 s.d. of 13 fine violins; spread 3-5 dB |

- Free plates are easier: [Lund 2020](https://lup.lub.lu.se/student-papers/record/9024959) got the first five modes within 7 % after tuning [ABS]; [Meza Pérez 2023](https://dael.euracoustics.org/confs/fa2023/data/articles/000752.pdf) got 0.3-1.0 % over six modes after tuning [FT].

### Inferences
- Passing a "within 1 s.d. of 13 violins" test shows the model is a plausible violin. It does not show it predicts one particular violin. [INF]

### Gaps
- Nothing found on Runnemalm/Molin FE models (one search); they are known to me only for optical mode measurement, unverified here.
- MIT's element count and wood table are in a supplement I did not see. No mode-by-mode error above ~1 kHz was found for any model.

## Q2. Which models treat the bridge in detail?

### Takeaway
Detailed 3D bridge models exist, but the result is ruled by what the feet stand on. A bridge simulated alone with the wrong foot stiffness gives a wrong or missing bridge hill, so bridge and body must be coupled.

### Cited Findings
- [Zhang 2013](https://www.mdpi.com/1424-8220/13/11/15290) [FT*]: with feet on an elastic foundation softer than ~0.1 N/mm³, a stable peak sits at 2570-2630 Hz; between 0.1 and 1000 the response is unstable; above 5000 the 2-3 kHz peak vanishes. Feet clamped: rocking mode at 1441 Hz. Experimental support is qualitative only.
- [Lodetti 2023](https://mdpi.com/2076-3417/13/2/928) [FT*], CELLO: one leg-shape parameter raises lateral stiffness >50 % and moves response peaks between 1.5 and 3.5 kHz, but changing boundary conditions moves modes far more (first mode 1227 Hz free, 333 fixed, 160 on springs). No measurements.
- [Gough 2018](https://doi.org/10.1121/1.5019474) [ABS]: the bridge, the island between the f-holes, the soundpost and the bass bar together shape the input filter and the hill.
- [Torres 2020](https://doi.org/10.1121/10.0001952) [ABS]: lower-set f-holes raise the hill frequency; higher-set ones lower it.
- [Yu, Jang, Kwak 2013](https://koasas.kaist.ac.kr/handle/10203/189958) [ABS]: topology optimisation of violin bridges for a chosen filter, with analytic sensitivities.
- [MIT 2026](https://www.nature.com/articles/s44384-026-00049-6) [FT*]: bridge, post and bar as quadratic 3D solids tied to the plates; hill at 2350-2500 Hz vs measured mean ~2460 Hz.
- [Viala 2024](https://www.nature.com/articles/s41598-024-79497-7) [FT*]: bridge cuts carry 6.3 % of the total effect on peak admittance at 1.6-3 kHz, less than f-hole length (13.5 %) or back thickness (12.5 %).

### Gaps
- No full-violin study with real unilateral (lift-off, friction) foot contact was found; models use ties or springs. No simulation of muted bridges found.

## Q3. Who synthesises violin sound directly from a body simulation (2018-2026)?

### Takeaway
Two cases verified in full text: MIT 2026 (plucks only) and Torres 2024 (sawtooth "bowing" convolved with a simulated body response). I found no published simulation in which a bow drives a string that is two-way coupled to a first-principles whole violin.

### Cited Findings
- **MIT "virtual violin" exists**: Liu, Makris, Krishnadas, Campbell, Barnas, [npj Acoustics 2026](https://www.nature.com/articles/s44384-026-00049-6) [FT*]. Frequency domain, strings as pre-tensioned beams, empirical pluck force 36 mm from the bridge, to 4 kHz. Two bars of Bach BWV 1001 and eight of "Daisy Bell". **No bowing, no room.** [MIT News](https://news.mit.edu/2026/mit-engineers-virtual-violin-produces-realistic-sounds-0429) also says pizzicato only.
- **Torres 2024** [FT*]: band-limited sawtooth bow force with noisy attack, convolved with the simulated velocity response at two body points, open G and D. The bow does not feel the body, and the output is surface velocity, not radiated pressure — [SciELO](https://scielo.org.mx/j/rmf/a/mDX6ZcDXbG9STtcDXYQgwfK/?lang=en).
- **Akar & Willner**: the "time-domain whole violin" claim could NOT be confirmed. Found: a bowed FE **string** ([2020](https://doi.org/10.1115/1.4047417)), component modes ([ISMA 2022](https://cris.fau.de/publications/332658861)) and corpus modes ([2024](https://doi.org/10.1080/09298215.2024.2321869)) [ABS]. The 2022 abstract names the whole violin as the aim.
- **Meza Pérez thesis 2025** plans synthesis from FE of the Bilbao violins plus listening tests — [doi](https://doi.org/10.70675/d1ceac2cz83d6z4886z8479z5d09435d4403) [ABS].
- **Maestre, Scavone, Smith** use MEASURED admittance and radiation, not body simulation — [2013](https://repositori.upf.edu/handle/10230/23667), [2021](https://doi.org/10.1121/10.0004241) [ABS].
- **Full time-domain precedent is a guitar**: string + plate + cavity + outside air, 3230 plate DOF, 50 modes (~3 kHz), ~440,000 air cells, ~300,000 steps for 6 s — [Bécache et al.](https://perso.ensta.fr/~becache/guitare_CS.pdf) [FT].
- **GPU**: no GPU violin-body simulation found in one search. MIT only expects a GPU speed-up.

### Gaps
- Absence claims rest on a limited number of searches.

## Q4. How are air coupling and radiation handled?

### Takeaway
Two-way coupling is needed: ignoring the back-reaction puts the air mode more than a semitone off. Volume and f-holes set A0; plate thickness hardly moves it.

### Cited Findings
- MIT: one-way coupling puts A0 above 300 Hz and A1 above 500 Hz, and C3 ~10 dB too high. Outer air is an ellipsoid closed by infinite elements, within 1 dB of a full air mesh — [npj Acoustics](https://www.nature.com/articles/s44384-026-00049-6) [FT*].
- Plate elasticity lowers A0 by ~6 % vs a rigid box; the elastic estimate fits measured Cremonese violins to ~1/4 semitone. **A0 ~ V^-0.6 · h_back^0.1 · h_top^0.01 · h_cavity^0.2 · C^0.5**; A0 power ~ V^-0.8 · h_back^0.6 · h_top^-0.2 · h_cavity^-0.9 · C^1.7 (C = sound-hole conductance) — [Nia 2015](https://acoustics.mit.edu/faculty/makris/Violin.20140905.full.pdf) [FT].
- Cheap alternative: two mass-spring-dampers (300 Hz/1.5 g, 499 Hz/2 g) give A0 ~275 Hz, usable below ~650 Hz — [Torres 2024](https://scielo.org.mx/j/rmf/a/mDX6ZcDXbG9STtcDXYQgwfK/?lang=en) [FT*].
- Below ~1 kHz nearly all sound comes from one volume-changing "breathing" mode and its coupling to the Helmholtz resonance — [Gough](https://acousticstoday.org/supplementary-text-violinacoustics-colin-e-gough/) [FT*].
- f-holes carry ~100 % of power at 300 Hz and ~20 % at 1 kHz; at the bridge hill the top radiates ~50 % and the back ~27 %. Radiation is monopole at 294 Hz, quadrupole at 588-882 Hz, multipole above 1176 Hz — [MIT](https://www.nature.com/articles/s44384-026-00049-6) [FT*].
- For synthesis, directivity can be stored as state-space filters fitted to measurements — [Maestre 2021](https://doi.org/10.1121/10.0004241) [ABS].

### Gaps
- No violin-specific BEM timing or error figures found.

## Q5. What wood constants are used, and how uncertain are they?

### Takeaway
Handbook values leave ~8-10 % (1 s.d.) uncertainty in mode frequency. Even tops cut from one tree at one height differed by ~31 % in lengthwise stiffness, so one constant set per species is not good enough.

### Cited Findings
| Source | Wood | ρ kg/m³ | E_L | E_R | E_T | G_LR | G_LT | G_RT (GPa) |
|---|---|---|---|---|---|---|---|---|
| [Meza Pérez 2023](https://dael.euracoustics.org/confs/fa2023/data/articles/000752.pdf), 6 tops, same tree [FT] | spruce | 388-417 | 9.83-12.88 | 0.675-0.922 | 0.52 (assumed) | 0.588-0.832 | by law | 0.034-0.050 |
| [Torres 2024](https://scielo.org.mx/j/rmf/a/mDX6ZcDXbG9STtcDXYQgwfK/?lang=en) [FT*] | spruce | 397 | 11.4 | 1.2 | 0.86 | 0.988 | 0.52 | 0.082 |
| same [FT*] | maple | 587 | 13 | 0.937 (R/T may be swapped) | 2.5 | 0.656 | 2.25 | 0.344 |
| [Jost 2025](https://www.mdpi.com/2624-599X/7/2/27), 12 tops [FT*] | spruce | 366-398 | 12.1-13.9 | transverse 1.7-1.8 | | | | |
| same, 12 backs [FT*] | maple | 608-645 | 12.1-14.0 | transverse 2.5-3.1 | | | | |
| [Shepherd 2014](https://physics.byu.edu/docs/publication/7735) [FT] | Sitka spruce, species | 387 ± 36 | 11.36 ± 2.17 | - | - | - | - | - |

- Density-to-stiffness laws for tonewood spruce (MPa, ρ in kg/m³): E_L = 13000 + 45(ρ-450); E_R = 1000 + 5.5(ρ-450); G_LR = 840 + 1.32(ρ-450); G_RT = 48 + 0.018(ρ-450) — [Meza Pérez 2023](https://dael.euracoustics.org/confs/fa2023/data/articles/000752.pdf) [FT]. Maple: E_L ∝ (ρ/0.64)^1.30, E_R ∝ (ρ/0.64)^1.03 with specific gravity — [Viala 2024](https://www.nature.com/articles/s41598-024-79497-7) [FT*].
- **Density alone can miss stiffness**: two guitar tops had 403 and 407 kg/m³ but E_L of 11.6 and 9.31 GPa — [Sci Rep 2023](https://www.nature.com/articles/s41598-023-37943-y) [FT*].
- Measuring density is itself error-prone: wedge density vs finished-plate density differed by 5.9-12.2 % — [Meza Pérez 2023](https://dael.euracoustics.org/confs/fa2023/data/articles/000752.pdf) [FT].
- Damping used: flat 0.9 % from laser vibrometry ([Viala 2024](https://www.nature.com/articles/s41598-024-79497-7)); per-mode ratios A0 5 %, B1- 3 %, B1+ 1 %, transition 3 %, bridge hill 0.2 % tuned to one violin ([Torres 2024](https://scielo.org.mx/j/rmf/a/mDX6ZcDXbG9STtcDXYQgwfK/?lang=en)) [FT*]. These disagree strongly: damping is fitted, not predicted.
- Lower wood grades show lower E_L/ρ and higher lengthwise loss, but higher E_R/ρ and G_LR/ρ — [Viala 2020](https://publiweb.femto-st.fr/tntnet/entries/16117/documents/author/data) [SNIP].

### Gaps
- Directional loss factors (L, R, LR) were not obtained: the papers that list them (Viala 2020, Brémaud 2011) block automated reading.

## Q6. How can a body model be reduced for real-time synthesis?

### Takeaway
Modal truncation is enough for audio (about 150 modes to 5 kHz). Parametric reduction is the bigger win for design: one published case went from 78 s to 0.04 s per evaluation while keeping the design parameters live.

### Cited Findings
- Modal superposition: 150 modes to 5 kHz, at least 15x faster than full transient — [Torres 2024](https://scielo.org.mx/j/rmf/a/mDX6ZcDXbG9STtcDXYQgwfK/?lang=en) [FT*].
- Parametric Krylov reduction (guitar top): 400,128 -> 600 DOF, first 30 modes 78 s -> 0.04 s, R² 0.96 — [Sci Rep 2023](https://www.nature.com/articles/s41598-023-37943-y) [FT*]. The follow-up adds shape parameters through mesh morphing — [Nandalal 2025](https://doi.org/10.1051/aacus/2025040) [ABS].
- Passive low-order modal filters fitted to measured bridge admittance, run in real time with waveguide strings — [Maestre 2013](https://repositori.upf.edu/handle/10230/23667) [ABS]. The same fit could take simulated admittance [INF].
- Neural: violin free-plate frequencies, ~600x faster than FEM — [Gonzalez 2021](https://arxiv.org/abs/2102.04254) [FT]; vibration fields of metal plates to 300 Hz — [van Delden, NeurIPS 2024](https://arxiv.org/abs/2310.05469) [SNIP].

### Gaps
- No Craig-Bampton/component mode synthesis paper for a violin, and no neural surrogate for full-violin admittance or radiation, was found.

## Q7. Is first-principles simulation good enough for realistic sound, or do measured responses still win?

### Takeaway
Measured responses still win for realism. Simulation's value is predicting the effect of a change. I found no listening test that compares a simulated violin with a measured one.

### Cited Findings
- Against: MIT's plucks matched a measured replica's harmonics only to ~5-7 dB, after tuning onset and amplitude — [npj Acoustics](https://www.nature.com/articles/s44384-026-00049-6) [FT*]. Damping is still fitted (see Q5).
- Measured routes: filters from anechoic sound pressure were "much more convincing" than filters from bridge admittance — [Woodhouse 2006](https://www.dalembert.upmc.fr/lelam/Membres/Fritz/HomePage/PostDoc/Woodhouse_IOA06.pdf) [FT]; directional responses from bowed glissandi gave sound close to microphone recordings — [Pérez Carrillo 2011](https://doi.org/10.1121/1.3605291) [ABS].
- For: the MIT authors call their output realistic and say thickness and wood changes are audible — [MIT News](https://news.mit.edu/2026/mit-engineers-virtual-violin-produces-realistic-sounds-0429) [FT*]. That is the authors' own judgement; no formal listening test was found in the text read.

### Inferences
- The radiated response, not just bridge admittance, must be simulated to get convincing audio. [INF from Woodhouse 2006]
- Sensible hybrid: measured or fitted damping and high-frequency detail, simulated shifts for design changes. [INF]

## Q8. Sensitivity: how much do modes, admittance and sound change with thickness, arching, density, stiffness, damping and grain?

### Takeaway
Plate thickness and wood density dominate. Cross-grain stiffness (E_R) and shear (G_LR) matter as much as lengthwise stiffness. Arching matters less than expected in the one set of real violins found. Studies disagree on whether geometry or material matters more.

### Cited Findings
Share of total effect in a complete violin, 20 parameters, 211 runs — [Viala 2024](https://www.nature.com/articles/s41598-024-79497-7) [FT*]:

| Output | Largest contributors (%) |
|---|---|
| All mode frequencies | top thickness 24, back thickness 14, back density 12.5, top density 8.3, back E_R 6.2, top G_LR 5.2 |
| B1- (432 Hz) | top thickness 33, top density 15.5, soundpost position 7.2, back thickness 6.2, top E_L 5.1, top E_R 5.1 |
| B1+ (492 Hz) | top thickness 20.7, back thickness 19.6, top density 13, back density 7.6, back E_R 7.6, top E_L 5.4 |
| Peak admittance 1.6-3 kHz | f-hole length 13.5, back thickness 12.5, back density 12.5, top thickness 9.4, top density 6.3, bridge cuts 6.3 |

- Over the sampled ranges, peak admittance varied ±35 % (1 s.d.), up to +250 %, and the hill sat at 2400 ± 300 Hz — [Viala 2024](https://www.nature.com/articles/s41598-024-79497-7) [FT*].
- **Free top, share of frequency sensitivity per 1 % change** (modes 1-6): density ~0.50 in every mode; G_LR 0.07-0.29; E_R 0.09-0.25; E_L 0.08-0.19; G_RT 0.02-0.09; the rest ~0 — [Meza Pérez 2023](https://dael.euracoustics.org/confs/fa2023/data/articles/000752.pdf) [FT].
- **Thickness, whole violin**: uniform 2 mm plates lower signature modes by a semitone or more and boost output below ~2 kHz; uniform 4.5 mm raises them and favours high frequencies — [MIT](https://www.nature.com/articles/s44384-026-00049-6) [FT*].
- No thickness zone controls one mode alone; every zone moves several — [Gonzalez 2021](https://arxiv.org/abs/2102.04254) [FT].
- **Arching, simulated**: ±10 % height gives a "slight" frequency rise with height, weaker 1.5-2 kHz, large changes near 1.3 kHz; no Hz figures — [Torres 2024](https://scielo.org.mx/j/rmf/a/mDX6ZcDXbG9STtcDXYQgwfK/?lang=en) [FT*].
- **Arching, measured on real violins**: back arch 12.1 to 17.5 mm; across all of them B1- stayed within 394-420 Hz, B1+ 505-520 Hz, and mean level within 1.5 dB; 11 listeners did not group them by arch — [Jost 2025](https://www.mdpi.com/2624-599X/7/2/27) [FT*].
- **Grain structure**: indented-ring spruce (higher E_R and G_LR, lower E_L) raised modes and shifted bridge admittance up in a violin model — [Viala 2024 Holzforschung](https://aminer.org/pub/65cf82d5939a5f4082d070fb/effect-of-indented-growth-rings-on-spruce-wood-mechanical-properties-and-subsequent) [SNIP].
- **Setup can swamp wood**: a centred soundpost raises the breathing mode from 387 to ~560 Hz; moved 20 mm sideways it is ~430 Hz — [Gough](https://acousticstoday.org/supplementary-text-violinacoustics-colin-e-gough/) [FT*].
- **Disagreement**: Viala gives geometry 46-57 % vs material 39 % and calls wood second order. Gonzalez finds material (10 % spread) moves free-top modes as much as outline (5 % spread) and more than thickness (10 % spread) — [Viala](https://www.nature.com/articles/s41598-024-79497-7), [Gonzalez](https://arxiv.org/abs/2102.04254). They differ in object (assembled vs free top), ranges and metric.

### Inferences
- A 39 % material share is not negligible, and density, which CT measures directly, is its largest part. [INF]
- The free-plate rule is df/f ≈ ½ dE/E - ½ dρ/ρ, so a 10 % density error gives ~5 % frequency error. [INF from Shepherd 2014]

### Gaps
- No published Hz-per-mm or Hz-per-GPa table for an assembled violin, no grain-angle (runout) study on a violin model, and no separate damping sensitivity of radiated sound were found.

## Q9. Does any body model use spatially varying, scan-derived wood properties?

### Takeaway
Essentially no. CT has been used for shape. One early Strad model assigned density per element from CT, but I found no report of how much that changed the result. This is the main research gap for the user's plan.

### Cited Findings
- Pyrkosz, Van Karsen, Bissinger 2011: CT grey values binned, each element given a density from its mean Hounsfield value, moduli then to be updated from modal data — [ResearchGate](https://www.researchgate.net/publication/251335642_Converting_CT_Scans_of_a_Stradivari_Violin_to_a_FEM) [SNIP], [record](https://digitalcommons.mtu.edu/michigantech-p/4037) [ABS].
- MIT 2026 uses CT geometry but average wood constants, which the authors list as a limitation — [npj Acoustics](https://www.nature.com/articles/s44384-026-00049-6) [FT*].
- The Bilbao model acknowledges local variation with growth rings and fibre direction but uses one constant set per plate — [Meza Pérez 2023](https://dael.euracoustics.org/confs/fa2023/data/articles/000752.pdf) [FT]. Yokoyama 2021 also used micro-CT for geometry — [doi](https://doi.org/10.1121/10.0006387) [ABS].
- Uniform constants still matched six free-plate modes to 0.3-1.0 % — [Meza Pérez 2023](https://dael.euracoustics.org/confs/fa2023/data/articles/000752.pdf) [FT].

### Inferences
- For low modes, plate-average properties are enough. Within-plate maps should matter more for high modes, for left-right asymmetry, and for deciding WHERE in the board to cut, since that changes the averages. [INF, untested]

### Gaps
- No with/without comparison (uniform vs mapped properties) was found for any violin or guitar.

## Q10. Is forward-model error smaller than the changes a maker wants to choose between?

### Takeaway
Not for absolute prediction from a scan alone, but yes for relative choices once the model is calibrated on the actual wood. The best proof is a guitar top carved to a model's answer, matched to 1.55 % on average. No such demonstration was found for an assembled violin.

### Cited Findings
| What is known about the wood | Error in mode frequency | Source |
|---|---|---|
| Species handbook values | ~8-10 % (1 s.d.) | [Shepherd 2014](https://physics.byu.edu/docs/publication/7735) [FT], guitar top |
| Average constants, assembled violin with CT shape | within 3-5 % (signature modes) | [MIT 2026](https://www.nature.com/articles/s44384-026-00049-6) [FT*] |
| Density of the wedge + laws | 2.1-6.0 % mean | [Meza Pérez 2023](https://dael.euracoustics.org/confs/fa2023/data/articles/000752.pdf) [FT], free violin tops |
| Density of the cut plate + laws | 1.4-3.3 % mean | same |
| Constants updated from a modal test of that plate | 0.3-1.0 % mean (fit to the same modes) | same |
| Model-guided carving of a real plate to match another | 1.55 % mean, 4.99 % max; measurement scatter ±0.7 % | [Sci Rep 2023](https://www.nature.com/articles/s41598-023-37943-y) [FT*], guitar top |

Sizes to compare with:
- Audibility: a single low resonance must move by about a semitone (~6 %) even for expert players; less if several move together — [Cambridge](https://www.cam.ac.uk/research/news/virtual-violins) [FT*].
- A large maker change (2 mm plates) moves signature modes a semitone or more — [MIT](https://www.nature.com/articles/s44384-026-00049-6) [FT*].
- In a set of 13 violins that included the six Bilbao ones (thin/medium/thick plates), tests showed very large differences in timbre, playability and loudness — [HAL](https://hal.sorbonne-universite.fr/IJLRDA-LAM/hal-02362000) [SNIP].
- Copying shape is not enough: a fine modern copy had its bridge hill at 2402 Hz vs 1632 Hz for the Strad it copied, though low modes were alike — [Malvermi 2022](https://pdfs.semanticscholar.org/44b6/ef3494c84603280a1494839996c8f28c49c5.pdf) [FT, parts].
- Guitar bracing differences were significant in vibration but not easily noticed in informal playing — [Viala & Cabaret 2026](https://doi.org/10.1051/aacus/2026040) [ABS].

### Inferences
- A 0.1 mm change on a ~3 mm plate is at most ~3 % in frequency (f ∝ h for a flat plate, less when arched). That is below the absolute error of an uncalibrated model but above that of a calibrated one. [INF]
- Workable loop: scan -> predict -> rough cut -> tap test the plate -> update constants -> recompute final thickness. Scan-only, single-pass cutting is not supported by the evidence. [INF]
- "Best" is the weak point: the model can hit a target response, but the sources here do not define which response is best. [INF]

### Gaps
- No blind prediction of an assembled violin (constants fixed beforehand, then built and measured) was found. The Meza Pérez thesis is the likeliest place.
- The bridge hill and radiated sound above 1 kHz have no published prediction error for an individual violin.

## Q11. What does one evaluation cost, and which models give gradients or fast surrogates?

### Takeaway
Costs span six orders of magnitude: ~9 hours on four workstations for the full air-coupled violin, ~1 hour for a structure-only violin on an old PC, and 0.04 s for a reduced plate. Optimisation needs the reduced models, checked by a few full runs.

### Cited Findings
| Model | Cost per evaluation | Gradients / surrogate |
|---|---|---|
| [MIT 2026](https://www.nature.com/articles/s44384-026-00049-6) full violin + air to 4 kHz [FT*] | 8-10 h on four Dell Precision 7960 (2-5 h hoped for on GPU) | none stated |
| [Viala 2024](https://www.nature.com/articles/s41598-024-79497-7) full violin, no air [FT*] | ~1 h, Core i3, 8 GB; 211 runs | none; screening only |
| [Torres 2020/2024](https://scielo.org.mx/j/rmf/a/mDX6ZcDXbG9STtcDXYQgwfK/?lang=en) soundbox [FT*] | not stated; under 32,000 nodes, fits free ANSYS; parametric text file in the [2020 supplement](https://doi.org/10.1121/10.0001952) [ABS] | none |
| [Gonzalez 2021](https://arxiv.org/abs/2102.04254), [Salvi 2021](https://arxiv.org/abs/2102.07133) free top [FT] | neural net ~600x faster than FEM, trained on 1500 runs | differentiable, but Nelder-Mead was used; designs checked in FEM to <1 % |
| [Sci Rep 2023](https://www.nature.com/articles/s41598-023-37943-y) guitar top [FT*] | 78 s -> 0.04 s | reduced model + regression, ~100 gradient-type iterations |
| [Nandalal 2025](https://doi.org/10.1051/aacus/2025040) guitar top [ABS] | "greatly improved" | parametric reduced model, shape optimisation to offset wood variability |
| [Yu 2010](https://dspace.kaist.ac.kr/bitstream/10203/99306/1/000280929700015.pdf), [Yu 2013](https://koasas.kaist.ac.kr/handle/10203/189958) violin top, bridge [SNIP/ABS] | - | **adjoint sensitivities, one thickness variable per element**; closest to a thickness map for CNC |

- Geometry can offset wood: [Salvi 2021](https://arxiv.org/abs/2102.07133) re-tuned outline and thickness after changing the wood, with thickness useful for fine-tuning only [FT]; [Carlsson](https://www.degruyterbrill.com/document/doi/10.1515/HF.2003.016/html) found thickness changes could compensate for material variation [SNIP]. Both are simulations of tops only.

### Inferences
- 200 evaluations would take ~75 days with the MIT model, ~8 days with Viala's on the stated PC, and ~8 s with a reduced plate model. [INF: 200 x 9 h, 200 x 1 h, 200 x 0.04 s]

### Gaps
- No reduced or differentiable model of a complete, air-coupled violin was found.

## Source log (per-source detail, in the order read; fuller than the sections above)


### MIT "computational violin" — press page (read in full via fetch tool) [FT of press page, not the paper]
- Paper: "Exploring the behavior of a strung computational Stradivarius violin", npj Acoustics 2026, https://www.nature.com/articles/s44384-026-00049-6 ; Liu, Makris, Krishnadas, Campbell, Barnas — [MIT News 29 Apr 2026](https://news.mit.edu/2026/mit-engineers-virtual-violin-produces-realistic-sounds-0429)
- Source geometry: Strad3D CT scan (2006) of 1715 Strad, 600 slices; FEM with "millions" of elements; air modelled in a roughly cubic-metre volume with acoustic wave equations — [MIT News](https://news.mit.edu/2026/mit-engineers-virtual-violin-produces-realistic-sounds-0429)
- PLUCK ONLY (string pulled sideways and released; stopped notes = string fixed at finger section); no bowing. Same pluck function for all notes; excerpts of Bach Fugue in G minor and "Daisy Bell". Back thickness or wood type change gave "clear differences" — [MIT News](https://news.mit.edu/2026/mit-engineers-virtual-violin-produces-realistic-sounds-0429)
- Press page gives no element count, frequency range, compute cost or quantitative validation (check paper).

### MIT paper itself (npj Acoustics 2026) — first 100k of 180k characters read via fetch-tool extraction [FT-partial; numbers relayed by extraction model, not checked against the PDF]
All: [npj Acoustics s44384-026-00049-6](https://www.nature.com/articles/s44384-026-00049-6)
- ABAQUS 6.14. Scroll/neck/fingerboard/tailpiece C3D4 tets; **bridge, soundpost, bass bar as 3D solids C3D10** quadratic tets; plates and ribs S4R shells; air AC3D4; strings B31 beams with pretension; varnish as thin isotropic viscoelastic skin. Element count and Tables S1-S2 (material constants) are in the supplement, not seen.
- Air mesh 10 mm (~8 elements/wavelength at 4 kHz; within 1 dB of a 10/wavelength mesh), ~2 mm near edges and f-holes. External air ellipsoid with acoustic infinite elements on outer skin (within 1 dB of full FE air model at 1 m, 150 Hz-4 kHz). Two-way fluid-structure coupling through TIE constraints.
- **Band: up to 4 kHz, frequency domain. Compute ~8-10 h on FOUR Dell Precision 7960 workstations**; authors expect GPU to cut to ~2-5 h. Not real time.
- Validation: modal frequencies and bridge admittance within 1 standard deviation of 13 high-quality violins; signature modes within ~3-5 % of ensemble and within 5 % of Titian measurements; admittance spread 3-5 dB; bridge hill 2350-2500 Hz vs experimental mean ~2460 Hz (spread ~10 %).
- **Material constants are standard averages, NOT the Titian's**; authors list this as a limitation.
- One-way instead of two-way air coupling puts A0 above 300 Hz and A1 above 500 Hz (> semitone error) and raises C3 by ~10 dB -> full coupling is needed.
- String tension shifts T1 and C2 by 2-3 % in frequency and 2-3 dB.
- Radiation: plucked efficiency ~9 % mean; f-holes ~100 % of power at 300 Hz falling to ~20 % at 1 kHz; at bridge hill top plate 50±8 %, back 26.8±7 %. Directivity monopole at 294 Hz, quadrupole 588-882 Hz, multipole >1176 Hz. Air viscosity matters below ~450 Hz.
- **Sensitivity (thickness): uniform 2 mm plates -> signature modes down >= 1 semitone, up a few dB (except T1), bridge hill lower, response up below 2 kHz and down above. Uniform 4.5 mm -> signature modes up, levels below C3 reduced, higher frequencies amplified.**
- Audio: plucks only, from an empirical short pluck force function 36 mm from bridge; BWV 1001 fugue 2 bars, Daisy Bell 8 bars. No bowing, no room.
- (rest of MIT paper read) Plucked synthetic sound matched the measured geometric replica's harmonics only to ~5-7 dB, AFTER tuning onset time and amplitude. Replica signature modes within 5 % of model. Maple-top and spruce-back swaps are in Supplement S9/Audio S6-S7, no numbers in main text. 9 directly specified wood parameters (Table S1, supplement). Code not public (on request from N. Makris); data in supplement — [npj Acoustics](https://www.nature.com/articles/s44384-026-00049-6)
- LEADS from its reference list: Viala, Placet, Foltête, Cogan 2024 Sci Rep 14:29589 "Model based ranking of the influence of geometry and materials on the dynamical behavior of the violin" (KEY for Q8); Torres, Soto, Torres-Torres 2020 JASA 148:1496 (Titian design variations); Yokoyama 2021 JASA 150:2058 + ICA 2022; Bellows & Nakayama 2024 Acta Acust 8:67 (f-hole shape); Pyrkosz 2013 thesis MTU; Pyrkosz & Van Karsen 2014 IMAC.

### Gonzalez, Salvi, Baeza, Antonacci, Sarti 2021 (Sci Rep; read arXiv 2102.04254 full text) [FT]
All: [arXiv 2102.04254](https://arxiv.org/abs/2102.04254) (published as Sci Rep 2021, doi 10.1038/s41598-021-88931-z)
- Scope: FREE TOP PLATE eigenfrequencies only, COMSOL tets, not the assembled violin, not sound. 1750 outline simulations (1500 train/250 test); one hidden layer of N=7 sigmoid neurons predicts f1-f5 with R2=0.977; f5 hardest. NN ~600x faster than FEM.
- Materials used (Sitka spruce): Ey(long.)=10.8 GPa, Ex/Ey=0.043, Ez/Ey=0.078, Gyx/Ey=0.061, Gxz/Ey=0.064, Gyz/Ey=0.003, rho=450 kg/m3.
- **Sensitivity (relative):** material params with 10 % Gaussian spread give the SAME spread of mean modal frequency as outline params with 5 % spread; 10 % thickness spread (9 regions, 1000 plates) gives a narrower spread than either. Every thickness region moves several modes: no region controls one mode; f5 depends on lower bout.
- Two plates with rho 420 / E 12.8 GPa and rho 348 / E 8.99 GPa had nearly the same 20 eigenfrequencies after outline + thickness differences -> different wood can be compensated geometrically. Authors: identical geometry in different wood will NOT reproduce the original.
- Arching not varied. Wood uniform per plate.

### Salvi, Gonzalez, Antonacci, Sarti 2021, "Parametric optimization of violin top plates using machine learning" [FT, most]
All: [arXiv 2102.07133](https://arxiv.org/abs/2102.07133)
- Differentiable NN surrogate F(20 outline, 8 thickness, 7 material params) -> first 10 free-plate frequencies, R2>0.9; optimised with bounded Nelder-Mead (Matlab fminsearch, ±20 %), in seconds. Gradients are available in principle but were not used.
- Surrogate-optimised mode ratio f5/f2 checked by FEM: 2.30 predicted vs 2.31 FEM; error always <1 %.
- Outline changes can compensate thickness changes but not vice versa; thickness is for "fine-tuning". Third case: geometry re-optimised to hold response when wood changes (outline+thickness together best; error measure 1.167 unmodified -> 0.326 thickness only -> 0.038 outline only -> 0.026 both, as read from figure labels).

### Torres 2024, "Differences in violin sounds caused by changes on arching profiles", Rev. Mex. Fís. 70(3) 031002 [FT via fetch tool]
All: [SciELO](https://scielo.org.mx/j/rmf/a/mDX6ZcDXbG9STtcDXYQgwfK/?lang=en)
- **Cheap whole-soundbox model + bowed-like synthesis.** ANSYS APDL 2022R2 free licence: ~30,300 nodes, ~17,100 SOLID187, max element 12 mm; parametric batch file (available on request), rebuilt per geometry.
- Air NOT meshed: two mass-spring-dampers (a0 tuned 300 Hz, 1.5 g, at bass bar; a1 499 Hz, 2 g) -> coupled A0 ~275 Hz. Considered accurate below ~650 Hz. No neck, no strings (notches constrained out of plane), soundpost detail not given.
- Wood (rho, E_L measured on the blanks, others from earlier model): spruce rho 397, EL 11.4, ER 1.2, ET 0.86, GLR 0.988, GLT 0.52, GTR 0.082 GPa; maple rho 587, EL 13, ER/ET 0.937/2.5 (as extracted, labels may be swapped), GLR 0.656, GLT 2.25, GTR 0.344 GPa.
- Damping tuned to experiment per mode: A0 0.05, B1- 0.03, B1+ 0.01, transition hill 0.03, bridge hill 0.002 (ratios); 150 modes to 5 kHz by mode superposition, 4096 steps at 44.1 kHz (93 ms), >=15x faster than full transient. No absolute time given.
- **Synthesis: sawtooth bow force (Fourier series up to 5 kHz, noise + randomised harmonics in the attack) convolved with simulated velocity IR at two body nodes** (open G 196 Hz, D 294 Hz). Not radiated pressure, and the bow does not feel the body.
- **Arching ±10 % (top 12.1 -> 10.9/13.3 mm, back 13.7 -> 12.3/15 mm): "slight yet discernible" overall rise of mode frequencies with height; lower amplitude 1.5-2 kHz when raised; large amplitude differences ~1.3 kHz.** No numeric shifts, no listening test.
- Compared with measured mobility of the real replica ("Deneb"); qualitative agreement; damping calibrated on that instrument.
- Used during building: FE guided plate thicknesses toward target modes 2 and 5 of free plates.

### Europe PMC abstract sweep [ABS for all below]
- **Torres, Soto, Torres-Torres 2020**, JASA 148(3):1496: parametric ANSYS model of Titian soundbox, **text file of model in supplement, runs in free ANSYS**. Lower-set f-holes raise bridge-hill frequency, higher-set lower it. Blocks strongly affect signature modes, esp. B1+ — [doi 10.1121/10.0001952](https://doi.org/10.1121/10.0001952)
- **Yokoyama 2021**, JASA 150:2058: FE on micro-CT-scanned violin geometry, orthotropic spruce/maple; density and longitudinal stiffness affect eigenfrequencies and radiation — [doi 10.1121/10.0006387](https://doi.org/10.1121/10.0006387)
- **Gough 2018**, JASA, "violin bridge-island input filter": COMSOL; bridge, island area, soundpost and bass bar strongly shape the input filter and the bridge hill — [doi 10.1121/1.5019474](https://doi.org/10.1121/1.5019474)
- **Gough 2015**, JASA 137:1210 shell model: one volume-changing breathing mode gives almost all radiation below ~1 kHz; effects of material, arching, f-holes, soundpost — [doi 10.1121/1.4913458](https://doi.org/10.1121/1.4913458). Companion "Violin plate modes" [doi 10.1121/1.4904544](https://doi.org/10.1121/1.4904544)
- **Zhang et al. 2013**, Sensors: contact-vibration FE of bridge; dynamic contact stiffness at feet strongly affects bridge mobility; main peak at 2-3 kHz appears when stiffness falls below a threshold; piezo experiment agrees — [doi 10.3390/s131115290](https://doi.org/10.3390/s131115290)
- **Maestre, Scavone, Smith 2021**, JASA: state-space filters for violin directivity from MEASURED minimum-phase data, for real-time auralisation — [doi 10.1121/10.0004241](https://doi.org/10.1121/10.0004241)
- **Perez Carrillo et al. 2011**, JASA: directional impulse responses from bowed glissandi + anechoic mics; convolution gave sound close to microphone recordings — [doi 10.1121/1.3605291](https://doi.org/10.1121/1.3605291)
- Viala et al. 2024: OPEN, PMC11605094, doi 10.1038/s41598-024-79497-7. Abstract: geometry (plate thickness, f-hole shape) dominates; full range of tonewood properties is second order.

### Viala, Placet, Foltête, Cogan 2024, Sci Rep 14:29589 — KEY SENSITIVITY STUDY [FT via fetch tool; Tables 2,3,5,6 (ranges, constants) did not render]
All: [Sci Rep s41598-024-79497-7](https://www.nature.com/articles/s41598-024-79497-7)
- Complete mounted violin, SolidWorks parametric CAD -> NASTRAN SOL103; quadratic tets, 5 mm edge, ~106,000 elements, ~300,000 DOF, faces joined by coincident meshing. STRUCTURE ONLY, no air. Damping flat 0.9 % (laser vibrometry). **~1 h per run on an Intel Core i3 / 8 GB; 211 runs.**
- Morris screening, 20 parameters (12 geometry, 8 material: top/back density, EL, ER, GLR), 10 trajectories, 6 levels. Arching NOT included, nor varnish.
- Nominal modes: CBR 390, B1- 432, B1+ 492, C4 680 Hz; bridge hill ~2400 ± 300 Hz over the sample. Max bridge admittance 1600-3000 Hz varies ±35 % (1 sigma), up to +250 %, mostly from f-hole length and top thickness.
- **Share of total elementary effect (%):**
  - All eigenfrequencies: top thickness 24, back thickness 14, back density 12.5, top density 8.3, back ER 6.2, top GLR 5.2
  - Max admittance 1.6-3 kHz: f-hole length 13.5, back thickness 12.5, back density 12.5, top thickness 9.4, top density 6.3, bridge cuts 6.3
  - B1-: top thickness 33, top density 15.5, soundpost X 7.2, back thickness 6.2, back density 5.1, top EL 5.1, top ER 5.1
  - B1+: top thickness 20.7, back thickness 19.6, top density 13, back density 7.6, back ER 7.6, top EL 5.4
  - CBR: back density 25, top ER 18.7, top and back thickness 11.5 each
  - Families: geometry 46.3-56.8 % vs material 38.9 %; setup presets (soundpost etc.) 5-15 %.
- Property laws used (MPa; 10 % MC): spruce EL=13000+45000(rho-0.45), ER=1000+5500(rho-0.45), GLR=840+1320(rho-0.45); maple EL=EL0(rho/0.64)^1.30, ER=ER0(rho/0.64)^1.03. rho is specific gravity.
- No Hz shifts per parameter in text; no quantitative error against a measured violin ("in accordance" with literature).
- [INF] The headline "geometry dominates" is softer than it sounds: material share 39 % is not small, and DENSITY is the top material factor. Density is exactly what CT measures. Thickness is the top geometric factor and is what a maker can still choose per board.
- CONTRAST with Gonzalez 2021 (free top plate): there material mattered as much as outline and MORE than thickness (10 % spreads each). Differences: free plate vs assembled violin, different ranges and metrics.
- Blocked: HAL hal-02131307 (bot wall), FEMTO PDF copy (403), Polimi thesis Previati 2026-03 (403).

### Bilbao batch FE model and other leads (metadata sweep via Crossref/OpenAlex) [ABS/SNIP]
- **Meza-Pérez, Stoppani, Viala, Gonzalez, Igartua, Jardón Rico, Fritz 2025**, Acta Acustica 9:2 (+ corrigendum 2025008): six violins with CNC-controlled plates, systematic thickness variation; COMSOL model, wood constants tuned per plate from measured free-plate modes; checked step by step on substructures (3 tops, 3 backs of data per abstract). Publisher blocks automated reading (403). Tonewood variability "7 % to 13 %" even when selected — [doi 10.1051/aacus/2024080](https://doi.org/10.1051/aacus/2024080)
- Meza Pérez PhD thesis 2025 "Assessing the Potential of Finite Element Modelling to Explore the Influence of Luthiers' Choices on the Vibratory Response of the Violin" — [theses.fr doi](https://doi.org/10.70675/d1ceac2cz83d6z4886z8479z5d09435d4403) (KEY for Q10, not yet read)
- **Viala & Cabaret 2026**, "Evidence-based instrument making: Robust experimental design using finite element modelling", Acta Acustica — [doi 10.1051/aacus/2026040](https://doi.org/10.1051/aacus/2026040) (title only)
- **Akar & Willner 2024**, "The modal behaviour of a violin corpus", J. New Music Research: wood parameters identified stepwise, substructure FE models validated with LDV, then whole corpus; "good agreement" — [doi 10.1080/09298215.2024.2321869](https://doi.org/10.1080/09298215.2024.2321869). So Akar & Willner published (a) a bowed FE STRING (2020, [doi 10.1115/1.4047417](https://doi.org/10.1115/1.4047417)) and (b) a corpus MODAL model; check if they combined them.
- Asada 2024 JASA/POMA: FE from CT of Willmotte Strad and Plowden Guarneri, radiation and directivity, agrees with LDV data for key modes; string preload matters — [doi 10.1121/10.0034938](https://doi.org/10.1121/10.0034938), [doi 10.1121/2.0001987](https://doi.org/10.1121/2.0001987); 2025 JASSE on downforce [doi 10.15748/jasse.12.1](https://doi.org/10.15748/jasse.12.1)
- **Nandalal, Cillo, Ziegler, Eberhard 2025**, geometrically parameterised reduced-order FE model for GUITAR soundboard shape optimisation, Acta Acustica — [doi 10.1051/aacus/2025040](https://doi.org/10.1051/aacus/2025040) (KEY for Q6/Q11)
- Viala thesis 2018 HAL tel-02877895; 2024 Holzforschung on indented rings and violin dynamics.

### Abstracts via OpenAlex [ABS]
- Meza-Pérez 2025 (Acta Acust.): batch = 3 violins with medium backs + thin/normal/thick top, and 3 with medium tops + thin/medium/thick back. Wood constants tuned so model matches modal data of free plates right after CNC routing — [doi](https://doi.org/10.1051/aacus/2024080)
- Meza Pérez thesis 2025 (French): vibroacoustic measurement + FE + perceptual tests; focuses on plate thickness AND density in finished instruments; includes numerical sound synthesis from the model. Open PDF: https://theses.hal.science/tel-05802491v1/file/158527_MEZA_PEREZ_2025_archivage.pdf (HAL shows a bot wall to automated fetch; user should open by hand) — [doi](https://doi.org/10.70675/d1ceac2cz83d6z4886z8479z5d09435d4403)
- Nandalal 2025: shell FE with affine parameter dependence + mesh morphing + parametric model order reduction for guitar soundboard; explicitly optimises SHAPE TO COMPENSATE MATERIAL VARIABILITY in eigenfrequencies and eigenmodes; says extensible to other string instruments — [doi](https://doi.org/10.1051/aacus/2025040)
- Viala & Cabaret 2026: guitar bracing; FE model used to plan sample size (how many paired instruments needed). Brace differences statistically significant in structural dynamics but NOT easily perceived in informal playing — [doi](https://doi.org/10.1051/aacus/2026040)
- Akar & Willner 2024: identify constants per wood by modal analysis -> substructures from 3D scans vs 2D LDV -> whole corpus; abstract claims good agreement, no numbers; modal only, not time-domain sound — [doi](https://doi.org/10.1080/09298215.2024.2321869)
- Asada 2024: preload included; A0, CBR, B1-, B1+ shapes matched LDV; two violins radiated differently — [doi](https://doi.org/10.1121/10.0034938)

### Meza Pérez, Gonzalez, Viala, Fritz 2023, Forum Acusticum (Bilbao top plates) — KEY FOR Q8/Q10 [FT, read text directly]
All: [FA2023 paper 0752](https://dael.euracoustics.org/confs/fa2023/data/articles/000752.pdf), doi 10.61782/fa.2023.0752
- 6 CNC-cut spruce tops (Huberman Strad 1713 arching, uniform 3.5 mm thickness at this stage), wedges from the SAME TREE, same height. COMSOL tet model. First six free-plate modes (measured up to 3000 Hz, only six used).
- **Forward prediction from density alone** (Viala's regression laws for EL, ER, GLR, GRT from density): mean error over six modes 1.4-3.3 % with plate-derived density; 2.1-6.0 % with the wedge-measured density.
- **Density itself was hard to measure:** wedge density 360-390 kg/m3 vs plate mass/CAD volume 388-417, mean difference 8.3 % (5.9-12.2 %).
- After model updating of EL, ER, GLR, GRT: error 0.3-1.0 %, MAC > 0.95 for each mode.
- **Identified constants across six same-tree tops (MPa): EL 9829, 12875, 12415, 10728, 12081, 12417; ER 888, 733, 878, 825, 675, 922; GLR 832, 714, 760, 617, 588, 611; GRT 44, 44, 34, 37, 50, 39.** So EL spans ~31 % max/min [INF arithmetic] inside one tree.
- **Sensitivity (1 % variation, normalised share per mode, modes 1-6, top C):** rho 0.49-0.50 for every mode; EL 0.08-0.19; ER 0.09-0.25; GLR 0.07-0.29 (highest mode 1 = 0.29, mode 3 = 0.23); GRT 0.02-0.09; GTL 0.01; ET, Poisson ~0.
  [INF] The normalised 0.5 for rho is what f ~ sqrt(E/rho) demands: total stiffness share equals density share. EL alone is NOT the main stiffness; ER and GLR (cross-grain and shear) matter as much for free plates.
- Laws (MPa, rho in kg/m3, rho0=450): EL=13000+45(rho-rho0); ER=1000+5.5(rho-rho0); GLR=840+1.32(rho-rho0) [GTL law printed as 840+1.93(..)]; GRT=48+0.018(rho-rho0). Nominal ET=520 MPa, Poisson 0.3.
- Literature ranges quoted for tonewood spruce: EL 9000-16200, GLR 590-1500, GRT 30-45 MPa (ER printed "540-112", evident typo).
- **Identifiability: system is underconstrained; a density change can be offset by elastic change, so density must be fixed independently.** Authors note local variation of density and rigidity with rings exists, but the MODEL USES UNIFORM constants per plate.

### Compensation and CT leads [ABS/SNIP]
- Pyrkosz 2013 PhD (Michigan Tech, adv. Van Karsen): CT + EMA + FE + acoustic synthesis of a Strad; PDF blocked to automated fetch (403), open by hand: https://digitalcommons.mtu.edu/cgi/viewcontent.cgi?article=1633&context=etds — [record](https://digitalcommons.mtu.edu/etds/634)
- Pyrkosz, Van Karsen, Bissinger 2011: CT density data + 3D modal data proposed to extract elastic moduli without disassembly — [record](https://digitalcommons.mtu.edu/michigantech-p/4037) (abstract)
- Tinnsten & Carlsson 2002 (Acta Acustica): wood parameter changes offset by arching (as cited by Gonzalez JASA 2021); Carlsson 2005 Holzforschung: simulated annealing on spruce top, thickness changes CAN compensate material variation — [doi 10.1515/HF.2003.016](https://www.degruyterbrill.com/document/doi/10.1515/HF.2003.016/html)
- Akar & Willner 2022 "The modal behavior of violin components": FE from 3D scans; tests how far MODEL REDUCTION can go without losing accuracy — [FAU record](https://cris.fau.de/publications/332658861)
- Sci Rep 2023 s41598-023-37943-y (Polimi, guitar): two soundboards matched by compensating material differences through geometry — [nature](https://www.nature.com/articles/s41598-023-37943-y)
- Lund report TVSM-5247: first five FE plate frequencies within 7 % of EMA — [pdf](https://www.byggmek.lth.se/fileadmin/byggnadsmekanik/publications/tvsm5000/web5247.pdf)
- One search for a heterogeneous (spatially mapped) violin/guitar soundboard FE found nothing direct so far.

### Guitar top-plate matching by reduced-order FE (Sci Rep 2023, 13, s41598-023-37943-y) — BEST EXISTING PROOF OF "SIMULATE, THEN CARVE" [FT via fetch tool]
All: [Sci Rep s41598-023-37943-y](https://www.nature.com/articles/s41598-023-37943-y)
- GUITAR, not violin; braced top plate, free boundary; <=1000 Hz. Two plates actually built; plate 2 physically carved to the model's answer.
- Wood: EL 11.6 GPa, rho 403 vs EL 9.31 GPa, rho 407 (same density, 20 % lower stiffness -> density alone would not have revealed it [INF]). 35 material parameters identified from modal data (1e6 Sobol samples on the reduced model + local optimiser).
- **Parametric Krylov model order reduction: 400,128 -> 600 DOF; first 30 modes 78 s -> 0.04 s (~1950x), R2 0.96 vs full model.** Optimised 7 brace-height parameters with fmincon, ~100 iterations, on a linear-regression surrogate (R2 0.96).
- **After carving, mean frequency difference between the two real plates 1.55 % (~27 cents), max 4.99 % (~88 cents, mode 6); mean MAC 0.92 over 13 modes.** Measurement scatter itself ±0.7 %.
- Limits: damping not controlled (modes 8, 9 differ), one plate pair, plate not assembled into a guitar, perceptual effect unknown.

### Akar & Willner 2022 (ISMA Leuven pp. 4302-4314) [ABS]
- FE of violin components from 3D scans, constants inverse-identified on the raw wood of each component, compared with 2D LDV; asks how far the MODELS can be reduced/simplified — [FAU](https://cris.fau.de/publications/332658861). VERDICT on "Akar & Willner whole-violin time-domain": I found only the bowed FE string (2020), components (2022) and corpus modal (2024). No published time-domain whole-violin sound found.
- Pyrkosz 2011 CT->FEM workflow: gray values binned by Hounsfield unit, each element gets DENSITY from mean HU, moduli then set/updated from modal data — search-engine summary of [ResearchGate PDF](https://www.researchgate.net/publication/251335642_Converting_CT_Scans_of_a_Stradivari_Violin_to_a_FEM) [SNIP]. This is the only violin model found with CT-derived spatially varying density.

### Shepherd, Hambric, Wess 2014, JASA 136:EL357 "Effects of wood variability on free vibration of an acoustic guitar top plate" [FT, read text directly]
All: [BYU copy](https://physics.byu.edu/docs/publication/7735), doi 10.1121/1.4898740
- Sitka spruce species statistics: E mean 11.355 GPa, sd 2.17; density 386.97, sd 36.37 kg/m3. Propagated natural-frequency uncertainty (1 sigma): **~10 % if E and rho independent, ~8 % with correlation.** i.e. what you get using handbook values with an unscanned board. Measured prototype modes fell inside the bounds; FE ran slightly high.
- Mean values at 7 % MC: EL 1745 ksi, ET 90, ER 153, GLT 125, GLR 124, GTR 6.5 ksi; nu LT 0.428, LR 0.37, TR 0.248.
- Formula: df/f = 1/2 dE/E - 1/2 drho/rho (free plate).
- Pyrkosz 2011 ResearchGate PDF: 403, not read.

### Error ladder so far [INF from cited numbers]
- handbook constants: ~8-10 % (1 sigma) modal frequency; density measured + regression laws: 1.4-3.3 % mean; per-plate constants updated from modal tap test: 0.3-1.0 % (plate stage only); guitar plate match after model-guided carving: 1.55 % mean, 5 % max.

### Gradients / surrogates / perception thresholds [ABS/SNIP]
- **Yu, Jang, Kwak 2013**, Struct. Multidisc. Optim. 48:627: analytic SENSITIVITY of band-averaged frequency response w.r.t. design variables; topology-optimised VIOLIN BRIDGES for chosen filter characteristics — [doi 10.1007/s00158-013-0907-8](https://koasas.kaist.ac.kr/handle/10203/189958)
- **Yu, Jang, Kim, Kwak 2010**, J. Sound Vib., "Nodal line optimization and its application to violin top plate design": one thickness variable PER FINITE ELEMENT, ADJOINT eigenvector sensitivities — [KAIST pdf](https://dspace.kaist.ac.kr/bitstream/10203/99306/1/000280929700015.pdf)
- van Delden et al., NeurIPS 2024, "Learning to Predict Structural Vibrations" (Frequency-Query Operator): neural prediction of plate vibration fields from geometry + frequency, 1-300 Hz aluminium plates; code/data public — [arXiv 2310.05469](https://arxiv.org/abs/2310.05469)
- Fritz, Cross, Moore, Woodhouse 2007 JASA: a single low mode must shift by **about a semitone (~6 %)** to be heard even by expert players; smaller shifts audible if several modes move together — [Cambridge summary](https://www.cam.ac.uk/research/news/virtual-violins)
- Bilbao set: "very large differences in timbre, playability and volume" between violins, 20 players and ~70 listeners — [HAL hal-02362000](https://hal.sorbonne-universite.fr/IJLRDA-LAM/hal-02362000)

### Jost, Altinsoy, Vereecke 2025, "Effects of Violin Back Arch Height Variations on Auditory Perception", Acoustics 7(2):27 [FT via fetch tool] — MEASURED, real instruments
All: [MDPI 2624-599X/7/2/27](https://www.mdpi.com/2624-599X/7/2/27)
- Real violins with back arch 12.1 / 14.8 / 17.5 mm. Across the whole set: A0 264-269, CBR 347-378, B1- 394-420, B1+ 505-520 Hz; level 200-5000 Hz -21.2 to -22.7 dB re 1 Pa/N (only 1.5 dB spread).
- 11-person free sorting: NO clear grouping by arch height; hybrid-synthesis online test (19 people) disagreed with live tests.
- Wood of 12 tops: rho 366-398, EL 12.1-13.9 GPa, transverse E 1.7-1.8 GPa (from sound speed); 12 maple backs: rho 608-645, EL 12.1-14.0, transverse 2.5-3.1 GPa.
- Threshold check: [Cambridge](https://www.cam.ac.uk/research/news/virtual-violins) confirms ~1 semitone for a single low resonance [FT of press page].
- [INF] 45 % change of arch height moved B1 modes by ~3-6 %, i.e. about one JND; FE error of assembled models (3-5 %, MIT) is the same size.
- Asada 2026 JASSE 13(1):11: Strad radiation with string preload, good agreement with LDV — [J-STAGE](https://www.jstage.jst.go.jp/article/jasse/13/1/13_11/_article/-char/en) [SNIP]. Previati, Polimi MSc Mar 2026: f-hole geometry, eigenfrequency + far-field SPL [SNIP].

### Older/other models, reduction [ABS/SNIP]
- Knott 1987 NPS thesis (MSC/NASTRAN + PATRAN on a Cray X-MP, Strad shape); journal version Knott, Shin, Chargin 1989 Finite Elem. Anal. Des. 5:269 — [Scribd copy](https://www.scribd.com/document/461193597/87Mar-Knott-pdf) [SNIP]
- Bretos, Santamaría, Moral 1999 JASA 105:1942: FE of free plates and box, compared with other people's measurements, "good agreement" per a later paper — [AIP](https://pubs.aip.org/asa/jasa/article-abstract/105/3/1942/558477/) [SNIP]
- Värelä & Tunlid 2020 (Lund, TVSM-5247): plates tuned to EMA, first 5 modes within 7 %; full violin with nonlinear string tension and creep; steady state to 1000 Hz — [Lund](https://lup.lub.lu.se/student-papers/record/9024959) [ABS]
- Maestre, Scavone, Smith 2013/2015: bridge admittance as passive modal filters, fitted to MEASURED data (constrained optimisation + semidefinite programming), low order, real time, coupled to waveguides; 2015 adds radiativity — [UPF 2013](https://repositori.upf.edu/handle/10230/23667), [UPF 2015](https://repositori.upf.edu/items/7c207d44-4ac0-4100-a216-dc814a1abe60) [ABS]. ISMA 2017 applied it to the Messiah Strad — [ISMA2017 75](https://isma2017.cirmmt.mcgill.ca/proceedings/pdf/ISMA_2017_paper_75.pdf) [SNIP]
- Nia, Jain, Liu, Alam, Barnas, Makris 2015 Proc. R. Soc. A 471:20140905: conductance theory for arbitrary sound holes; f-hole length grew ~30 % over two centuries -> air-resonance power +~60 % — [PMC4353046](https://pmc.ncbi.nlm.nih.gov/articles/PMC4353046) [SNIP]
- GPU: one search found NO GPU time-domain simulation of a violin body (only timpani, plates, rooms, 2D winds by NESS/Microsoft). Closest is MIT's statement that GPU could cut 8-10 h to 2-5 h.

### Wood structure and damping leads [ABS]
- Viala, Cabaret, Sedighi-Gilani, Placet, Cogan 2024 Holzforschung (doi 10.1515/hf-2023-0090): hazel/indented-ring spruce has higher specific ER and GLR, lower specific EL; put into numerical violin model -> resonances up, mode shapes changed, bridge admittance shifted up — [abstract](https://aminer.org/pub/65cf82d5939a5f4082d070fb/effect-of-indented-growth-rings-on-spruce-wood-mechanical-properties-and-subsequent)
- Viala, Placet, Cogan 2020 J. Cultural Heritage 42:108: FEMU identifies EL, ER, GLR and their loss factors at once; lower grades = lower EL/rho, higher longitudinal loss factor, higher ER/rho and GLR/rho — [FEMTO 16117](https://publiweb.femto-st.fr/tntnet/entries/16117/documents/author/data) (values in paper, site blocks automated fetch)
- Derveaux/Chaigne/Joly/Bécache 2003 JASA, 2005 Comp. & Struct.: only full time-domain string+plate+cavity+outside-air simulation of a string instrument found — GUITAR; ~300,000 time steps for 6 s — [preprint](https://perso.ensta-paris.fr/~becache/guitare_CS.pdf)

### Nia, Jain, Liu, Alam, Barnas, Makris 2015 Proc R Soc A — A0 physics and sensitivity [FT, read text directly, parts]
All: [MIT copy](https://acoustics.mit.edu/faculty/makris/Violin.20140905.full.pdf)
- Plate elasticity lowers the air resonance by ~6 % (about a semitone) vs a rigid box; elastic estimate matches measured classical Cremonese A0 to within ~1/4 semitone.
- **A0 scaling: f ~ V^-0.6 * h_back^0.1 * h_top^0.01 * h_a^0.2 * C^0.5** (V volume, h plate thickness, h_a = f-hole plate thickness/height term, C sound-hole conductance) -> A0 almost independent of plate thickness; set by volume and f-holes. Radiated power ~ V^-0.8 * h_back^0.6 ... * C^1.7.
- Interaction of the two f-holes lowers total conductance ~7 % -> ~4 % in A0 frequency, ~15 % in power. 470 Cremonese violins measured.
- (Nia) correction: h_a = MEAN AIR-CAVITY HEIGHT. Radiated A0 power: W ~ V^-0.8 * h_back^0.6 * h_top^-0.2 * h_a^-0.9 * C^1.7 — [MIT copy](https://acoustics.mit.edu/faculty/makris/Violin.20140905.full.pdf)

### Wang, Su, Wu 2022 ICSV28 (NPUST Taiwan) [FT, read text directly]
- FE violin checked by modal test on a real violin ("slight discrepancy" in frequencies, no numbers), then inside + outside air elements, harmonic analysis to ~1 kHz. Below 500 Hz radiation dominated by cavity-type modes, 500-1000 Hz by plate modes. Vertical bridge force gives higher SPL than lateral for body modes — [PDF](https://val.npust.edu.tw/wp-content/uploads/2023/03/373-Vibro-Acoustic-Analysis-for-Violin-and-Discussions-on-Sound-Generation.pdf)

### Synthesis from measured vs simulated responses [SNIP]
- Woodhouse/Fritz Cambridge "virtual violins": recorded bridge force convolved with digital filter of measured admittance; filters that use measured RADIATED response sounded "much more convincing" than input admittance alone — [IOA 2006 pdf](https://www.dalembert.upmc.fr/lelam/Membres/Fritz/HomePage/PostDoc/Woodhouse_IOA06.pdf)
- 2025 methodology study: hybrid synthesis = same recorded bridge force through each violin's measured transfer function — [ResearchGate](https://www.researchgate.net/publication/389850663_Developing_methodologies_to_study_perceived_sound_qualities_of_violins)
- No listening test found that compares FE-simulated violins with measured impulse responses.

### Bridge-only FE models [FT via fetch tool]
- **Zhang et al. 2013** ([MDPI Sensors 13:15290](https://www.mdpi.com/1424-8220/13/11/15290)): ANSYS bridge 49.5x34.5x4.5 mm, maple rho 540, E 12430/833/1740 MPa, damping 0.7 %. Feet on elastic foundation swept 0.001-5000 N/mm3. Below ~0.1 N/mm3: stable main peak 2570-2630 Hz (rocking mode 2616 Hz); 0.1-1000: unstable, hard to predict; >5000: no 2-3 kHz peak. Feet clamped: rocking at 1441 Hz. Lower string tension made the hill clearer, higher tension nearly removed it (qualitative experiment).
- **Lodetti et al. 2023 CELLO** ([MDPI 13/2/928](https://mdpi.com/2076-3417/13/2/928)): COMSOL, maple rho 700, E 10/2/1.2 GPa, G 1.6/0.72/1.6. Single-parameter leg shape: x-stiffness +>50 %, vertical displacement -17 %, FRF peaks move 1.5-3.5 kHz. Boundary conditions (free/fixed/springs) shift modes FAR more than the shape (first mode 1227 free, 333 fixed, 160 Hz on springs). No measurement.
- Bécache/Chaigne/Derveaux/Joly guitar (read preprint text) [FT]: soundboard mesh 1.2 cm, 3230 DOF, 50 modes (to ~3000 Hz), air box 90 cm with ~440,000 cubes at 1.1 cm, dt 1.85e-5 s, ~300,000 steps for 6 s. Explicit, only the small coupling matrix inverted each step. Wall-clock time not found in text. Rigid back and ribs — [preprint](https://perso.ensta.fr/~becache/guitare_CS.pdf)
- Woodhouse et al. IOA 2006 (read text) [FT]: filter based on measured sound pressure 0.5 m above bridge in anechoic chamber gave "much more convincing" violin sound than input admittance; A0, B1-, B1+ can be fitted, subtracted and re-inserted with changed frequency/amplitude/damping — [pdf](https://www.dalembert.upmc.fr/lelam/Membres/Fritz/HomePage/PostDoc/Woodhouse_IOA06.pdf)
- Malvermi, Gonzalez, Antonacci, Sarti, Corradi 2022 Appl. Sci. 12:7313 (25 violins measured) [FT, parts]: bridge-hill centre 2402 Hz (M22, a modern copy), 1632 Hz (H3), 2634 Hz (H1) -> compare below.
