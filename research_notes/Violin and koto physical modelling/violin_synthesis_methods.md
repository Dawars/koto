# Time-domain physical-modelling synthesis of the violin (bowed string + bridge + body)

> **STATUS: COMPLETE** (2026-12-18). All seven key questions are covered, plus an engineering-choice section.
> - **Evidence tags:** [FULL] = I read the relevant sections of the full text. [FULL-s] = full web page read through a fetch tool's summary, so equations may have transcription errors. [ABS] = abstract or search snippet only. [INF] = my inference.
> - **Not opened:** Acta Acustica at edpsciences (403), dafx.de PDFs (timeout), vbn.aau.dk (403), core.ac.uk (403), unibo.it PDFs (login/403), repositori.upf.edu (denied), HAL (denied). Theses over the 10 MB fetch limit: Desvages, Demoucron, Percival. Mansour's McGill thesis link redirects to a generic homepage.
> - **Best follow-ups if work resumes:**
>   1. van Walstijn et al. 2026 thermal elasto-plastic model: https://acta-acustica.edpsciences.org/articles/aacus/pdf/2026/01/aacus260048.pdf
>   2. Russo, Ducceschi & Bilbao 2022 modal bowed string: https://www.dafx.de/paper-archive/details/HH3tBkS6mZ_k39DbjEmkhA
>   3. Yehu paper, DAFx-26: https://www.dafx.de/paper-archive/2026/papers/DAFx26_paper_43.pdf
>   4. Demoucron thesis: http://kth.diva-portal.org/smash/get/diva2:113911/FULLTEXT01.pdf
>   5. Desvages thesis: https://era.ed.ac.uk/bitstreams/339a88bd-99b0-4a6d-b0f4-3dff86a836b2/download
>   6. Fritz et al. 2007 thresholds, doi 10.1121/1.2799475

Notation: beta = bow-bridge distance / string length. vb = bow speed. FN = normal bow force. Z0 = sqrt(T·m) = string wave impedance. X = tangent to the bridge crown (about the bowing direction). Y = perpendicular to X and to the string.

## 1. Bow-string interaction: friction, finite width, torsion, Schelleng limits, playability

### Takeaway
The friction law is the least settled part of the model and has the largest effect. Simulations should solve friction implicitly with the string at every sample. A static friction curve is the simple baseline. Thermal and elasto-plastic models behave better on transients, but none reproduces all measurements.

### Cited Findings

