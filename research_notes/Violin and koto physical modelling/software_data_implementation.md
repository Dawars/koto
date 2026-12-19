# Software, open data and commercial products for violin and koto physical modelling

> **STATUS: COMPLETE** (2026-12-18). Target, as changed by the coordinator: browser toy demo, simulation only, koto first, violin second.
> - Done: sections 1-7 (original questions); sections 8-11 written. Wood data is handled in wood_property_datasets.md.
> - Left: see the Gaps in each section.
> - Unopened, worth a manual look: Adelaide koto thesis (HTTP 403 to tools): https://digital.library.adelaide.edu.au/dspace/handle/2440/124192 ; DAFx-26 65-guitars PDF (timed out): https://dafx.de/paper-archive/details/KZ0Ws85vmVK5-Tceo9RZ1w ; Modalys docs (expired TLS certificate); MIT virtual violin paper (login redirect): https://www.nature.com/articles/s44384-026-00049-6
>
> Evidence tags: **[V]** verified on the page, source code or paper text itself; **[V metadata]** repo language, licence and push date only, code not read; **[S]** abstract or search snippet only; **[I]** inferred by me. None of the listed software was run and no dataset was downloaded. The only code run was my own small timing and accuracy tests (sections 8 and 10).

## Cross-cutting: where to start (browser toy demo, koto first, violin second)

### Takeaway
No existing project does this demo, but every part has a usable open starting point. This section is [I], resting on the findings below.

### Suggested route [I]
1. **Virtual wood:** ship a small downsampled block of density and stiffness. Choice of data is in [wood_property_datasets.md](wood_property_datasets.md); section 11 adds one dataset that already has CT-derived stiffness. Label scanned wood as spruce, not paulownia.
2. **Modes:** model the koto top as an orthotropic plate or shallow shell with thickness, density and grain angle varying over the surface. Check it offline in Python (scikit-fem or FEniCSx, section 3). Start with a flat plate, which has known solutions to test against.
3. **Live updates:** on each slider move, solve a small dense eigenproblem in a Web Worker (section 10; about 20-35 ms for 120 unknowns in my test), then pass new mode frequencies and gains to the audio thread.
4. **Sound:** plucked strings plus a body modal bank in **one** AudioWorklet, in plain JavaScript first, then C++/Rust WASM or Faust if needed. Couple strings to the body at the movable bridge (ji) through a passive admittance; the harpsichord paper (arXiv 2612.14918, section 2) is the closest published template. Use WebGPU or WebGL for pictures only.
5. **Violin later:** keep the modal body and swap the pluck for a bow model; check against the CNSM violin admittance data (CC BY 4.0, section 4).

### Main risks [I]
- The result depends heavily on grain direction and damping. Damping does not come from CT and must be assumed.
- Mode order can swap as sliders move. Interpolating frequencies by mode number will then glitch; match modes by shape.
- The koto is a closed box with sound holes. A plate alone misses the air modes.

### Licence cautions
- No licence shown, so ask before reusing code: EfficientBowedString, CNSM Python tools, 65_modelled_guitars, BowedStringJUCE, polimi archtop_guitar_thickness, Chladni Plate Explorer.
- GPL, so a distributed demo that includes the code must be GPL too: jaxdiffmodal, nlm, artifastring, hlolli_wg_violin, the_bowed_string, MeshEditor.
- Non-commercial or restricted: Eigendrum (credit required), Modal Sound Explorer (educational use), euphonics.org (CC BY-NC-SA 4.0), RWC instruments (CC BY-NC 4.0), Strad3D (personal use).

## 1. Open-source bowed-string and violin models

### Takeaway
STK and Faust, the usual starting points, both reduce the bridge to a simple reflection filter and the body to a one-way output filter. Newer small projects have modal bodies, but the one whose docs were read in detail is also one-way.

