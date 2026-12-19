# Koto and long-zither physical-modelling synthesis

## STATUS
- State: COMPLETE (2026-12-18)
- Questions done: all seven, with the gaps listed in each section
- Optional follow-up if someone resumes (all blocked or unopened here):
  - Deng et al. 2015 guzheng string/bridge/plate model, full text (Chinese): https://jvs.sjtu.edu.cn/CN/Y2015/V34/I18/166
  - Debut, Antunes et al. 2016, coupled strings/bridge/soundboard: https://doi.org/10.1016/j.apacoust.2015.10.029 ; 2020 six-string guitar Udwadia-Kalaba: https://hal.science/hal-03604430/document (bot check)
  - van Walstijn & Mehes 2017 string-bridge-plate, full text: https://core.ac.uk/download/96665149.pdf (403)
  - Sanadzadeh 2019 thesis on heuristic koto FEM: https://digital.library.adelaide.edu.au/dspace/bitstream/2440/124192/1/Sanadzadeh2019_PhD.pdf (opens only in a browser)
  - Coaldrake 2020 JASA full text: https://doi.org/10.1121/10.0002427
  - Evangelista & Smith 2010 passive pluck junction: https://dafx.de/paper-archive/details/gRgxA2XugKVViFx_I_4gOg (timed out)

Evidence tags: [FULL] read in full text (or the stated part), [ABS] abstract or listing only, [INF] derived or inferred by me. S-numbers refer to the appendix.

## 1. What published koto synthesis exists?

### Takeaway
Very little. I found no published digital waveguide, FDTD or modal koto synthesizer. The only physics simulation found is the finite-element work at the University of Adelaide, which is offline, has not been shown to produce listenable notes, and has coupled only one string over a bridge to a simplified box. Commercial koto products are sampled, or make "hybrid modelling" claims with no published model.

