# Simulate a koto from virtual wood

A simulation can already turn a description of wood and shape into vibration modes, couple those modes to strings, and produce a plucked sound in a browser. It cannot yet take a scan and tell you the best cut. Three links are missing. A CT scan (stacked X-ray slices) shows density but not stiffness or damping. No study we found has carried a wood scan through cut position and thickness to a checked instrument. And we found no tested definition of "best". What is feasible is a demo that answers a narrower question honestly: *given this virtual log and this target sound, which cut and thickness come closest, and is the difference big enough to hear?* Build it for the koto first. A pluck is far easier to simulate than a bow, and one koto maker names top-shell thickness as the main design choice. Use two-way modal synthesis, in which strings and body push on each other, and build it in the ten small steps listed below. The violin is the better-measured instrument, so use it to check methods. The koto is not simpler everywhere: it has 13 moving bridges, its body is a thick box and not a thin plate, and we found no published bridge response or body damping for it.

**How to read the evidence labels.** Statements with a link are published findings. **[R]** marks an inference or calculation by the researchers who compiled the notes. **[C]** marks a small check I ran while writing this report. Neither has been peer reviewed. The scripts for the two new **[C]** checks are in `prototypes/report_checks/` in the project folder.

## The bridge turns string motion into body motion, and the body answers back

A plucked or bowed string radiates almost no sound itself. It shakes the bridge, the bridge shakes the wood, and the wood and the enclosed air move the surrounding air. Four terms are needed for the rest of this report:

- **Mode:** a pattern in which the body vibrates at one frequency. Any vibration of the body is a sum of modes.
- **Q:** how long a mode rings. High Q means a long ring and a narrow peak.
- **Wave impedance (Z0):** how hard it is to shake a string, the square root of tension × mass per metre.
- **Bridge admittance (Y):** how easily the bridge moves, velocity divided by force. It varies with frequency and peaks at the modes.