### Cited Findings
- **STK `Bowed`** (C++, MIT-style licence with a non-binding request to send changes upstream; repo last pushed 2025-03-29; 1273 stars; mature). Two linear-interpolated delay lines (neck and bridge side), a static bow table (after McIntyre/Schumacher/Woodhouse), and **the bridge is only a one-pole reflection filter** (`stringFilter_`). The body is **post-filtering only, with no feedback to the string**: a fixed cascade of six biquads with hard-coded coefficients "provided by Esteban Maestre", fed from the bridge delay output. No torsion, one polarisation, one string. [V, read source] — [Bowed.h](https://github.com/thestk/stk/blob/master/include/Bowed.h), [Bowed.cpp](https://github.com/thestk/stk/blob/master/src/Bowed.cpp), [LICENSE](https://github.com/thestk/stk/blob/master/LICENSE)
- STK's header warns that digital waveguide use is "possibly subject to patents held by Stanford University, Yamaha, and others". [V] — [Bowed.h](https://github.com/thestk/stk/blob/master/include/Bowed.h)
- **Faust `physmodels.lib` v1.2.17** (repo pushed 2026-12-17, very active). `violinBridge` = fixed generic two-zero FIR `bridgeFilter(0.2,0.9)` reflection with pass-through transmittance; `violinBody` = **one resonant bandpass at 500 Hz, Q 2** ("just a simple resonant lowpass filter"). Both carry the source comment "TODO: reflectance is not implemented yet". So the body does not load the string. [V, read source] — [physmodels.lib](https://github.com/grame-cncm/faustlibraries/blob/master/physmodels.lib)
- Faust `physmodels.lib` header: GRAME LGPL-2.1-or-later **with an exception** that lets the compiled code carry any licence, including closed source. [V] — [physmodels.lib](https://github.com/grame-cncm/faustlibraries/blob/master/physmodels.lib)
- **NESS bowed string** (Edinburgh; Desvages, Bilbao): two-polarisation linear string FDTD with dynamic bow, left-hand fingers and rigid fingerboard. The project page **describes no body or bridge model**. [V] — [NESS bowed strings](https://www.ness.music.ed.ac.uk/archives/systems/bowed-string-instruments.html)
- **knoguchi/violino**: Rust core + PyO3 bindings + MIDI player; README licence MIT OR Apache-2.0; pushed 2026-08-17; self-described "early prototype". Waveguide string, MSW friction-curve bow, **modal body with a hand-tuned mode table**. Replacing that table with modes fitted to published bridge-admittance data is roadmap item 2, i.e. not done. Elasto-plastic friction, torsion and pizzicato also not done. Feeding the body back to the string is not stated. [V] — [violino](https://github.com/knoguchi/violino)
- **hlolli/hlolli_wg_violin**: Csound 7 C plug-in, builds for macOS/Linux/Windows/WASM; GPL-3.0-only; pushed 2026-11-29; 0 stars, so unreviewed. Four waveguide strings, nonlinear bow with contact memory, heat and hair motion, **open-string sympathy through the bridge, 21-mode body**, many articulations. [V README] — [hlolli_wg_violin](https://github.com/hlolli/hlolli_wg_violin)
- **gperciva/artifastring** (Percival, Glasgow PhD 2013): "highly optimized physical simulation of a violin"; C; GPL-3.0; last push 2019-06-28; 25 stars. [V metadata] — [artifastring](https://github.com/gperciva/artifastring), thesis [PDF](https://theses.gla.ac.uk/4253/1/2013percivalphd.pdf)
- **Nemus-Project/EfficientBowedString** (Bologna): MATLAB + JUCE real-time code for a stiff bowed string, modal and FDTD non-iterative solvers; **string only**; no licence shown, so not reusable without asking; pushed 2025-02-04. [V] — [repo](https://github.com/Nemus-Project/EfficientBowedString)
- **SilvinWillemsen/FastBowedString**: C++, MIT, 2022-07-13, "super fast implementation of the bowed stiff string using modal synthesis"; string only by its description. [V] — [repo](https://github.com/SilvinWillemsen/FastBowedString)
- **wasilakis/the_bowed_string** (Matusiak, Chatziioannou, van Walstijn): MATLAB, GPL-3.0, 2025-05-14. Elasto-plastic friction, finite-width bow, hair compliance, **string torsion**, guaranteed passivity. Offline reference for the bow; no body mentioned. [V] — [repo](https://github.com/wasilakis/the_bowed_string), paper doi 10.3389/frsip.2025.1525044
- **Instrudio Studio Violin**: free macOS VST3/AU; a search snippet describes Helmholtz oscillator synthesis with an 8-band body EQ, so it is **not a bow-string or bridge simulation**. [S for method] — [Instrudio](https://github.com/GareBear99/Instrudio)
- **GianVecchini/ViolinModeling-with-COMSOLATO**: MATLAB + COMSOL student project, no licence, no README found; needs commercial COMSOL. [V metadata] — [repo](https://github.com/GianVecchini/ViolinModeling-with-COMSOLATO)
- **sabeiro/strati-vari**: Python "Finite elements simulations for a multilayer 3d violin", no licence, last push 2017-01-04. [V metadata] — [repo](https://github.com/sabeiro/strati-vari)
- Caution: GitHub repo `qford1991/reason-studios-friktion` uses a commercial product's name and is not by the vendor; treat as untrusted. [I]
- **NESS downloads**: only the **brass** environment is released, as binaries (Linux, macOS, Windows), no source; project ended 31 Dec 2016. Nothing for bowed strings. [V] — [NESS releases](https://www.ness.music.ed.ac.uk/music-and-tools/releases.html)

### Gaps
- No code was built or run. artifastring, FastBowedString and the COMSOL project were checked by README or metadata only, so their bridge/body treatment is unconfirmed.

## 2. Plucked-string, zither, modal, plate and FDTD libraries

### Takeaway
No dedicated open koto model was found. The strongest template is the Bologna (NEMUS) work on harpsichord and guitar, with Magpie and jaxdiffmodal as reusable modal code.

### Cited Findings
- **Harpsichord model, Ducceschi, arXiv 2612.14918 (9 Dec 2026)**: best current architecture template. Strings run nut to hitch pin and cross the bridge at an **interior point** (Lagrange-multiplier constraint), so the dead segment is included; bridge = **passive modal bank, 122 shared poles** fitted jointly to driving-point mobilities at 45 string crossings (21 poles below 500 Hz by vector fitting, then a fixed 12-per-octave grid; nonnegative least squares for residues); radiation = 74 poles per microphone. Energy-stable, O(N) per step in the linear part, "compatible with real-time" is a stated requirement, no CPU figure or code link found. [V full text] — [arXiv 2612.14918](https://arxiv.org/abs/2612.14918)
- **"Measurement-Informed Nonlinear Modal Synthesis of 65 Classical Guitars"** (Ducceschi, Russo, Webb, DAFx-26): modal parameters for bridge compliance **and bridge-to-air radiation** extracted from the Mores impulse-response set (Zenodo 4604577), SAV nonlinear solver, all frets and strings on 65 guitars. Paper site timed out, so cost and fitting details unread. [S] — [DAFx archive](https://dafx.de/paper-archive/details/KZ0Ws85vmVK5-Tceo9RZ1w)
- **Nemus-Project/65_modelled_guitars** (companion to DAFx 2026 "Measurement-Informed Nonlinear Modal Synthesis of 65 Classical Guitars"): audio samples and excerpts only, no code in README, no licence; the measurements are the Zenodo 4604577 bridge-mobility archive. **The closest published template for "measured bridge mobility to modal string + body synthesis".** [V README; template judgement I] — [repo](https://github.com/Nemus-Project/65_modelled_guitars), [data](https://zenodo.org/records/4604577)
- **Magpie** (`magpie-python`, GPL-3.0, 2025-10-12; `magpie-matlab`, MIT, 2026-04-22): thin-plate modes with **generalised elastic boundary conditions**, finite-difference biharmonic, returns mode shapes and frequencies; also derives material properties from experiments. The README input list (density, Young's modulus, Poisson ratio) implies isotropic plates, so spruce orthotropy is likely missing. [V README; orthotropy I] — [magpie-python](https://github.com/Nemus-Project/magpie-python), [magpie-matlab](https://github.com/Nemus-Project/magpie-matlab)
- **jaxdiffmodal** (GPL-3.0, 2026-05-13): JAX, differentiable modal strings, membranes, von Karman plates, with inverse-modelling notebooks and benchmarks vs C++/PyTorch/MATLAB. [V] — [repo](https://github.com/rodrigodzf/jaxdiffmodal), [arXiv 2505.05940](https://arxiv.org/abs/2505.05940)
- **nlm**: Max/MSP externals for nonlinear modal strings and plates, GPL-3.0, 2026-06-14. [V metadata] — [nlm](https://github.com/rodrigodzf/nlm). **VKGong** mirror: C, CC-BY-SA-4.0, 2025-02-24. [V metadata] — [VKGong](https://github.com/rodrigodzf/VKGong)
- Nemus `nLinStringsConv-SAV`: MATLAB FDTD solvers for nonlinear stiff strings (Kirchhoff-Carrier, geometrically exact), MIT, 2026-06-08. [V metadata] — [repo](https://github.com/Nemus-Project/nLinStringsConv-SAV)
- **No dedicated open koto physical model was found** (GitHub search "koto string physical model": 0 hits). Nearest: YuujiKamura/keysynth (Rust, Karplus-Strong "piano/koto" engine, no licence, 2026-04-30), [repo](https://github.com/YuujiKamura/keysynth); ZehuiWU2009/ElectricPipa (Swift iOS, pipa, Karplus-Strong, no licence, 2026-12-16), [repo](https://github.com/ZehuiWU2009/ElectricPipa). [V metadata]

### Gaps
- No code release was found for the harpsichord model. Only GitHub and general web search were covered; GitLab and Bitbucket were not searched directly.

## 3. FEM/BEM tools on macOS arm64

### Takeaway
A native arm64 path exists: Gmsh for meshing, then FEniCSx with SLEPc (or scikit-fem, SfePy, CalculiX) for modes. Code_Aster and the bempp-cl conda package have no arm64 macOS build. mesh2faust has macOS build steps but takes a single isotropic material.

### Cited Findings
Package state read from the conda-forge and PyPI APIs on 2026-12-18 [V]:

| Tool | Version, date | Licence | macOS arm64 |
|---|---|---|---|
| [Gmsh](https://anaconda.org/conda-forge/gmsh) | 4.15.2, 2026-11-26 | GPL-2.0-or-later | native conda build |
| [CalculiX](https://anaconda.org/conda-forge/calculix) | 2.24, 2026-11-22 | GPL-2.0-or-later | native conda build |
| [SfePy](https://anaconda.org/conda-forge/sfepy) | 2026.3, 2026-09-30 | BSD-3-Clause | native conda build |
| [scikit-fem](https://anaconda.org/conda-forge/scikit-fem) | 12.0.2, 2026-06-06 | BSD-3-Clause | pure Python (noarch) |
| [slepc4py](https://anaconda.org/conda-forge/slepc4py) (eigensolver) | 3.26.1, 2026-11-03 | BSD-2-Clause | native conda build |
| [MFEM](https://anaconda.org/conda-forge/mfem) | 4.8, 2025-04-10 | BSD-3-Clause | native conda build |
| [Code_Aster](https://anaconda.org/conda-forge/code-aster) | 18.1.17 | GPL-3.0 and others | **no arm64 macOS build listed** |
| [GetFEM](https://anaconda.org/conda-forge/getfem) | 5.6 | LGPL-3.0+ with GCC exception | **no arm64 macOS build listed** |
| [NGSolve](https://pypi.org/project/ngsolve/) | 6.2.2608, 2026-10-01 | LGPL-2.1-only | **universal2 wheels (macOS 10.15+), so native arm64** |
| [FEniCSx / DOLFINx](https://anaconda.org/conda-forge/fenics-dolfinx) | 0.11.0, 2026-06-23 | LGPL-3.0-or-later | native conda build |
| [bempp-cl](https://anaconda.org/conda-forge/bempp-cl) (BEM) | 0.4.2, 2025-04 | MIT | conda: linux-64 and **osx-64 (Intel) only**; pip package exists, no arm64-specific wheel |
| [jax-fem](https://pypi.org/project/jax-fem/) | 0.0.12, 2026-06-13 | GPL | Python on JAX; see jax-metal below |
| [jax-metal](https://pypi.org/project/jax-metal/) | 0.1.1, **2024-10-08** | Apple | arm64 wheel, but over two years old, while JAX is at 0.12.1 (2026-11-18) |

- "elmerfem"/"elmer" do not exist on conda-forge. [V] — [conda-forge API](https://api.anaconda.org/package/conda-forge/elmerfem)
- **mesh2faust** (in the Faust repo, `tools/physicalModeling/mesh2faust`; path last touched 2026-02-14): takes a **volumetric mesh**, runs Vega FEM modal analysis (bundled adapted copy), writes a Faust modal model; README gives macOS build steps (`brew install eigen`, cmake); also usable as a C++ static library. Faust compiler COPYING is LGPL-2.1+; no separate licence file in the tool folder. [V] — [README](https://github.com/grame-cncm/faust/blob/master-dev/tools/physicalModeling/mesh2faust/README.md)
- **khiner/MeshEditor**: mesh to linear modal analysis to real-time resonator bank, formerly emitted Faust code; README states output is estimated surface vibration "with no acoustic radiation model". [V] — [MeshEditor](https://github.com/khiner/MeshEditor)
- **Elmer**: found only old (2015-2018) Homebrew tap issue threads; a working Apple Silicon build was not confirmed. [S] — [homebrew-elmerfem issue 11](https://www.github.com/ElmerCSC/homebrew-elmerfem/issues/11)
- `--material` takes one Young's modulus, Poisson ratio, density and two Rayleigh damping terms, i.e. **a single isotropic material** (default steel). Spruce/maple orthotropy and multi-part bodies are therefore outside the standard options [last sentence I]. Other options: `--nfemmodes`, `--nsynthmodes`, `--minmode/--maxmode`, `--expos` (excitation vertices). README warns that >30k vertices can take over 30 minutes on a laptop. — [README](https://github.com/grame-cncm/faust/blob/master-dev/tools/physicalModeling/mesh2faust/README.md)

### Inferences
- With jax-metal stale, plan on JAX tools (jaxdiffmodal, jax-fem) running on the M1 Max CPU only. [I]
- Because mesh2faust is isotropic, orthotropic spruce/maple or paulownia bodies need modes computed in another FEM tool and exported as frequency/damping/gain tables. [I]

### Gaps
- No install was attempted. Elmer on Apple Silicon, and bempp-cl on arm64 through pip, are untested.

## 4. Open datasets

### Takeaway
The CNSM dataset (CC BY 4.0) is the best open violin admittance source found. Full CT geometry of fine violins exists but is restricted. Koto has usable audio (RWC, non-commercial) but no open admittance, impulse-response or geometry data was found.

### Cited Findings: violin family
- *Examination of the static and dynamic bridge force components of a bowed string* (cello string, robotic arm, sensing bridge; raw + processed data + MATLAB code): CC BY 4.0, open, 1.3 GB, 2024-02-05. [V] — [Zenodo 10619541](https://zenodo.org/records/10619541)
- *Data for Experimental Assessment of Bowed-String Transient Playability Limits* (bridge force signals at varied bow force and acceleration): CC BY 4.0, open, 22 GB, 2024-04-08. [V] — [Zenodo 10946413](https://zenodo.org/records/10946413)
- *Expressive Solo Violin* (9 excerpts x 3 expressive levels, close + stereo mics, CSV/MIDI): CC BY 4.0, open, 2021. [V] — [Zenodo 5765676](https://zenodo.org/records/5765676)
- *Applying deep learning to estimate violin-bow's gestural patterns* (8 bow strokes, 8 musicians): CC BY 4.0, 6.8 MB, 2021. [V] — [Zenodo 4774046](https://zenodo.org/records/4774046)
- *QUARTET DATASET* (96 multimodal string quartet recordings, contact mics, instrumental mocap, derived bowing descriptors): **restricted, needs a request**; no licence shown. [V] — [Zenodo 4774190](https://zenodo.org/records/4774190)
- *MOSA* (742 piano/violin performances, 23 musicians, >30 h, 3-D mocap + audio): CC BY 4.0 but **restricted access, request needed**. [V] — [Zenodo 11393449](https://zenodo.org/records/11393449)
- Violin bow technique RCT (sound and motion raw data, 469 MB): CC BY 4.0, open. [V] — [Zenodo 4554201](https://zenodo.org/records/4554201)
- Moroccan rabab **bridge admittance** (skin-topped; .via files + average): CC BY 4.0, open, 2023. [V] — [Zenodo 10079910](https://zenodo.org/records/10079910). Second reconstructed rabab: CC BY 4.0. [V] — [Zenodo 10116330](https://zenodo.org/records/10116330)
- >60 Spanish/romantic guitars, **bridge mobility** archive (R. Mores): CC BY 4.0, open, 2021; the first files listed are JPG plots and photos, so numeric data was not confirmed. [V for page] — [Zenodo 4604577](https://zenodo.org/records/4604577)
- **Geometry**: "Violin without sides", University of Edinburgh MIMEd 5851, model made **from CT scan data**: CC BY 4.0, GLB 28.6 MB (atypical instrument with no ribs). [V] — [Zenodo 10266919](https://zenodo.org/records/10266919). Scan of a museum violin, District Museum Tarnow: CC0, GLB 22.7 MB, outer surface. [V page; "outer surface" I] — [Zenodo 21355974](https://zenodo.org/records/21355974). Artist "Stradivarius" mesh: CC BY 4.0. [V] — [Zenodo 10346275](https://zenodo.org/records/10346275)
- **RWC Instrument Sound Database** re-released on Zenodo 2026-02-01 as **CC BY-NC 4.0**, open, 14.2 GB zip (previously distributed by application). Instrument list to be checked for koto. [V page] — [Zenodo 17170844](https://zenodo.org/records/17170844)
- **CNSM Dataset** v1.0.0 (H. Pauget Ballesteros, 2026-02-19): CC BY 4.0, open, single zip 654 MB. [V record metadata] — [Zenodo 18696786](https://zenodo.org/records/18696786). Accompanies arXiv 2605.18305, "Violin Playing-In": one test violin played daily for six months plus two stored control violins; **laser-vibrometry input admittance**, standardised sound recordings, bow motion capture. [V abstract page] — [arXiv 2605.18305](https://arxiv.org/abs/2605.18305). **Best open violin bridge admittance data found.**
- RWC instrument DB: 50 instruments, in principle 3 makers/players each, semitone steps, 3 dynamics, per-string ranges; 3544 files. [V] — [Zenodo 17170844](https://zenodo.org/records/17170844)
- *Bridge force waveforms obtained by systematically bowing various cello G-string models*: CC BY 4.0, open, 3.0 GB, 2024-08-26. [V] — [Zenodo 13374477](https://zenodo.org/records/13374477)
- Violin directivity patterns: a 2023 ISMIR paper uses a set of historical and modern violin directivities, but its Zenodo record holds only the PDF, not the data. [V] — [Zenodo 10265243](https://zenodo.org/records/10265243)

### Cited Findings: violin geometry, directivity, hammer tests
- **Brandeis Digital Amati**, 1716 Stradivari "Messiah": DICOM CT at 100% (22 GB) plus reduced 40/27/6.25%, STL 2.6 GB, rib-outline PDFs. **Restricted: request by email with contact details, proof of professional role, intended use, and an attestation of personal use only, no sharing.** [V] — [record](https://scholarworks.brandeis.edu/esploro/outputs/dataset/1716-Stradivari-violin-Messiah-Ashmolean-Museum/9924324268601921). Sibling records for Andrea Amati 1574, Nicolo Amati 1628, "Betts" 1704, del Gesu 1734 have the same access model. [S] — [Betts](https://scholarworks.brandeis.edu/esploro/outputs/dataset/1704-Stradivari-violin-Betts-Library-of/9924324266901921)
- **Strad3D**: 600 CT slices per violin for Plowden, Willemotte, Titian; site has modal analysis, sound analysis, "Get Files" and "License/Copyright" pages; metal fittings leave CT artefacts. [V] — [CT page](https://strad3d.org/ct2.html)
- **TU Berlin directivity database**: paper states **CC BY-SA 4.0**; FIR filters, openDaff, SOFA; DOI 10.14279/depositonce-5861.2. 32-microphone sampling, interpolated. [V in paper text] — [arXiv 2307.02110](https://arxiv.org/abs/2307.02110)
- **BYU "Violin Directivity"** (Bellows, Bodon, Leishman, 2020) is listed; format and licence not shown on the index page. [V] — [BYU index](https://scholarsarchive.byu.edu/directivity)
- **BYU Violin Directivity** detail: Violin.csv (192 kB) and Violin.CI2, 1/3-octave, degree-15 spherical harmonics from **2,522 positions**; free download, "available for general usage" with citation request, no formal licence. [V] — [BYU record](https://scholarsarchive.byu.edu/directivity/15)
- CNSM dataset has companion Python repos (`CNSM-dataset`, `admittances`, `mocap`, `recordings`), **no licence file**; pushed 2026-02-19. [V] — [CNSM-dataset](https://github.com/hugo-paugesteros/CNSM-dataset)

### Cited Findings: koto
- **RWC-MDB-I No. 38 is koto, three variations: Sou, 20 strings, 17 strings**; No. 37 is shamisen. Now CC BY-NC 4.0 on Zenodo, so research use is open, commercial use is not. [V instrument list and licence] — [AIST list](https://staff.aist.go.jp/m.goto/RWC-MDB/rwc-mdb-i.html), [Zenodo 17170844](https://zenodo.org/records/17170844)
- **Koto CT geometry exists, via the University of Adelaide**: I. Sanadzadeh, PhD 2019, "A Musicological Study of the Japanese Koto using Heuristic Finite Element Models": CT scan segmented in Simpleware ScanIP into top plate, base plate, partitions, struts, bridges, feet, end plates; meshed and solved in COMSOL. Volume II is said to hold datasets. [S; the PDF link returned HTML, not opened] — [thesis record](https://digital.library.adelaide.edu.au/dspace/handle/2440/124192), [Simpleware case study](https://synopsys.com/simpleware/resources/case-studies/japanese-koto-instrument.html)
- COMSOL koto paper (Coaldrake, 2012): only a poster PDF is downloadable, no model file. [V] — [COMSOL](https://www.comsol.com/paper/toward-an-evaluation-of-the-tonal-colouring-of-the-japanese-koto-using-comsol-multiphysics-and-acoustics-module-14676). The Simpleware koto case study now redirects to a generic Ansys page. [V]

### Gaps
- No open violin **body radiation impulse-response** set was confirmed, apart from Strad3D's hammer tests (personal use only) and whatever recordings the CNSM zip holds.
- The CNSM zip was not downloaded; its file formats are unconfirmed.
- No open, acoustically usable violin **bridge** geometry was found. The Objaverse/museum meshes are visual models.
- Adelaide koto CT geometry: existence is from snippets; availability and licence unconfirmed.

## 5. Commercial products

### Takeaway
Vendors disclose little. SWAM claims sample-free physical modelling but its manual does not describe a body or bridge model. AAS String Studio documents a body module placed after the string. The only koto product found with a modelling claim, Neo Koto, is a sample/model hybrid by its own description.

### Cited Findings
- **Modalys 3.7** (IRCAM; released 2022-07-06): "freely available for download", native Apple ARM support, Max package, Lua. The release page names no licence. [V] — [release page](https://forum.ircam.fr/article/detail/modalys-3-7-release/). Beta docs describe 3.9.0 as of August 2025; 3.6 docs have a "3D Finite Elements - creating modal objects based on 3D meshes" section; an activation code from IRCAM Forum is needed for new users. [S] — [beta docs](https://support.ircam.fr/docs/Modalys/beta/). The documentation host had an expired TLS certificate on 2026-12-18, so its object list was not opened.
- **SWAM Solo Strings** (Audio Modeling): KVR and Sound on Sound snippets say SWAM-S uses "pure Physical Modeling" with no samples; a vendor page cites study of Julius O. Smith's digital waveguides and a "complex friction model". [S; vendor claim]. The current vendor engine page discloses no method. [V] — [engine page](https://audiomodeling.com/swam-engine), [SOS review](https://www.soundonsound.com/reviews/audio-modeling-swam-string-sections)
- SWAM Solo Strings v3.0.0 manual (2021): "based on Physical Modeling technology and do not make use of any samples"; standalone/VST/AU/iPad; exposes string resonance and open-string sympathy controls; a text search of the manual finds **no description of the body or the bridge as an acoustic element** ("bridge" appears only as a hand or bow position). [V, vendor claim] — [manual PDF](https://static.audiomodeling.com/manuals/strings/SWAM%20Solo%20Strings%20-%20User%20Manual%20-%20v3.0.0.pdf)
- **Pianoteq (Modartt)**: a free physically modelled cimbalom and a paid harp pack exist; no koto or kantele surfaced in search. [S] — [instruments](https://modartt.com/pianoteq_instruments), [harps](https://www.modartt.com/harp)
- **AAS String Studio VS-3** manual: exciter (Bow, Hammer 1/2, Plectrum), String (damping, decay, inharmonicity), Termination (finger/fret mass and stiffness), Damper (mass-spring), then Filter and **Body module applied after the string**: selectable body geometries that reproduce "spectral characteristics", with Size, Decay, Low/High Cut and Mix. A dry/wet Mix control suggests the body is a post-filter without feedback [I]. Apple M1 or later supported. Koto presets: none in the first 100k characters read. [V, vendor claim] — [manual](https://applied-acoustics.com/string-studio-vs-3/manual/)
- **Sound Magic Neo Koto**: 13- and 17-string koto, "hybrid modeling" = physical modelling **combined with samples** (250 MB), VST/VST3/AU, Windows and macOS. No description of bridge or body model found. [S, vendor claim] — [vendor](https://neovst.com/product/neo-koto/), [KVR](https://www.kvraudio.com/product/neo-koto-by-sound-magic)
- **Sound Magic Violin One**: free "physical modeling" violin, Windows VST3 per headline. [S] — [KVR news](https://www.kvraudio.com/news/sound-magic-releases-free-violin-one-physical-modeling-violin-plugin-for-windows-vst3-63590)
- **Reason Friktion** (2020, Rack Extension): modelled string, resonance body, bow pressure; adjustable body size, string collisions. Equations not disclosed. [S] — [CDM review](https://cdm.link/reason-friktion-review-physical-modeling-string-instrument/), [vendor](https://www.reasonstudios.com/devices/friktion)
- Koto sample libraries (not models): Impact Soundworks Koto Nation, Sonica KOTO. [S] — [Koto Nation](https://www.reasonstudios.com/shop/product/koto-nation/), [Sonica](https://www.kvraudio.com/product/koto-20---virtuoso-japanese-series-by-sonica-instruments)
- **Yamaha VL1/VL70-m**: waveguide synthesis developed with Stanford from 1989, VL1 released 1994. SOS describes the VL1's "Impulse Expander" as simulating a resonant cavity or sound box, i.e. an effect stage. No source found for how it models a violin bridge. [S] — [SOS VL1](https://www.soundonsound.com/reviews/yamaha-vl1), [SOS VL70m](https://www.soundonsound.com/reviews/yamaha-vl70m)
- **Strad3D terms**: "Get Files" offers only Polytec modal files (Windows viewer), **Impact Hammer Tests**, and hi-res photos; raw CT volumes are not listed. Licence: personal use only, no reproduction, no derivative works, no commercial use. [V] — [files](https://strad3d.org/getFiles.html), [licence](https://strad3d.org/copy.html)
- **RKToolbox / RKFIT** (MATLAB): latest version 2.9, 2020-07-14, includes AAA utilities; download page shows no licence. [V] — [download](https://guettel.com/rktoolbox/download.html)
- No CC-licensed koto audio corpus was found beyond RWC; museum/archive koto LPs are access-restricted. [S]

### Gaps
- No independent measurement or listening test of any of these products was found; every method statement above is a vendor claim or a reviewer repeating one.

## 6. Fitting body filters and differentiable methods

### Takeaway
The published recipe is modal fitting with passivity enforced (semidefinite programming, or positive-real second-order sections). No authors' code for it was found, and the vector-fitting code whose source was read does not enforce passivity on admittance directly.

### Cited Findings
- **Maestre, Scavone, Smith (SMAC 2013)**: two-stage fit of violin/viola/cello 2-D bridge admittance. Frequencies and bandwidths by constrained non-convex optimisation, then amplitudes by **semidefinite programming enforcing passivity**. Paper CC BY 3.0. No released code found. [S] — [UPF repository](https://repositori.upf.edu/handle/10230/23667)
- Maestre, Scavone, Smith (WASPAA 2015): bridge reflectance and body radiativity as digital filters in a waveguide model, fitted to measurements. [S] — [DOI 10.1109/WASPAA.2015.7336951](https://api.crossref.org/works/10.1109%2FWASPAA.2015.7336951)
- **Bank and Karjalainen (DAFx 2010)**, "Passive Admittance Matrix Modeling for Guitar Synthesis": matrix as a sum of positive-real second-order filters times positive semidefinite matrices, so passive by construction. [S] — [DAFx archive](https://dafx.de/paper-archive/details/KhIp4wXYNNsFzCbLHElaPA)
- Rau and Smith (ISMA 2019) note that Abel's mode-fitting architecture **does not guarantee positive-real modes**. [S] — [PDF](https://ccrma.stanford.edu/~mrau/papers/ISMA2019_Rau_Smith.pdf)
- JOS's book publishes passive bridge-reflectance synthesis with Matlab listings. [S] — [PASP page](https://ccrma.stanford.edu/~jos/pasp05/Building_Synthetic_Guitar_Bridge.html)
- magenta/ddsp (Apache-2.0, pushed 2026-10-19) and acids-ircam/ddsp_pytorch (Apache-2.0, 2023-10-28): spectral harmonic + noise models, not physical. [V metadata; characterisation I] — [ddsp](https://github.com/magenta/ddsp), [ddsp_pytorch](https://github.com/acids-ircam/ddsp_pytorch)
- **DMSP** (Lee and Park, NeurIPS 2024): differentiable modal synthesis of planar string motion from physical parameters; demo found, no code repo surfaced. [S] — [arXiv 2407.05516](https://arxiv.org/abs/2407.05516)
- Differentiable Karplus-Strong (Tablas de Paula, Reiss; acoustic guitar). [S] — [arXiv 2610.28043](https://arxiv.org/pdf/2610.28043). Differentiable delay-line length for waveguides, DAFx26 paper 38. [S] — [PDF](https://www.dafx.de/paper-archive/2026/papers/DAFx26_paper_38.pdf)
- Bowed string: PINN / PI-DeepONet study on a bowed **mass-spring** model, 2025. [S] — [arXiv 2505.18950](https://web3.arxiv.org/pdf/2505.18950)
- jaes-modal-node, "Stable Differentiable Modal Synthesis for Learning Nonlinear Dynamics" (Python, MIT, 2026-07-30). [V metadata] — [repo](https://github.com/victorzheleznov/jaes-modal-node)
- **Python vector fitting with passivity**: scikit-rf 2.3.0 (2026-12-01) `VectorFitting` has `vector_fit`, `auto_fit`, `passivity_test`, `passivity_enforce` (perturbs residues only). Built for RF networks, so bridge admittance must be wrapped as network data. [V source] — [vectorFitting.py](https://github.com/scikit-rf/scikit-rf/blob/HEAD/skrf/vectorFitting.py)
- scikit-rf correction: its passivity test and enforcement accept **scattering parameters only** and raise NotImplementedError for admittance. [V source] — [vectorFitting.py](https://github.com/scikit-rf/scikit-rf/blob/HEAD/skrf/vectorFitting.py)
- Other vector-fitting code [V metadata]: [modelics/vf](https://github.com/modelics/vf) (MATLAB, custom licence, 2022-04-07); [vectfit](https://github.com/mit-crpg/vectfit) (C++, MIT, 2023-04-17); [vectfit_python](https://github.com/PhilReinhold/vectfit_python) (GPL-2.0, 2015-09-28); [Vector_Fitting_for_python](https://github.com/SebastianL18/Vector_Fitting_for_python) (no licence, 2025-10-14)
- Neural modal resonators: [neuralresonator](https://github.com/rodrigodzf/neuralresonator) (Apache-2.0, 2023-05-24) and [NeuralResonatorVST](https://github.com/rodrigodzf/NeuralResonatorVST) (MIT, 2023-11-27), for 2-D shapes. [V metadata]

### Inferences
- With scikit-rf, admittance could be converted to scattering form against a reference impedance, where the tool can test passivity. Alternatively constrain each residue's sign, as the harpsichord paper does with nonnegative least squares. [I]
- No differentiable bowed-string model coupled to a body was found. [I, from search coverage]

## 7. Cost of real time (native)

### Takeaway
Linear modal bodies are cheap: an M1 ran 70,000 modes on one thread, against the roughly 20 to 120 used for bridge/body banks here. Cost comes from nonlinear mode coupling and from 2-D or 3-D grids.

### Cited Findings
- **Apple Silicon measured mode counts** (Frontiers in Signal Processing 2025, modal reverberation CPU/GPU/FPGA comparison; linear uncoupled resonators). Modes computed within the paper's real-time limit of 0.8 s per second of audio: **M1: 70k (1 thread), 130k (2), 240k (4), 280k (8)**; M2 Pro: 65k/120k/230k/300k; M2 Max: 65k/120k/230k/420k. Best discrete GPU: RTX 4070, 494k modes at 256-sample buffer, >600k at 48 kHz with larger buffers. [V, Table 1 and 3 in full text] — [frsip.2025.1522604](https://www.frontiersin.org/journals/signal-processing/articles/10.3389/frsip.2025.1522604/full)
- **Nonlinear coupled modes are far costlier**: jaxdiffmodal's benchmark uses 10, 50 and 100 modes at 44.1 kHz; at about 100 modes it was the only tested implementation above real time (about 2x), on an RTX 3090 + Ryzen 9 5900X; CPU C++ wins below about 50 modes. [V full text] — [arXiv 2505.05940](https://arxiv.org/html/2505.05940v1)
- Same paper, **Metal GPU**: M2-series GPU 124k modes (256-sample buffer), 108k (512); per-256-buffer processing time p50/p95 of 1.38/2.45 ms at 12.5k modes and 1.93/3.50 ms at 48k. So on Apple laptops the multithreaded CPU beat the GPU, and GPU start-up cost dominates for small banks. No M1 Max or Apple GPU larger than the 16-core M2 Pro was tested. [V, Tables 2, 3, 5; the "dominates" reading is I] — [frsip.2025.1522604](https://www.frontiersin.org/journals/signal-processing/articles/10.3389/frsip.2025.1522604/full)
- nlm authors report about **100 von Karman plate modes** and several hundred string/membrane modes running smoothly in real time; supports loading custom external eigenpairs; excitation is feed-forward only (no bow feedback). [V] — [arXiv 2603.10240](https://arxiv.org/abs/2603.10240)
All on a 2.2 GHz Intel i7 MacBook Pro, C++/JUCE, single thread. [thesis PDF](https://vbn.aau.dk/ws/files/549451765/PHD_SW_TECH_E_pdf.pdf)
- One elasto-plastic bowed stiff string: **5.95% CPU** without graphics; 2 strings 9.54%, 3 strings 12.1%, 4 strings 17.9%.
- **Tromba marina (bowed string + collision bridge + 2-D plate body): 68.9% CPU** without graphics; authors say the body plate is the heaviest part. This is the closest published real-time "string + explicit bridge + FDTD body" instrument.
- Bowed sitar, dulcimer, hurdy gurdy (strings + plate networks): 63%, 66%, 58% without graphics.
- **NESS** aimed at "reasonable-time", not real time; most models are slower than real time, and the authors judge full 3-D room acoustics and strongly nonlinear 2-D gongs/drums out of reach of real time for the foreseeable future. The 3-D multi-object environment could take minutes for several seconds of output at large sizes. [V] — [CMJ 2020 part 2](https://mural.maynoothuniversity.ie/id/eprint/19859/1/comj_a_00517.pdf)
- NESS optimised C++/GPU vs original MATLAB speedups ranged 15x to 300x by instrument family (per-instrument mapping lost in text extraction). [V] — [CMJ 2020](https://mural.maynoothuniversity.ie/id/eprint/19859/1/comj_a_00517.pdf)

### Inferences
- A 122-mode bridge bank is about 0.2% of the M1 single-thread count. The benchmark used uncoupled resonators, so bridge coupling adds overhead. [I]
- The Aalborg CPU figures are from an older Intel laptop; no M1 Max measurement was found. [I]

### Gaps
- No published load figure for a violin-specific modal body, for an M1 Max, or for a 3-D FDTD violin or koto body in real time was found.

## 8. Running it in a browser

### Takeaway
A koto with a few hundred body modes should fit in one AudioWorklet on this Mac. No published browser figure for modes or strings was found, so the only number is my own rough test.

### Cited Findings
- **Feature floor (MDN compat data, read 2026-12-18)** [V]: AudioWorklet Chrome 66 / Safari 14.1 / Firefox 76; SharedArrayBuffer and WASM threads Safari 15.2; WASM fixed-width SIMD Chrome 91 / Safari 16.4 / Firefox 89; relaxed SIMD Chrome 114 / Safari **27.3** / Firefox 146; WebGPU Safari 26. — [MDN browser-compat-data](https://github.com/mdn/browser-compat-data)
- **WebGPU on macOS** [V, article dated 2025-11-25]: Chrome/Edge since 113; Safari on macOS Tahoe 26; Firefox 145 on Tahoe 26 arm64. — [web.dev](https://web.dev/blog/webgpu-supported-major-browsers). A WebKit bug also quotes "WebGPU requires macOS Tahoe, iOS 26, visionOS 26 or later". [S] — [299237](https://bugs.webkit.org/show_bug.cgi?id=299237)
- **faustwasm** (pushed 2026-12-18) [V]: the Faust compiler itself in WASM, AudioWorklet node generation, mono/poly, `faust2wasm.js` export to a static page. Close to native C++ unless a program calls `sin/exp/pow/tanh` per sample (each call goes out to JavaScript); `fastmath.lib` makes such programs 4-6x faster. Measured in Node/V8, not Safari. Bench uses 128-frame blocks at 48 kHz. — [README](https://github.com/grame-cncm/faustwasm), [bench](https://grame-cncm.github.io/faustwasm/bench/)
- **Strings** [V]: karplus-stress-tester advises many strings in one AudioWorklet node (default 100 per worklet) and SharedArrayBuffer rather than MessagePort for animation data. The default is a setting, not a measured limit. — [README](https://github.com/jackschaedler/karplus-stress-tester)
- **jhartquist/resonators** [V]: Rust/WASM resonator bank (MIT OR Apache-2.0, 2026-12-08); live demo runs a 440-resonator bank in an AudioWorkletNode (for analysis, not synthesis). Its bench page shows no numbers until run. — [bench](https://jhartquist.github.io/resonators/bench/)
- **Old data point** [S]: a 2014 Faust mailing-list post reports a compiled piano model at 36% CPU in Chrome with one string and near 100% with 16. That was asm.js, before WASM and AudioWorklet, so do not plan around it. — [W3C list](https://lists.w3.org/Archives/Public/public-audio/2014AprJun/0094.html)
- **Chrome 153 `renderSizeHint`** [V]: on an M4 Mac, round-trip latency was 25.69 ms at 64 frames, 28.58 ms at 128, 31.48 ms at 256. It is a hint, so read back `renderQuantumSize`. Safari/Firefox support not stated. — [classmethod](https://dev.classmethod.jp/en/articles/chrome-153-webaudio-render-size-hint-latency/)
- **Safari faults** [S]: WebKit bugs report past AudioWorklet glitches (2021 iOS, 2022 macOS headphone change) and an open Oct 2026 iOS 27 crackle with an echo-cancelled microphone stream open. — [226240](https://bugs.webkit.org/show_bug.cgi?id=226240), [241223](https://bugs.webkit.org/show_bug.cgi?id=241223), [326286](https://bugs.webkit.org/show_bug.cgi?id=326286)
- **Plate grids instead of modes** [V]: in a native Audio Unit at 44.1 kHz, the largest linear FDTD plate before dropouts was **66x66 points (plain C), 90x90 (AVX), 92x92 (AVX + 4 threads)**; a plate-reverb sized steel plate used about 7,000 points and left about 20% CPU for strings. — [Webb and Bilbao, DAFx-15](https://www.ntnu.edu/documents/1001201110/1266017954/DAFx-15_submission_40.pdf/155f6706-1549-4231-a3f9-120dc21729a3)
- **Pyodide** (CPython in WASM, MPL-2.0, release 314.0.8 of 2026-11-13): the lock file I read (an older build) lists numpy 2.2.5 and scipy 1.14.1 but not scikit-fem. [V] — [pyodide](https://github.com/pyodide/pyodide)

### My own rough test (not a published figure)
- Plain JavaScript, 2-pole resonators, double precision, 128-frame blocks at 48 kHz, one thread, on this M1 Max. Run in Node 24 (V8, Chrome's engine) and in macOS 27.2.1's `jsc` (JavaScriptCore, Safari's engine), outside any browser. Best of 6 runs while the machine was **heavily loaded** (load average 28-50):

| Modes | Share of one core, Chrome's engine | Share of one core, Safari's engine |
|---|---|---|
| 100 | 1.9% | 1.6% |
| 1,000 | 17-18% | 15% |
| 5,000 | 92-95% | 78% |
| 10,000 | 184-190% (too slow) | 157% (too slow) |

- Not tested: a real AudioWorklet in a browser, WASM or SIMD, string coupling. Dropouts usually start before 100%, so treat about 2,000 modes as a cautious plain-JavaScript ceiling. [I]

### Inferences
- SharedArrayBuffer needs cross-origin isolation headers, so check the static host before relying on it. Nothing in this demo strictly requires it.
- WebGPU for audio looks unnecessary at these mode counts.

### Gaps
- No published browser mode or string counts, no Safari-versus-Chrome audio comparison, and no WebGPU audio latency figures were found.

## 9. Existing interactive demos

### Takeaway
**Eigendrum** already does the hard half in a browser: draw a shape, FEM finds its modes in a Web Worker, and you hear them. It covers membranes only. No browser demo joining wood, thickness, body modes and plucked strings was found in six searches.

### Cited Findings
- **Eigendrum** (JavaScript, 2026-12-03, 179 stars) [V]: static site, no build step, no runtime dependencies. Meshes a drawn outline, solves a **clamped membrane** (not a plate) with finite elements off the main thread, and plays the modes; strike point, mallet width and hardness are adjustable. Its README reports worst errors over the lowest 8 modes of 0.16-0.23% at 6,000 nodes. **Licence: source-available, non-commercial, visible credit required**; earlier code was MIT for those who already had it. Fine to study and for a personal non-commercial demo with credit. — [repo](https://github.com/BaselAshraf81/eigendrum), [licence](https://github.com/BaselAshraf81/eigendrum/blob/HEAD/LICENSE), [site](https://eigendrum.com)
- **Modal Sound Explorer** [V]: strings, free beam, circular membrane, simply supported plate; clickable strike point; Rayleigh damping; material presets including wood; modes slider; links Python source. By Doug James, made with Claude Code. No standard licence: may be shared and modified **for educational purposes** if the disclaimer and attribution stay. — [demo](https://dougjam.github.io/demos/modal-sound-explorer), [terms](https://github.com/dougjam/demos/blob/master/DEMO_DISCLAIMER.md)
- **MAESSTRO** (piano soundboard geometry and materials in, MIDI to audio out, web interface) is the closest in purpose. Licence **CeCILL-C**, last GitLab activity 2022-02-02. The published demo URL maesstro.demo.logilab.fr **did not respond** on 2026-12-18. [V] — [source](https://gitlab.com/benjamin.elie/maesstro), [Acta Acustica 2022](https://perso.ensta-paris.fr/~cotte/files/Elie_Cotte_Acta_Acustica2022.pdf)
- **MAGPIE**: plate modes with elastic edges; MATLAB docs, and a web version described at INTER-NOISE 2024 (isotropic plates only). Hosted URL not found. [S] — [docs](https://nemus-project.github.io/magpie-matlab/html)
- **karplus-stress-tester** (MIT, 2026-04-22): AudioWorklet versus WASM strategies for plucked strings; README still says Firefox and Chrome only. [V] — [repo](https://github.com/jackschaedler/karplus-stress-tester). **karplusplus** (MIT, 2020). [V] — [repo](https://github.com/jsteng19/karplusplus)
- **Faust Web IDE** (pushed 2026-12-16; GitHub does not recognise its licence, so check). [V metadata] — [repo](https://github.com/grame-cncm/faustide)
- **Chladni Plate Explorer**: visual only, circular plate [S]; repo shows no licence, 2025-12-04 [V metadata]. — [repo](https://github.com/wenhaoquestion/chladni-plate-explorer)
- **gregzanch/band** (MIT, 2026-01-15): browser room acoustics including 2-D FDTD, work in progress. — [repo](https://github.com/gregzanch/band)
- **khiner/MeshEditor**: GPL-3.0, 2026-12-18, native Apple Silicon app, not browser. [V metadata] — [repo](https://github.com/khiner/MeshEditor)
- **euphonics.org 7.5** [V]: two-resonance bridge model (rocking + bouncing) fitted to measured admittance, virtual bridge adjustments, 12 sound examples; no software or data download mentioned; CC BY-NC-SA 4.0. — [page](https://euphonics.org/7-5-tonal-adjustment-in-the-violin/)
- **MIT virtual violin** (April 2026) [V, news page]: finite-element model from the **Strad3D CT** of a 1715 Stradivarius plus about 1 m3 of air; plucked notes; compute cost and code not stated. The paper redirected to a login and was not read. — [MIT News](https://news.mit.edu/2026/mit-engineers-virtual-violin-produces-realistic-sounds-0429)

### Gaps
- Whether MAESSTRO still builds.

## 10. Fast mode updates when geometry or material changes

### Takeaway
For a koto-sized flat plate, no FEM mesh or precomputed table is needed: a Rayleigh-Ritz solve with smooth polynomial shapes took about 20-35 ms in plain JavaScript in my test, with thickness, density and stiffness varying over the plate. For a real shell shape, reuse modes from sampled designs as a reduced basis.

### Cited Findings
- **Umetani et al., NIME 2010 (metallophone editor)** [V]: FEM eigenanalysis runs alongside dragging at **10.7 fps with 2,196 tetrahedra, 4.2 with 3,192, 3.3 with 4,524** on a 2.5 GHz CPU. It uses shifted inverse iteration for the lowest non-zero mode only, **warm-started from the previous shape**, with rigid motions projected out. One mode, not a body's worth. — [PDF](https://www-ui.is.s.u-tokyo.ac.jp/~takeo/papers/umetani_nime2010_metallophone.pdf)
- **Maxwell, Berkeley PhD 2008** [V]: joins eigenvectors from sampled parameter values into a basis and solves the small projected (Rayleigh-Ritz) problem for the new shape. Warns that shapes can be missed where modes cluster. Separately, bell symmetry cut a 2,640-unknown solve from 16.69 min to 4.97 s on a 1.67 GHz PowerPC G4; that speed-up does not carry over to a koto. — [PDF](https://www2.eecs.berkeley.edu/Pubs/TechRpts/2008/EECS-2008-105.pdf)
- **Hafner et al. 2015** [V]: wall thickness as the design variable; quadratic thin-shell elements predict solid frequencies to 2.5% or better; reports up to 6% deviation for Umetani's approach. — [abstract](https://www.cg.tuwien.ac.at/research/publications/2015/hafner-2015-onff/hafner-2015-onff-abstract.pdf)
- **Eigendrum's in-browser solver** [V, read source]: plain JavaScript sparse FEM with a banded Cholesky factorisation and block inverse iteration with Rayleigh-Ritz; defaults of 2,600 nodes and 20 modes; its page says the solve takes **roughly 700 ms in a browser worker**. Membrane elements only, so a wood plate needs new element code, but the mesh and solver layout could be followed (non-commercial licence, section 9). — [how it works](https://eigendrum.com/how-it-works.html), [solve.js](https://github.com/BaselAshraf81/eigendrum/blob/HEAD/src/fem/solve.js)
- **Archtop guitar study** (Longo et al., JASA 2025) [S]: parametric laser-scan model; thickness changes frequencies and radiation more than bracing does; says models and code are public. — [POLIMI](https://re.public.polimi.it/handle/11311/1298758). Likely repo [polimi-ispl/archtop_guitar_thickness](https://github.com/polimi-ispl/archtop_guitar_thickness) (2024-10-15) shows no licence and no README text [V metadata]; its link to the paper is [I]. [tomate44/Archtop](https://github.com/tomate44/Archtop) is a FreeCAD plate modeller, LGPL-2.1, 2025-08-13. [V metadata]
- **Reduced-basis theory for parameter-dependent eigenproblems** [S]: [arXiv 2603.14620](https://arxiv.org/pdf/2603.14620) (Taylor reduced basis); [arXiv 2302.00898](https://arxiv.org/abs/2302.00898) (clusters and crossings); Python library pyMOR [arXiv 2003.05825](https://arxiv.org/pdf/2003.05825).

### My own rough tests (not published figures)
- Dense symmetric eigensolve in plain JavaScript (simple Jacobi, synthetic nearly diagonal matrices, same loaded machine): **80x80 in 2-3 ms, 120x120 in 9-11 ms, 200x200 in 43-56 ms** across both engines. Real matrices may need more sweeps.
- **Free orthotropic plate, Rayleigh-Ritz with products of Legendre polynomials**, thin-plate theory, plain JavaScript (Node 24, loaded machine, best of 5). Plate 1.8 x 0.25 m, 8 mm, 260 kg/m3, E along/across 7.3/0.5 GPa, G 0.4 GPa; only the 260 and 7.3 come from a source (koto_acoustics.md), the rest are placeholders. Thickness, density and stiffness all varied over the plate:

| Polynomials (length x width) | Unknowns | Build + solve | Worst frequency error, first 10 / 20 / 40 modes |
|---|---|---|---|
| 12 x 5 | 60 | 2.8 + 1.1 ms | 3.9% / 21% / unusable |
| 16 x 6 | 96 | 9.6 + 4.0 ms | 0.02% / 1.6% / 19% |
| 20 x 6 | 120 | 12.1 + 7.3 ms | 0.02% / 0.5% / 1.7% |
| 24 x 8 | 192 | 43.1 + 32.2 ms | 0.01% / 0.2% / 0.2% |

- Errors are against a 30 x 10 run of the same code (mode 40 is at 768 Hz). Separate check: with uniform wood and zero Poisson ratio, the first five lengthwise modes of the 20 x 6 run matched exact free-beam frequencies to better than 1e-7 %. Test code: `/private/tmp/claude-501/s/778184957259/scratchpad/bench/ritz.mjs` (temporary folder; copy it if wanted).
- Limits: flat rectangular plate, grain aligned with the edges, smooth property variation, no arch, walls, bridges, sound holes or air. Knots and sharp cuts would need more polynomials or a mesh. In Safari's engine (`jsc`) the 120-unknown case took 24 + 10 ms and the 192-unknown case 27 + 28 ms, with identical errors. Not run inside a browser page.

### Gaps
- No packaged, permissively licensed sparse generalised eigensolver for the browser was found (Eigendrum's is built in and non-commercial). Likely options are Eigen + Spectra compiled with Emscripten, or SciPy in Pyodide. [I, untested]

## 11. Open wood data and koto geometry

### Takeaway
**The wood data answer lives in [wood_property_datasets.md](wood_property_datasets.md).** Only items found here that were missing from that file when checked at 22:42 on 2026-12-18 are listed below.

### Cited Findings
- **Multimodal Reclaimed Timber** (Zenodo 17682667, **CC BY 4.0**, 11.6 GB, 2025-11-22) [V]: 56 reclaimed **Norway spruce** beams. `CT-volumes/*.nrrd` hold density at **0.5 mm** over the full beam; `CM-models/board_##_CM.vti` hold **CT-derived E_x, G_xy, G_xz, rho** and a mask; `.vtu` files hold grain and radial direction vectors; CalculiX modal results in `.dat`; also dynamic and bending tests. CM-models is 1.76 GB, FE-models 2.77 GB. The only open set found here with scan, stiffness and grain fields together. — [record](https://zenodo.org/records/17682667), [README](https://zenodo.org/records/17682667/files/README.md)
- **Norway spruce rheology data** (Maas and Wittel 2026, MIT, 20 MB) [V]: orthotropic elasticity in R/T/L with moisture, density, viscoelasticity, from one tree. — [record](https://zenodo.org/records/23921788)
- **Exciscope wood micro-CT**: CC BY 4.0, 31 GB, species not stated. [V] — [record](https://zenodo.org/records/13480488)
- **Procedural wood**: `procedural_knots` (SIGGRAPH 2022, **MIT**, GLSL, 2023-01-11) generates growth rings around knots; could feed a synthetic log. [V; use I] — [repo](https://github.com/marialarsson/procedural_knots). Cornell's solid-wood model derives fibre directions from growth distortions. [S] — [page](https://www.cs.cornell.edu/projects/wood/index.html)
- **Koto CT model (Coaldrake, ICA 2019)** [V]: 1.83 m koto, 2,300 DICOM slices, seven components, 966,311-element mesh; COMSOL runs reached **34 million degrees of freedom** and took up to two days, transient studies over 10 days. No statement that the geometry is available. — [PDF](https://www.pub.dega-akustik.de/ICA2019/data/articles/001444.pdf)
- **Grain direction matters** [V]: in that model the first eigenfrequency was 100, 35 or 24 Hz depending on which axis the grain followed. Measured Chladni modes were at 85 Hz (0,0) and 100 Hz (0,1). — [same PDF](https://www.pub.dega-akustik.de/ICA2019/data/articles/001444.pdf)

### Gaps
- No open koto geometry; only commercial visual models. [S] — [CGTrader](https://www.cgtrader.com/3d-models/interior/other/koto-japanese-traditional-musical-instrument)
