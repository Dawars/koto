# Violin bridge and body physics (parameters for synthesis)

> **STATUS: COMPLETE** (2026-12-18), with the gaps listed under each question.
> Questions done: Q1-Q8. Optional follow-ups if resumed: per-mode Q table (Marshall 1985; Bissinger JASA 124, 1764, 2008; Acta Acustica 2024 aacus240054), Reinicke/Cremer ch. 9 originals, Bissinger JASA 120, 482, 2006 "violin bridge as filter", Fritz 2007 original, digitising admittance curves.
> Evidence tags: [FULL] read in the full text; [ABS] abstract only; [SEC] as reported by a secondary source I read; [fetch-tool extraction] numbers pulled from the full page by a summarising tool, not checked by me against the raw text; [INF] inferred or calculated by me.
> W05 = Woodhouse 2005 bridge hill paper, W14 = Woodhouse 2014 review (links in Q2).

## Quick parameter sheet (all sourced below)

| Quantity | Value | Where |
|---|---|---|
| Bridge rocking / bounce, feet clamped | ~3 kHz / ~6 kHz | W14, 7.5 |
| Bridge total mass | 2.4 g normal (1.5-3.3 tested) | 7.5 |
| Effective top mass I/L^2 | 0.5 g assumed; ~0.64 g by added mass; 1.2 g implied by in-situ fit [INF] | W05, 7.5.3, 7.5 |
| I, L, d | 4.3e-7 kg m^2, 19-20 mm, 30 mm | 7.5, W05 |
| Waist torsion stiffness K = I w^2 | ~71 (W05 set) to ~143 N m/rad (fit) [INF] | calculated |
| Hill on the instrument | 2-3 kHz, loss factor ~0.19 (effective Q ~2.7) | W05 |
| Re(R), rotational admittance at feet | ~100 rad/(s N m) | W05 |
| A0 / CBR / B1- / B1+ (full-size violins) | 264-272 / 347-436 / 394-462 / 505-551 Hz | Q3 |
| Mode Q | 25-50 signature range; models use 50 (W05), 30 and 15 below 500 Hz (7.6.1) | Q3 |
| Mean mode spacing | ~44 Hz | Weinreich |
| Modal overlap = 1; radiation turns directional | 1-2 kHz; ~0.6-1 kHz | W14, Weinreich |
| G string wave impedance | 0.34 N s/m | W14 |
| Infinite-plate admittance, top / back | 0.042 / 0.016 m/s/N [INF from W05 Table I] | calculated |
| Soundpost contact stiffness | 1.3-4.6 MN/m axial | 7.6 |
| Audibility, best listeners | 1-4% mode frequency, 2-4 dB level, ~20% Q (guitar) | 6.5 |

## Q1. How does the bridge work mechanically?

### Takeaway
The bridge turns a sideways string force into a push-pull pair at its feet, spaced about 30 mm. Two in-plane resonances matter, rocking (~3 kHz) and bouncing (~6 kHz) with feet clamped. Below them it moves as a rigid body, turning around a point near the soundpost foot at the lowest frequencies.

### Cited Findings (inferences are tagged [INF])