### Cited Findings
- Coaldrake 2019 couples one pretensioned string over three bridges to a simplified isotropic box in COMSOL, driven by a 220 Hz sine force, with no string-to-string coupling. Harmonics match a played koto note; the body peaks between them match less well. [FULL] — [ISMA 2019](https://pub.dega-akustik.de/ISMA2019/data/articles/000063.pdf)
- The detailed CT-based model has 34 million degrees of freedom. Long transient studies take more than 10 days. The strings were removed and replaced by a sine or sawtooth at the bridge foot. [FULL] — [ICA 2019](https://www.pub.dega-akustik.de/ICA2019/data/articles/001444.pdf), [ISMA 2019](https://pub.dega-akustik.de/ISMA2019/data/articles/000063.pdf)
- That model predicts 100 Hz as the first eigenmode and 85 Hz as a major air mode. [ABS] — [JASA 2020](https://doi.org/10.1121/10.0002427)
- Sound Magic Neo Koto: vendor claims a "hybrid modeling engine" for 13- and 17-string koto and also mentions round-robin samples; it does not say what is modelled. [vendor page] — [KVR](https://www.kvraudio.com/product/neo-koto-by-sound-magic/details)
- Mutagene Mutant Koto: two detunable coupled string loops, first-order loop filter, warped IIR lattice body up to order 30. Nothing koto-specific is described. [vendor page] — [KVR](https://www.kvraudio.com/product/mutant_koto_by_mutagene/details)
- Nearest Japanese instrument: the Aalborg shamisen FDTD model (three strings, one bridge, membrane). Its author reports it does not yet sound realistic. [FULL, model chapters] — [MSc thesis](https://projekter.aau.dk/projekter/files/402526672/SMC10_Masters_Thesis_TitasLasickas.pdf)

### Inferences
- A koto synthesizer with all 13 strings, both string segments, moving bridges and a coupled body would appear to be new.

### Gaps
- Absence is based on the English, Japanese, Korean and Chinese searches listed in the appendix. Closed Japanese sources (ASJ meeting proceedings, SIGMUS reports without open abstracts, theses) could hold more. Yamaha, Roland and Korg koto presets were not found or verified either way.

## 2. Guzheng, gayageum, guqin, kantele

### Takeaway
The most developed movable-bridge work is the gayageum series from Ulsan (2004 to 2015), but its bridge only sets pitch and filters the output one way. The most complete long-zither synthesizer is the guqin model of Penttinen et al., which has no movable bridges. No study reviewed includes a formal listening test of a zither model.

### Cited Findings
| Work | Method | Bridge treatment | Left segment | Evaluation |
|---|---|---|---|---|
| [Guzheng, Zhang et al. 2019](https://arxiv.org/pdf/1910.05447) [FULL] | Modal excitation clip feeding a waveguide loop, body by convolution, string 21 only | Rigid end | No | Spectral error for 10 modes, mixed results; no listening test |
| [Guzheng, Deng et al. 2015](https://jvs.sjtu.edu.cn/CN/Y2015/V34/I18/166) [ABS] | Bounded string plus dynamic model of string-bridge-plate force transfer, Matlab | Yes, dynamic | Not stated | Compared with measurement |
| [Guzheng, Shi 2014](https://etheses.whiterose.ac.uk/8788/1/Extending%20the%20sound%20of%20the%20guzheng.pdf) [FULL, ch. 4] | Karplus-Strong plus convolution, Max/MSP | None | No | Author's own listening |
| [Gayageum 2004](https://koreascience.kr/article/JAKO200411923039795.pdf) [FULL] | Single-loop waveguide | f0 fitted to bridge position | No | Plots |
| [Gayageum 2006](https://koreascience.kr/article/JAKO200604623522468.pdf) [FULL] | Adds body resonators 89, 199, 367 Hz | 15th-order all-pole output filter, measured on a hard surface | No | Plots |
| [Gayageum 2007](https://koreascience.kr/article/JAKO200709906380673.pdf) [FULL] | Bridge controls delay length | Pitch only; mean error 2.472 Hz, max 7.754 Hz | No | Plots |
| [Guqin 2006](https://biblio.ugent.be/publication/382466/file/6797870.pdf) [FULL] | Time-varying waveguide, phantom-partial loop, friction noise, body filter | Fixed bridge | Not applicable | Decay times and spectra vs 281 plucks |
| [Kantele 2002](https://doi.org/10.1121/1.1504858) [ABS] | Real-time model with second-order nonlinearity and beating | Bridgeless termination | Not applicable | Not read |

- Gayageum pitch law: f0 = e^b P^a, with P the string length in metres, a = -1.077 to -1.093 and b = 4.554 to 4.793 for strings 2, 5, 8, 11. [FULL] — [2007 paper](https://koreascience.kr/article/JAKO200709906380673.pdf)
- A later fit reduces the mean error to 1.14 Hz. [ABS] — [IETE 2015](https://doi.org/10.1080/02564602.2015.1052579)
- Scattering recurrent networks were applied to generic plucked strings and the pipa, according to search abstracts; I found none for guzheng, and the PDFs were not readable here. [ABS] — [plucked string](https://ir.lib.nycu.edu.tw/bitstream/11536/30861/1/000085524000016.pdf), [pipa](https://ir.lib.nycu.edu.tw/bitstream/11536/18926/1/000295012900008.pdf)

### Inferences
- Exponents slightly steeper than -1 mean gayageum string tension falls only slightly as the sounding length grows (about P^-0.15 to P^-0.19).

### Gaps
- Deng's thesis and the AES gayageum paper that adds a bridge transmission characteristic to commuted waveguide synthesis (https://www.aes.org/e-lib/browse.cfm?elib=13873) were seen only as abstracts or search results.

## 3. How should the movable bridge be modelled?

### Takeaway
Treat each ji as a light moving body driven by two string segments and standing on the plate on two feet. No zither paper found does this. The needed mathematics is standard and can be assembled from published parts.

### Cited Findings
- For strings meeting at a bridge of impedance Rb: Vb = [2/(Rb + sum Ri)] sum Ri Vi+, and each outgoing wave is Vb - Vi+. One shared filter serves all strings at that bridge. [FULL] — [J. O. Smith](https://ccrma.stanford.edu/~jos/pasp/Two_Ideal_Strings_Coupled.html)
- In finite-difference form, a string grid can run straight past the bridge with a point force at the contact, so both segments exist automatically (shamisen model: string, bar, membrane). [FULL] — [thesis](https://projekter.aau.dk/projekter/files/402526672/SMC10_Masters_Thesis_TitasLasickas.pdf)
- In modal form, a string can be joined at an interior point to a plate by a linear plus cubic spring. This is unconditionally stable, ran at 48 kHz, and handled about 2000 modes in total. [FULL] — [NIME 2017](https://nime.org/proceedings/2017/nime2017_paper0075.pdf)
- A companion model puts a free bridge mass between nonlinear springs and produces rattling and buzzing. [ABS] — [DAFx-17](https://sandormehes.github.io/dafx17.html)
- On the gayageum, hard plucks lift the bridge slightly and it strikes the body on landing. Striking the body at the bridge position gave a better-sounding impulse response than striking the nut. [FULL] — [2004 paper](https://koreascience.kr/article/JAKO200411923039795.pdf)

### Inferences (all [INF]; energy balance of the first two items checked numerically)
- **One string, two segments.** With R = sqrt(T mu) on both sides and bridge-plus-body impedance Zb, reflection back into the plucked segment is -Zb/(Zb + 2R) and transmission to the left segment is 2R/(Zb + 2R). For Zb/R = 10, 100, 1000 the transmission is -16, -34 and -54 dB. The left segment is therefore a quiet resonator fed through the bridge, strongest where the body is most mobile.
- **All 13 strings through the body.** With Y the 13 x 13 bridge-point admittance matrix: (I + Y D) vb = Y D (v1+ + v2+), D = diag(2 Rj). With a modal body, Y has a constant instantaneous part, so a 13 x 13 inverse can be precomputed and changes only when a ji is moved. Off-diagonal terms give sympathetic resonance in all 26 segments.
- **Two feet and rocking.** With the published 6 cm height and 5 cm foot span, a horizontal string force Fh adds an opposing force pair of about 1.2 Fh at the feet (0.6 to 0.8 Fh if the ji is 3 to 4 cm high, as Ando 1993 says). Horizontal string motion should therefore drive the plate strongly, and each ji needs at least vertical and rocking degrees of freedom (a 26 x 26 foot admittance).
- **Contact.** Start with a fixed connection. Add one-sided contact at the feet for loud plucks, since only string down-force holds the ji.
- **Moving bridges.** A body described by mode shapes lets a ji move by re-evaluating mode shapes at the new foot positions; a single measured impulse response does not.

### Gaps
- No measured koto ji mass, stiffness, bridge-point admittance matrix or string-ji friction was found here. Check `koto_acoustics.md`.

## 4. Playing techniques

### Takeaway
Left-hand techniques are tension changes, not length changes. I found no published synthesis of any koto left-hand technique, and none for gayageum nonghyeon. Simple string mechanics gives a usable model.

### Cited Findings
- Oshide pushes the non-vibrating part down and raises tension in the vibrating part. Hiki-iro pulls the non-vibrating part toward the bridge and lowers it. Tall ji make this control possible. [FULL] — [Ando 1993](https://www.jstage.jst.go.jp/article/ast1980/14/6/14_6_377/_pdf)
- Oshide force was measured in expert players, varying with string position, material and age. The abstract gives no numbers and says there was no earlier study. [ABS] — [T. Ando et al. 2016](https://doi.org/10.1121/1.4969853)
- Changing loop length during a note alters energy artificially. Scaling by sqrt(1 - dx), where dx is the length change per sample, corrects it. Pitch movement also rules out pure commuted synthesis, because the body response would be shifted with the pitch. [FULL] — [guqin 2006](https://biblio.ugent.be/publication/382466/file/6797870.pdf)
- Vibrato at fixed length can be made by changing wave speed. [ABS] — [Kang et al. 2009](https://koreascience.kr/article/JAKO200910335352878.pdf)
- Guqin pitch glide after a pluck averages 0.025 ERB (mezzoforte) and 0.034 ERB (very loud), mostly below the 0.1 ERB audibility limit. [FULL] — [guqin 2006](https://biblio.ugent.be/publication/382466/file/6797870.pdf)
- Harmonics: a comb filter in the loop, (r + z^-R)/(r + 1), suppresses the other partials by making them decay about 200 times faster. [FULL] — same source
- Finger friction on wound strings: noise through three resonators and a low-pass, with frequency and level proportional to sliding speed. [FULL] — same source
- Double flick on one string (gayageum): H(z) = 1 + m z^-P with P = 0.08 s, m = 2.1. [FULL] — [2006 paper](https://koreascience.kr/article/JAKO200604623522468.pdf)

### Inferences
| Technique | Proposed model [INF] |
|---|---|
| Oshide (押し手) | Press depth d at distance x from one end of a left segment of length l: stretch = (d^2/2)(1/x + 1/(l - x)); dT = EA * stretch / L_total; f scales with sqrt(1 + dT/T0). Needed dT/T0: +12.2% for a semitone, +26.0% for a whole tone, +41.4% for three semitones |
| Ato-oshi (後押し) | The same press applied after the pluck, as a continuous wave-speed change while the string rings |
| Yuri (vibrato) | Periodic press depth; rises above the base pitch only, unless combined with pulling |
| Hiki-iro (引き色) | Left hand becomes a clamp moving toward the ji; tension drops, then recovers on release |
| String-ji friction | Right and left tensions may differ by up to a factor e^(mu*theta) (capstan law), giving lag and stick-slip in bends |
| Sukui (掬い爪) | Same contact model with reversed plectrum direction and the opposite face of the plectrum |
| Surizume (scraping) | Moving plectrum over a textured string: excitation at speed / winding pitch, borrowing the guqin friction model |
| Harmonics | Light damper (force proportional to velocity) at the node; physically better than the comb filter when both polarisations are modelled |

- Pressing also changes string down-force on the ji and couples finger noise and damping into the left segment.

### Gaps
- No measured pitch trajectories, press depths, EA values or friction data for koto strings were found by this strand. The formulas above are small-depth approximations and untested on a koto.

## 5. Plectrum contact, nonlinear strings, polarisations, damping

### Takeaway
A good first version uses a stiff linear string with two polarisations, a tension-modulation term and a short plectrum contact model. Full geometric nonlinearity is now affordable offline but its benefit for koto is unproven.

### Cited Findings
- Harpsichord model: plectrum as a bent beam with large deflection, two string directions, release when the string slides off the tip. At 1 m/s the release amplitude is 2.22 mm when plucked at mid-string and 1.26 mm at 1/7. It needed time steps of 1 microsecond or less. [FULL] — [Perng et al. 2010](http://dafx10.iem.at/proceedings/papers/PerngSmithRossing_DAFx10_P93.pdf)
- Guzheng model: rectangular 3 ms force at 1/7 of the string length. [FULL] — [Zhang et al. 2019](https://arxiv.org/pdf/1910.05447)
- Guzheng string 21: 2.057e-2 kg/m, 0.95 m, 400 N, E = 220 GPa, d1 = 2.939, d3 = -9.1e-4. These give 73.4 Hz, consistent with D2. The listed moment of inertia is four times that of a solid 0.6 mm rod. [FULL; checks mine] — same source
- Geometrically exact string: one linear solve per step, no iteration, usable at 48 kHz. Linear and nonlinear results already differ at about 2 mm amplitude. [FULL, part] — [Ducceschi & Bilbao 2022](https://arxiv.org/pdf/2112.15008)
- String damping can be split into body, air and material parts, with closed formulas for each (S15). For nylon strings, axial nonlinearity was judged quite subtle by ear; low-level contact with frets was the suggested cause of brightness. [FULL, part] — [Woodhouse 2017](https://www.repository.cam.ac.uk/bitstreams/3775bd58-b659-4263-a7a8-44a3e689bffc/download)
- Two polarisations with different bridge reflection decay at different rates. [FULL] — [J. O. Smith](https://ccrma.stanford.edu/~jos/pasp/Coupled_Horizontal_Vertical_Waves.html)
- Guqin partials show phantom components following one quarter of the inharmonicity coefficient; example B = 9e-5. [FULL] — [guqin 2006](https://biblio.ugent.be/publication/382466/file/6797870.pdf)

### Inferences
- A koto tsume is far stiffer than a harpsichord plectrum, so finger compliance and friction probably control the release. Suggested model: mass and spring-damper finger, one-sided contact, Coulomb friction, release by slip.
- Koto double decay should come from at least two causes: rocking versus vertical ji motion, and energy exchange with the left segment and other strings.

### Gaps
- No tsume-string contact measurement or model was found in any language searched.

## 6. Body model options

### Takeaway
Coupled modal synthesis fits the stated goal best: it keeps two-way bridge coupling, moving bridges and 13-string sympathetic resonance at real-time cost. Commuted synthesis and convolution are cheaper but drop these features.

### Cited Findings and assessment
| Option | Evidence | Suitability for koto [INF] |
|---|---|---|
| Convolution or commuted body response | Used for [guzheng](https://arxiv.org/pdf/1910.05447) and [gayageum](https://koreascience.kr/article/JAKO200411923039795.pdf) | Good tone baseline; no feedback to strings, wrong under pitch bends, one response per ji position |
| Low-order body filter | [Guqin](https://biblio.ugent.be/publication/382466/file/6797870.pdf): 4th-order envelope, shelf at 200 Hz, peaks at 65 and 310 Hz | Cheap; same limits |
| Modal body with admittance at each ji | [String-plate model](https://nime.org/proceedings/2017/nime2017_paper0075.pdf), about 2000 modes in real time | Recommended core |
| FDTD plate or membrane | [Shamisen](https://projekter.aau.dk/projekter/files/402526672/SMC10_Masters_Thesis_TitasLasickas.pdf) | Feasible for a flat plate; arched, carved, wood-grain-dependent koto body is hard on a regular grid |
| Full FEM | [Koto CT model](https://www.pub.dega-akustik.de/ICA2019/data/articles/001444.pdf), 34 million DOF | Offline only; useful as the source of mode shapes and frequencies |

- Guzheng FEM found radiation between 350 and 550 Hz more efficient than below 350 Hz, and stronger upward than downward. [ABS] — [Deng et al. 2016](https://xuebao.sjtu.edu.cn/EN/Y2016/V50/I02/300)

### Inferences
- Practical route: modes from FEM or measurement below roughly 1 to 2 kHz (threshold is my guess), a statistical modal tail above, and separate radiation filters for top plate and sound holes.

### Gaps
- No published koto modal set with mode shapes at the ji feet, in downloadable form, was found by this strand.

## 7. Koto versus violin synthesizer design

### Takeaway
The string solver and the modal body core can be shared. Excitation, bridge topology and control differ.

### Inferences (all [INF], built on the sources above)
| Aspect | Koto | Violin |
|---|---|---|
| Excitation | Brief plectrum contact, then free decay | Continuous nonlinear bow friction |
| Superposition | Valid after release if the string is linear and tension is fixed. Breaks down during contact, re-plucking a ringing string, tension modulation, left-hand bends and ji lift-off | Not valid: bow force depends on the total string velocity at every sample |
| Precomputed notes | Possible as a baseline for unbent notes | Not possible for expressive bowing |
| Bridges | 13 separate light ji, 26 feet spread along the plate, position changes tuning | One bridge shared by four strings, with its own resonances |
| Coupling matrix | 13 x 13 (vertical) or 26 x 26 (with rocking) | Small, one bridge with a few degrees of freedom |
| String behind the bridge | Long, musically active, carries the left-hand control | Short afterlength, not normally played |
| Pitch control | Tension in the left segment, plus ji position | Length by finger stop |
| Polarisations | Both needed for decay | Bowed direction first, plus torsion |
| String count | All 13 always ringing unless damped | Four |

- **Shared core:** stiff damped string with interior point forces; bridge object with mass, rocking and N feet; modal body exposing an admittance matrix and radiation outputs; exciter plug-ins (bow, plectrum, finger).
- **Suggested build order:** (1) one string, two segments, one rigid-body ji, modal plate; (2) plectrum contact; (3) left-hand tension control with energy-consistent wave-speed change; (4) 13 strings through the shared body; (5) second polarisation and rocking; (6) ji lift-off and friction; (7) listening test.

### Gaps
- None of these design choices has been tested on a koto. No perceptual study was found on which koto features matter most to listeners.

## Appendix: source-by-source log

### S1. Zhang, Gupta, Greif, Paplinski 2019, "An efficient modal-based approach towards guzheng sound synthesis" [FULL] https://arxiv.org/pdf/1910.05447
- String only, one string (21st, D2 73.42 Hz). FTM (functional transformation, modal) generates an excitation clip that feeds a single-loop DWG; body = convolution with measured impulse response. MATLAB, 48 kHz, 80 modes. Not bridge-coupled: the bridge is a rigid simply supported end; only the plucked (right) segment is modelled; no left segment, no inter-string coupling; nonlinearity listed as future work.
- PDE: rho y_tt + EI y_xxxx - Ts y_xx + d1 y_t + d3 y_txx = Fe(x,t); simply supported ends.
- Modes: gamma_mu = mu*pi/l; sigma_mu = (1/(2 rho))(d3 gamma^2 - d1) (rho reconstructed, glyph lost in extraction); omega from stiffness/tension; each mode = 2nd-order IIR.
- Pluck: point force at xe = l/7, rectangular 3 ms (144 samples).
- 21st string parameters (from Deng, SJTU MSc 2015): linear density 2.057e-2 kg/m; E 220 GPa; core diameter 0.6 mm; I listed 2.545e-2 mm^4 [sic; a solid 0.6 mm rod gives pi d^4/64 = 6.36e-3 mm^4, so the listed I is 4x larger, my check]; length 950 mm; tension 400 N [check: f = (1/2l)sqrt(T/rho) = 73.4 Hz, consistent].
- Fitted damping d1 = 2.9390, d3 = -9.1e-4, R^2 = 0.74. Loop filter g = 0.9985; a = 2.31e-7; dispersion = 4 cascaded 2nd-order Thiran allpasses, Dd = 15.5236, a1 = -1.6369, a2 = 0.6783; fractional delay 1.8566.
- Evaluation: per-mode spectral error for 10 modes vs recorded string (mixed: better on many modes, worse on some, e.g. mode 1: 0.1056 vs FTM 0.2156 vs DWG 0.1279; mode 2: 0.0412 vs 0.0360 vs 0.1931). NO listening test ("left for future work"). CPU about the same as DWG, much lower than FTM.
- Says Deng (SJTU) was the first guzheng computational model: ideal 1-D wave equation, PDEs solved offline, no damping/stiffness. Refs: Deng, Yu, Yao, Chen, "Dynamic analysis on Guzheng string vibration and bridge transmission", J. Vibration and Shock 34(18) 166-170, 2015; "Simulation analysis of vibro-acoustic characteristics of traditional Guzheng", J. SJTU 50(2) 300-305, 2016.

### S2. Cho & Chong 2004, 산조 가야금의 물리적 모델링 (Physical modeling of a Sanjo gayageum), J. Acoust. Soc. Korea 23(7) 521-531 [FULL, Korean] https://koreascience.kr/article/JAKO200411923039795.pdf
- Single-delay-loop DWG + Lagrange fractional delay + 1-pole loop filter; H = g(1+a1)/(1+a1 z^-1). 44.1 kHz. Excitation = inverse-filtered recording and/or body impulse response (body struck).
- Bridge (anjok 안족) is ONLY a tuning control: measured f0 against bridge position 30-90 cm in 10 cm steps on strings 2, 5, 8, 11; fit ln f = a ln P + b.
- Physical observation in the paper: hard plucks lift the light movable bridge slightly off the body and it strikes the body on landing, so the body gets string vibration plus a bridge impact. They use the body impulse response to represent hard plucks. Striking at the anjok position represented the body better by ear than striking at the nut (현침 hyeonchim). Body resonances mainly below about 3 kHz.
- Test notes: string 5 at 60 cm = 178.5 Hz, string 8 at 50 cm = 245 Hz.

### S3. Cho & Chong 2007, 안족이 있는 악기의 개선된 현의 모델 개발 (Development of improved string model for instruments with Anjok), J. Acoust. Soc. Korea 26(7) 328-333 [FULL, Korean] https://koreascience.kr/article/JAKO200709906380673.pdf
- Bridge = delay-line-length controller, L = fs/f0(P). Three fits compared: frequency, tension, leaky integrator. Frequency fit slopes a = -1.077, -1.076, -1.078, -1.093 (strings 2, 5, 8, 11); intercept b = 4.554, 4.662, 4.768, 4.793 (f in Hz, P in m).
- Leaky-integrator fit best: max error 7.754 Hz, mean 2.472 Hz. Loop filter string 5 (178.540 Hz): a1 = -0.382, g = 0.976.
- Slopes slightly steeper than -1 mean tension changes slightly as the bridge moves [INF: f proportional to P^-1.08 means T proportional to P^-0.16].
- Evaluation: waveform and spectrum plots to 3 kHz only, synthetic release slightly longer than original. No listening test, no scattering at bridge, no left segment.

### Checked and not koto
- Hosei Univ. thesis summary (Kidokoro 2018) 弦楽器の物理モデルを用いた新奇性のある楽音の生成 (novel tones using a physical model of string instruments): spring-mass guitar-type string, body = guitar IR convolution. Not koto. [FULL] https://www.slp.k.hosei.ac.jp/doc/2018/15k0011.pdf

### S4. Cho & Chong 2006, 개선된 산조 가야금의 물리적 모델링을 이용한 오른손 주법의 음 합성 (Synthesis of right-hand playing styles using an improved physical model of sanjo gayageum), J. Acoust. Soc. Korea 25(8) 362-369 [FULL, Korean, rough OCR] https://koreascience.kr/article/JAKO200604623522468.pdf
- Signal chain: excitation residual -> playing-style filter -> string loop S(z) -> anjok filter A(z) -> body resonators. One-way, no reflection from bridge into string.
- Anjok transfer response measured: impulse hammer ENDEVCO 2302, DeltaTron 4508 accelerometer, bridge standing on a HARD surface with a damped string over it, anechoic room. Fitted as 15th-order all-pole filter.
- Body: 3 main resonances 89, 199, 367 Hz, each removed from body IR by 2nd-order notch and reinstated as resonator; the shorter residual becomes the excitation.
- Loop filter coefficients estimated from the decay part only (better than whole tone), table of 4 strings x 7 bridge positions. Examples string 5: f0 178.54 Hz a1=-0.405 g=0.974; 124.23 Hz a1=-0.496 g=0.976. String 8 at 245 Hz a1=-0.327, g=0.981.
- Double flick with middle+index finger (연튕기기): H(z) = 1 + m z^-P, P = 3528 samples (0.08 s at 44.1 kHz), m = 2.1.
- Evaluation: waveform/spectrum plots only; no listening test.
- 2004 paper also has a GUI gayageum synthesizer. Says excitation from inverse filtering needs several excitation signals per string because residual inharmonic partials remain.

### S5. Jingsi Shi 2014, "Extending the sound of the guzheng", MA by research, Univ. of York [FULL for ch. 4] https://etheses.whiterose.ac.uk/8788/1/Extending%20the%20sound%20of%20the%20guzheng.pdf
- "Physical model" = Karplus-Strong loop in Max/MSP (gen~ low-pass, delay up to 44100 samples) excited by a pluck shape cut from recordings (one pluck plus one reflection) and convolved in real time with measured guzheng impulse responses. No bridge, no left segment, no string coupling.
- Author's own informal listening: KS model sounds more like a guzheng than the additive model; additive model lets high harmonics decay at the same rate as low ones. No formal test.

### Search log and product leads (verify)
- Takahashi & Hashimoto 2007 共鳴部駆動による箏のエレキ化 第二報 (Electric koto by driving the body, 2nd report), IPSJ 69th convention [FULL] https://ipsj.ixsq.nii.ac.jp/record/173234/files/IPSJ-Z69-5N-02.pdf : amplification, not synthesis (5 piezos under bridges drive a speaker inside the koto).
- 2021 SMC shamisen FDTD paper says no physically modelled shamisen existed. Koto: none found so far with waveguide/FDTD. Leads: Coaldrake (Adelaide) COMSOL FEM koto: ICA2019 paper 001444 "Finite element modelling of Japanese koto strings"; JASA 2020 CT-based FE model.
- Guqin paper full text blocked: aalto 403, scispace PDF empty through WebFetch.

### S6. Coaldrake (Univ. of Adelaide) COMSOL FEM of koto = the main published koto simulation
- ICA 2019, "Measurement and modelling of the Japanese koto: Problems and solutions" [skimmed FULL] https://www.pub.dega-akustik.de/ICA2019/data/articles/001444.pdf : CT mesh (2300 cross sections), 8.9 million domain elements, 34 million DOF; transient studies "greater than 10 days" need a reduced model. Not a playable synthesizer.
- "Finite element modelling of Japanese koto strings", ISMA 2019 pp. 372-379 [ABS] https://eres.library.adelaide.edu.au/dspace/handle/2440/136206 : beam and truss string models under pretension, compared with recorded notes. Full text not obtained.
- JASA 2020 CT-based FE model 10.1121/10.0002427 (to open).

### S7. Lasickas 2020 MSc (Aalborg) "A model of the shamisen based on finite difference schemes" [FULL for model and parameter chapters] https://projekter.aau.dk/projekter/files/402526672/SMC10_Masters_Thesis_TitasLasickas.pdf ; SMC 2021 paper https://doi.org/10.5281/zenodo.5042901 [ABS]
- 3 stiff damped strings + ONE bridge (damped bar) + stiff membrane, all FDTD, rigid point connections. The string grid continues past the bridge, so both segments exist automatically; output "on the far side" is weak. This is the closest transferable template for koto: replace membrane with orthotropic plate and the single bar with 13 separate small bridges [INF].
- Equations: string u_tt = cS^2 u_xx - kS^2 u_xxxx - 2 s0 u_t + 2 s1 u_txx - J(xc) F/(rhoS AS); bridge v_tt = -kB^2 v_xxxx - 2 s0B v_t + 2 s1B v_txx + sum J F_t/(rhoB AB) - J F_b/(rhoB AB); membrane analogous; F found from rigid-contact condition each step.
- Silk string values used: E = 9.9e9 Pa, density 1156 kg/m^3, radii 0.415/0.283/0.211 mm, tensions 138.67/145.53/140.73 N, s0 = 1.378 1/s, s1 = 3.57e-3. Several were hand tuned.
- Listening test: 19 participants, 8 discarded for misreading the scale. Comments: no "sawari" buzz, decay too long. Author says not realistic yet.

### S8. Ding & Gerhard 2004, "Analysis and synthesis of the guqin", Canadian Acoustics 32(3) 122-123 [FULL] https://jcaa.caa-aca.ca/index.php/jcaa/article/download/1658/1405
- Extended Karplus-Strong, comb filter for pluck position, sliding = varying delay length, sympathetic string = second KS fed with a small part of the first. No parameters, no evaluation.

### S9. Penttinen et al. 2006, "Model-based sound synthesis of the guqin", JASA 120(6) 4052-4063 [ABS so far; open full text https://biblio.ugent.be/publication/382466/file/6797870.pdf]
- DWG with time-varying string length and energy scaling; body filter in cascade; flageolets by ripple filter (FIR comb in loop); friction noise when sliding has harmonic structure and level proportional to gliding speed; fingertip termination decays faster than thumb nail; slightly inharmonic; phantom partials.

### Commercial
- Sound Magic "Neo Koto": vendor says "Qin hybrid modeling engine", 13- and 17-string koto, 250 MB, also mentions round-robin samples. Not documented which part is physical. [vendor page] https://www.kvraudio.com/product/neo-koto-by-sound-magic/details
- Mutagene "Mutant Koto": generic plucked-string model, two detunable coupled strings, 1st-order loop filter, warped IIR lattice body filter up to order 30. Koto only in name. https://www.kvraudio.com/product/mutant_koto_by_mutagene/details
- Syntheway ShamiKoto: sample library. https://www.kvraudio.com/news/44648

### S9 (update). Penttinen et al. 2006 guqin, now read in [FULL] https://biblio.ugent.be/publication/382466/file/6797870.pdf
- Commuted synthesis rejected as pure form BECAUSE string length varies in time: gliding would modulate the body response. Body filter put in cascade, excitations pre-whitened with its inverse. Directly applicable to koto oshide/yuri.
- Energy compensation when the loop length changes: gca = sqrt(1 - dx), dx = x(n) - x(n-1), x = fs/(2 f0) - dLF. 44.1 kHz.
- Initial pitch glide from tension modulation: mf mean 0.025 ERB (SD 0.021, max 0.075); fff mean 0.034 ERB (SD 0.019, max 0.096). Audibility limit about 0.1 ERB, so mostly inaudible; implemented as f0 breakpoint function.
- Inharmonicity B = pi^3 Q d^4/(64 l^2 T); example B = 9e-5 (string 6, mark 5). Phantom partials follow B/4, modelled by parallel second loop P(z) with squared gain and bandpass (10th to 20th partial). Dispersion: 4 second-order allpasses below 349 Hz, 1 above.
- Loop filter H = g(1+a)/(1+a z^-1); ripple filter (r + z^-R)/(r+1), R = 1/n of loop for nth harmonic; non-ringing partials T60 = target/200. Gives harmonics (flageolets) from the open-string excitation.
- Friction (useful template for koto surizume, INF): white noise -> 3 resonators at multiples of a winding-passing frequency + low-pass; resonator and cutoff frequency and level proportional to sliding speed |df0|; alpha = 750e3; smoothing M = 1000 samples. Frequency = speed / winding pitch; their estimate 0.5 mm winding, 183 mm in 150 ms, about 2.5 kHz.
- Body filter: 4th-order LP envelope + shelving 200 Hz, -20 dB + peaks at 65 Hz and 310 Hz (Q 6 and 8, +10 dB).
- String data: diameters 1.38 to 0.64 mm; linear density 1.32 g/m (string 5), 0.66 g/m (string 7).
- 281 plucks + 91 harmonics recorded. Evaluation = T60/spectrum comparison, no formal listening test.

### Other abstracts retrieved [ABS, via OpenAlex]
- Ando T., Obata, Aiba 2016, "String-pressing force of Japanese koto", JASA 140 (meeting abstract) https://doi.org/10.1121/1.4969853 : oshide force measured for expert players; no numbers in the abstract; says no previous studies.
- Coaldrake 2020 JASA https://doi.org/10.1121/10.0002427 : CT FE model; 100 Hz first eigenmode, 85 Hz major air mode; frequency- and time-domain runs.
- Coaldrake & Dunlop 2020 https://doi.org/10.1121/1.5147344 ; Coaldrake 2021 https://doi.org/10.26226/morressier.606f15dd30a2e980041f247d : below 100 Hz predictions poor at first; beating/phantom low components.
- Cho, Chae, Cho 2015 IETE Tech. Rev. https://doi.org/10.1080/02564602.2015.1052579 : simplified gayageum tuning model, mean error 1.14 Hz, max about one third of 7.75 Hz.
- Erkut et al. 2002 kantele JASA 112 https://doi.org/10.1121/1.1504858 : bridgeless termination around a tuning pin gives strong second-order nonlinearity, knotted termination gives strong beating; real-time model of both.
- Perng, Smith, Rossing 2010 https://doi.org/10.1121/1.3508124 : harpsichord plectrum-string model with friction driving a DWG.
- Debut et al. 2016 12-string Portuguese guitar, multiple strings/bridge/soundboard nonlinear time domain https://doi.org/10.1016/j.apacoust.2015.10.029 (no abstract available; to open).

- Kwon & Cho 2014, 가야금 안족의 위치에 따른 개선된 주파수 모델링, J. Acoust. Soc. Korea 33(2) 146-151 [ABS] https://koreascience.or.kr/article/JAKO201411560020111.pdf : piecewise regression cuts the previous anjok model error (mean 2.5 Hz, max 7.75 Hz) up to threefold. Still a pitch-only bridge.
- Cho 2011, 개선된 발현악기의 루프 필터 설계 방법, J. Acoust. Soc. Korea 30(2) 107-113 [ABS] https://koreascience.or.kr/article/JAKO201129362559562.pdf : fit the loop filter on the decay region with 5 to 20 harmonics; tested on guitar, gayageum, geomungo.
- Li & Li 2024 guzheng "measurement and modeling" (Open J. Acoustics) https://doi.org/10.4236/oja.2024.122002 [ABS]: one A440 note, spectral analysis, not physical modelling. Sinin et al. 2026 https://doi.org/10.15376/biores.21.2.5306-5328 [ABS + parts]: spectra of 21 strings, not synthesis.
- Next: Perng DAFx10, Evangelista and Smith DAFx10, Bilbao DAFx14, finger/string DAFx24, van Walstijn and Mehes 2017 string-bridge-plate, Antunes and Debut 2017 U-K.

### S10. Perng, Smith, Rossing 2010, "Physical modeling of the harpsichord plectrum-string interaction", DAFx-10 [FULL] http://dafx10.iem.at/proceedings/papers/PerngSmithRossing_DAFx10_P93.pdf
- Plectrum = clamped bent beam with large end deflection (shape valid to 45 deg), two transverse string directions, frictionless, quasi-static shape. Transfers to koto tsume [INF], but a tsume is much stiffer and is strapped to a finger, so finger compliance probably dominates [INF].
- phi(l) = (F/EI)(L l - l^2/2). String point: dm x_tt = -T x/(Ls b(1-b)) + F sin(F L'^2/2EI); dm y_tt = -T y/(Ls b(1-b)) + F cos(F L'^2/2EI); L' is the contact distance; release when L' > L (plectrum tip slips off).
- Delrin plectrum: L 6 mm, W 2 mm, H 0.5 mm, E 3 GPa [sic table: I = 0.029 mm^4; W H^3/12 for these gives 0.021]. Steel string T 92 N, d 0.37 mm, mu 0.84 g/m, 0.5 m.
- Release amplitude at 1 m/s, contact 5 mm: 2.22 mm at b = 1/2, 1.37 mm at b = 1/6, 1.26 mm at b = 1/7. Needs steps <= 1 us in their scheme. Only mechanical simulation, sound synthesis left as future work.
- Shows ripples in the pluck trajectory from plectrum bending vibration.

### Access notes: CORE, HAL, Cambridge? , QUB, and core DAFx site refuse automated download (403 or bot check). Not worked around; trying other open copies only.

### S11. J. O. Smith, PASP online: bridge-coupled strings [FULL pages]
- https://ccrma.stanford.edu/~jos/pasp/Two_Ideal_Strings_Coupled.html : N strings at a common bridge of impedance Rb(s): Vb = Hb * sum_i Ri Vi+, Hb = 2/(Rb + sum Ri); outgoing Vi- = Vb - Vi+. One shared filter. A yielding bridge adds loss to all strings, so string loop filters can be simplified.
- https://ccrma.stanford.edu/~jos/pasp/Coupled_Horizontal_Vertical_Waves.html : two polarisations as 2x2 coupling matrix; eigenpolarisations decay at different rates (double decay).
- [INF] For one koto string over its ji, use the same formula with i = plucked segment and pressed segment, both with R = sqrt(T mu).

### S12. Mehes, van Walstijn, Stapleton 2017 "Virtual-acoustic instrument design: exploring the parameter space of a string-plate model", NIME [FULL model section] https://nime.org/proceedings/2017/nime2017_paper0075.pdf ; companion DAFx-17 string-BRIDGE-plate (bridge mass between two nonlinear springs, rattling, buzzing) [ABS] https://sandormehes.github.io/dafx17.html
- Modal string + modal rectangular plate, string joined to the plate at an interior point zc, so both segments exist without extra work. Coupling Fc = kL uc + kN uc^3. Energy based, unconditionally stable for any parameter value, cubic solved by Newton, usually fewer than 4 iterations. All parameters tunable in real time.
- Damping law zeta(b) = s0 + (s1 + s3 b^2)|b|.
- [INF] The DAFx-17 version (free bridge mass, no pulling force) is the natural model for a koto ji, which is held only by string down-force; the gayageum paper S2 reports exactly that lift-off on hard plucks.

### S13. Bridges & van Walstijn 2017 tanpura, DAFx-17 pp. 299-306 [FULL intro/model] http://www.dafx17.eca.ed.ac.uk/papers/DAFx17_paper_67.pdf
- Modal stiff string + tension modulation + distributed bridge contact, unconditionally stable with unique solver solution. Modal basis removes numerical dispersion. Relevant if string-bridge contact is wide.

### S14. Ducceschi & Bilbao 2022 "Simulation of the geometrically exact nonlinear string via energy quadratisation", JSV [read in part] https://arxiv.org/pdf/2112.15008
- Linearly implicit (one linear solve per step, no Newton); FD transverse + modal longitudinal; 48 kHz base rate. Linear and nonlinear results already differ visibly at about 2 mm amplitude; Kirchhoff-Carrier (tension modulation only) ignores longitudinal transfer.

### S15. Woodhouse "Influence of damping and nonlinearity in plucked strings: why do light-gauge strings sound brighter?" (Acta Acustica utd Acustica 2017) [read in part] https://www.repository.cam.ac.uk/bitstreams/3775bd58-b659-4263-a7a8-44a3e689bffc/download
- Parametric string loss, usable for koto: eta_n = eta_body + eta_air + eta_bend. eta_body = 2 Z0/(pi n Zbody) (classical guitar Zbody about 300 Ns/m); eta_air = (rho_a/rho)(2 sqrt2 M + 1)/M^2, M = (a/2) sqrt(2 pi fn/nu_a); eta_bend = (E eta_E I/T)(n pi/L)^2; nylon E = 12 GPa, rho = 1100, eta_E = 0.025.
- Step-force pluck bridge output: h(t) = -(8 pi f1^2 P/Zbody) sum (n sin(pi b n)/wn) sin(wn t) exp(-wn eta_n t/2).
- Conclusion: linear gauge effects are subtle and the axial (quadratic) nonlinearity is also judged quite subtle by informal listening; the brightness of light strings is attributed instead to low-level string contact with other parts such as frets. So tension/axial nonlinearity alone is not shown to be the main audible effect.

### S16. Coaldrake 2019, "Finite element modelling of Japanese koto strings", ISMA 2019 pp. 385-392 [FULL] https://pub.dega-akustik.de/ISMA2019/data/articles/000063.pdf
- THE only published koto model found that couples a koto string over a bridge to a body. But: simplified isotropic hollow box (4 struts, 2 round holes), ONE string laid over THREE bridges (one movable plus two end bridges), half-cylinder bridge, string as COMSOL beam or truss with pretension, air cylinder with 12 probes. Mesh at least 6 elements per wavelength.
- Excitation = 220 Hz sine force at 45 degrees to the top plate, not a plectrum release. "Assumed for now" no sympathetic coupling between strings.
- Result: fundamental and harmonics match the played 220 Hz koto spectrum; intermediate (body) peaks less successful. No audio evaluation, no real-time, no listening test. CT model was driven by sine/sawtooth at the bridge foot with strings removed.
- Geometry stated: 1.83 m body; bridge about 6 cm high, 5 cm across the two feet, groove on top holds the string; larger foot extension on string 13; smaller one sometimes on string 2. Strings Tetron (polyester), all equal length, weight and tension, so bridge position sets pitch. Says the study of koto string behaviour "has yet to be investigated in any detail".

### S17. Deng et al. guzheng (Shanghai Jiao Tong Univ.) [ABS only, full text not opened]
- 古筝弦振动及琴码的动力学分析 (Dynamic analysis of guzheng string vibration and bridge), J. Vibration and Shock 34(18) 166-170, 2015 https://jvs.sjtu.edu.cn/CN/Y2015/V34/I18/166 : bounded-string model for plucked and swept strings; dynamic model of force transfer string -> bridge -> top plate; Matlab numerical solution checked against measurement.
- 传统古筝的振动声学特性仿真分析 (Simulation analysis of vibro-acoustic characteristics of traditional guzheng), J. SJTU 50(2) 300-305, 2016 https://xuebao.sjtu.edu.cn/EN/Y2016/V50/I02/300 : 3-D FEM driven by string and bridge forces, then acoustic FEM; radiation efficiency 350-550 Hz higher than below 350 Hz; more upward than downward radiation; peaks agree with experiment.

### Searches done with no koto synthesis result
- EN: "koto physical modeling sound synthesis", "koto digital waveguide / finite difference / oshide", "commercial physical modelling koto". JA: 箏 物理モデル 音源 合成 弦 柱; 箏 音響 合成 デジタルウェーブガイド 情報処理学会; 箏 弦振動 柱 胴 連成 差分法 有限要素法; 琴爪 箏 撥弦 モデル; 箏 押し手 後押し 引き色 測定. OpenAlex and Crossref title/abstract queries likewise. Only Coaldrake FEM found.

### S18. Y. Ando 1993, "Several peculiar structural devices of Japanese musical instruments...", J. Acoust. Soc. Jpn (E) 14(6) 377 ff. [FULL first part] https://www.jstage.jst.go.jp/article/ast1980/14/6/14_6_377/_pdf
- Tall ji exist to control TENSION as well as length. Oshide: push the non-vibrating part down, tension of the vibrating part rises. Hiki-iro: pull the non-vibrating part toward the bridge, tension of the vibrating part falls.
- Gives ji height 3 to 4 cm; Coaldrake (S16) gives about 6 cm. CONFLICT, probably different bridges or measurement; check koto_acoustics.md.

### Other
- Kang, Cho, Chong 2009, 물리적 모델링 합성법에 기반을 둔 줄 없는 기타 구현 (Non-stringed guitar based on physical modeling), JASK 28(2) 119-126 [ABS] https://koreascience.kr/article/JAKO200910335352878.pdf : DWG vibrato by changing propagation speed at fixed length = tension modulation. Transferable to oshide/yuri.
- Bilbao & Ducceschi 2023 review "Models of musical string vibration", AST 44(3) 194 [read in part] https://www.jstage.jst.go.jp/article/ast/44/3/44_E2223/_pdf : main audible effect of Kirchhoff-Carrier nonlinearity is pitch glide; fully 3-D whirling "has seen very little research"; plucking more complex than hammer contact, often replaced by a short force pulse.
- Avanzini, Marogna, Bank 2012 "Efficient synthesis of tension modulation in strings and membranes based on energy estimation", JASA https://doi.org/10.1121/1.3651097 [ABS]: uniform tension from an energy estimate.
- NIME 2017 (S12) ran at most about 2000 modes in total at 48 kHz as an Audio Unit on their machine.
- No paper found on synthesis of gayageum nonghyeon or any left-segment pressing.