**Basic solve**
- Wave-based algorithm (McIntyre & Woodhouse 1979). (1) Incoming waves at the bow are the past outgoing waves convolved with reflection functions for the bridge and finger sides; their sum is v_h. (2) v = v_h + F/(2 Z0). (3) Solve this simultaneously with the friction law. (4) Each outgoing wave is the opposite incoming wave plus F/(2 Z0). [FULL] — [Mansour et al. 2016 Part 2](https://dael.euracoustics.org/landing_pages/aaua/52262.html)
- Waveguide "bow table" form: v_sr⁻ = v_sl⁺ + rho·d, v_sl⁻ = v_sr⁺ + rho·d, with d = vb − (v_sr⁺ + v_sl⁺), rho = r/(1+r), r = 0.25 Rb/Rs. The flat centre of the table is sticking. Hysteresis is neglected. [FULL-s] — [Smith, PASP](https://ccrma.stanford.edu/~jos/pasp/Bow_String_Scattering_Junction.html)
- The STK file `Bowed.cpp` implements a similar real-time structure. [FULL-s] — [Smith, PASP](https://ccrma.stanford.edu/~jos/pasp/Bowed_String_Synthesis_Extensions.html)
- Friction lagged by one sample fails: on a finite-difference grid the bow never captures the string, at any bow force, and refining the grid does not help. Solve v_rel + a·phi(v_rel) = v*, with a = Gamma·lambda·FN/(2 Z0), lambda = Courant number, Gamma = 1/(1 + sigma0·k), using Newton with a bracketed bisection fallback. [FULL] — [Beigi & Conneely 2026, arXiv tech report](https://arxiv.org/pdf/2609.14990)
- The root is unique if a·phi'(v) > −1. At high bow force it is not (Friedlander's ambiguity). The rule is to keep the root that continues the current stick or slip phase and never take the middle root. [FULL] — [Beigi & Conneely](https://arxiv.org/pdf/2609.14990)
- This hysteresis rule causes pitch flattening at high bow force. [FULL-s] — [Desvages & Bilbao 2016](https://www.mdpi.com/2076-3417/6/5/135)

**Friction laws with values**

| Model | Formula | Values | Source |
|---|---|---|---|
| Friction curve (rosin, steady sliding) | mu = 0.4 e^(−\|v\|/0.01) + 0.45 e^(−\|v\|/0.1) + 0.35, v in m/s | sticking limit 1.2 | [Mansour P2](https://dael.euracoustics.org/landing_pages/aaua/52262.html) [FULL]; [Desvages & Bilbao](https://www.mdpi.com/2076-3417/6/5/135) [FULL-s] |
| Same, regularised | multiply by (2/pi)·atan(v/v_eps) | v_eps = 2e-4 m/s; effective static limit falls to 1.048 | [Beigi & Conneely](https://arxiv.org/pdf/2609.14990) [FULL] |
| Hyperbolic | mu = mu_d + (mu_s − mu_d)·v0/(v0 + \|v_rel\|) | mu_d 0.3, mu_s 0.8 | [Serafin, Smith & Woodhouse 1999](https://ccrma.stanford.edu/~serafin/SerafinEtAl.pdf) [FULL] |
| Plastic/thermal | mu = A·k_y(T)·sgn(v)/N; T from sliding velocity through a linear filter | calibrated so steady sliding reproduces the curve above | [Serafin et al. 1999](https://ccrma.stanford.edu/~serafin/SerafinEtAl.pdf), [Mansour P2](https://dael.euracoustics.org/landing_pages/aaua/52262.html) [FULL] |
| Enhanced thermal | f = −A·h(v)·Y(T), A proportional to FN | h(v) = −0.5 sgn(v)(\|v\|+0.27)^−0.4; mu_steady = −0.2 sgn(v)(\|v\|+0.011)^−0.4; crossing temperature 26.2 °C above ambient (bow) | [Woodhouse, euphonics 9.6.2](https://euphonics.org/9-6-2-varieties-of-thermal-friction-model/) [FULL-s] |
| Elasto-plastic | f = s0·z + s1·z_t; z_t = v[1 − alpha(v,z)·z/z_ss(v)] | see below | [Matusiak & Chatziioannou 2024](https://pub.mdw.ac.at/media/content_files/1135_1_10.0028228.pdf) [FULL] |

- Thermal contact values for a cello D string: contact 0.26 × 0.26 mm at 1 N, rosin layer 1 µm, density 1010 kg/m³, specific heat 250 J/kg/K. Layer thickness has little effect. [FULL-s] — [euphonics 9.6.3](https://euphonics.org/9-6-3-exploring-the-thermal-bowing-models/)
- Elasto-plastic details: z_ss = sgn(v)·(FN/s0)·[mu_C + (mu_S − mu_C)·e^(−(v/vS)²)]. Breakaway z_ba = 0.7·mu_C·FN/s0. alpha = 0 for |z| ≤ z_ba or when v and z have opposite signs; alpha = 1 for |z| ≥ |z_ss|; a half-sine blend lies between. [FULL] — [Matusiak & Chatziioannou 2024](https://pub.mdw.ac.at/media/content_files/1135_1_10.0028228.pdf)
- Fitted to a robot-bowed cello G string: s0 = 3.186e5 N/m, s1 = 0.0027 kg/s, vS = 0.228 m/s, mu_C = 0.507, mu_S = 1.021. Literature starting values: s0 = 10.8e4, s1 = 8.1e-4, vS = 0.18, mu_C = 0.35, mu_S = 1. [FULL] — [same](https://pub.mdw.ac.at/media/content_files/1135_1_10.0028228.pdf)
- A real-time app used s0 = 1e4 N/m, s1 = 0.001·sqrt(s0) kg/s, s2 = 0.4 kg/s, vS = 0.1 m/s, mu_C 0.3, mu_S 0.8. [FULL, values from a garbled table] — [Onofrei MSc thesis 2021](https://projekter.aau.dk/projekter/files/410480603/Real_Time_Implementation_Of_Bowed_Instruments.pdf)

**Which friction model fits measurements**
- Comparing published models with machine-bowed strings, no model reproduced every detail. The contact-temperature model did significantly better than sliding-speed models. [ABS] — [Galluzzo, Woodhouse & Mansour 2017](https://www.repository.cam.ac.uk/handle/1810/273462?show=full)
- Neither thermal variant matches all data: the enhanced one is better at small beta, the original at beta = 0.18. The enhanced one needs an artificial initial temperature, which the author calls "a blatant fudge". [FULL-s] — [euphonics 9.6.3](https://euphonics.org/9-6-3-exploring-the-thermal-bowing-models/)
- Elasto-plastic simulations over-predict the playable area. Good waveform matches required friction coefficients that vary with bow force and acceleration. An enhanced thermal model was numerically unstable on cello-length strings. [FULL] — [Matusiak & Chatziioannou 2024](https://pub.mdw.ac.at/media/content_files/1135_1_10.0028228.pdf)
- The usual elasto-plastic model can become non-passive when bristle damping is high relative to stiffness (example: 500 N/m, 3 kg/s, 0.25 N). Velocity-dependent bristle damping makes it passive for any parameters. [FULL-s] — [Matusiak, Chatziioannou & van Walstijn 2025](https://www.frontiersin.org/journals/signal-processing/articles/10.3389/frsip.2025.1525044/full)
- A 2026 model combines thermal and elasto-plastic effects and is reported to predict measured minimum and maximum bow forces over a range of beta. [ABS] — [van Walstijn et al. 2026](https://acta-acustica.edpsciences.org/articles/aacus/abs/2026/01/aacus260048/aacus260048.html)

**Schelleng limits**
- Fmax = 2·Z0·vb/(Δmu·beta). Fmin = Z0²·vb/(2R·Δmu·beta²), where R is the bridge resistance and Δmu = mu_s − mu_d. With a hyperbolic friction curve, replace vb by (vb + beta·z0). [FULL] — [Schoonderwaldt, Guettler & Askenfelt 2008](https://knutsacoustics.com/files/schoonderwaldt-et-al.-empirical-schelleng.pdf)
- With torsion, use Ztot = Z0·ZR/(Z0 + ZR) in Fmax and Ztot·Z0 in place of Z0² in Fmin. ZR is typically 2–4 × Z0. [FULL] — [same](https://knutsacoustics.com/files/schoonderwaldt-et-al.-empirical-schelleng.pdf)
- **Conflict:** on violin D and E strings (5–20 cm/s), the measured minimum force did not depend on bow speed and was about ten times higher than Schelleng's prediction. Maximum force agreed. [FULL] — [same](https://knutsacoustics.com/files/schoonderwaldt-et-al.-empirical-schelleng.pdf). Mansour's simulations still scale both limits with bow speed, and the authors call this an open question. [FULL] — [Mansour P2](https://dael.euracoustics.org/landing_pages/aaua/52262.html)
- Two minimum forces exist in simulation: one to *maintain* Helmholtz motion (about 1–3 × Schelleng) and one to *establish it from rest*, about 1.1·Z0·vb/beta, which is 30–110 times higher. Rigid supports only. [FULL, abstract] — [Beigi & Conneely](https://arxiv.org/pdf/2609.14990)
- Players cannot hold a steady force below about 0.1 N. [FULL] — [Mansour P2](https://dael.euracoustics.org/landing_pages/aaua/52262.html)

**Finite bow width**
- Partial slips at the bridge-side edge add irregular spikes to the bridge force, which sound noisier and harsher, especially near the bridge. Finite width also suppresses S-motion and improves the match to measured Guettler diagrams. [FULL-s] — [euphonics 9.7](https://euphonics.org/9-7-finite-bow-width/)
- Implementation: six rigid hairs across 10 mm at 120 kHz, each with its own friction and temperature, linked by short waveguides. The spacing must keep the transverse delay at one sample or more; sub-sample extrapolation was unstable. [FULL-s] — [euphonics 9.7.1](https://euphonics.org/9-7-1-simulating-a-finite-width-bow/)

### Inferences
- Start with the friction curve plus the hysteresis rule; make friction a replaceable module. Upgrade to the passive elasto-plastic model if attacks sound wrong. [INF]
- Noise from finite bow width is probably a more audible upgrade than torsion, because the source describes it as directly audible. No listening test was found that ranks them. [INF]

### Gaps
- No formal listening test comparing friction models was found.
- Full numeric constants for Smith & Woodhouse's heat-balance filter were not confirmed.
- Most calibrated friction data are for cello strings, not violin.

## 2. String models: waveguide, modal, finite difference; stiffness, loss, two polarisations

### Takeaway
All three methods work. Waveguides are cheapest but need separate, position-dependent filters on each side of the bow. Modal and finite-difference strings handle a moving bow and finger more naturally.

### Cited Findings

**Waveguide**
- The reflection functions for the bridge side (h1) and finger side (h2) must each integrate to −1, or the whole string drifts. [FULL] — [Mansour et al. 2016 Part 1](https://www.repository.cam.ac.uk/handle/1810/261228)
- Stiffness: f_n ≈ n·f0·(1 + B·n²/2), B = EI·pi²/(T·L²). Loss: Q_n = [T + EI(n·pi/L)²]/[T(etaF + etaA/omega_n) + EI·etaB(n·pi/L)²]. A stopping finger is approximated by tripling etaF. [FULL] — [same](https://www.repository.cam.ac.uk/handle/1810/261228)
- Loop-filter gain on the bridge side is exp(−pi·beta·f/(f0·Q)); use (1 − beta) on the finger side. [FULL] — [same](https://www.repository.cam.ac.uk/handle/1810/261228)
- Filters used offline at 60 kHz, per side: 1-zero/300-pole IIR loss filter, order-16 phase equaliser, up to order-20 all-pass dispersion, integer delay, order-6 Farrow fractional delay. Using 100 poles degraded the fit significantly. FIR designs failed on the short bridge side. [FULL] — [same](https://www.repository.cam.ac.uk/handle/1810/261228)
- Low-order dispersion filters create spikes that may be inaudible in plucks but disturb the bow contact and corrupt playability. An older constant-Q method needed 200 kHz and was sometimes unstable with dispersion. [FULL] — [same](https://www.repository.cam.ac.uk/handle/1810/261228)
- The filters must be redesigned whenever the bow position changes, which makes accurate, flexible, efficient modelling "extremely difficult". [FULL] — [Scavone, MUMT 618 notes](https://caml.music.mcgill.ca/~gary/618/week11/week11.pdf)

**Modal**
- a_n'' + 2r_n·a_n' + w0n²·a_n = f_n/rho_L, with w0n² = (T/rho_L)(n·pi/L)² + (EI/rho_L)(n·pi/L)⁴ and r_n = B1 + B2(n−1)². Percival used 100 modes at 44.1 kHz; bow and finger forces are solved together from the "free" modal values. [FULL] — [Percival et al. 2011](https://zenodo.org/records/849976/files/smc_2011_057.pdf), implementing Demoucron's thesis
- Bridge force = sqrt(2/L)·Σ a_n·[T·n·pi/L + EI·(n·pi/L)³]. [FULL] — [same](https://zenodo.org/records/849976/files/smc_2011_057.pdf)

**Finite difference**
- Per polarisation: rho·w_tt = T·w_xx − EI·w_xxxx − lam1·rho·w_t + lam2·rho·w_txx + forces. [FULL] — [Desvages & Bilbao DAFx-15](https://www.ntnu.edu/documents/1001201110/1266017954/DAFx-15_submission_71.pdf/680773a8-e63b-4bf8-8e15-e83f8b75f96b)
- Stability: h² ≥ ½[a + sqrt(a² + 16k²·EI/rho)], with a = T·k²/rho + 2·lam2·k. I reconstructed this from a garbled PDF, so check it before use. [FULL] — [same](https://www.ntnu.edu/documents/1001201110/1266017954/DAFx-15_submission_71.pdf/680773a8-e63b-4bf8-8e15-e83f8b75f96b)

**Two polarisations**
- Use a second pair of travelling waves with the same loss and dispersion filters. Coupling between the polarisations comes mainly from the bridge. [FULL] — [Mansour P1](https://www.repository.cam.ac.uk/handle/1810/261228)

**String data**

Violin open strings, L = 0.33 m, Q about 900 ([Beigi & Conneely](https://arxiv.org/pdf/2609.14990), assembled from published measurements) [FULL]:

| | G3 | D4 | A4 | E5 |
|---|---|---|---|---|
| f0 (Hz) | 196 | 294 | 440 | 660 |
| mass (g/m) | 2.457 | 1.283 | 0.689 | 0.412 |
| tension (N) | 41.12 | 48.31 | 58.10 | 78.18 |
| Z0 (kg/s) | 0.318 | 0.249 | 0.200 | 0.180 |

Their A-string damping is sigma0 = 1.024 s⁻¹ and sigma1 = 5.649e-3 m²/s. Bending stiffness is not given.

Cello strings (D'Addario Kaplan, L = 0.69 m), measured ([Mansour P1](https://www.repository.cam.ac.uk/handle/1810/261228)) [FULL; loss exponents read from a garbled table]:

| | A3 | D3 | G2 | C2 |
|---|---|---|---|---|
| T (N) | 171 | 135.9 | 135.5 | 131.5 |
| mass (g/m) | 1.85 | 3.31 | 7.40 | 16.14 |
| EI (1e-4 N·m²) | 3.26 | 2.48 | 1.88 | 6.20 |
| B (1e-6) | 39.5 | 37.9 | 28.7 | 97.8 |
| Z0 (kg/s) | 0.56 | 0.67 | 1.00 | 1.46 |
| etaF (1e-5) | 22 | 23 | 20 | 12 |
| etaB (1e-2) | 11.4 | 12.5 | 13 | 4.7 |
| etaA (1/s) | 0.12 | 0.11 | 0.04 | 0.07 |

- Peak string Q is 1200–3000, at the second or third mode. [FULL] — [same](https://www.repository.cam.ac.uk/handle/1810/261228)
- Torsion, cello D: fundamental 758 Hz, impedance 1.8 kg/s, Q 34. Measured torsional Q: 45 nylon, 20 gut, 34 steel core. [FULL] — [Mansour P2](https://dael.euracoustics.org/landing_pages/aaua/52262.html)

### Inferences
- For vibrato, glissando and moving bow position, a modal or finite-difference string avoids the waveguide's filter redesign. [INF]

### Gaps
- No measured violin set of EI, loss and torsional data comparable to the cello table was found.

## 3. Bridge termination and body coupling; passivity and stability

### Takeaway
Represent the bridge as a 2×2 admittance matrix made of body modes. The model is passive if each mode is a positive-real resonator multiplied by a positive-semidefinite 2×2 matrix. All strings and both polarisations share this one junction.

### Cited Findings

**Physical form**
- Y(w) = Σ_k M_k · i·w·u_k²/(w_k² + i·w·w_k/Q_k − w²), with M_k = [cos²θ_k, cosθ_k·sinθ_k; cosθ_k·sinθ_k, sin²θ_k]. u_k is the mass-normalised mode amplitude at the string notch and θ_k the direction of bridge motion. [FULL] — [Mansour P1](https://www.repository.cam.ac.uk/handle/1810/261228)

**Mansour's time-domain recipe (one complex multiply-add per mode per sample)** [FULL] — [same](https://www.repository.cam.ac.uk/handle/1810/261228)
1. F_k = −2·Z0·(v_oX·cosθ_k + v_oY·sinθ_k), summed over all strings.
2. A_k ← A_k·exp[(i·w_k − w_k/(2Q_k))·h] + h·u_k²·F_k.
3. Bridge velocity: V_X = Re Σ A_k·cosθ_k, V_Y = Re Σ A_k·sinθ_k.
4. Add V to the reflected waves of every string, then apply the bridge-side loop filters.
- Unplayed strings need only one loop filter each, since the bridge is their only excitation. [FULL] — [same](https://www.repository.cam.ac.uk/handle/1810/261228)
- Cello fit: individual modes to 2 kHz, then 166 statistically generated modes for 2–7 kHz. Modes below 90 Hz were removed as rigid-body fixture modes. The model reproduced measured string Q values and the mode interaction around the wolf note. [FULL] — [same](https://www.repository.cam.ac.uk/handle/1810/261228)

**Passive digital form**
- Y(z) = Σ_m H_m(z)·R_m, with R_m positive semidefinite and H_m(z) = (1 − z⁻²)/[(1 − p_m·z⁻¹)(1 − p_m*·z⁻¹)]. H_m is positive real for every |p_m| < 1. [FULL] — [Maestre, Spa & Smith 2014](https://speech.di.uoa.gr/ICMC-SMC-2014/images/VOL_2/1305.pdf)
- Fitting: mode frequencies and bandwidths by sequential quadratic programming, then the R_m by semidefinite programming, which enforces passivity. A cello example used 15 modes. [FULL] — [same](https://speech.di.uoa.gr/ICMC-SMC-2014/images/VOL_2/1305.pdf); method for violin, viola and cello [ABS] — [Maestre, Scavone & Smith 2013](https://mtg.upf.edu/node/2784)
- The structure comes from Bank & Karjalainen. Their guitar demo compares a 60th-order passive admittance with a purely resistive one, which loses the beating. [ABS] — [DAFx-10](https://dafx.de/paper-archive/details/KhIp4wXYNNsFzCbLHElaPA), [sound examples](https://home.mit.bme.hu/~bank/publist/dafx10adm/index.html)
- Passivity matters because strings are nearly lossless: a bridge model that is slightly active at one frequency can make the instrument unstable or lengthen some partials. [FULL-s] — [Smith, PASP](https://ccrma.stanford.edu/~jos/pasp/Building_Synthetic_Guitar_Bridge.html)
- A later paper fits bridge reflectance and radiation filters jointly from measured admittance and radiativity, shown on plucked strings. [ABS] — [Maestre et al., WASPAA 2015](https://api.crossref.org/works/10.1109%2FWASPAA.2015.7336951)

**Reflection-function view**
- For one string, R(w) ≈ −1 + 2·Z0·Y(w). Each body mode adds a decaying cosine of amplitude 2·Z0/m to the reflection function. One strong mode gives a simple wolf-note model. [FULL-s] — [euphonics 9.4.1](https://euphonics.org/9-4-1-including-a-body-resonance-in-a-reflection-function/)

### Inferences
- **Exact junction.** With incoming waves v_i⁺ on strings i and Z_Σ = Σ Z0,i, for a common bridge velocity per polarisation: V = (I + Z_Σ·Y)⁻¹·Y·Σ 2·Z0,i·v_i⁺, then v_i⁻ = V − v_i⁺. With modal resonators this is a 2×2 linear solve per sample. It is passive whenever Y is positive real. [INF, derived from force balance]
- **Limit of the simplified recipe.** Mansour's F_k uses only the outgoing wave, which matches R ≈ −1 + 2·Z0·Y. At a resonance this exceeds unit reflection if Y_peak·Z_Σ > 1. With the string tables above, the threshold is Y_peak ≈ 0.27 m/s/N for four cello strings and ≈ 1.06 m/s/N for four violin strings. The exact junction removes the risk at almost no cost. [INF]
- **Cost.** A bank of 200 modes at 48 kHz needs roughly 15 flops per mode per sample, about 150 MFLOP/s. The body is therefore not the bottleneck on a modern CPU; the friction solve is. [INF, estimate not benchmarked]

### Gaps
- The joint admittance-and-radiativity paper could not be read in full, so filter orders and errors are unconfirmed.
- No published passive 2×2 fit for a violin with complete numeric mode tables was found here. The bridge/body and data strands may have this.

## 4. Body IR convolution vs two-way admittance coupling vs full bridge/body model

### Takeaway
Convolution adds body colour but leaves the string unaware of the body. Two-way coupling adds frequency-dependent decay, wolf notes, sympathetic strings and a realistic minimum bow force. I found no controlled listening test that directly compares the approaches.

### Cited Findings

**(a) One-way: convolution and commuted synthesis**
- Percival's virtual violinist sums the bridge forces of rigidly terminated strings and convolves them with the recorded response to a tap on the bridge. The authors call it sufficiently "violin-like". [FULL] — [Percival et al. 2011](https://zenodo.org/records/849976/files/smc_2011_057.pdf)
- Commuted synthesis moves the body response to the excitation, which requires a linear system. [FULL] — [MUMT 618 notes](https://caml.music.mcgill.ca/~gary/618/week11/week11.pdf)
- For bowed strings it holds only for ideal attacks where Helmholtz motion starts instantly; a separate nonlinear model can drive it. [FULL-s] — [Smith, PASP](https://ccrma.stanford.edu/~jos/pasp/Linear_Commuted_Bowed_Strings.html)

**(b) Two-way coupling**
- Replacing the flexible bridge by rigid ends makes the simulated minimum bow force almost vanish, increases S-motion and sharpens the Helmholtz corner. [FULL] — [Mansour P2](https://dael.euracoustics.org/landing_pages/aaua/52262.html)
- In the cello model, the highest partial Q on the C string was about 600 with the body and 1200 with rigid ends. Partials are also shifted in frequency. [FULL] — [Mansour P1](https://www.repository.cam.ac.uk/handle/1810/261228)
- Bridge admittance alone does not give radiated sound. Mansour used a crude pulsating-sphere filter. [FULL] — [same](https://www.repository.cam.ac.uk/handle/1810/261228)
- Woodhouse notes that raw bridge velocity sounds dull and applies a pragmatic frequency weighting. [FULL-s] — [euphonics 5.4](https://euphonics.org/5-3-synthesising-plucked-strings/)

**(c) Distributed body in the time domain**
- One real-time example couples a bowed stiff string to a finite-difference plate with elasto-plastic friction, at 44.1 kHz with about 30 string and 35 × 35 plate intervals. The goal was a new instrument, not a faithful violin. [FULL, selected sections] — [Onofrei 2021](https://projekter.aau.dk/projekter/files/410480603/Real_Time_Implementation_Of_Bowed_Instruments.pdf)

**Audibility**
- Fritz et al. (2007) convolved recorded bridge forces with measured and altered bridge admittances. Detection thresholds varied widely, and experienced musicians had significantly lower thresholds. [FULL, secondary] — [Saitis et al. 2012](https://brungio.github.io/CS_2012_JASA.pdf)
- Ratings of "liveliness" against body damping and vibrato were inconsistent for recorded notes, but consistent when players used an electric violin filtered through the altered admittances in real time. [FULL, secondary] — [same](https://brungio.github.io/CS_2012_JASA.pdf)
- The tests shifted modes A0, B1− and B1+ and bands from 200 Hz to 7 kHz. One demo used a 14% shift of B1+. The page gives no thresholds. [FULL-s] — [Fritz project page](https://www.lam.jussieu.fr/Membres/Fritz/HomePage/PostDoc/DetailedProject.html)

### Inferences

| | Captures | Misses |
|---|---|---|
| (a) Bridge force × body IR | body colour, radiation at the measured point | body effect on string decay and pitch, wolf notes, sympathetic strings, body effect on playability |
| (b) Modal 2×2 admittance + radiation filter | all of the above, as seen from the string notches | internal bridge geometry; changes to design parts must be re-fitted |
| (c) Distributed bridge and body | editable geometry, material, soundpost, mute | nothing in principle, but parameters are hard to know and cost is high |

- The bridge and body are linear at playing level in all models reviewed. A full bridge simulation can therefore be run offline and reduced to the modes of (b) without changing what the string feels. This is the natural route to "synthesis by simulating bridge and body vibration". [INF]
- Fritz's method is itself one-way on recorded bridge force, so it tests body-filter audibility, not two-way coupling. [INF]

### Gaps
- No direct listening test of one-way vs two-way coupling for bowed strings was found.
- Fritz's numeric thresholds could not be confirmed.

## 5. Mansour, Woodhouse & Scavone's enhanced simulation: contents and what mattered

### Takeaway
It is the most complete wave-based reference model found. Friction model choice dominated every metric. Bridge flexibility, string stiffness, torsion and the second polarisation had smaller but clear effects. The bow stick mattered little.

### Cited Findings
- **Included:** measured string loss and stiffness, torsion, two transverse polarisations, measured cello body modes, sympathetic strings, bow-hair motion in two directions, 14 bow-stick modes (50–4221 Hz), and friction-curve or thermal friction. [FULL] — [Part 1](https://www.repository.cam.ac.uk/handle/1810/261228), [Part 2](https://dael.euracoustics.org/landing_pages/aaua/52262.html)
- **Excluded:** finite bow width, bouncing, double stops, and movement of the contact point along the hair. [FULL] — [Part 2](https://dael.euracoustics.org/landing_pages/aaua/52262.html)
- **Test:** open cello D (146.8 Hz), vb = 5 cm/s, 100 × 100 grid of beta (0.016–0.19) and force (up to 5 N), 1 s per run, started in Helmholtz motion. [FULL] — [same](https://dael.euracoustics.org/landing_pages/aaua/52262.html)
- **Effects relative to the base case** [FULL] — [same](https://dael.euracoustics.org/landing_pages/aaua/52262.html):

| Change | Effect |
|---|---|
| Friction curve → thermal | Largest change in every metric. Both force limits rise, corner rounder, spectral centroid much lower, flattening up to 4% (about 1.8% otherwise) |
| Rigid terminations | Minimum force nearly zero, more S-motion, less flattening |
| Remove stiffness | Playable region widens both ways, centroid rises |
| Remove torsion | Region moves to higher force, maximum force affected most, S-motion drops sharply |
| Add second polarisation | Minimum force drops significantly, maximum rises slightly |
| Add finger damping | Minimum force rises, maximum nearly unchanged |
| Add bow-hair stretch | Both limits drop slightly |
| Add flexible bow stick | Small extra effect |

- Bow-hair motion changes the effective bow force by up to about 10%. It changes the effective bow speed by more than three times the nominal value at high force, yet the Schelleng diagram barely changes. [FULL] — [same](https://dael.euracoustics.org/landing_pages/aaua/52262.html)
- Cello bow values: hair tension 70 N, 0.0089 kg/m. Lengthwise: 1950 Hz, Q 10, 10 kg/s. Transverse: 75 Hz, Q 20, 0.79 kg/s. [FULL] — [same](https://dael.euracoustics.org/landing_pages/aaua/52262.html)
- **Conflict on torsion:** a 1999 study found that removing torsion did not reduce playability (65 vs 63 Helmholtz cells with plastic friction) and advised leaving it out of synthesis even at the highest quality. [FULL] — [Serafin, Smith & Woodhouse 1999](https://ccrma.stanford.edu/~serafin/SerafinEtAl.pdf)

### Inferences
- The torsion results are compatible: the 1999 study counted playable area from rest on a coarse grid, while the 2016 study measured shifts of the limits. Torsion can be skipped for sound and added for playability research. [INF]
- Filters must be started in a consistent state. Otherwise the start-up mismatch itself can disturb the motion. The authors mention this risk. [FULL]

### Gaps
- No computing time is reported in either paper.
- Results cover one cello string. Transfer to violin is not demonstrated.

## 6. Energy-conserving schemes and modal methods: stability, cost, real time

### Takeaway
Energy-balanced schemes give provable stability and natural bow and finger gestures. The early full two-polarisation version was not real time. Later modal, waveguide-hybrid and elasto-plastic versions are reported as real time.

### Cited Findings
- Desvages & Bilbao simulate two polarisations with a moving bow, finger and fingerboard. Contacts use a damped power law (stiffness K, exponent alpha, damping beta) and friction in the tangential direction. Both updates conserve a discrete energy. [FULL] — [DAFx-15](https://www.ntnu.edu/documents/1001201110/1266017954/DAFx-15_submission_71.pdf/680773a8-e63b-4bf8-8e15-e83f8b75f96b)
- It runs at 44.1 kHz, holds energy to about the 10th significant digit, and needs an iterative solver. It is not real time. It has no body or bridge coupling, torsion or thermal friction. [FULL-s] — [Applied Sciences 2016](https://www.mdpi.com/2076-3417/6/5/135)
- It reproduces glissando, vibrato, harmonics, bouncing bow and string rattle. [FULL-s] — [same](https://www.mdpi.com/2076-3417/6/5/135)
- The passive elasto-plastic scheme uses Newton–Raphson, may need many iterations and heavy oversampling, and can hit a singular Jacobian. Uniqueness of the discrete solution is shown only empirically. [FULL-s] — [Matusiak et al. 2025](https://www.frontiersin.org/journals/signal-processing/articles/10.3389/frsip.2025.1525044/full)

**Reported speed**

| Model | Speed | Source |
|---|---|---|
| Full cello: 4 strings × 2 polarisations, passive bridge matrix, thermal friction, hair dynamics; plain C, one thread, Intel P9400 laptop | % of real time by bow nodes (rate): 3 (30.3 kHz) 4.3%; 6 (60.7) 9.2%; 10 (91) 18.4%; 20 (182) 49.6%; 33 (304) 119%; 60 (547) 334% | [Maestre et al. 2014](https://speech.di.uoa.gr/ICMC-SMC-2014/images/VOL_2/1305.pdf) [FULL] |
| Elasto-plastic friction + finite-difference stiff string | under 6% CPU per bowed string, real time | [Willemsen et al. 2019](https://vbn.aau.dk/files/310482246/DAFx2019Willemsen.pdf) [ABS] |
| Modal bowed string, non-iterative | faster than real time | [Russo, Ducceschi & Bilbao 2022](https://www.dafx.de/paper-archive/details/HH3tBkS6mZ_k39DbjEmkhA) [ABS] |
| Two-string yehu: finite difference, hair, finger, modal bridge from measured admittance, iterative elasto-plastic friction | reported capable of real time | [Zheng, Darabundit & Scavone 2026](https://dafx.de/paper-archive/details/njxaREEfAYRrBTy_qRHkVw) [ABS] |
| Two polarisations with finger and fingerboard contact | not real time | [Desvages & Bilbao 2016](https://www.mdpi.com/2076-3417/6/5/135) [FULL-s] |

- The non-iterative modal approach was extended to a full string-bow-bridge system for the yaybahar. [ABS] — [DAFx-23](https://dafx.de/paper-archive/details/RpR1_4kLQeIzIUNUqquS-A)
- In the thermal hybrid, explicit heat diffusion requires alpha·Δt/Δx² < ½, which sets the sample rate. [FULL] — [Maestre et al. 2014](https://speech.di.uoa.gr/ICMC-SMC-2014/images/VOL_2/1305.pdf)

### Inferences
- The 2014 cello model ran at 9–18% of one old laptop core with 6–10 bow nodes. An equivalent violin model should run comfortably in real time on current hardware. [INF]
- The expensive parts are distributed finger/fingerboard contact and fine bow-width resolution, not the body. [INF]

### Gaps
- No published energy-conserving violin with a measured two-way body and both polarisations was confirmed. The yehu model is the closest found.
- Iteration counts and real-time factors for the 2022 modal scheme were not available.

## 7. Control: bow speed, force, position, vibrato, finger, gesture data

### Takeaway
Published authors report that realistic control data matters about as much as the instrument model. Measured bow speed, force and bow-bridge distance have been turned into compact curve models that can drive a synthesiser.

### Cited Findings
- Maestre's thesis captured bow velocity, force and bow-bridge distance, coded them as sequences of cubic Bézier segments, and generated new contours from a score with a planner that respects finite bow length. These drove waveguide and sample-based synthesis. [ABS] — [Maestre 2009](https://mtg.upf.edu/node/1570)
- The authors report that synthetic bowing gestures dramatically improved the realism of generated performances. [FULL, authors' claim] — [Maestre et al. 2014](https://speech.di.uoa.gr/ICMC-SMC-2014/images/VOL_2/1305.pdf)
- A 2013 paper reports that realism rises significantly when variation in the control parameters is modelled, and that controlling the instrument is as important as modelling it. [ABS, search snippet] — [SMAC 2013 paper](https://people.kth.se/~hedvig/publications/smac_13.pdf)
- Demoucron mapped how force, speed and bow-bridge distance affect playability, loudness and spectral centroid in a modal violin model. Using a force sensor and motion capture, the thesis fitted analytic functions to sautillé, spiccato, martelé, tremolo and détaché. [ABS] — [Demoucron 2008](https://www.avhandlingar.se/avhandling/fc2579831a/)
- A closed-loop alternative trains classifiers on the output sound to adjust bow force, updating controls at 172 Hz over a 44.1 kHz model. Friction included 0–5% random variation. [FULL] — [Percival et al. 2011](https://zenodo.org/records/849976/files/smc_2011_057.pdf)
- Simulated gesture guidance for a cello D string: ramping force at constant speed gives well-behaved starts, and 10 ms is crisper than 50 ms. Spiccato is cleanest with a 45–60° phase between speed and force. Tremolo starts more slowly. [FULL-s] — [euphonics 9.9](https://euphonics.org/9-9-beyond-guettler-what-next-for-playability-studies/)
- Measured Guettler ranges that include playable attacks: 0.43–4.1 N and 0.15–3.15 m/s² for a cello G string at beta = 0.0786. [FULL] — [Matusiak & Chatziioannou 2024](https://pub.mdw.ac.at/media/content_files/1135_1_10.0028228.pdf)
- Robot-arm tests confirm a triangular playable region in force and acceleration, but Guettler's analytic limits are only partly accurate. [FULL, abstract/intro] — [Lampis et al. 2024](https://pub.mdw.ac.at/pubmdw/publication/9056290a-503f-411f-82c9-13d16ef757d5/pdf)
- In the Desvages model the bow is driven by *force*, not imposed speed, which the authors describe as less intuitive to set. A finger is a damped mass-spring with friction, so vibrato and glissando come from moving it. [FULL] — [DAFx-15](https://www.ntnu.edu/documents/1001201110/1266017954/DAFx-15_submission_71.pdf/680773a8-e63b-4bf8-8e15-e83f8b75f96b)

### Inferences
- Keep commanded force inside the modified Schelleng band, and use higher force during attacks, because the force to start Helmholtz motion exceeds the force to keep it. [INF from Section 1]
- Exact waveform matching is not a sensible test target, since bowed strings are close to chaotic. Compare regime maps, attack length, centroid and pitch flattening instead. [INF, supported by [euphonics 9.9](https://euphonics.org/9-9-beyond-guettler-what-next-for-playability-studies/)]

### Gaps
- No measured vibrato depth or rate values were collected.
- Schoonderwaldt's player-gesture measurements were not read; only the bow-force-limit paper was.

## 8. Engineering choice (synthesis of the above)

### Takeaway
For the stated goal, the best-supported design is a modal or finite-difference string with an implicit bow solve, coupled both ways to a passive modal 2×2 bridge admittance, followed by a separate radiation filter. Everything in this section is [INF], built on the cited findings above.

### Cited Findings
- The closest published precedents are [Maestre et al. 2014](https://speech.di.uoa.gr/ICMC-SMC-2014/images/VOL_2/1305.pdf) (real-time cello, passive bridge matrix) and [Mansour et al. 2016](https://www.repository.cam.ac.uk/handle/1810/261228) (offline, validated against a measured cello).

### Inferences

| Stage | Build | Reason |
|---|---|---|
| 1 | One-polarisation modal string (about 100 modes), friction curve with hysteresis rule, bridge force × body IR | Percival/Demoucron baseline; tests the bow solve |
| 2 | Replace the IR with the passive 2×2 modal bridge, all four strings, two polarisations, plus radiation filter | Adds the bridge and body vibration the project is about |
| 3 | 6–10 bow contact points, thermal or passive elasto-plastic friction | Adds bow noise and better attacks |
| 4 | Derive the modes from a bridge/body simulation instead of measurement | Makes bridge shape, mute and soundpost editable |

**Regime check for tests** (adapted from [Beigi & Conneely](https://arxiv.org/pdf/2609.14990) [FULL]): sticking means |v_rel| < 1 mm/s. Helmholtz motion has a stick fraction near 1 − beta and one slip per period. More than 1.5 slips per period is multiple slipping, and fewer than 0.6 is an anomalous low-frequency note.

**Known failure modes**

| Symptom | Likely cause | Fix |
|---|---|---|
| Bow never grabs the string | friction lagged by one sample | implicit solve |
| Wrong regime flips at high force | wrong root chosen | hysteresis rule |
| Slow growth or ringing partial | non-passive bridge fit | positive-semidefinite gains, positive-real resonators, exact junction |
| String drifts | reflection function does not integrate to −1 | normalise DC gain |
| Plays at unrealistically low force | rigid bridge | two-way coupling |
| Blow-up with finite bow width | sub-sample delays between hairs | fewer hairs or higher rate |
| Blow-up with elasto-plastic friction | constant bristle damping too high | velocity-dependent damping |

### Gaps
- No source compares these designs side by side on sound quality, so the staging rests on physics and reported cost, not listening tests.
