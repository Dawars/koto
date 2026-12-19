# Claim checks

STATUS: COMPLETE (2026-12-18)
Claims done: 1-12
Claims left: none

Most important: claims 11 and 12 are NOT SUPPORTED as worded. Counterexamples exist.

Each verdict is based on the source itself, not on the notes. PDFs were read as extracted text.

## 1. Coaldrake koto resonances and CT model: CONFIRMED WITH CORRECTION
Source: [Coaldrake ICA 2019](https://www.pub.dega-akustik.de/ICA2019/data/articles/001444.pdf), full text.
- Measured 85 and 100 Hz: yes. Sec. 2.2.2, p. 7554: Chladni patterns put mode (0,1) at 100 Hz and (0,0) at 85 Hz, confirmed by acoustic camera.
- Model 99 Hz and 84 Hz: yes. Sec. 2.1, p. 7552: 99 Hz as (0,1), 84 Hz as an air cavity resonance.
- Grain axis: first eigenfrequency 100, 35 and 24 Hz for the x, y and z orientations (p. 7554). So 35 and 24 Hz are the two axes not adopted.
- 2300 DICOM images (p. 7549); 966,311 elements (pp. 7550-7551). **This count is the imported koto mesh only.** The full model with surrounding air has 8.9 million domain elements and 34 million degrees of freedom (reduced: 4.2 million elements).
- Box model: the paper says assuming it would be adequate was wrong for building the model (p. 7550). **But it also says box and lofted models "remain useful tools for rapid analysis".** Do not report the box model as useless; this matters for a toy demo.
- Is 99 Hz partly a fit? Yes, in a limited sense. The paper says there was no a priori reason to prefer an axis, and that x was adopted after the Chladni and acoustic-camera data arrived. It also says no arbitrarily adjusted constants were used. Fair wording: "the grain axis was selected from three options using the measured modes, so the 99/100 Hz agreement is not an independent prediction; the paper reports no continuous tuning of constants." "Partly a fit" is our reading, not the author's statement.

## 2. Koto string tension and linear density: CONFIRMED
Source: [Chinen et al. 2011](https://www.jstage.jst.go.jp/article/jte/57/3/57_3_69/_article/-char/ja), full text.
- Table 1: silk 1380 tex, multifilament polyester 1080 tex, monofilament polyester 1050 tex = 1.380, 1.080, 1.050 g/m. Table 2 (silk 0.1064 N/tex at 147 N) confirms these are whole-string values.
- Tension: the section on setting the tension says that the value on a real koto, calculated from string length, linear density and fundamental frequency, was "around 147 N". It is a calculated value, not a direct force measurement.

## 3. Paulownia 260 kg/m3, 7.3 GPa, Q 170: CONFIRMED
Source: [Yoshikawa et al. 2008](https://www.jstage.jst.go.jp/article/ast/29/1/29_1_41/_article), Table 2, p. 42 (Paulownia tomentosa; c 5300 m/s; resonance 569 Hz).
- Caution: one row of values taken from the paper's reference [8], not a new measurement or an average over many samples. "Instrument-grade" matches the paper's "traditional woods for string instruments with best quality". E is along the grain only.

## 4. Brauchler 2023 guitar top: CONFIRMED
Source: [Sci Rep 13:12766, PMC copy](https://pmc.ncbi.nlm.nih.gov/articles/PMC10406898/), read through the fetch tool.
- Longitudinal modulus 11.6 vs 9.31 GPa. The 20% is our calculation (19.7%), not a printed figure. Densities 403 and 407 kg/m3.
- Mean error 1.55% (27 cents), maximum 4.99% (88 cents, mode 6), over the first 13 modes. Measured on the physically modified top, not simulated.
- Scope: one pair of free guitar tops, not finished guitars.

## 5. Density and stiffness scatter: CONFIRMED WITH CORRECTION
- R2 0.61: [Merchel et al. 2019](https://tu-dresden.de/ing/elektrotechnik/ias/aha/ressourcen/dateien/professur/publikationen/Merchel2019jasa-Guitar_Quality.pdf?lang=en), text beside Fig. 1. It is the LENGTHWISE modulus of SITKA SPRUCE (about 800 bracewood and nearly 500 soundboard billets). Not a general wood law and not paulownia.
- Six wedges: [Meza Perez et al. 2023](https://dael.euracoustics.org/confs/fa2023/data/articles/000752.pdf), Tables 1 and 3; same tree and same height are stated in the conclusion.
- **Correction:** the paper prints no 10-14% or 3%. They are coefficients of variation calculated by us from its tables; say so. The stiffness values are themselves inferred by fitting a finite-element model to plate modes, so part of the scatter may be identification error.

## 6. Koto maker's thickness rule: CONFIRMED
Source: [CPRA Sanzui vol. 6, 2015, pp. 18-19](https://www.cpra.jp/sanzui/sanzui06_08.pdf), Kunii Kyukichi. Heavy wood resonates poorly so it is made thin; light wood is made thick.
- One maker's statement in a magazine interview, with no numbers. He calls gauge readings only a guide. Write "a koto maker's rule", not "the koto makers' rule".

## 7. MIT virtual violin: CONFIRMED WITH CORRECTION
Source: [npj Acoustics, 29 Apr 2026](https://www.nature.com/articles/s44384-026-00049-6), read through the fetch tool.
- Two-way air coupling, up to 4 kHz, plucked only (bowed notes explicitly not generated), 8-10 h on 4 Dell Precision 7960 workstations: confirmed.
- **Correction:** the model's signature-mode frequencies are **within 5%** of measurements on the Titian Stradivarius. The "3-5%" is the standard deviation between real violins in a larger ensemble, not the model's error.
- Wrong in violin_body_numerical_simulation.md: the "modes 3-5 % from ensemble" table entry, "within 3-5 % (signature modes)", "FE error of assembled models (3-5 %, MIT)", and the opening "to about 3-5 %" as far as it rests on MIT. Corrected text: "signature modes within 5% of the Titian measurements, and within one standard deviation (about 3-5%) of a wider set of violins".

## 8. Passive admittance matrix and cello cost: CONFIRMED WITH CORRECTION
Source: [Maestre, Spa & Smith 2014](https://speech.di.uoa.gr/ICMC-SMC-2014/images/VOL_2/1305.pdf), Eq. 11 and following text; Table 1.
- Formulation confirmed: a sum of second-order positive-real resonators, each multiplied by a 2x2 positive semidefinite matrix, fitted by semidefinite programming that enforces passivity.
- **Correction:** 9.2% and 18.4% of real time are the 6-node and 10-node rows only. The table runs from 4.3% (3 bow nodes) to 334% (60 nodes). State "9-18% of real time with 6-10 bow nodes, on an old laptop CPU (Intel P9400)". The test bowed one string (the C string) in the full cello model. The measurements behind the matrix are bridge admittance, not a simulated body.

## 9. Audible mode shifts: CONFIRMED WITH CORRECTION
Sources: [euphonics 6.5](https://euphonics.org/6-5-making-a-difference/) (read through the fetch tool); [Woodhouse 2014 review](https://www.repository.cam.ac.uk/handle/1810/245817), full text, section on listening tests, manuscript p. 42.
- Both figures are there: 2-4 dB and 1-4% for the best five listeners in each test, and about a semitone (6%) for musically trained listeners "typically".
- **Correction:** the ranges are not like for like. The high end (about 4%, 4 dB) is for a SINGLE mode; the low end (about 1%, 2 dB) is for a whole BAND of modes moved together. The 6% is for individual low modes. So the fair comparison is about 4% (best five) against about 6% (typical trained listener), not 1% against 6%.
- The 2-4 dB and 1-4% are a broad summary for violin, single notes; real music gave slightly higher thresholds (2014 review).
- The original paper (Fritz et al. 2007, JASA 122, 3640) was not read; a search found no open abstract with the numbers. Both accounts are by a co-author.

## 10. Rigid string ends and minimum bow force: CONFIRMED WITH CORRECTION
Source: Mansour, Woodhouse & Scavone 2016, Part 2, Acta Acustica united with Acustica 102, 1094-1107, doi 10.3813/AAA.919026, full text (via the [landing page](https://dael.euracoustics.org/landing_pages/aaua/52262.html); the page itself shows only the abstract).
- The paper says the minimum bow force "could not be evaluated" for rigid terminations because it is very small, well below the simulated grid; Fig. 4 marks it N/A. It also says the perturbation force that sets the minimum comes mainly from the flexible bridge.
- **Correct wording:** "with rigid ends, the minimum bow force fell below the smallest force simulated, so it was too small to measure". "Almost vanishes" is a fair paraphrase, but no value was computed.
- Scope: simulated open cello D string, with BOTH the bridge and the nut made rigid.

## 11. "No existing demo joins wood, thickness, body modes and plucked strings": NOT SUPPORTED
A brief search found direct counterexamples. Pages and source were read through the fetch tool; nothing was run.
- **[Luither](https://github.com/eggparsly-debug/luither)**: browser prototype (luither.html) and Windows plugin. Source has body materials with stiffness and density (spruce, rosewood and others), top and back thickness sliders (0.5-25 mm), bracing, plate modes computed from these, and plucked waveguide strings. Single stiffness value per wood and a simple formula, so no grain direction. No licence stated.
- **[Acoustic](https://github.com/samuelling/Acoustic)** ([live](https://linglab.org/acoustic/)): browser guitar with top and back wood menus (density, stiffness along and across the grain, damping), a Luthier/Factory build choice that sets how plate thickness is treated, body modes, and six plucked strings coupled to the body through the bridge. No thickness slider. No licence stated on the page.
- **[MAESSTRO](https://gitlab.com/benjamin.elie/maesstro)** ([Elie et al. 2022](https://perso.ensta.fr/~cotte/files/Elie_Cotte_Acta_Acustica2022.pdf), secs. 1-2): soundboard geometry, thickness and material entered in a browser interface, modes computed, MIDI to audio. Struck piano strings, and computed offline on a server, not live.
- **Correct wording:** "Browser demos already join wood choice, plate thickness, body modes and plucked strings for guitar-like instruments (Luither, Acoustic). In a brief search we found none that starts from scanned or spatially varying wood, lets the user choose where to cut, or models a koto body." The last sentence is a search result, not proof of absence.
- Wrong in software_data_implementation.md: "No existing project does this demo" (Cross-cutting takeaway) and "No browser demo joining wood, thickness, body modes and plucked strings was found in six searches" (section 9). Replace with the wording above and add the first two projects.

## 12. "No published koto waveguide, modal or finite-difference synthesizer": NOT SUPPORTED as worded
English and Japanese searches found no academic paper, but did find working koto synthesizers.
- **[Toritan123/free-physical-modeling-synth](https://github.com/Toritan123/free-physical-modeling-synth)**: browser AudioWorklet, MIT licence, README in Japanese lists 琴 among its plucked instruments. dsp/pluck.js is a two-polarisation digital waveguide with body resonance; dsp/specs.js has a `koto` entry with four fixed body modes (150, 290, 520, 900 Hz). Body coupling appears one-way. The README and code read give no measured koto data or validation; its modes do not match the measured 85 and 100 Hz.
- [Mutant Koto](https://www.kvraudio.com/product/mutant_koto_by_mutagene/details) (already in the notes) is a plucked-string model with two coupled strings and a rough body filter, so it also contradicts the broad wording. [VCV Pluck](https://vcvrack.com/Pluck) lists "Koto" models in a physical-modelling module, method not stated.
- **Correct wording:** "We found no peer-reviewed koto synthesizer (waveguide, modal or finite-difference), and none whose body is derived from koto measurements or wood properties. Hobby and commercial koto string models do exist, including a browser waveguide one."
- Limits: closed Japanese meeting papers (ASJ, SIGMUS) were not searchable. The Adelaide thesis (Sanadzadeh 2019) refused access (403), so whether it synthesises koto notes is unchecked.
- Wrong in koto_zither_synthesis.md, section 1: "I found no published digital waveguide, FDTD or modal koto synthesizer" needs "peer-reviewed", plus the Toritan123 project. The inference that a 13-string model with moving bridges and a coupled body "would appear to be new" was not contradicted.

## How to read "read through the fetch tool"
Claims 4, 7, 9 (euphonics part), 11 and 12 (repositories and product pages) were read by a tool that returns extracts, not by eye on the full page. The rest come from PDF text read directly.