The product Z0 × Y decides almost everything about the coupling. A wave arriving at the bridge reflects with a factor of about −1 + 2·Z0·Y ([Woodhouse, euphonics 9.4.1](https://euphonics.org/9-4-1-including-a-body-resonance-in-a-reflection-function/)). Where Y is large, the string loses energy to the body quickly, so that partial is loud and short.

| | Koto | Violin |
|---|---|---|
| String | 13 strings, about [147 N each, 1.05–1.38 g/m](https://www.jstage.jst.go.jp/article/jte/57/3/57_3_69/_article/-char/ja); the tension is calculated from pitch, not measured directly | 4 strings, [41–78 N, 0.41–2.46 g/m](https://arxiv.org/pdf/2609.14990) |
| Z0 | 0.39 (polyester) to 0.45 kg/s (silk) **[R]** | 0.18–0.32 kg/s (same source) |
| Excitation | Plectrum, about [5.9 N](https://www.jstage.jst.go.jp/article/silk/20/0/20_47/_article/-char/ja), then free decay | Bow: friction that depends on string speed at every instant |
| Bridge | One loose bridge (*ji*) per string, [about 6 cm high, 5 cm across the feet](https://pub.dega-akustik.de/ISMA2019/data/articles/000063.pdf). Mass and resonance unpublished | One bridge, [2.4 g; rocking resonance near 2.9 kHz](https://euphonics.org/7-5-tonal-adjustment-in-the-violin/) |
| Body | Paulownia box, [1.82 m, 6.6 kg](https://www.jstage.jst.go.jp/article/ast/47/5/47_e26.32/_article); shell [2.9–3.8 cm at the crown](https://www.comsol.com/paper/download/159347/coaldrake_poster.pdf) | Spruce top and maple back, [about 2.9 and 4.0 mm](https://euphonics.org/wp-content/uploads/2022/03/BridgeHill.pdf) in a standard model |
| Lowest important modes | Air mode 85 Hz, whole-body mode 100 Hz ([Coaldrake](https://www.pub.dega-akustik.de/ICA2019/data/articles/001444.pdf)) | Air mode A0 [264–269 Hz, B1− 394–420, B1+ 505–521](https://www.mdpi.com/2624-599X/7/2/27) in one set of six |
| Body Q | Unpublished | [25–50](https://acousticstoday.org/issues/2016AT/2016Summer/files/basic-html/page28.html) for the low modes |

**Koto.** Each ji divides its string in two. The player plucks one side; the other side rings quietly and also carries the left-hand technique. Pressing it raises tension and therefore pitch ([Ando 1993](https://www.jstage.jst.go.jp/article/ast1980/14/6/14_6_377/_pdf)). Sideways string motion at the top of a 6 cm bridge rocks it, pushing one foot down and pulling the other up with about 1.2 times the string force **[R]**. So both sideways and up-down motion drive the body, through different patterns. This probably explains part of the koto's two-stage decay: the fundamental [drops fast for about 50 ms, then falls at 12–15 dB per second](https://www.jstage.jst.go.jp/article/silk/22/0/22_71/_article/-char/ja/). No source separates this cause from energy exchanged between strings.

**Violin.** The same rocking action works on a much lighter structure. The bridge's own rocking resonance, combined with the flexible wood under its feet, produces a broad peak in response near 2–3 kHz called the *bridge hill*. Who owns the hill is disputed. Woodhouse first called the bridge "the central defining element" and later gave the larger role to the top-plate area between the f-holes ([2005](https://euphonics.org/wp-content/uploads/2022/03/BridgeHill.pdf), [2014](https://www.repository.cam.ac.uk/handle/1810/245817)). Jansson measured nearly the same hill with [a normal and a much stiffer bridge](https://www.speech.kth.se/music/acviguit4/part7.pdf). The page you found gives the best sense of scale: changing the bridge's rocking frequency by 30% in simulation moved parts of the spectrum by [up to about 5 dB on one violin and 2 dB on another](https://euphonics.org/7-5-tonal-adjustment-in-the-violin/). The model's own misfit was 3.4 dB, so it is safer for comparing two bridges than for predicting one **[R]**.

**Air and radiation.** Below roughly 1 kHz, a violin's sound comes mainly from modes that change the enclosed volume, including flow through the f-holes ([Woodhouse 2014](https://www.repository.cam.ac.uk/handle/1810/245817)). The koto radiates [roughly like a line source, strongly from underneath between its two soundholes](https://geidai.repo.nii.ac.jp/record/2000657/files/KJ00004419011.pdf). Even the floor matters: on tatami a koto adds [29 and 50 Hz components](https://www.jstage.jst.go.jp/article/ast/47/5/47_e26.32/_article) that come from the mat and floor.

### Where the koto is and is not simpler

It is simpler in excitation (no bow friction), in control (few continuous gestures), and in its main design variable. One koto maker says the sound is set mainly by shell thickness, with [heavy wood cut thinner and light wood left thicker](https://www.cpra.jp/sanzui/sanzui06_08.pdf). He gives no numbers.

It is harder in four ways. Thirteen bridges mean 26 feet and 26 string segments, all coupled. The grain direction is critical: in a CT-based model the first frequency came out at [100, 35 or 24 Hz](https://www.pub.dega-akustik.de/ICA2019/data/articles/001444.pdf) depending on which axis the grain followed. The published constants disagree. And thin-plate intuition fails, as the next check shows.

**[C] The koto is a box, so thickness does not act as it does on a plate.** In a flat plate, frequency rises in proportion to thickness. I computed the first bending frequency of an idealised closed koto cross-section with a fixed outer shape (25 × 8.5 cm, 260 kg/m³, stiffness 7.3 GPa, loaded to 6.6 kg). Doubling the crown from 20 to 40 mm *lowered* it from 135 to 121 Hz, because the added wood sits near the middle of the section and adds more mass than stiffness. Changing lengthwise stiffness across the published range (4.5 to 8.4 GPa) moved it from 99 to 136 Hz. A lone flat board 32 mm thick gave 53 Hz. The calculation ignores shear, braces, holes and air, so use the trends and not the values. The lesson for the demo is that **a flat-plate body would teach the wrong lesson about koto thickness** in the lowest modes. Thickness should matter more for modes that bend the shell across its width, and for the admittance under each bridge.

## Two-way modal synthesis is the method to use

There are three broad ways to add a body to a string model.

| Method | What it does | What it misses | Use here |
|---|---|---|---|
| **One-way body filter** (convolution, resonant filter) | Computes the string with rigid ends, then colours the output | Body's effect on decay and pitch, strings ringing in sympathy, wolf notes, moving bridges | Baseline for comparison only |
| **Two-way modal body** | Represents the body as a set of modes that receive string force and return bridge motion | Internal detail of the bridge, unless it is added to the modes | **Recommended** |
| **Full grid or finite elements in time** | Simulates every piece of wood and air | Nothing in principle, but far too slow | Offline, to compute the modes |

**What one-way filters miss is measurable in simulation.** In a cello model, the longest-ringing partial of the C string had a Q of about [600 with the body attached and 1200 with rigid ends](https://www.repository.cam.ac.uk/handle/1810/261228). With rigid ends at both bridge and nut, the minimum bow force for a steady note fell [below the smallest force simulated](https://dael.euracoustics.org/landing_pages/aaua/52262.html), so the model became unrealistically easy to play. Wolf notes, where a strong body mode fights the string, need the feedback path to exist at all. One-way filters also have a practical fault for a koto: bending the pitch [shifts the body resonances with it](https://biblio.ugent.be/publication/382466/file/6797870.pdf) when the two are merged into one filter. No listening test comparing one-way and two-way coupling was found, so its audible importance for the koto is an expectation, not a result.

Two-way coupling matters even more for your goal. If the cut and thickness only change an output filter, the demo can never show that a more mobile body makes a note louder *and* shorter.

**The mathematics is settled.** The body at the bridge is written as a sum of resonators, each multiplied by a matrix that cannot create energy ([Maestre, Spa & Smith 2014](https://speech.di.uoa.gr/ICMC-SMC-2014/images/VOL_2/1305.pdf)). This property, called *passivity*, guarantees that the sound dies away and never blows up. Their full cello model with one bowed string ran at 9–18% of real time with 6–10 bow contact points, on an old laptop processor. Its bridge data came from measurement, not from a simulated body. A modal string joined to a modal plate at an interior point, which gives both koto string segments for free, has run live at [48 kHz with about 2,000 modes](https://nime.org/proceedings/2017/nime2017_paper0075.pdf). The closest current template is a [harpsichord model](https://arxiv.org/abs/2612.14918) in which strings cross the bridge at an interior point and share a passive 122-mode bridge.

**Full simulation shows both the promise and the cost.** MIT's 2026 virtual violin couples strings, bridge, body and air up to 4 kHz. Its main low modes fall [within 5% of measurements on the Titian Stradivarius](https://www.nature.com/articles/s44384-026-00049-6). It needs 8–10 hours on four workstations and produces plucked notes only. Its plucks matched a replica's harmonics to about 5–7 dB, after onset and amplitude were tuned. Coaldrake's CT-based koto model with surrounding air reached [34 million unknowns](https://www.pub.dega-akustik.de/ICA2019/data/articles/001444.pdf). It gave 99 Hz against a measured 100 Hz, but the grain axis was chosen from three options using the measured modes, so that agreement is not an independent prediction. The same paper says simple box and lofted models "remain useful tools for rapid analysis", which supports a demo built on one.

**What already exists.** Browser demos already join wood choice, plate thickness, body modes and plucked strings for guitar-like instruments: [Luither](https://github.com/eggparsly-debug/luither) and [Acoustic](https://github.com/samuelling/Acoustic). In a brief search we found none that starts from scanned or spatially varying wood, lets the user choose where to cut, or models a koto body. Hobby and commercial koto string models also exist, including an [MIT-licensed browser one](https://github.com/Toritan123/free-physical-modeling-synth) with four fixed body modes that do not match the measured 85 and 100 Hz. We found no peer-reviewed koto synthesizer, and none whose body comes from koto measurements or wood properties.

## From scan to cut, the weak links are stiffness and "best"

| Step | Status | Evidence |
|---|---|---|
| 1. Scan density in 3D | **Proven** | A 3.6 m spruce board was scanned at [0.3 mm voxels](https://proceedings.com/content/069/069179-0057open.pdf). Medical CT repeated to [1.8% on median density](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0002554), but blurs rings [narrower than about 1.25 mm](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0046629) |
| 2. Find rings, knots and the log centre | **Proven** for sawing | CT is [used in some sawmills](https://proceedings.com/content/069/069179-0057open.pdf) to position logs. In one simulation study the value gain was [about 2%, not distinguishable from chance, and sensitive to positioning error](https://bioresources.cnr.ncsu.edu/wp-content/uploads/2016/06/BioRes_09_1_816_Fredriksson_JB_Rotating_Pinus_sylvestris_Sawlogs_4715.pdf); others simulated more |
| 3. Find fibre direction | **Plausible** | CT matched surface laser scans only ["qualitatively"](https://proceedings.com/content/069/069179-0057open.pdf), on one board. No error in degrees was found |
| 4. Turn density into stiffness | **Plausible on average, unsolved locally** | See below |
| 5. Get damping from a scan | **Unsolved** | Damping follows [the angle of fibrils inside cell walls](https://repository.kulib.kyoto-u.ac.jp/server/api/core/bitstreams/e16d13c8-e6ef-4705-9625-08c8b4c8aed0/content), which ordinary CT does not see **[R]** |
| 6. Predict modes of a bare part | **Proven** once its stiffness is known | Violin tops: [1.4–3.3% mean error from density laws, 0.3–1.0% after fitting](https://dael.euracoustics.org/confs/fa2023/data/articles/000752.pdf) to the same modes |
| 7. Choose geometry to offset the wood | **Proven once**, on a guitar top | Error cut to [1.55% mean, 4.99% maximum](https://pmc.ncbi.nlm.nih.gov/articles/PMC10406898/) by trimming braces, not thickness |
| 8. Choose *where* to cut for sound | **Unsolved** | Sawmill software optimises knots and value. Nothing found optimises sound |
| 9. Predict the assembled instrument's sound | **Plausible** | Low modes within about 5% for one violin; no blind prediction of a built instrument was found |
| 10. Define "best" | **Unsolved** | No validated measure that predicts preference |
| 11. The whole chain | **Not found** | The closest case is step 7, which had no scan, no cut choice, no finished guitar and no listening test |

**Why density is not enough.** In a large sample of Sitka spruce, density explained [61% of the variation in lengthwise stiffness](https://tu-dresden.de/ing/elektrotechnik/ias/aha/ressourcen/dateien/professur/publikationen/Merchel2019jasa-Guitar_Quality.pdf?lang=en). That figure applies to that species and that direction only. Two guitar tops with nearly equal density (403 and 407 kg/m³) had stiffnesses of [11.6 and 9.31 GPa](https://pmc.ncbi.nlm.nih.gov/articles/PMC10406898/). Six violin-top wedges from the same height of the same tree varied by 10–14% in stiffness but only 3% in density. We calculated those percentages from [the paper's tables](https://dael.euracoustics.org/confs/fa2023/data/articles/000752.pdf), and its stiffness values were themselves fitted to vibration tests. A scan-only prediction for spruce therefore leaves about 8% uncertainty in stiffness, or 4% in frequency **[R]**.

**What the map still adds.** Average properties are enough for low modes: uniform constants matched six violin-top modes to 0.3–1.0%. The scan's likely value is in comparing positions within one log: ring angle, grain running out of the surface, density gradients and hidden defects **[R, untested]**. Ring angle has a real effect. One source reports that [10° of tilt costs 40–50% of cross-grain stiffness](https://tu-dresden.de/ing/elektrotechnik/ias/aha/ressourcen/dateien/professur/publikationen/Merchel2019jasa-Guitar_Quality.pdf?lang=en) in spruce. No study comparing uniform with mapped wood was found for any instrument. Your demo could run that comparison in simulation.

**How much thickness can fix.** Sources disagree. Simulations of violin tops found thickness alone [far from optimal](https://arxiv.org/pdf/2102.07133) for offsetting wood differences, with outline much stronger. Another study ranks [top thickness as the largest single influence](https://www.nature.com/articles/s41598-024-79497-7) on the modes of a complete violin. They differ in object, ranges and measure. For the koto there is only the maker's rule.

**Why "best" must become "closest to a target".** Wood choice can change preference: with nine guitars of one fixed design, listeners [preferred the lighter, less stiff tops](https://tu-dresden.de/ing/elektrotechnik/ias/aha/ressourcen/dateien/professur/publikationen/Merchel2019jasa-Guitar_Quality.pdf?lang=en), which is the opposite of the usual rule. In another study, [back and side wood had only a marginal effect](https://eprints.lancs.ac.uk/id/eprint/129434). Seven violins with plates 0.6 mm thinner to 0.6 mm thicker showed [no statistically significant difference](https://mdpi.com/2076-3417/12/17/8620). None of this yields a formula for quality. Distance from a chosen reference can be defined, computed and checked.

## Real wood data exists, but the best scan is spruce

**No public scan of paulownia wood was found.** The one known scan is Coaldrake's CT of a finished koto (2,300 images), and no public copy was located. Nothing below has been downloaded.

| Data | Species and size | What it gives | Licence | Limits |
|---|---|---|---|---|
| [**Multimodal Reclaimed Timber**](https://zenodo.org/records/17682667) (closest match) | 56 Norway spruce beams; 11.6 GB | CT density at 0.5 mm, CT-derived stiffness (one lengthwise, two shear), grain direction vectors, vibration and bending tests | CC BY 4.0 | Spruce building timber, not koto wood |
| [CWI wooden block](https://zenodo.org/records/8041816) | 6 × 5 × 3 cm, species not stated; 285 MB | Density image at 0.13 mm | CC BY 4.0 | Tiny, no stiffness; good for testing code |
| [CEITEC/NoRes beams](https://zenodo.org/records/17733337) ([part 2](https://zenodo.org/records/17775565)) | 24 spruce pieces, 10 × 10 × 50 cm; 69 GB | Volumes at 0.145 mm | CC BY 4.0 | Chosen for resin pockets; no density calibration stated |
| [2,200 guitar soundboards](https://zenodo.org/records/24704488) | Spruce; numbers alone 1.8 MB | Density, stiffness along and across the grain, grain grading | Record says CC BY 4.0; README says not yet assigned | Board averages, not maps |
| [Young paulownia](https://pmc.ncbi.nlm.nih.gov/articles/PMC10096481/) | 2 trees, about 3 years old, 268 thin slices | Density 211 ± 27 kg/m³, stiffness 2.40 ± 0.68 GPa, correlation 0.75 | CC BY; raw data on request | Very young wood, about a third as stiff as instrument grade |
| [Paulownia guqin boards](https://doi.org/10.57760/sciencedb.j00001.01868) | 16 soundboards; about 384 MB | Photos and 12-channel sound recordings | CC BY 4.0 | No density, stiffness or scan mentioned |

Two cautions apply to the timber set. I opened its [README](https://zenodo.org/records/17682667/files/README.md) again **[C]**. It does not state beam dimensions (they are columns in `result_summary.csv`), and the grain vectors are in the finite-element files, not beside the stiffness maps. Also, three stiffness values are fewer than the nine a full wood model needs, so the rest must be assumed.

**How to use it.** Make the main mode a *synthetic paulownia log*: instrument-grade averages of [260 kg/m³, 7.3 GPa along the grain and material Q 170](https://www.jstage.jst.go.jp/article/ast/29/1/29_1_41/_article), with the spread and density–stiffness link taken from the young-paulownia study **[R]**. Those averages are one table row from a secondary reference, not a broad survey. Then offer a "real scan" mode that uses a cropped timber volume and is labelled *spruce* on screen. If no beam is as wide as a koto (25 cm), enlarge or tile the pattern and say so.

## The demo: cut a koto from a virtual log and hear it

Everything in this section is a design proposal **[R/C]** unless a source is linked. The full combination has not been built or tested.

### What the user sees and controls

The screen has three panels. The **log** shows rings, density and grain, with a koto-shaped outline the user drags, rotates and moves towards or away from the centre. The **instrument** shows the cut shell coloured by stiffness, thickness sliders (crown 20–40 mm, side-to-side and head-to-tail taper), 13 draggable bridges and the animated mode shapes. The **sound** panel has 13 strings to pluck, the bridge response curve against the target, and an A/B button.

A **score** reads, for example: "Mode 2 is 40 cents low. Probably not audible." (A cent is 1/100 of a semitone.) Assumed values sit in a separate drawer marked "unknown for real kotos", so that moving them is visibly a guess. A "one-way" switch turns off the body's feedback to the strings, so the user can hear what coupling does.

### The model

**1. Wood.** At each point of the log store density ρ, ring direction and fibre direction. Set lengthwise stiffness from density using a trend plus random scatter, because density explains only part of it. Rotate the stiffness from the log's axes into the koto's axes at each point. For a flat-sawn (*itame*) shell, the direction through the thickness at the crown points [towards the bark](https://amis.mircat.org/jamis/1997_056.pdf), and the angle changes towards the sides.

**2. Body modes.** Write the shell's motion as a weighted sum of N smooth polynomial shapes ψ. Integrate over the surface to get a stiffness matrix K and a mass matrix M, then solve

```
K c = ω² M c        ω = 2π × mode frequency,  c = weights,  φ_k = Σ c_i ψ_i = mode shape k
```

This is the Rayleigh–Ritz method. Add each bridge's mass to M at its feet. For a koto, do not use the bare plate. Use an *equivalent* plate instead:

```
lengthwise stiffness per width  D_x = E_L × I(x) / W      I = second moment of the whole box section, W = width
crosswise stiffness per width   D_y = E_T × h³ / 12       h = local shell thickness
mass per area                   μ   = ρ × A(x) / W        A = wood area of the section
```

Add shear flexibility as soon as possible. The published koto bending series is [far from that of a thin beam](https://www.comsol.com/paper/download/159347/coaldrake_poster.pdf) **[R]**. Then apply one fixed correction factor so that the default koto's first body mode lands at 100 Hz, and show that factor on screen. It is a calibration, not a prediction. Represent the air at first as one extra resonator at 85 Hz driven by the shell's net volume change.

**3. Bridge.** Below about 1 kHz, treat the ji as rigid **[R, assumed]**. With feet at points f1 and f2, spacing d and height h_b, mode k is felt at the string notch as

```
up-down:   b_V,k = [φ_k(f1) + φ_k(f2)] / 2
sideways:  b_H,k = (h_b / d) × [φ_k(f1) − φ_k(f2)]
```

Thirteen bridges with two directions each give 26 connection points, or *ports*. The admittance between ports a and b is

```
Y_ab(ω) = Σ_k  b_a,k b_b,k × iω / [ m_k (ω_k² − ω² + i ω ω_k / Q_k) ]
```

Moving a ji only changes where φ is sampled, apart from the small shift of its own mass.

**4. Strings.** Use a delay line (a digital waveguide) for each string segment and direction. Round-trip gain for partial n is `exp(−π n / Q_n)`, where Q_n covers losses in air and string material only. Body loss then appears by itself through the coupling. Oshide raises pitch through tension: a semitone needs [12% more tension](https://www.jstage.jst.go.jp/article/ast1980/14/6/14_6_377/_pdf) (the source describes the mechanism; the percentage is **[R]**).

**5. The junction, solved once per sample.** Collect the waves arriving at each port from the plucked side (v1⁺) and the far side (v2⁺):

```
inc  = v1⁺ + v2⁺
v_b  = inc + (I + Y0·D)⁻¹ (v_h − inc)      D = diag(2·Z0);  v_h = body velocity from past samples
v1⁻  = v_b − v1⁺ ,  v2⁻ = v_b − v2⁺        waves sent back into the two segments
F    = D (inc − v_b)                       force that drives the body modes
```

Each mode is a two-pole filter, with pole radius and gain

```
r_k = exp(−ω_k / (2 Q_k fs))               fs = sample rate
g_k = Q_k (1 − r_k²) / (2 ω_k m_k)
H_k(z) = g_k (1 − z⁻²) / (1 − 2 r_k cos(ω_k/fs) z⁻¹ + r_k² z⁻²)
```

Y0 is the immediate part of the response, `Σ_k g_k b_a,k b_b,k`. The 26 × 26 inverse is computed only when the body or a bridge changes.

**6. Radiation.** Give each mode one complex gain per ear, from integrating its shape over the top with the delay to the listener (the Rayleigh integral). At low frequency use net volume change instead. A violin model blends these [between 500 Hz and 1 kHz](https://euphonics.org/7-6-1-the-cigar-box-violin-model/), and the koto can borrow that rule. Do not play raw bridge velocity: Woodhouse notes that it [sounds dull](https://euphonics.org/5-3-synthesising-plucked-strings/).

**[C] I tested the junction** with 13 strings, two directions, both segments and made-up body modes. Stored string energy never rose in a four-second run, and a 392 Hz string came out at 393 Hz, which is within the rounding of its delay length. Cost was the surprise:

| Coupled body modes | Share of real time, plain JavaScript in Node |
|---|---|
| 40 | 15% |
| 120 | 29% |
| 200 | 46% |
| 400 | 90% |

The machine was heavily loaded and this did not run inside a browser. Even so, it corrects the notes' estimate of about 2,000 modes, which came from simple uncoupled filters. **Plan for roughly 40–120 two-way modes.** Add higher modes as output-only filters, plus a constant resistance at the bridge so that high partials still lose energy. Compiling to WebAssembly may raise the limit, but that is untested.

### How modes update live

On each slider move, a background worker rebuilds K and M, solves for the modes and sends new coefficients to the audio thread. The existing test code in `prototypes/bench/` covers the two halves:

- `ritz.mjs` solves a free wooden plate with varying thickness, density and stiffness. I re-ran it **[C]**: 120 shapes took about 20 ms, with at most 1.7% error over the first 40 modes. With 192 shapes it took about 75 ms and the error fell to 0.2%. It models an 8 mm flat board with placeholder cross-grain values, not a koto.
- `b.mjs` times uncoupled resonators (about 17% of one core for 1,000 modes).

Use the small solve while dragging and the large one on release. Match old and new modes by shape, not by number, because their order can swap. The simplest safe behaviour is to fade the output briefly, swap the body, and pluck again automatically.

### How "best" is defined

The user picks a target: the default koto, published koto modes, or their own saved design. With modes matched by shape,

```
J = Σ_k w_k (Δcents_k / 70)²  +  λ Σ_bands (Δlevel / 3 dB)²       lower is better
```

The scales come from violin tests. The best five listeners heard shifts of about [4% (68 cents) in a single mode](https://euphonics.org/6-5-making-a-difference/) and 1% when a whole band moved together, with level thresholds of 2–4 dB. Trained listeners typically needed [about 6%](https://www.repository.cam.ac.uk/handle/1810/245817) for a single low mode. No thresholds exist for koto.

Search over cut position, angle and the thickness parameters. Then repeat the ranking many times with stiffness and Q drawn from their uncertainty ranges. Report a result such as "this cut wins in 62% of plausible woods" (an invented example), not a single winner. If the top cuts are within the noise, say so. That may well be the demo's most honest result.

### Parameter table

**Published for koto or paulownia**

| Parameter | Value | Source |
|---|---|---|
| Outline | 181.8 cm long, 23–25.4 cm wide; crown 2.9–3.8 cm | [Ando's drawing](https://www.comsol.com/paper/download/159347/coaldrake_poster.pdf) |
| Width and height every 30 cm | Table for historical koto | [Nogawa 2011](https://rekihaku.repo.nii.ac.jp/record/1942/files/kenkyuhokoku_166_04.pdf) |
| Back thickness | 0.7–1.2 cm | same |
| Sides | about 1.5 cm, read from a [CT figure](https://www.pub.dega-akustik.de/ICA2019/data/articles/001444.pdf) **[R]** | Coaldrake |
| Density, stiffness, material Q | 260 kg/m³, 7.3 GPa, 170 | [Yoshikawa 2008](https://www.jstage.jst.go.jp/article/ast/29/1/29_1_41/_article) |
| String mass, tension | 1.05 g/m (polyester), 147 N | [Chinen 2011](https://www.jstage.jst.go.jp/article/jte/57/3/57_3_69/_article/-char/ja) |
| Plucked length | 0.16–1.3 m; 7th string [0.475 m](https://geidai.repo.nii.ac.jp/record/2000657/files/KJ00004419011.pdf) | same, and Shirasuna & Nakamura |
| Target modes | 85 Hz (air), 100 Hz (body) | [Coaldrake 2019](https://www.pub.dega-akustik.de/ICA2019/data/articles/001444.pdf) |

**Borrowed from elsewhere**

| Parameter | Value | From |
|---|---|---|
| Cross-grain stiffness and shear | Ratios from a matrix its author marked ["provisional"](https://www.comsol.com/paper/download/159347/coaldrake_poster.pdf): 0.44 and 0.19 GPa across; shear 0.82, 0.65, 0.07 GPa **[R, inverted from it]** | Paulownia, origin of numbers not stated |
| Spread and density–stiffness correlation | SD 13% in density, 28% in stiffness; r = 0.75 | [Very young paulownia](https://pmc.ncbi.nlm.nih.gov/articles/PMC10096481/) |
| Body Q | 33–100 in a [piano soundboard](https://arxiv.org/pdf/1212.3068); about 9–56 in a [concert harp](https://www.lam.jussieu.fr/Membres/LeCarrou/Articles/A2_LeCarrou_IdentificationA0T1modes.pdf) **[R, converted]** | Other instruments |
| String air loss | [Formula](https://euphonics.org/5-4-5-energy-loss-in-a-string-air-damping/) | Any string |
| Audibility thresholds | 4–6% for one mode, 2–4 dB | Violin |

**Assumed, shown as sliders [R]**

| Parameter | Default | Range |
|---|---|---|
| Ji mass | 10 g | 5–15 g |
| Ji own resonance | none below 1 kHz | 1–4 kHz if added |
| Body Q | 15 below 100 Hz, 30 to 500 Hz, 40 above | 10–25, 20–50, 30–80 |
| Air mode Q | 20 | 10–30 |
| String material loss (tan δ), stiffness | 0.02, 10 GPa | 0.01–0.04, 5–15 GPa |
| Pluck distance from the fixed bridge | 3 cm | 1–15 cm |
| Total string length between fixed bridges | 1.65 m (my placeholder) | 1.5–1.75 m |

To tune the losses, use the one koto decay dataset: [3rd partial 20–30 dB/s, 8th–9th 90–120 dB/s](https://www.jstage.jst.go.jp/article/silk/22/0/22_71/_article/-char/ja/). Those numbers were read by eye from figures, for silk strings and an unstated pitch.

### What runs where

| In the browser | Precomputed in Python |
|---|---|
| Strings, junction, body modes (one audio thread) | Synthetic log; cropped and shrunk spruce volumes |
| Plate or box mode solve (background worker) | Finite-element check of the box model; reduced 3D model |
| Log view, mode animation, score | Radiation gains for the reference design |
| Small cut search with the fast model | Large searches and uncertainty runs |

The Python side uses the conda environment in `environment.yml`. It is named `sound-synthesis` and already exists on this Mac. It includes a finite-element package (scikit-fem), a mesher (Gmsh), image tools and WAV output.

### Build order: each step makes a sound

1. **One string.** One plucked polyester string with rigid ends and air and material losses. *Plays:* a thin, dry pluck. Check pitch and decay.
2. **Thirteen strings on fixed modes.** Add both segments, the junction, and modes at 85, 100, 132, 181, 211, 365, 405 and 451 Hz with assumed masses and Q. The upper ones are [Ando's](https://www.comsol.com/paper/download/159347/coaldrake_poster.pdf). *Plays:* a tunable koto-like instrument, with the one-way/two-way switch. Check that energy never grows.
3. **Moving bridges and left hand.** Drag a ji and press behind it. *Plays:* tunings and pitch bends.
4. **Live wood, as a flat board.** Connect `ritz.mjs`, with sliders for thickness, density and stiffness. Label it "board, not koto". *Plays:* a wooden board you can thin by ear.
5. **Koto box.** Swap in the box-section stiffness, shear, the 85 Hz air resonator and the 100 Hz calibration. *Plays:* the first real thickness comparison. Check it against a finite-element box in Python.
6. **Virtual log.** Add the synthetic paulownia log and draggable cut. *Plays:* two cuts from one log, A/B.
7. **Target and score.** Add the score, search and uncertainty runs. *Plays:* the "best" cut beside the runner-up.
8. **Real scan.** Load a cropped spruce volume. Compare the full map with its own average, because nobody appears to have published that comparison. *Plays:* mapped versus uniform wood.
9. **Better body.** Replace the box approximation with a reduced 3D finite-element model. A guitar-top study cut each evaluation from [78 s to 0.04 s](https://pmc.ncbi.nlm.nih.gov/articles/PMC10406898/) this way. *Plays:* the same interface with better modes.
10. **Violin.** Keep the junction and swap the body. Use open [violin admittance data](https://zenodo.org/records/18696786) (CC BY 4.0, 654 MB) as a reference. Start plucked, then add a bow. Solve bow friction together with the string at every sample: one study found that [lagging it by one sample](https://arxiv.org/pdf/2609.14990) stops the bow ever gripping.

If time runs short, stop after step 7. That is the complete toy version of your idea.

## What the demo may claim, and what remains open

**It can claim** trends and comparisons within its own model: how a thicker shell shifts modes, how a mobile spot shortens a note, how much two cuts from one virtual log differ, and whether that difference exceeds known hearing thresholds.

**It cannot claim** to reproduce a real koto, predict a real plank, rank real instruments or identify the best one. Body damping and bridge response are guesses. Paulownia stiffness across the grain is provisional. Any spruce scan is the wrong species. Better agreement after calibrating to 100 Hz is not validation.

Synthetic sound is also a shaky judge of quality. In one violin study, ratings of hybrid-synthesised sounds [did not agree with live and recorded playing](https://www.mdpi.com/2624-599X/7/2/27).

### Where sources disagree

| Topic | Conflict | Choice for the demo |
|---|---|---|
| Paulownia lengthwise stiffness | [4.5](https://www.jstage.jst.go.jp/article/jsms/54/4/54_4_361/_article/-char/ja) **[R]**, [7.3](https://www.jstage.jst.go.jp/article/ast/29/1/29_1_41/_article) and [8.4](https://www.comsol.com/paper/download/159347/coaldrake_poster.pdf) GPa **[R]**. That is up to 37% in frequency **[C]** | 7.3, with a slider |
| Lowest koto modes | Ando shows [52 and 80 Hz](https://www.comsol.com/paper/download/159347/coaldrake_poster.pdf) bending modes; Coaldrake's first body mode is 100 Hz. Supports and specimens differ | Coaldrake's values |
| The 85 Hz mode | Called both a "(0,0) mode" and an air resonance in [one paper](https://www.pub.dega-akustik.de/ICA2019/data/articles/001444.pdf) | Air |
| Ji height | [About 6 cm](https://pub.dega-akustik.de/ISMA2019/data/articles/000063.pdf), [3–4 cm](https://www.jstage.jst.go.jp/article/ast1980/14/6/14_6_377/_article/-char/en), and [mostly 4.6–5.2 cm](https://rekihaku.repo.nii.ac.jp/record/1942/files/kenkyuhokoku_166_04.pdf) on historical sets | 5–6 cm, adjustable |
| String tension | 147 N, or [216 N](https://www.jstage.jst.go.jp/article/silk/20/0/20_47/_article/-char/ja) on a test rig | 147 N, which matches the measured 7th-string length **[R]** |
| Violin bridge effective mass | 0.5 to 1.2 g across assumptions and fits by [one author](https://euphonics.org/7-5-3-complications-in-the-bridge-model/) **[R]** | Slider |
| Wood versus geometry in violins | [Geometry about half, wood 39%](https://www.nature.com/articles/s41598-024-79497-7), versus [wood more than thickness](https://arxiv.org/abs/2102.04254) for a free top | Let the demo show both |

### What could not be read or verified

- **Two key koto sources.** Coaldrake's 2020 paper ([doi](https://doi.org/10.1121/10.0002427)) is paywalled; its supplement reportedly lists the first 14 modes. Sanadzadeh's 2019 [Adelaide thesis](https://digital.library.adelaide.edu.au/dspace/handle/2440/124192) refused automated access and may include model data. Opening that thesis in a normal browser is the most useful thing you could do for this project.
- **Ando's original work** was seen only through figures reproduced by others.
- **The finished-violin thesis** by [Meza Pérez (2025)](https://theses.hal.science/tel-05802491v1/file/158527_MEZA_PEREZ_2025_archivage.pdf) was blocked. It is the likeliest place for a prediction of complete instruments.
- **The original hearing-threshold paper** (Fritz et al. 2007) was not read; both accounts used are by a co-author.
- **Some papers were read through a tool that returns extracts**, including the MIT violin and guitar-top studies. Check the originals before quoting them formally.
- **"Not found" means not found in our searches**, mostly in English and Japanese. Closed Japanese meeting papers could hold koto measurements we missed.
- **The spruce logs dataset** ([TreeTrace](https://doi.org/10.57745/WKLTJI)) was offline, so its scans and licence are unchecked.

## Conclusion

The sound engine is not the risky part of this idea. The risk is that the demo looks more certain than the physics. For a koto, the published range of wood stiffness moves the lowest body mode more than doubling the shell thickness does, at least in a simple box calculation. So showing the uncertainty is part of the product: a demo that says "these two cuts cannot be told apart" teaches more than one that always crowns a winner.

It could also do something we did not find published: play the same instrument with mapped wood and with its average, and show whether the map matters. If the difference stays below hearing thresholds even in an ideal simulation, then scanning to choose a cut has little to offer beyond finding defects. If it does not, you will know which property of the wood is worth scanning for.