#### Cello bridge as rigid body (Zhang, Woodhouse, Stoppani, JASA 140, 2636, 2016) [FULL]
Source: [PDF](https://euphonics.org/wp-content/uploads/2022/03/Ailin_IC_cellobridge.pdf)
- Three cellos. Bridge moves as a rigid body up to at least 1 kHz; first deformation resonance in situ at 1200, 1500, 1350 Hz (Reinicke: ~1 kHz clamped for his cello bridge). Cello bridge mass ~19 g, height 91-95 mm, outside foot width 90-92 mm.
- Centre of rotation sits near the soundpost foot up to ~180-200 Hz ("rocks around the soundpost"), then moves between the feet close to the plate surface, usually near the mid-point. It rarely reaches the centre of the bridge-top arc, so the 4 strings feel different admittance; the corner-to-corner measurement is an approximation.
- Example cello modes: A0 97 Hz, wolf 173 Hz, then 200, 209, 281 Hz. The wolf mode drives the low strings most because the rotation centre is under the treble foot.
- For violins, cited (Marshall; Bissinger 2006): more motion at the bass foot up to ~700 Hz, then the treble foot side dominates. [SEC]
#### Bridge parameters: side force and how to measure them (euphonics 7.5.4, 7.5.5)
- [FULL] **Side (tangential) force at the feet**: measured with 45-degree wedges glued at both foot positions, giving a 4x4 admittance matrix (normal and tangential, two feet), with reciprocity satisfied to a reasonable level. No dB values in the text; plots only. [7.5.4](https://euphonics.org/7-5-4-the-influence-of-side-force-at-the-bridge-feet/)
- [FULL] Mechanism: side force F on the plate surface acts as a moment F h/2 about the mid-plane (h = plate thickness). The ratio tangential/normal admittance is predicted to rise proportional to frequency, and the measurement broadly follows that. [7.5.4]
- [FULL] **Measuring bridge parameters (feet clamped in a vice, add small mass dm)**: with dm at the top, `m_e = dm f1^2/(f0^2 - f1^2)`, where I = m_e L^2. Moving dm a distance b below the top gives frequency f2 and `1 - b/L = sqrt( f1^2 (f0^2 - f2^2) / (f2^2 (f0^2 - f1^2)) )`. Then `K = I (2 pi f0)^2`. The same approach works for bounce. Page gives no example numbers or error bars. Method credited to maker Andreas Hudelmayer, extended by Woodhouse. [7.5.5](https://euphonics.org/7-5-5-deducing-bridge-parameters-by-adding-masses/)
- [INF] Page eq. 1-2 write f = 2 pi sqrt(K/I); this should be sqrt(K/I)/(2 pi). The factor cancels, so the results above are unaffected.
- [INF] Error sensitivity: m_e depends on f0^2 - f1^2, so for a small frequency shift s = (f0-f1)/f0, relative error in m_e is about (frequency measurement error)/s. Use a dm that shifts f by at least several percent.
#### Bridge parameter uncertainty (euphonics 7.5.1, 7.5.3) [FULL]
Sources: [7.5.1](https://euphonics.org/7-5-1-modelling-the-violin-bridge/), [7.5.3](https://euphonics.org/7-5-3-complications-in-the-bridge-model/), [7.5](https://euphonics.org/7-5-tonal-adjustment-in-the-violin/)
- Three methods (fit in situ; clamp + add mass; clamp + modal fit) all give "a considerable spread" for the same bridge (repeated over ~2 months, 3 vices, 2 clamping pressures). Values are only in a figure. Methods 1 and 2 agree broadly; method 3 is systematically higher.
- Same bridge, 1/2/3 added masses of 0.05 g: effective mass 0.60, 0.56, 0.52 g, extrapolated 0.64 g (tends to underestimate). A Q measurement is good to ~10% at best. Clamping force visibly shifts both frequency and damping; a torque wrench is used for repeatability.
- Effective length L: narrow spread from in-situ fitting, very wide from the added-mass method.
- In-situ fit: inertia I and length L are strongly correlated; only the effective mass I/L^2 is well determined. For a stiff bridge the response is insensitive to K, and for bounce stiffness it is often insensitive, because the body island is softer.
- Foot position: feet are 12 x 4 mm; moving the tap position within the footprint changes the response by up to 10 dB above ~1 kHz (bass foot); at the treble foot there are also large changes in the signature range.
- Vertical (bounce) hill sits around 5 kHz, with much lower admittance than the lateral direction.
- **Implementable bridge equations (7.5.1)**, with R = (Y11 - Y12 - Y21 + Y22)/d^2 and Ybar = (Y11 + Y12 + Y21 + Y22)/4:
  - rocking: `Yr = L^2 (iw + K R)/(K - w^2 I + i w I K R)`; foot forces `F1/F3 = -F2/F3 = -K Yr/(L d (iw + K R))`
  - bouncing: `Yb = (iw + k Ybar)/(k - m w^2 + i w k m Ybar)`; `F1/F3 = F2/F3 = k Yb/(2 (iw + k Ybar))`
  - these ignore body asymmetry coupling; 7.5.1 section C gives the full coupled 2x2 solve.
- [INF] The published best fit (I = 4.3e-7 kg m^2, L = 19 mm, 2.9 kHz) implies I/L^2 = 1.2 g and K = about 143 N m/rad. The 2005 paper assumed 0.5 g, and the added-mass estimate is 0.64 g (bridge identity not certain to be the same one). So **effective top mass is uncertain by about a factor of 2 (0.5-1.2 g)**, and hill damping, which is proportional to it, equally so.

### Gaps
- Reinicke's and Cremer's original stiffness and mass values were not read directly.
- No Q value for the clamped bridge resonances was found in text form.
- The size of the tangential-force error is unknown; the author names it as a reason that the highest frequencies are unreliable.

## Q2. What is the bridge hill and what models explain it?

### Takeaway
It is a local resonance at the driving point: bridge inertia against the series stiffness of bridge waist and the body island under the feet, damped by energy flowing into the plates. Five parameters are enough to synthesise it. The share of bridge and body differs between violins.

### Cited Findings (inferences are tagged [INF])

#### Woodhouse 2005 model (W05)
##### Summary
The hill is the lowest in-plane bridge resonance (upper part rocking on the waist, ~3 kHz with feet clamped), heavily damped by energy flowing through the feet into the plates. One mass, one torsion spring and the body's rotational admittance R reproduce it, so a synthesizer needs only about 5 bridge parameters.

##### Cited Findings
Source W05 = J. Woodhouse, "On the 'Bridge Hill' of the Violin", Acta Acustica united with Acustica 91 (2005) 155-165, [PDF](https://euphonics.org/wp-content/uploads/2022/03/BridgeHill.pdf), errata [PDF](https://euphonics.org/wp-content/uploads/2022/03/Bridge-hill-errata.pdf). All items [FULL].

- Many excellent violins show a broad response peak near 2.5 kHz; it comes from an in-plane bridge resonance combined with an averaged body response at the feet. [W05]
- Simplest model (mass m on spring k on body admittance Yv), **with the published erratum applied**: `Yb = (k Yv + iw) / (k - m w^2 + i w k m Yv)`. The printed paper omits the m in the last term. [W05 errata](https://euphonics.org/wp-content/uploads/2022/03/Bridge-hill-errata.pdf)
- Demo values for that model: body modes every 200 Hz, modal mass 0.1 kg, Q = 50; bridge mass 1.5 g, clamped frequency 3 kHz. [W05, Fig 4]
- Reinicke-Cremer two-foot model: rigid lower part (massless base, foot spacing d), torsion spring K at the waist, rigid link of length a carrying mass m driven transversely by the string. Clamped resonance `w_b = (1/a) sqrt(K/m)`. [W05 eq 2]
- Rotational admittance of the body at the feet: `R = (Y11 + Y22 - 2 Y12)/d^2`. Modal form: `R = sum_n (iw/d^2) [u_n(foot1) - u_n(foot2)]^2 / (w_n^2 + 2 i w w_n zeta_n - w^2)`, Q_n = 1/(2 zeta_n), mass-normalised mode shapes. [W05 eq 3-5]
- Input admittance at the string notch: `Yb = (K R + iw) a^2 / (K - m a^2 w^2 + i w K m a^2 R)`. [W05 eq 6]
- Foot admittance matrix: `Y_jk = sum_n iw u_n(j) u_n(k) / (w_n^2 + 2 i w w_n zeta_n - w^2)`. [W05 eq 4]
- **Standard parameter set (Table I):** bridge clamped frequency 3000 Hz, effective bridge mass 0.5 g, effective height a = 20 mm, foot spacing d = 30 mm; foot positions (120,87) and (120,117) mm, soundpost (110,117) mm on a 321 x 204 mm hinged plate. [W05 Table I]
- **Plate parameters (Table I):** spruce top: density 420 kg/m3, D1 1100, D2 67, D3 84, D4 230 MPa, h 2.9 mm, Q 50. Maple back: 650 kg/m3, D1 860, D2 140, D3 170, D4 230 MPa, h 4.0 mm, Q 50. D2 and D4 for maple are guesses by the author. [W05 Table I]
- Plate modes: `w_nm^2 = (h^2/rho) [D1 (n pi/L1)^4 + D3 (m pi/L2)^4 + (D2+D4)(n pi/L1)^2 (m pi/L2)^2]`. [W05 eq 8]. (Rebuilt from garbled text; exponents agree with the energy expressions in euphonics 7.6.1.) [INF check]
- Soundpost = massless rigid link joining top and back at one point: invert the 3x3 (foot1, foot2, post) top admittance matrix, add 1/Y33_back to element (3,3), invert again. [W05 eq 10]
- "Skeleton" (log-mean level) = replace finite plates by infinite ones. Isotropic: `Y_inf = (1/(4 h^2)) sqrt(3(1-nu^2)/(E rho))`, real and frequency-independent. Orthotropic transfer: `Y = 1/(8 h^2 sqrt(rho) (D1 D3)^(1/4)) * [H0(kr) - H0(-ikr)]`, `k^4 = rho w^2/(D3 h^2)` with x scaled by (D3/D1)^(1/4). [W05 eq 11-17; orthotropic prefactor rebuilt from garbled text; I checked that it reduces to eq 11 for isotropic plates and gives 0.042 m/s/N for the spruce top, matching the scale of W05 Fig 10]
- Hill damping factor: `zeta_hill = R_inf K/(2 w_b) = R_inf m a^2 w_b/2 = R_inf a sqrt(K m)/2`. At zeta = 1 there is no hill, only a low-pass. [W05 eq 19]
- Typical skeleton Re(R_inf) about 100 rad/(s N m) near 2.5 kHz, giving a loss factor about 0.19; Im(R_inf) between -100 and +100 moves the hill roughly between 2 and 4 kHz (axis range of Fig 12) with almost no change in loss factor. [W05 section 3, Fig 12]
- Scaling mass and stiffness together (thinning the whole bridge, m = 0.2-2 g) changes hill height and bandwidth but not its frequency. Changing mass alone (0.2-10 g, covering mutes) or stiffness alone (clamped 2-5 kHz) moves both. [W05 section 4.1]
- Reducing foot spacing lowers the hill frequency; bandwidth is greatest near d = 20 mm. [W05 Fig 16]
- Thinner top (2-4 mm tested) lowers and broadens the hill; the back has a weaker effect; soundpost offset 5-30 mm has only a slight effect on the hill. [W05 section 4.2]
- With a rigid "plate" bridge (K to infinity) the pole is at `w = i/(m a^2 R)`, i.e. body rotational stiffness against bridge inertia. This explains why Jansson still saw a hill with a bridge that had no cutouts. [W05 eq 21]
- Limits stated by the author: flat plate model has too many low-frequency modes, since arched plates have low modal density below a ring frequency c/(2 pi R) of order 1-2 kHz; bass bar and f-holes are not modelled; evidence for the hill's importance came only from correlation studies, not psychoacoustic tests. [W05]

##### Inferences
- [INF] Table I implies K = m a^2 w_b^2 = 0.5e-3 x 0.02^2 x (2 pi 3000)^2 = about 71 N m/rad, and zeta = 100 x 2e-7 x 18850/2 = 0.188, which matches the value plotted in W05 Fig 12.
- [INF] zeta of 0.19 is an effective Q of about 2.7 for the hill.
#### Cited Findings from the 2014 review
Source W14 = J. Woodhouse, "The acoustics of the violin: a review", Rep. Prog. Phys. 77 (2014) 115901, author's version via [Cambridge Apollo](https://www.repository.cam.ac.uk/handle/1810/245817). Sections 2.2.4, 2.3.2, 3, 4 read [FULL].

- Later view (revises W05): the local resonance behind the hill is set by the **series stiffness of bridge bending and twisting of the "island" between the f-holes, usually dominated by the island**, with inertia mostly from the bridge. [W14 3.3.3]
- Direct/reverberant split: Y = Y_dir + Y_rev; Y_dir can be estimated from a measurement by averaging complex Y over a Hanning window spanning several modes. [W14 eq 5-6]
- A second "vertical hill" at 5-6 kHz appears for force perpendicular to the plate; "almost certainly" the symmetric counterpart using the second in-plane bridge mode (bounce) plus island deformation. Maestre et al. is cited as an example. [W14 3.3.3]
- Possible "soundpost hill" (soundpost extensional resonance): a speculation in the review. [W14 3.3.3]
- A mute is a mass on the bridge top that moves the hill down; response falls rapidly above the hill. [W14 3.3.3]
- Even violins with no visible hill have much higher Y_dir than guitars in this range. [W14 3.3.3]

### Gaps
- Beldie (2003) and Durup & Jansson were not opened; their results here come from W05 and W14.
- No published numeric island stiffness was found.

## Q3. What are the signature modes?

### Takeaway
Four modes below ~600 Hz dominate: A0 (~270 Hz), CBR (~350-435 Hz, weak radiator), B1- (~395-460 Hz) and B1+ (~505-550 Hz; Jansson gives 400-500 and 500-600 Hz). Q is about 25-50.

### Cited Findings (inferences are tagged [INF])

#### Signature modes (partial, from W14)
- With f-holes but no soundpost, breathing + Helmholtz air mode give A0 and a raised breathing mode; the latter veers with a bending mode and gives B1- and B1+. Only the "breathing" share radiates strongly. [W14 3.2.3]
- A symmetric body could not be driven by bowing (antisymmetric side-to-side force), because A0, B1-, B1+ are all left-right symmetric. **The soundpost (and less so the bass bar) breaks the symmetry**, moving the top-plate nodal line to about the soundpost, so these modes get rotation in the bridge plane and become drivable. [W14 3.2.3]
- Arching dominates: with realistic arching, wood anisotropy has minor effect on signature modes, although cross-grain stiffness is 10-20 times lower than along-grain. [W14 3.2.3]
- A1 (lengthwise air standing wave, ~half wavelength) is usually near B1-/B1+ in frequency. Fingerboard bending often falls near A0 and is felt rather than heard. Tailpiece modes can be tuned onto a wolf. [W14 3.2.3]
#### euphonics.org section 5.3 (Woodhouse online book) [fetch-tool extraction]
- One violin: A0 272 Hz, CBR 407 Hz, B1- 462 Hz, B1+ 551 Hz. Bridge hill peak ~2.3 kHz; violin bridge admittance ~20 dB above guitar in the low kHz range. [5.3](https://euphonics.org/5-3-signature-modes-and-formants/)
- Pages 7.5, 7.5.1-7.5.3 (bridge tonal adjustment) are summarised in `euphonics_7_5_tonal_adjustment.md` in this folder; not repeated here.
#### Signature-mode frequencies and radiated levels: measured sets
- [fetch-tool extraction from full text, Table A3] Six violins grouped by arch height, free-free support, level 0 dB = 1 Pa/N: A0 264-269 Hz (-17.9 to -19.3 dB), CBR 347-378 Hz (-17.3 to -22.7 dB), B1- 394-420 Hz (-9.9 to -15.6 dB), B1+ 505-521 Hz (-7.3 to -13.9 dB); 200-5000 Hz mean -21.2 to -22.7 dB. Arch heights 12.1, 14.8, 17.5 mm. The lowest arch (12.1) has the lowest B1- frequency and the strongest B1 radiation. [Acoustics (MDPI) 7(2):27, 2025](https://www.mdpi.com/2624-599X/7/2/27); microphone distance not captured here.
- [fetch-tool extraction] Gough's FE supplement: breathing mode 387 Hz without post, ~560 Hz with a central post, ~430 Hz with post offset sideways (2 cm offset figure); Helmholtz 300 Hz assumed uncoupled; ribs 1 mm thick, 3 cm high. [Acoustics Today supplement](https://acousticstoday.org/supplementary-text-violinacoustics-colin-e-gough/)
- [search extract only] Gough: A0 ~280 Hz, CBR ~350-450 Hz, and these modes plus B1-/B1+ carry nearly all radiated sound below ~1 kHz. IOA PDFs returned 404 when opened.
- [FULL, 1-page abstract] Messiah/Cremonese admittance + radiativity modelling (Chafe et al., ISMA 2017): no numeric table. [PDF](https://isma2017.cirmmt.mcgill.ca/proceedings/pdf/ISMA_2017_paper_75.pdf)
- Failed to open: physicstoday article text (abstract only), Acta Acustica 2024 aacus240054 table (403).
#### Damping and early directivity notes
- Typical signature-range mode Q values **25-50** (Gough, Acoustics Today 2016 [p. 28](https://acousticstoday.org/issues/2016AT/2016Summer/files/basic-html/page28.html)) [fetch-tool extraction]. No per-mode measured table (A0, CBR, B1-, B1+) could be opened.
- Trapezoidal (Savart) violin modal analysis: ten modes 234-1576 Hz, selected for damping under 10% of critical; per-mode damping only in a figure. [Duerinck et al. 2014](https://journals.pan.pl//Content/101490/PDF/21_paper.pdf) [FULL]
- Directivity: see Q5.
#### Jansson, Acoustics for Violin and Guitar Makers, ch. VII (KTH, 2002) [FULL text; figures not readable]
Source: [PDF](https://www.speech.kth.se/music/acviguit4/part7.pdf)
- Geometry: nut-bridge string length 327 mm, body length 356 mm, bridge 195 mm from upper edge. Whole violin ~400-450 g with chin rest, about half of it top + ribs + back.
- About 25 soloist-quality violins: P1 (B1-) 400-500 Hz, P2 (B1+) 500-600 Hz, bridge hill maximum 2-3 kHz. In the Stradivarius shown, P2 is higher than P1, and the hill is level with P1. Phase falls smoothly by almost 180 degrees across the hill.
- Averages over many violins: A0 270 Hz, "460 Hz" mode 420 Hz, "thick plate" mode 505 Hz, hill 2.7 kHz (bandwidths are in a figure, not extractable). Other body-bar modes at 185 and 285 Hz.
- **Free plate to finished violin (12 violins from 3 tops x 3 backs x 3 rib sets, Alonso Moral)**: A0 frequency does not depend on free plates; the "460 Hz" mode depends on the top (coefficients -0.6 frequency, +0.7 level) and not on the back; ribs had small influence. Sign of the frequency entry conflicts with the text ("high free-top frequency gave high resonance frequency").
- **Thinning after assembly**: 8 violins, too-thick plates thinned: mainly peak *levels* rose; only the "460 Hz" frequency shifted. Two violins started 0.5 mm too thick and were thinned from the *outside* in steps while nearly strung, with mobility tested each step; central areas gave noticeable changes, the outermost area little.
- Cutting the f-holes stepwise: the short cuts across the grain mattered more than the long cuts along it.
- P2: back plate stiffness sets its frequency; moving the soundpost towards the centre line raises its peak height.
- **Contradiction on the bridge hill (measured)**: a normal bridge (3.0 kHz clamped) and a waistless bridge (7.6 kHz clamped) on the same violin gave "in large the same" hill; the same bridge on a Stradivarius and on a new violin gave a gentle and a pointed hill. Jansson concludes the hill is a body + bridge property, with top plate stiffness at the feet a large factor. [7.7, Figs 7.22, 7.24]. Compare euphonics 7.5, where changing only the rocking frequency by 30% shifts radiated bands by up to ~5 dB on one violin and 2 dB on another.
- **Soundpost moves of +/-5 mm (measured bridge mobility)**: towards the centre line raises P2 (B1+) by ~10 dB, towards the f-hole lowers it by ~10 dB; closer to the bridge attenuates the hill, further away raises it. Frequencies shift less clearly. Needs posts of different length. Players' words: closer = sharper, further = softer, towards centre = darker, towards f-hole = lighter. [7.6, Fig 7.20]
- Without the post one resonance dominates near 550 Hz. [7.6, Fig 7.19]
- Bridge tuning rule: cut at one region (a) raises the resonance, at another (b, waist side) lowers it. [Fig 7.23; regions are shown only in the figure]
- Dunnwald sound radiation: old Italian violins rise to a maximum at 2.5 kHz and then fall; master violins are about level above 700 Hz; factory violins peak at 1700 Hz. [7.8, SEC]

### Gaps
- **No per-mode Q table (A0, CBR, B1-, B1+) could be opened.** Only the 25-50 range and modelling choices are sourced.
- A1 frequency: sources say only that it lies near B1-/B1+.
- Modal masses: only the 0.1 kg demo value (W05) and the '1/4 to 1/2 of the top plate mass' guide for cellos (9.4.3).

## Q4. How is bridge admittance defined, what are typical levels, and how do wolf notes arise?

### Takeaway
Admittance Y = velocity/force at the string notch. The string reflects with coefficient -1 + 2 Z0 Y, so the product Z0 Y sets decay, playability and wolf risk. For the violin G string Z0 Y is plotted on a -65 to -15 dB axis; peak values were not digitised.

### Cited Findings (inferences are tagged [INF])

#### Admittance and wolf (partial, from W14)
- Admittance = velocity/force. Standard measurement: miniature hammer on one bridge corner in the bowing direction of the nearest string, velocity sensor at the other corner in its nearest string's bowing direction. [W14 3.3.1]
- Full description is a 3x3 frequency-response matrix per string notch, measured only rarely. [W14 2.3.2]
- Dividing Y by the string wave admittance gives the string-to-body impedance ratio. Violin peaks in the 2-3 kHz hump are comparable to the B1-/B1+ peaks; a second hump sits around 1 kHz. [W14 3.3]
- Measurement differences come mainly from forcing direction, not from hammer vs bowed excitation. [W14 3.3.1]
- Wolf: body resonance grows after Helmholtz motion starts, raising minimum bow force above the actual force; motion becomes double-slip, the body rings down, Helmholtz motion returns, and the cycle repeats. Worse on cello/viola because strings have higher impedance and bodies are thinner. Reproduced in simulation with a single body resonance in the bridge reflection function. [W14 2.2.4]
#### More W14 values [FULL, figure captions]
- Example signature modes from modal testing: CBR 436 Hz, B1- 454 Hz, B1+ 538 Hz. [W14 Fig 16]
- Clamped bridge: rocking mode ~3 kHz, bouncing mode ~6 kHz. [W14 Fig 20]
- Wave impedance of lowest string used for normalising: **violin G 0.34 N s/m**, guitar low E 0.70 N s/m. Violin string/body impedance ratio is plotted on an axis from -65 to -15 dB (5 violins). [W14 Fig 19]
- Direct-field admittance |Y_dir| (1 kHz averaging): violin plot axis runs to 0.15 m/s/N, guitar plot axis to 0.015. [W14 Fig 23; axis ranges from extracted text, curves not digitised]
- Minimum bow force per note can be predicted from measured bridge admittance; wave impedance enters as a factor, so heavy strings are more wolf-prone. [W14 5.1]
#### Wolf notes and string-body coupling equations (euphonics) [FULL]
- The corrected bridge-hill formula is confirmed independently: `Yb = (iw + k Yv)/(k - w^2 m + i w m k Yv)`. [5.3.1](https://euphonics.org/5-3-1-the-bridge-hill-a-resonator-near-the-driving-point/)
- **Bridge reflection coefficient** for a string of impedance Z0: `R ~ -1 + 2 Z0 Y(w)`; time domain: `r(t) = -delta(t - T) + 2 Z0 g(t - T)`, g = bridge velocity impulse response, T = round trip bow-bridge. Single mode: `g(t) = (1/m) cos(wb t) exp(-wb eta t/2)`, eta = 1/Q. Infinite tail is done exactly with IIR filters. Valid for Z0|Y| much less than 1. [9.4.1](https://euphonics.org/9-4-1-including-a-body-resonance-in-a-reflection-function/) (the last sentence is [INF] from "approximate")
- Schelleng limits: `f_max = 2 Z0 vb/(beta (mu_s - mu_d))`, `f_min = Z0^2 vb/(2 R beta^2 (mu_s - mu_d))`, ratio `4 beta R/Z0`, R = body resistance. With measured admittance replacing 1/R, note-by-note minimum force follows and its peaks locate wolves. [9.3.1](https://euphonics.org/9-3-1-shellengs-bow-force-limits/), [9.4](https://euphonics.org/9-4-chasing-the-wolf/)
- Example cello: highest predicted minimum-force peak at F3 (174.6 Hz) matched the actual wolf on the C string. Cello peak of scaled admittance is ~5 dB (nearly 2x) above two violins, including one found "crude" and loud. [9.4]
- Wolf control: lighter strings (lower Z0), more body damping, or a tuned mass damper (weighted string afterlength, internal device, tailpiece mode). Effective modal mass at the damper location is about 1/4 to 1/2 of the top plate mass (a guide figure). TMD mass ratio 1-3% with loss factor 0.15 cut a lightly damped (0.01) peak by ~20 dB in a deliberately extreme example. [9.4](https://euphonics.org/9-4-chasing-the-wolf/), [9.4.3](https://euphonics.org/9-4-3-the-tuned-mass-damper/)
- [INF] With Z0 = 0.34 N s/m, a ratio of -15 dB corresponds to |Y| = 0.52 m/s/N and -40 dB to 0.029 m/s/N, if the ratio is plotted as 20 log10(Z0 |Y|).

### Gaps
- Curves were not digitised, so peak levels per mode are not listed.
- A measured 2x2 foot matrix exists only as plots in the sources read.

## Q5. How does bridge motion become radiated sound?

### Takeaway
Below ~600-800 Hz radiation is nearly omnidirectional and set by net volume change, with f-hole flow included. Above ~1 kHz it is strongly directional, modes overlap, and a statistical description fits better.

### Cited Findings (inferences are tagged [INF])

#### Radiation (partial, from W14)
- Modal overlap factor exceeds 1 at about **1-2 kHz**; Helmholtz number exceeds 1 at about **1 kHz**. Below that, radiation is set by net volume change (monopole), including air pistons in the f-holes. [W14 3.1]
- "Toothpaste effect": as frequency goes to 0, f-hole flow cancels plate volume change, so monopole strength goes to 0. [W14 3.1]
- Above about 1 kHz directivity is complicated and changes fast with frequency; with vibrato it gives Weinreich's "directional tone colour". [W14 3.3.3]
- Curved shells can radiate better than a flat plate below the flat-plate critical frequency; application to violins is posed as a question. [W14 3.3.3]
#### A0, f-holes and cavity (Nia, Makris et al., Proc. R. Soc. A 2015) [fetch-tool extraction from full text]
Source: [PMC4353046](https://pmc.ncbi.nlm.nih.gov/articles/PMC4353046)
- Air flow concentrates at hole edges: conductance C ~ alpha x perimeter, not area. Two f-holes interact: total conductance ~7% below the sum.
- Elastic body lowers A0 ~6% below the rigid-wall value (measured 6 +/- 1%). Fitted scaling: f ~ V^-0.6 h_back^0.1 h_top^0.01 C^0.5; radiated power ~ V^-0.8 h_back^0.6 h_top^-0.2 C^1.7.
- Test violin: V 1580 cm3, f-hole length 70.5 mm, top at f-hole 2.7 mm, mean cavity height 35.9 mm, plates 2.5/3 mm. Cremonese A0 frequency spread is only ~2% SD.
- 33% changes of plate stiffness change A0 by only ~2%.
- [INF] A0 is insensitive to plate wood and thickness, so it can be set by f-hole size and air volume almost independently. This agrees with Alonso Moral's data (ch. VII above).
#### Directivity (Weinreich, JASA 101, 2338, 1997) [FULL in part: theory and results sections]
Source: [PDF](https://knutsacoustics.com/files/weinreich,-g.-directional-tone-color-jasa-1997.pdf). A search extract gave 80 Hz for this limit; the paper says 800 Hz.
- Four violins: roughly isotropic up to ~**800 Hz** (measured and predicted from a 7 cm radius), with a deviation again below ~250 Hz where the dipole term dominates.
- Above that, the ratio between two directions jumps by sometimes more than **40 dB** peak to peak, changing about every semitone at first.
- Estimated mean mode spacing: top 73 Hz, back 108 Hz, whole body ~**44 Hz**. Directivity structure follows that spacing at 1-2 kHz, then washes out as modes overlap.
- Coincidence frequency of the top, quoted from Cremer: 4.87 kHz along the grain, 18.4 kHz across.
- Wang and Burroughs: omnidirectional below 600 Hz; patterns differ significantly once frequency changes by more than a fraction of a semitone. [ABS](https://digitalcommons.unl.edu/archengfacpub/61)
- [INF] With 44 Hz spacing and Q = 30-50, modal overlap (f/Q / spacing) reaches 1 at about 1.3-2.2 kHz, consistent with the 1-2 kHz in W14.
- 3/4 violin radiativity: A0 292, CBR 425, B1- 483, B1+ 558 Hz; A0 radiates mainly through the f-holes, B1- through both f-holes and body, CBR poorly. [Bellows & Nakayama 2023]

### Gaps
- Bissinger's per-mode radiation efficiency, radiation vs internal damping and f-hole share could not be opened.
- A measured critical frequency for whole violins was not found in numbers.

## Q6. Which features matter perceptually?

### Takeaway
Mode frequencies matter most, then levels; damping matters least. Best listeners hear about 1-4% in frequency and 2-4 dB in level.

### Cited Findings (inferences are tagged [INF])

#### Perception (partial, from W14)
- Fritz et al.: trained listeners need a shift of about a semitone (**6%**) in an individual low body mode to hear it; sensitivity is greater to frequency than to amplitude or damping. Single notes gave lower thresholds than musical phrases. [W14 4]
- Guitar study: shifting all body modes together was audible at **1%**, best subject 0.3%. [W14 4]
- As of 2014, purely synthesised violin sound was not realistic enough for tests; "virtual violins" (real bridge-force signal filtered by a body response) were used. [W14 4]
- Blind tests with 21 players, then 10 soloists: no reliable new/old distinction; 6 of 10 soloists chose a new violin. [W14 4]
- Violinists are self-consistent but agree poorly with each other on ranking. [W14 4]
#### Perception thresholds (euphonics 6.5) [FULL page; original paper Fritz et al. JASA 122, 3640 (2007) not opened]
Source: [6.5 Making a difference](https://euphonics.org/6-5-making-a-difference/)
- Violin, best 5 listeners, single notes: thresholds about **2-4 dB in mode amplitude and 1-4% in frequency**; high end for individual modes, low end for bands of modes. Bands: 200-600, 600-1000, 1000-1600, 1600-7000 Hz ([Fritz project page](https://www.dalembert.upmc.fr/lelam/Membres/Fritz/HomePage/PostDoc/DetailedProject.html)).
- **Discrepancy**: W14 says musically trained listeners typically need about 6% for an individual low mode. Likely best-listener vs typical-listener figures [INF].
- Guitar: ~1% shift of all modes (0.3% best); damping needs ~20% change; even doubling or halving all Q is "not very different"; x4 is clearly audible.
- Thresholds were well predicted from differences in auditory excitation patterns.
- [INF] For a synthesizer: mode frequencies to about 1%, levels to about 2 dB, Q to about 20% is a sensible accuracy target.

### Gaps
- Fritz et al. 2007 was not read in the original; the thresholds come from two accounts by a co-author, and they differ.
- No controlled listening test of the bridge hill itself was found; W05 says its importance rested on correlation studies.

## Q7. What is contested or unresolved?

### Takeaway
The main dispute is whether the hill belongs to the bridge or the body. Parameter values for the bridge are also less certain than single published numbers suggest.

### Cited Findings (inferences are tagged [INF])
- **Bridge or body hill.** W05 calls the bridge "the central defining element". W14, same author, says island stiffness usually dominates. Jansson measured nearly the same hill with 3.0 and 7.6 kHz bridges ([ch. VII](https://www.speech.kth.se/music/acviguit4/part7.pdf)). Euphonics 7.5 reconciles this partly: very stiff bridges make the result insensitive to bridge stiffness, while normal bridges still matter, by an amount that depends on the violin.
- **Equation error.** W05 eq. 1 as printed is wrong; the author's erratum and section 5.3.1 give the right form.
- **Does the hill mark quality?** Jansson and Dunnwald linked it to fine violins. W05 suggests it may reflect better bridge fitting on valuable instruments.
- **Soundpost effect size.** Jansson measured about 10 dB on B1+ from 5 mm moves; W05's flat-plate model shows only a slight effect on the hill; the cigar-box model shows several dB across bands. These are different quantities, so they do not strictly conflict. [INF]
- **A1-B1 frequency relation as a quality measure** (Hutchins): not supported by later work. [W14, FULL]
- **Second hill (5-6 kHz)** is well explained by the bounce mode; a **soundpost hill** is speculation. [W14, FULL]
- **Nonlinear body vibration**: suggested by makers, no compelling evidence. [W14, FULL]
- **Free-plate tuning**: weakly correlated with the finished body (Schleske), though Alonso Moral found the top plate does affect the "460 Hz" mode. [W14; Jansson]
- **Perception thresholds**: 6% (W14) against 1-4% (euphonics 6.5) for the same study.
- **Old versus new violins**: blind tests found no reliable distinction. [W14, FULL]

### Gaps
- Sources lean heavily on one author (Woodhouse). Bissinger and Gough are represented mostly second-hand.

## Q8. Soundpost effects and what can be corrected after building

### Takeaway
Bridge and soundpost change levels by several dB, up to about 10 dB, and are reversible. They move mode frequencies little. Thinning and f-hole cutting are stronger but one-way.

### Cited Findings (inferences are tagged [INF])

#### Soundpost: effect sizes and "virtual setup" (euphonics 7.6, read in full [FULL])
Source: [7.6 Tonal adjustment: the soundpost](https://euphonics.org/7-6-tonal-adjustment-in-the-violin-the-soundpost/). M = measured, S = simulated ("cigar-box violin": hinged flat plates, no f-holes/arching/bass bar).
- Geometry: spruce cylinder, ~6 mm diameter, a few mm behind the middle of the treble foot (S datum: 6.5 mm behind, 1 mm outward).
- M (antisymmetric drive at foot positions, 12-microphone average): post strongly raises radiation and raises the frequency at A0 (~300 Hz); smaller gain at B1- (~400-450 Hz); similar peaks by 500 Hz; the no-post body is several dB louder at 1.5-2 kHz; little effect above ~2.5 kHz. For vertical drive the low peaks are far higher *without* the post.
- Prediction from measured body data for a real violin (no-post case cannot be safely strung): without the post, response is lower by up to ~20 dB at low frequency; remarkably little effect above ~800 Hz.
- **Best soundpost model for a real violin is axial only**: fitted contact stiffness 1.3 MN/m for a loose post (RMS misfit just over 2 dB) and 4.6 MN/m refitted tighter (2.6 dB). Above ~4.6 MN/m the fit becomes insensitive. (M, fitted)
- S datum contact stiffness 2e6 N/m axial, 4.5 N m/rad torsional; effectively glued at 1e9 N/m and 1e4 N m/rad. Axial 1e5 N/m shifts low mode frequencies and changes several dB higher up; torsional 0 vs datum was inaudible to the author.
- S, 5 mm post shifts in 8 directions: each changes the ear-band spectrum differently, peaks of several dB, up to ~10 dB at some times/bands; along-grain move towards the foot barely audible, away from it slightly audible, across-grain moves clearly audible with large effect below 500 Hz.
- A tilt too small to see can shift the effective contact point by 2-3 mm (up to nearly the 6 mm diameter at the extreme).
- Directivity: two S microphone directions 10 degrees apart differ by >20 dB in some bands, far more than any post adjustment. Author recommends **power input (real part of bridge admittance)** as the simpler, more reliable measure when comparing adjustments.
- **"Virtual setup"** (M + model): 16 structural responses between 4 points (two foot positions, top and back at post ends) plus 4 point-to-microphone responses on the bare body, coupled to bridge and post models. Predicted bridge-to-microphone response agrees closely with measurement to ~1 kHz, then runs slightly high. Author: computation is sensitive to small measurement errors, and each post position needs a new measurement set, so it is unlikely to be a direct workshop tool.
- [INF] This 4-point formulation is also a compact synthesis architecture: body = 4x4 admittance matrix + 4 radiation filters; bridge and post stay as separate adjustable parametric parts.

##### Soundpost and cigar-box model details (euphonics 7.6.1-7.6.4) [FULL]
- **Cigar-box parameters**: plates 320 x 170 mm; top h 2.9 mm, rho 420; back h 4.0 mm, rho 650; D constants as W05 Table I; post length 60 mm, radius 3.0 mm, E 4.4 GPa, rho 420; post at (150, 74) mm; rib mass 31.2 g/m; 20 x 20 sine terms per plate, 10 post terms. ~400 modes in 0-20 kHz with under 1000 degrees of freedom. Q = 30 for all modes above 500 Hz, Q = 15 below (chosen by ear, to avoid boominess). [7.6.1](https://euphonics.org/7-6-1-the-cigar-box-violin-model/)
- Far-field sound: below 500 Hz monopole `p = -w^2 rho0/(4 pi R) (q_top - q_back)`; above 1 kHz Rayleigh `p = -w^2 rho0/(2 pi R) q_top`; smooth blend between. q = net volume displacement. [7.6.1]
- Post contact: uniform contact gives `K_torsion = a^2 k_axial / 4`. Axial resonance between rigid ends ~27 kHz. Values were estimated from a post in a vice, described as order-of-magnitude only. [7.6.2](https://euphonics.org/7-6-2-the-effect-of-contact-stiffness/)
- **Coupling formulas**: `Y_coupled^-1 = Y_body^-1 + Y_post^-1` (2x2, post ends). Post: `Y11 = iw/kp - i (c/(E A)) cot(w L/c)`, `Y12 = i c/(E A sin(w L/c))`, c = sqrt(E/rho), damping via `wL/c -> (wL/c)(1 - i/(2 Qp))`, Qp = 300. [7.6.3](https://euphonics.org/7-6-3-fitting-a-virtual-soundpost-to-a-violin/)
- Sound after coupling: `p = Y21 Y11^-1 (Y11^-1 + X^-1)^-1 f`, where Y11 is the measured 4x4 (post top, post bottom, treble foot, bass foot), Y21 the 1x4 point-to-microphone responses, X^-1 the post impedance in the top-left 2x2 block. [7.6.4](https://euphonics.org/7-6-4-predicting-sound-radiation-from-virtual-setup/)
- [INF] Checks: post stiffness EA/L = 4.4e9 x 2.83e-5/0.06 = 2.07e6 N/m, equal to the datum contact stiffness; a^2 kp/4 = 4.5 N m/rad, as quoted.
#### What can be changed after the instrument is built?
| Change | What it moves | Size | Reversible? | Basis |
|---|---|---|---|---|
| Bridge trim or swap (rocking frequency, mass, length) | ~1-8 kHz balance | +/-30% frequency: up to ~5 dB (one violin), 2 dB (another); mass/length 2-3 dB | swap yes, trim no | simulated from measured body, 7.5 |
| Mute | above ~1-2 kHz | 5 g: up to -12 dB | yes | simulated, 7.5 |
| Soundpost position | low modes; B1+ level; hill level | +/-5 mm sideways: about +/-10 dB in B1+ bridge mobility | yes | measured, Jansson ch. VII |
| Soundpost position | all bands, below 2.5 kHz mainly | 5 mm: peaks of several dB, up to ~10 dB locally | yes | simulated box, 7.6 |
| Soundpost tightness | low mode frequencies, some dB higher up | contact stiffness 1.3 to 4.6 MN/m between two fittings | yes | measured + fitted, 7.6 |
| Thinning plates from outside | peak levels; "460 Hz" mode frequency | noticeable; no dB in text | **no** | measured, 8 + 2 violins, Jansson |
| Enlarging f-holes | raises A0 frequency and level, raises B1- level, lowers B1 frequencies slightly | +87% area test on a 3/4 violin; dB only in figure | **no** | measured + FEM/BEM, [Bellows & Nakayama 2023](https://dael.euracoustics.org/confs/fa2023/data/articles/000768.pdf) [FULL] |
| Tuned mass damper, tailpiece tuning | one chosen mode (wolf) | ~20 dB in an idealised extreme | yes | model, 9.4.3 |
| String gauge | all coupling, via Z0 | proportional to Z0 | yes | theory, 9.4 |

- [INF] Post-build tools mostly adjust **levels and the 1-8 kHz balance**. They move signature-mode *frequencies* little. Errors in B1 mode frequency from wrong plate stiffness or mass are therefore the hardest to repair, except by removing more wood.
- [INF] One-way changes (thinning, f-holes) suggest leaving plates slightly thick and the f-holes slightly small, then converging by measurement. Jansson's two test violins did this from +0.5 mm.
- Evidence that plate details matter less than expected: six Rubio violins with the widest normal range of free-plate tunings kept a strong family resemblance for players; Schleske found weak correlation between free-plate and whole-body modes; arching dominates wood anisotropy for signature modes. [W14 3.2.3, 3.4, FULL]
- [INF] For a scan-to-cut project, this points to controlling arching, thickness and mass of the assembled body, with prediction checked on the assembled box and not on free plates.

### Gaps
- No source gives frequency shifts in Hz for a soundpost move on a real violin; Jansson says only that they were 'less clearly shifted'.
- No dB figures in the text for outside thinning; they are in figures.

## Source access log
- Not opened (403, 404, timeout or bot protection; not worked around): CORE copy of W14, Acta Acustica 2024/2025 pages (aacus240054, aacus240068), HAL hal-03045382 (Fritz 2007), Bohrium Bissinger page, IOA Gough PDFs, Elie 2014 PDF (timeout).
