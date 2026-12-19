# Koto (箏) acoustics and construction for physical modelling

**STATUS: COMPLETE** (2026-12-18, second pass, for an interactive koto simulation demo; no wood will be cut). Pass 2 added: shell and back thickness, log position and grain, Coaldrake mode comparison, and section 9 'Values for a simulation'. Dropped at the coordinator's request: where a maker could measure and correct. If resumed: the paywalled items below.
- Done: construction, strings, plectra, body modes, bridge, radiation/decay, paulownia, gaps.
- Not obtained, would add most if someone can open them:
  1. Coaldrake 2020 JASA 148(5) 3153, doi 10.1121/10.0002427 + supplement (first 14 eigenfrequencies). Paywalled.
  2. Sanadzadeh 2019 PhD https://digital.library.adelaide.edu.au/dspace/handle/2440/124192 (open access, but refuses automated fetch; open in a browser). 
  3. Ando 1996 book 楽器の音響学 [Acoustics of Musical Instruments], koto chapter; Ando 1986 ICA Toronto original. Print only.
  4. Johnson 1996 "Koto Manufacture", Galpin Soc. J. 49, 38-64 (ProQuest/JSTOR only). May hold maker's thicknesses; not read.
  5. Saito 2020 PhD full text (927-point near field, shaker on the bridge). Only the summary is online.
  6. Deng et al. 2015/2022 guzheng string-bridge dynamics, J. Vib. Shock https://jvs.sjtu.edu.cn/EN/Y2022/V41/I6/70

Evidence tags: [FULL] = read in full text, [FIG] = read by eye from a figure, [ABS] = abstract/summary only, [INF] = inferred or computed by me. Most numbers come with their source in the same line; the source-by-source log at the end has more detail.

## Parameter sheet (start here)

| Parameter | Value | Status / source |
|---|---|---|
| Length x width | 181.8 cm; 23.0 (one end) / 25.4 (max) / 24.9 cm | [FIG] Ando 1986 drawing in [Coaldrake 2012 poster](https://www.comsol.com/paper/download/159347/coaldrake_poster.pdf) |
| Mass | 6.6 kg (13-string), 11.2 kg (17-string, 210 x 35 cm) | [FULL] [Kita & Seo 2026](https://www.jstage.jst.go.jp/article/ast/47/5/47_e26.32/_article) |
| Shell (甲) thickness at crown | 2.9-3.8 cm (Ando); ~2.7 and ~3.5 cm in two CT slices of another koto | [FIG] Ando drawing; [FIG, measured by me] [ICA 2019 Fig. 2](https://www.pub.dega-akustik.de/ICA2019/data/articles/001444.pdf), +-5% scale |
| Shell at shoulders / side walls | ~2-2.8 cm (vertical) / ~1.5-1.6 cm | [FIG, measured by me] same CT figure |
| Back plate (裏板) thickness | 0.7-1.2 cm (7 historical koto); ~1.0 cm in CT; ~1 cm (shop) | [FULL] [Nogawa 2011](https://rekihaku.repo.nii.ac.jp/record/1942/files/kenkyuhokoku_166_04.pdf); [FIG]; [FULL] [Karin](https://karinkoto.jp/%E7%90%B4%E3%81%AE%E3%83%A9%E3%83%B3%E3%82%AF/) |
| Longitudinal bow | up to 2.8 cm at centre | [FIG] Ando drawing |
| Braces | 4 thick, 3.0 cm, 34.8 cm pitch, + thin partition(s) near the ends | [FIG] Ando drawing |
| Soundholes | 2, underside, one near each end; ~9 x 12 cm | [FIG]; hole size [INF from drawing scale] |
| String linear density | silk 1.380, multifilament PET 1.080, monofilament PET 1.050 g/m | [FULL] [Chinen 2011](https://www.jstage.jst.go.jp/article/jte/57/3/57_3_69/_article/-char/ja) |
| Tension | ~147 N per string, all 13 similar (total ~1.9 kN [INF]) | [FULL] Chinen 2011; one rig used 216 N (below) |
| Speaking length | 0.16-1.3 m; 7th string 0.475 m | [FULL] Chinen 2011; [FULL] [Shirasuna & Nakamura 1976](https://geidai.repo.nii.ac.jp/record/2000657/files/KJ00004419011.pdf) |
| String wave impedance | 0.39 (PET), 0.45 kg/s (silk) | [INF] |
| Pluck force | ~600 gf = 5.9 N | [FULL] [Shimizu 2012](https://www.jstage.jst.go.jp/article/silk/20/0/20_47/_article/-char/ja) |
| Movable bridge | ~6 cm high, ~5 cm across the two feet (historical sets 4.6-5.2 cm high); mass UNPUBLISHED, see section 9 | [FULL] [Coaldrake 2019 ISMA](https://pub.dega-akustik.de/ISMA2019/data/articles/000063.pdf) |
| Body modes | 52, 80, 103, 132, 181, 211, 365, 405, 451 Hz (Ando); 84-85 air, 99-100 wood (Coaldrake) | [FIG]; [FULL] [Coaldrake 2019 ICA](https://www.pub.dega-akustik.de/ICA2019/data/articles/001444.pdf) |
| Modal damping of body | NOT PUBLISHED; material limit Q 140-170; stand-ins in section 9 | [INF] from wood data |
| Paulownia, along grain | rho 260 kg/m3, E 7.3 GPa, Q 170 (instrument grade) | [FULL] [Yoshikawa 2008](https://www.jstage.jst.go.jp/article/ast/29/1/29_1_41/_article) |

## 1. Construction

### Takeaway
A koto is a ~1.8 m, ~6.6 kg bowed and arched paulownia tube, hollowed from a thick plank, with a very thick top (about 3 cm at the crown, confirmed on two instruments), ~1.5 cm sides, a ~1 cm back, 3-5 internal braces, and two holes underneath. It behaves more like a braced hollow beam than like a thin soundboard.

### Cited Findings
- Dimensions as in the table: Ando's drawing reproduced on the [Coaldrake 2012 poster](https://www.comsol.com/paper/download/159347/coaldrake_poster.pdf) [FIG]; Coaldrake's own koto is 1.83 m ([ICA 2019](https://www.pub.dega-akustik.de/ICA2019/data/articles/001444.pdf)) or 186 x 25 x 7 cm on the 2012 poster [FULL].
- Interior hollowed with an adze then partly planed; curved in all directions; tapered. A box model was judged inadequate. CT segmentation gave seven parts: top plate, base plate, internal partitions, struts, bridges, feet, end plates. Grain differs by part: top plate longitudinal, internal plate and struts rotated — [Coaldrake ICA 2019](https://www.pub.dega-akustik.de/ICA2019/data/articles/001444.pdf) [FULL].
- A maker says the sound is set mainly by top-plate (甲) thickness, tuned by ear while planing: hard wood is left thinner, light wood thicker; recent instruments are made thinner and louder than older ones. No numbers given — [Kunii Kyukichi interview, SANZUI 6, 2015](https://www.cpra.jp/sanzui/sanzui06_08.pdf) [FULL].
- Traditional koto: ~182 cm, ~25 cm wide at the player's end, ~24 cm at the tail, with one fixed bridge near each end. Historical range 152-194 cm. Yamada-type and Ikuta-type differ slightly in dimensions, tail shape, parts and decoration; the Yamada type is now standard, even for Ikuta players — [Johnson 2003](https://amis.mircat.org/jamis/2003_181.pdf) [FULL].
- 17-string: 210 x 35 cm, 11.2 kg ([Kita & Seo 2026](https://www.jstage.jst.go.jp/article/ast/47/5/47_e26.32/_article)); other models 212 and 223 cm (Johnson 2003) [FULL].

- **Shell thickness, three sources.** Ando's drawing: 2.9-3.8 cm at the crown. CT slices of Coaldrake's koto, measured by me from the published figure: crown ~35 mm in one slice and ~27 mm in the other, thinning toward the shoulders; sides ~15.5 mm; back ~10 mm; cavity ~40 mm high ([ICA 2019, Fig. 2](https://www.pub.dega-akustik.de/ICA2019/data/articles/001444.pdf)) [FIG; scale assumes 25 cm width, slice positions not stated]. Edo treatise 箏曲大意抄 as quoted by Nomura: 7-8 bu = 21-24 mm for a 191 cm koto, bare shell 2.25-3 kg ([Seigensha 238](http://seigensha.net/utamakura/95-utamakura238.html); the page misprints "cm" for mm) [FULL, secondary].
- **How it varies.** The same treatise: thicker on the far (low-string) side, thinner on the player's (high-string) side, and gradually thicker from the middle to the tail. An unsourced shop page also says thin at the head, thick at the tail, but claims the back is thicker than the shell, which every measurement contradicts ([koto-shami.info](https://koto-shami.info/koto-gakki/)).
- **Back plate.** 0.8, 1.2, 0.7, 0.7, 0.9, 0.9, 0.9 cm on seven mostly Edo koto ([Nogawa 2011, Table 2](https://rekihaku.repo.nii.ac.jp/record/1942/files/kenkyuhokoku_166_04.pdf)) [FULL]. No modern maker's number except "about 1 cm" ([Karin](https://karinkoto.jp/%E7%90%B4%E3%81%AE%E3%83%A9%E3%83%B3%E3%82%AF/)).
- **Ready-made outline.** Nogawa's Table 2 gives width, side height and crown height every 30 cm for 8 koto. Popular-music koto F172 (182.5 cm): width 24.1 at the head, 23.3 / 22.8 / 22.5 / 22.0 / 21.5 / 20.5 at 30-180 cm, 20.2 at the tail; crown above floor 10.6, then 13.0 / 13.8 / 13.6 / 11.9 / 10.0 / 7.4 cm; side height incl. back ~3.1-5.1 cm [FULL].
- **Braces** (梁板, 木度): old court koto 3; modern Fukuyama koto 5, 3.2 cm wide x 1.7 cm thick; others 4 (Nogawa 2011) [FULL]. Tokyo koto 4 ([Tokyo crafts](https://www.dento-tokyo.metro.tokyo.lg.jp/items/34.html)) [FULL].
- **Grade differences.** Glued-back shells (並甲, 上甲) are somewhat thinner and speak easily; kuri-ko (刳甲), with a mitred hidden joint, are thicker and need a stronger pluck ([Kawai](https://kawai-samisen-koto.blogspot.com/2019/02/blog-post_17.html)) [FULL, shop page].
- **Making sequence.** Mark log, saw rough shell, dry outdoors (1.5-2 years; Fukuyama rule at least 12 months), shape the outer arch, hollow the underside while checking thickness, carve the 綾杉 pattern, fit braces, glue the back, sear with a hot iron, polish ([Agency for Cultural Affairs 2021](https://www.bunka.go.jp/koho_hodo_oshirase/hodohappyo/pdf/93816701_05.pdf), [Fukuyama koto](https://kougeihin.jp/craft/1415/)) [FULL].

### How the shell sits in the log (grain)
- 板目 (itame, flat-sawn) shell: cut from the outside of the log inward, outer face toward the bark. The outermost board is the "top board". 柾目 (masame, quarter-sawn) shell: cut along the radius; rarer and dearer. The pith zone is not used ([Johnson 1997](https://amis.mircat.org/jamis/1997_056.pdf)) [FULL]. Logs are 40-60 cm in diameter, slightly curved by preference (Fukuyama koto) [FULL].
- The grain runs along the instrument. Itame on top means masame-like grain on the sides, and the reverse ([Wawawork](https://wawawork.work/workerstrend/skills/1822/)) [FULL, trade article].
- The CT slices agree: ring arcs are convex upward in the shell and roughly parallel to the surface at the crown, but cut obliquely through the side walls. In the back plate the outer face is also toward the bark [FIG, my reading].
- In a model (itame): x = longitudinal (L) along the koto everywhere. At the crown, across = tangential (T), thickness = radial (R). For masame swap R and T at the crown. A closer model sets R and T from a log axis placed below the koto: R points away from that axis at each point [INF].

### Inferences
- One body model is enough for both schools; make the school difference in the plectrum and pluck position.
- Mass check: the CT sections have 85-105 cm2 of wood, so shell + back weigh 4.0-5.0 kg over 1.82 m at 260 kg/m3 (shell alone 2.8-3.8 kg). That fits the 6.6 kg total and is close to the treatise's 2.25-3 kg bare shell. **The 2.9-3.8 cm crown reading is confirmed in order of magnitude, with ~2.7 cm also occurring.**
- Good default section: 25 cm wide, 8.5 cm total height, crown 32 mm, shoulders 25 mm, sides 15 mm, back 10 mm. Thickness slider: crown 20-40 mm.

### Gaps
- No published lengthwise thickness profile in numbers. The treatise gives only the direction of change; the CT slices are not located.
- Ryukaku and unkaku: ~1.0-1.2 cm long, 0.9-1.9 cm high on historical koto (Nogawa 2011); material stiffness not found.
- No measurement of what the 綾杉 carving or the scorching does to the sound; makers' claims only.

## 2. Strings and tuning

### Takeaway
String mass, tension and length are well enough known to model directly. Three independent sources agree. String damping and bending stiffness are not measured.

### Cited Findings
- Linear densities, 147 N tension and 0.16-1.3 m speaking length: [Chinen et al. 2011](https://www.jstage.jst.go.jp/article/jte/57/3/57_3_69/_article/-char/ja) [FULL]. Each string is 4 plies; monofilament PET is 4 thick filaments twisted.
- All strings equal in length, weight and tension; polyester (Tetron) dominant since the 1950s — [Coaldrake ISMA 2019](https://pub.dega-akustik.de/ISMA2019/data/articles/000063.pdf) [FULL].
- A 17-monme silk string is ~12,200 denier (1.36 g/m). Gauge is named by weight in monme (匁) of the 13-string set — [Shimizu 2012](https://www.jstage.jst.go.jp/article/silk/20/0/20_47/_article/-char/ja), [Tokumaru 2014](https://www.jstage.jst.go.jp/article/silk/22/0/22_71/_article/-char/ja/) [FULL].
- CONFLICT: Shimizu's durability rig used 22 kgf (216 N) at 40 cm, tuned to about C; Chinen and Ishikura used 147 N. 
- Silk is nearly purely harmonic with few high partials; multifilament PET has the most high-frequency and non-harmonic content; monofilament PET lies between — [Ishikura 1996](https://www.jstage.jst.go.jp/article/transjtmsj1972/49/7/49_7_T175/_article/-char/en) [FULL].
- Loss model for silk: Kelvin-Voigt bending loss with f x viscosity constant, E = 14.3 GPa, d = 1.2 mm; no experiment — [Kamizawa 1996](https://www.jstage.jst.go.jp/article/transjtmsj1972/49/4/49_4_T92/_article) [FULL].
- Hirajoshi (平調子) in semitones from string 1: 0, -7, -5, -4, 0, +1, +5, +7, +8, +12, +13, +17, +19 — [koto score page](https://www.asahi-net.or.jp/~HB9T-KTD/music/Japan/Instrument/koto_score.html) (hobby site) [FULL].

### Inferences
Hirajoshi with string 1 = D4, A4 = 440 (pitch is relative; players often tune lower). Lengths computed for 147 N:

| String | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 斗 | 為 | 巾 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| f0 (Hz) | 293.7 | 196.0 | 220.0 | 233.1 | 293.7 | 311.1 | 392.0 | 440.0 | 466.2 | 587.3 | 622.3 | 784.0 | 880.0 |
| L, PET 1.05 g/m (m) | .637 | .955 | .850 | .803 | .637 | .601 | .477 | .425 | .401 | .319 | .301 | .239 | .213 |
| L, silk 1.38 g/m (m) | .556 | .833 | .742 | .700 | .556 | .525 | .416 | .371 | .350 | .278 | .262 | .208 | .185 |

- The computed 7th-string length (0.477 m) matches Shirasuna's independently measured bridge position (47.5 cm). This cross-check supports 147 N for PET in D tuning.
- Stiffness: solid-rod equivalents give d ~0.98 mm (PET) and 1.16 mm (silk). With assumed E = 10 GPa, PET B is ~1e-4 at 0.475 m if solid, ~4x smaller if the 4 strands slide. Upper and lower bounds only; E of the finished string is not published.
- Kamizawa's printed viscosity gives a loss factor of ~3e-5, implausibly low. Do not use it.

### Gaps
- No T60 or loss factor per partial on a rigid support; no Young's modulus of a finished Tetron string; no inharmonicity measurement. Measure: rigid bench, 147 N, 2-3 lengths.

## 3. Plectra (爪, tsume) and plucking

### Takeaway
Only a few usable numbers: ~5.9 N pluck force, ~45 degree nail angle, ~3 mm overlap. No measured comparison of square and round nails was found.

### Cited Findings
- Ikuta square nail (角爪): ivory, 17 mm wide x 25 mm long. Nail tip meets the string at ~45 degrees; their rig set ~3 mm overlap — [Chinen 2011](https://www.jstage.jst.go.jp/article/jte/57/3/57_3_69/_article/-char/ja) [FULL].
- Measured playing force ~600 gf — [Shimizu 2012](https://www.jstage.jst.go.jp/article/silk/20/0/20_47/_article/-char/ja) [FULL].
- Ikuta uses a square nail, plucks with its corner, and sits at 45 degrees to the koto; Yamada uses a rounded pointed nail (丸爪), plucks with the tip, and sits square to it — [Soundhouse article](https://www.soundhouse.co.jp/contents/staff-blog/index?post=723) [search extract, not opened in full].
- Gagaku koto: small bamboo plectrum, plucked as close to the fixed bridge as possible for volume — [Stanford Gagaku](https://gagaku.stanford.edu/en/strings/koto) [FULL].
- Thumb pluck can be nearly parallel to the floor, moving away from the player (Kita & Seo 2026) [FULL]. Coaldrake models the resultant at 45 degrees to the top [FULL].

### Inferences
- Static deflection for 5.9 N, L = 0.475 m, T = 147 N: ~0.8 / 1.8 / 3.2 mm for a pluck 2 / 5 / 10 cm from the ryukaku. Large enough for tension modulation (pitch glide) to matter.

### Gaps
- Pluck distance from the ryukaku in cm, nail stiffness and mass, contact time, and Ikuta/Yamada spectra: not found.

## 4. Body and air modes

### Takeaway
Published modes sit at ~50-450 Hz. Ando found bending modes at 52, 80, 132 and 181 Hz and skewed (bending-torsion) modes at 103 and 211 Hz. Coaldrake adds a strong air mode at ~85 Hz. No modal damping has been published.

### Cited Findings
- Ando Chladni figures: 52 Hz (2 cross nodal lines), 80 (4), 132 (5), 181 (6); 103 (2 skewed), 211 (3 skewed); 365 (4 curved); 405 and 451 (longitudinal nodal lines, i.e. the plate flexes across its width) — [poster figure](https://www.comsol.com/paper/download/159347/coaldrake_poster.pdf) [FIG].
- Coaldrake: 99-100 Hz lowest structural mode (0,1) and 84-85 Hz dominate, supported by Chladni, acoustic camera and laser vibrometer. The ICA 2019 paper calls 85 Hz both a "(0,0) mode" and an "air cavity resonance"; the 2020 JASA abstract settles on "major air mode" ([ICA 2019](https://www.pub.dega-akustik.de/ICA2019/data/articles/001444.pdf) [FULL]; [JASA 2020](https://doi.org/10.1121/10.0002427) [ABS, search extract]).
- CONFLICT: Ando has 52 and 80 Hz bending modes below Coaldrake's "first" eigenmode at 99 Hz. Coaldrake reports unexplained activity near 50 Hz and down to 24 Hz.
- FEM is very sensitive to grain direction: first eigenfrequency 100, 35 or 24 Hz depending on axis assignment (ICA 2019) [FULL].
- Floor: on tatami, 50 Hz (from the floor) and 29 Hz (6.6 kg koto bouncing on the mat; E = 4.9 MPa, 24 cm2 contact, 50 mm mat) last up to ~0.7 s. Wooden floor: 41 and 67 Hz, ~0.1 s. Tile: none — [Kita & Seo 2026](https://www.jstage.jst.go.jp/article/ast/47/5/47_e26.32/_article) [FULL].
- Borrowable, GAYAGEUM: opening or closing the underside holes moves or creates peaks at 210, 260-300, 340-380 and 490 Hz; 440 and 670 Hz do not change (wood modes); a ~100 Hz peak grows with hole area — [Ko 2004](https://www.koreascience.kr/article/CFKO200420828491811.pdf) [FULL]. Free gayageum top plate (~1.3 m): 50 Hz torsion, 57.5 bending, 97.5, 132.5, 157.5 Hz; separate peaks up to ~500 Hz, overlapping above — [Im 1998](https://koreascience.kr/article/CFKO199811920209294.pdf) [FULL/FIG].

- **Coaldrake's models, and how well they match.** Two exist: a lofted COMSOL shape (runs on a normal PC) and the CT mesh. Seven parts; grain along the length in the shell, rotated 90 degrees in the internal plate and struts ([ICA 2019](https://www.pub.dega-akustik.de/ICA2019/data/articles/001444.pdf)) [FULL].

| Case | Measured | Simulated |
|---|---|---|
| CT model, own koto, structural (0,1) | 100 Hz | 99 Hz |
| CT model, own koto, air / "(0,0)" | 85 Hz | 84 Hz |
| 2012 block model of Ando's koto (Chladni) | 50, 80, 103, 132, 181, 211 Hz | 78, 92, 89, 148, 213, 232 Hz |

  The block model found 6 of Ando's 10 patterns, with errors of -14 to +56% ([2012 poster](https://www.comsol.com/paper/download/159347/coaldrake_poster.pdf)) [FULL/FIG]. The 2020 JASA paper's supplement lists mode shapes and a curvature/length test [search extract].
- **Is the geometry published?** No mesh, CAD file or CT data was found, and the ICA paper mentions none. The JASA page refused access, so its data statement is unchecked. Rebuild the shape from Ando's drawing, Nogawa's table and the two CT slices.

### Inferences
- The 99/100 Hz match is partly a fit: the grain axis was chosen because it gave 100 Hz rather than 35 or 24 Hz.
- My beam check on the CT sections (free-free, E_L 7.3 GPa, rho 260, loaded to 6.6 kg): first bending ~100-130 Hz with the back on (shear included at the low end); with E_L 4.5 GPa ~80-105 Hz. The bare shell without a back gives ~83-92 Hz. This supports Coaldrake's ~99 Hz as the first whole-body bending mode. Ando's 52 and 80 Hz are hard to get from a closed, free koto; supports, added mass or a softer specimen may explain them. Tune the demo to Coaldrake's 85/100 Hz, not to 52 Hz.
- Coaldrake's 24 and 50 Hz activity may be floor or support coupling, as in Kita & Seo. Support conditions differ between studies, so this is unproven.
- Ando's bending series is 1 : 1.54 : 2.54 : 3.48, far from a thin free beam (1 : 2.76 : 5.40 : 8.93). Use 3-D elements or a shear-flexible (Timoshenko/Mindlin) model, not thin-plate theory.
- At 85 Hz the 1.6 m cavity is ~0.4 wavelength long, so model the air as a braced duct with two holes, not one lumped Helmholtz resonator.

### Gaps
- Modal damping, modal masses, full mode list for one instrument with stated supports, and modes with strings on (1.9 kN of compression): not available.

## 5. The movable bridge (柱, ji / kotoji)

### Takeaway
I found no published koto bridge admittance, bridge resonance, or bridge mass. This is the main gap for a bridge-centred synthesis model; section 9 gives stand-in values. What exists is bridge-driven radiation data and a useful experimental method.

### Cited Findings
- Measured bridges of a popular-music koto (F172): height 4.6-4.8 cm, shoulder height 2.8, arch height 1.8, feet 4.9 outside / 3.9 inside, shoulder width 1.9-2.0, tip 0.4, thickness 1.0 cm. Other sets: height mostly 4.6-5.2, span 5.0-5.7 cm. Rosewood or ebony with ivory tips. No mass ([Nogawa 2011, Table 4](https://rekihaku.repo.nii.ac.jp/record/1942/files/kenkyuhokoku_166_04.pdf)) [FULL].
- ~6 cm high, 5 cm across the two feet, groove on a narrow top. Ivory, plastic, wood, or wood with ivory inset. The 13th-string bridge has an extended foot — [Coaldrake ISMA 2019](https://pub.dega-akustik.de/ISMA2019/data/articles/000063.pdf) [FULL]. CONFLICT: [Ando 1993](https://www.jstage.jst.go.jp/article/ast1980/14/6/14_6_377/_article/-char/en) says 3-4 cm, in a sentence covering koto bridges and biwa frets together [FULL].
- The two feet move in a complex way in real playing, so Shirasuna & Nakamura drove a special bridge separately in the vertical and transverse directions. Both radiate, with different spectra — [1976](https://geidai.repo.nii.ac.jp/record/2000657/files/KJ00004419011.pdf) [FULL].
- The signal under the bridge has much more high frequency than the radiated sound — [Takahashi & Hashimoto 2007](https://ipsj.ixsq.nii.ac.jp/record/173234/files/IPSJ-Z69-5N-02.pdf) [FULL].
- The bridge divides the string. Pressing the far side (押し手 oshide) raises pitch; pulling it toward the bridge (引き色 hiki-iro) lowers it — Ando 1993 [FULL].
- Existing koto FEM bypasses the bridge: it applies a waveform at one contact point, or uses a half-cylinder (Coaldrake ISMA 2019) [FULL].
- Sympathetic coupling between strings is assumed absent in Coaldrake's string model (ISMA 2019) [FULL]. No source measures the far-side string segment.

### Inferences
- Minimum model: rigid body on two compliant feet about 5 cm apart, with vertical translation and rocking. Transverse string motion at ~6 cm height becomes a couple on the feet: equal and opposite foot forces of ~(6/5) x the side force. Vertical motion loads both feet in phase. This follows from geometry, not measurement.
- Because each bridge sits at its own place, every string needs its own 2x2 (vertical, rocking) admittance. It can be computed from one modal set: Y(x1,x2) = sum of phi_k(x1) phi_k(x2) x i w / (m_k (w_k^2 - w^2 + i w w_k / Q_k)). Moving a bridge only changes where phi_k is sampled.
- Order of magnitude: an infinite orthotropic paulownia plate 3.3 cm thick has point impedance ~1.7e3 kg/s, against ~0.4 kg/s for the string (E_L 7.3, E_T 0.44 GPa assumed; not valid at low frequency, where the plate is narrower than a wavelength). Average coupling is weak, so body resonances, bridge rocking and bridge-foot compliance should decide string decay.
- Far-side segment: fixed-to-fixed length minus speaking length, at about the same tension. It is undamped and can resonate. Model both segments joined at the bridge top, sharing tension with some friction.

### Gaps
- MEASURE: bridge mass; bridge blocked-feet resonances; 2x2 admittance at bridge top and at the plate, at ~5 positions along strings 1, 7 and 13. A light hammer plus accelerometer or laser is enough.
- Possible guzheng substitutes: Deng et al. 2015/2022 (string-bridge model with test), not readable from the journal page.

## 6. Radiation, spectrum, attack and decay

### Takeaway
The body radiates roughly like a line source, with a large share from the underside. Notes show two-stage decay in the fundamental, beating in the 2nd partial, and often a dominant 3rd partial.

### Cited Findings
- Bridge-driven radiation: 252 points in an anechoic room with a floor. The 250 Hz minimum positions fit a line source plus its floor reflection. Raising the koto on a bare stand costs 3.5-5.5 dB in the 250 Hz band near the instrument and adds ~0-1.5 dB at 1-2 kHz; a reflector restores most of it — [Shirasuna & Nakamura 1976](https://geidai.repo.nii.ac.jp/record/2000657/files/KJ00004419011.pdf) [FULL/FIG].
- Underneath, sound is 10-20 dB stronger between the soundholes than beyond them, with local peaks at the holes. The pattern differs between two instruments (same source) [FIG].
- Reflector geometry measurably redirects soundhole radiation — [Saito 2020](https://geidai.repo.nii.ac.jp/record/1306/files/hakuon340.pdf) [ABS].
- Partial decay, silk strings, first 0.5 s: fundamental falls fast for ~50 ms then ~12-15 dB/s; 2nd partial dips at 0.11-0.18 s and recovers by 5-12 dB; 3rd ~20-30 dB/s; 4th ~45-55; 5th-7th ~60-80; 8th-9th ~90-120 dB/s. Whole note inaudible after ~7 s — [Tokumaru 2014, Figs 6-7](https://www.jstage.jst.go.jp/article/silk/22/0/22_71/_article/-char/ja/) [FIG, +-2 dB; note pitch not stated where I read].
- "Silent" koto (hard wood, no cavity), same strings: much weaker fundamental, and the authors report shorter sustain (same source) [FULL].
- A4 pluck: 3rd harmonic strongest, visible envelope ~1.8 s (guitar 2.8 s, shamisen 1.2 s) — [Tokushima 2010](https://www.nihonkaigaku.org/library/group/tokushimadata.pdf) [FULL; one note, simple method].
- Normal playing level 65-80 dB(A) at 1.5 m (Takahashi & Hashimoto 2007) [FULL].

### Inferences
- These partial decay rates are the best available target for tuning string plus bridge losses. They include string, bridge, air and radiation losses together, so they cannot be assigned to the string alone.
- Two-stage decay and beating fit two string polarisations seeing different bridge admittance, but coupling to other strings or the far segment could do the same. No source separates them.

### Gaps
- Directivity per frequency, absolute radiated power per bridge force, and sympathetic-string levels: not found.

## 7. Paulownia (桐, kiri) compared with spruce

### Takeaway
Paulownia has about half the density of spruce, a similar sound speed, and equal or lower loss. Longitudinal E is uncertain by a factor of ~2 between sources; the cross-grain values rest on one provisional matrix.

### Cited Findings

| Source | rho (kg/m3) | E_L (GPa) | Loss |
|---|---|---|---|
| [Yoshikawa 2008](https://www.jstage.jst.go.jp/article/ast/29/1/29_1_41/_article), paulownia [FULL] | 260 | 7.3 (c = 5300 m/s) | Q 170 |
| same, Sitka spruce | 470 | 12 (5100 m/s) | Q 131 |
| same, Norway spruce | 560 | 16 (5300 m/s) | Q 116 |
| [Minato 2005](https://www.jstage.jst.go.jp/article/jsms/54/4/54_4_361/_article/-char/ja), Japanese kiri, n = 30 [FULL] | 255 (oven-dry) | 4.5 (from E/gamma 17.5) [INF] | tan d 0.0072 |
| same, quoted Sitka spruce | - | E/gamma ~25 | tan d 0.0081 |
| [Coaldrake 2012](https://www.comsol.com/paper/download/159347/coaldrake_poster.pdf) matrix [FULL] | - | 8.4 [INF, inverted] | none |

- The 2012 matrix (Voigt, GPa): C11 .2207, C22 .5115, C33 8.5605, C12 .1260, C13 .1563, C23 .2376, C44 .8192, C55 .6491, C66 .0680; marked "provisional" [FULL].
- Coaldrake's later models use an unpublished UBC report (Waltham 2015); those values are not printed in the ICA or ISMA papers [FULL].

### Inferences
- Inverting the matrix: transverse E 0.44 and 0.19 GPa; nu_LT-type 0.34-0.52; shear 0.82, 0.65 and 0.068 GPa.
- Suggested start: rho 260, E_L 7.3, transverse E and G scaled from the matrix by 7.3/8.4, Q ~150; then adjust E_L (4.5-7.3 GPa) so the first bending mode lands near 100 Hz. Minato's samples are furniture timber, which may explain the lower E.

### Gaps
- Cross-grain damping, frequency dependence of damping, and the effect of surface scorching (焼き) on a koto: not found.

## 8. What is missing (pass 1 view; stand-in values are in section 9)

### Takeaway
Strings and geometry can be taken from the literature. The bridge and all damping cannot.

### Cited Findings
- Coaldrake (2019) states that koto string behaviour "has yet to be investigated in any detail" ([ISMA 2019](https://pub.dega-akustik.de/ISMA2019/data/articles/000063.pdf)) and that Ando remains the principal source on koto acoustics [FULL].
- Who did what: Ando Yoshinori (安藤由典) did the 1986 Chladni work and the book, and led a [1988 project](https://kaken.nii.ac.jp/en/grant/KAKENHI-PROJECT-63301009) that measured koto string motion with an eddy-current sensor [ABS]. Coaldrake did the CT-based FEM; Sanadzadeh the simplified FEM. Ando Masateru (安藤政輝) is a koto player and co-author of the silk-string tone study. T. Ando, author of a 2019 ASJ report "Science of Japanese Koto", is listed separately.

### Inferences
Priority list:
1. Bridge admittance (vertical, transverse, cross) at several positions. No substitute known; if unavailable, synthesise from FEM modes plus assumed Q.
2. Bridge mass and stiffness: weigh one, or compute from a 3-D model.
3. Body modal damping: tap test. Borrowing from gayageum is possible but its papers give no damping either.
4. String damping on a rigid support: simple bench test.
5. Pluck position and release: high-speed video.

### Gaps
- Kimito Ito: two searches found no koto acoustics under this name. Obataya: no koto-specific paper found. Neither attribution is verified.
- A 2026 search cannot rule out untranslated ASJ meeting papers (e.g. Shirasuna 1966, 1969), which are not online.

---

## 9. Values for a simulation

No wood will be cut or measured, so every unmeasured quantity needs a stand-in. **Published koto values** are in the parameter sheet. Everything below is either **BORROWED** (measured on another instrument) or **ASSUMED** (my range, no source). Expose the assumed ones as sliders.

| Quantity | BORROWED (instrument, source) | ASSUMED for the koto |
|---|---|---|
| Bridge mass | Violin bridge 2.4 g ([euphonics 7.5](https://euphonics.org/7-5-tonal-adjustment-in-the-violin/), via `violin_bridge_body_physics.md`); cello ~19 g ([Zhang 2016](https://euphonics.org/wp-content/uploads/2022/03/Ailin_IC_cellobridge.pdf), same notes file) | **Default 10 g, range 5-15 g.** Volume estimate from Nogawa's dimensions gives 5-6 g for a 4.7 cm rosewood bridge, 10-12 g scaled to 6 cm (assumed mean thickness 7.5 mm, density 0.85-1.05) |
| Bridge own resonance | Violin: ~3 kHz with feet clamped, 2-3 kHz on the instrument; cello 1.2-1.5 kHz (`violin_bridge_body_physics.md`) | Rigid body below ~1 kHz; optional single resonance at 2 kHz (range 1-4 kHz), Q 5-10 |
| Bridge/body response (admittance) | One strong low guitar mode: 200 g, Q 50, a demo choice rather than a measurement ([euphonics 7.3](https://euphonics.org/7-3-multiple-strings-and-double-decays/)) | Compute from the body model with the modal sum in section 5. Expected: modal mass 1-3 kg for low bending modes (about M/4 at a free end), peak ~0.005-0.05 s/kg near 100 Hz, high-frequency level ~6e-4 s/kg (infinite plate, 3.3 cm) |
| Body mode damping | Strung concert harp, damping ratio: 54.8 Hz 5.5%, 80.9 Hz 4.8%, 123 Hz 2.5%, 152 Hz 2.3%, 162 Hz 0.9%, 169 Hz 1.4%, i.e. Q ~9-56 ([Le Carrou 2007, Fig. 4](https://www.lam.jussieu.fr/Membres/LeCarrou/Articles/A2_LeCarrou_IdentificationA0T1modes.pdf)). Upright piano soundboard: loss factor 1-3%, mean 2.3%, up to 1.2 kHz, i.e. Q 33-100 ([Ege](https://arxiv.org/pdf/1212.3068)) | **Q 15 below 100 Hz (10-25), 30 at 100-500 Hz (20-50), 40 above (30-80).** Air mode near 85 Hz: Q 20 (10-30). Never above the wood's own Q of 140-170 |
| String damping | Nylon and fluorocarbon guitar strings: tan d 0.02-0.03, E 3-4 GPa, at 10 Hz ([Kodama 2023](https://www.jstage.jst.go.jp/article/ast/44/3/44_E2244/_article)). Air loss formula for any string ([euphonics 5.4.5](https://euphonics.org/5-4-5-energy-loss-in-a-string-air-damping/)) | PET: tan d 0.02 (0.01-0.04), E 10 GPa (5-15) |
| Pluck position | None numeric. Court koto: as close to the fixed bridge as possible ([Stanford](https://gagaku.stanford.edu/en/strings/koto)) | **Default 3 cm from the ryukaku, range 1-15 cm.** 3 cm is 3%, 6% and 14% of the length of strings 2, 7 and 巾 |

Worked example, string 7 (392 Hz, 0.477 m, PET, rigid ends) with the borrowed air formula and assumed E 10 GPa, tan d 0.02 [INF]:

| Partial | 1 | 2 | 3 | 5 | 9 |
|---|---|---|---|---|---|
| Q | 980 | 1410 | 1700 | 2010 | 1870 |
| T60 (s) | 5.5 | 3.9 | 3.2 | 2.3 | 1.2 |

Body losses come on top. Check against the only koto decay data, Tokumaru 2014 (silk; note pitch not stated): 3rd partial 20-30 dB/s (T60 2-3 s), 8th-9th 90-120 dB/s (0.5-0.7 s). The upper partials above ring about twice as long as that, so raise tan d or add bridge loss until they match. Silk and PET differ, so this is a rough target.

---

## Source-by-source log (detail behind the sections above)

### Coaldrake, ICA 2019, "Measurement and modelling of the Japanese koto: Problems and solutions" — https://www.pub.dega-akustik.de/ICA2019/data/articles/001444.pdf [FULL]
- Koto is paulownia tomentosa, 1.83 m long, 13 strings. Author's professional-grade instrument.
- Measured (Chladni + acoustic camera + laser vibrometer): (0,0) at 85 Hz, (0,1) at 100 Hz. Model: lowest structural eigenmode 99 Hz (0,1); 84 Hz attributed to an AIR CAVITY resonance. These two dominate. Activity also near 50 Hz and down to 24 Hz, unexplained.
- Paper's labels are inconsistent: 85 Hz called "(0,0) mode" in one place, "air cavity resonance" in another.
- Geometry: hollowed with adze from trunk, curves in all directions, tapered along length; box model inadequate. CT: 2300 DICOM slices; 7 components (top plate, base plate, internal partitions, struts, bridges, feet, end plates). Mesh 966,311 elements; with air 34M DOF in 2 m diameter sphere, or 4.2M elements/10M DOF in cylinder.
- Density quoted 250-280 "kg/m2" (sic, must be kg/m3).
- Elastic moduli from Waltham 2015 UNPUBLISHED UBC report (values NOT printed in paper). Three grain orientations needed: top plate/body, internal plate, struts. Top plate grain longitudinal.
- First eigenfrequency for wrong grain assignment: 100/35/24 Hz for x/y/z orientation: FEM is extremely sensitive to grain direction.
- States there are few prior studies; Ando (ICA 12 Toronto 1986 "Acoustics of Sohs (Kotos)" vol 3 K1-5/6; and book Gakki no Onkyogaku 楽器の音響学 [Acoustics of Musical Instruments] 2nd ed 1996) remain principal sources.
- Other refs: Coaldrake JASA 2018 144(2):1891 and JASA 2020 (CT model); Sanadzadeh & Coaldrake JASA 2018 144(2):1753 (heuristic models); Coaldrake ISMA 2019 Detmold "Finite element modelling of Japanese koto strings".

### Not yet opened
- Sanadzadeh 2019 PhD, Univ. Adelaide, "A Musicological Study of the Japanese Koto using Heuristic Finite Element Models" https://digital.library.adelaide.edu.au/dspace/bitstream/2440/124192/1/Sanadzadeh2019_PhD.pdf (WebFetch 403; direct URL returns web-app shell)
- Takahashi & Hashimoto, IPSJ 69th, 共鳴部駆動による箏のエレキ化(第二報) [Electrifying the koto by driving its resonator, 2nd report] https://ipsj.ixsq.nii.ac.jp/record/173234/files/IPSJ-Z69-5N-02.pdf

### Kita & Seo 2026, "Sub-bass resonance in koto performance on tatami", Acoust. Sci. & Tech. 47(5) 484-487 — https://www.jstage.jst.go.jp/article/ast/47/5/47_e26.32/_article [FULL]
- 13-string koto: 182 x 26 cm, mass 6.6 kg. 17-string: 210 x 35 cm, 11.2 kg.
- Contact with floor: two wooden support bars at player's side (12 cm2 each, total 24 cm2) + two point contacts at the other end.
- On tatami: 50 Hz (starts ~15 ms after onset, ~0.2 s long) then 29 Hz (total ~0.7 s; ~ -20 dB in first 0.2 s, -25 dB over next 0.2 s, then -35 dB; minus signs lost in PDF text, so read as relative dB). Wooden floor: 41 and 67 Hz, ~ -15 dB, only ~0.1 s. Ceramic tile: none. 17-string on tatami: 26 Hz + 53 Hz. Not seen with shamisen/guitar (held).
- Model: rigid mass on spring, f = (1/2pi) sqrt(Ed S/(M L)), L = 50 mm tatami, S = 24 cm2, inferred Ed = 4.9 MPa -> 29 Hz. 17-string predicted 23 Hz vs 26 observed. 50 Hz attributed to the floor structure itself (Naruse: 54 Hz).
- Strings tested: 1st 131.4 Hz (C3), 7th 262.8 (C4), 13th 525.6 Hz (C5), A4 = 442. Sub-bass independent of string.
- Refs to chase: T. Tokushima 2010 (Nihonkai-gaku group research, Japanese: plucking position and timbre, vibration); T. Ando "Science of Japanese Koto 2019", ASJ Musical Acoustics tech rep 38(2) 7-8 (NB: T. Ando, not Yoshinori Ando).
- [INF] This probably explains Coaldrake's unexplained 24 Hz / 50 Hz taps on the real instrument.

### Coaldrake, ISMA 2019, "Finite element modelling of Japanese koto strings" — https://pub.dega-akustik.de/ISMA2019/data/articles/000063.pdf [FULL]
- 13 polyester (Tetron) strings; since 1950s standard; "all strings are now of equal length, weight and tension". Movable bridges ~6 cm high, 5 cm across the two legs. Historically wood or wood with ivory inset; ivory; now mostly plastic. 13th-string bridge has an extended leg; 2nd string may need a smaller bridge (see paper).
- Pluck approximated as resultant force at 45 deg to top plate. Box model: hollow box + 4 internal struts + 2 round soundholes; single 220 Hz string; harmonics reproduced, intermediate body peaks not. Bridge = half cylinder in the model; NO bridge admittance or string tension/density values printed.
- States string behaviour of koto "has yet to be investigated in any detail".

### Coaldrake, COMSOL Conf 2012 poster — https://www.comsol.com/paper/download/159347/coaldrake_poster.pdf [FULL text of poster; figures partly]
- Body 186 x 25 x 7 cm.
- Ando 1986 Chladni modes (as quoted on poster): 50, 80, 103, 132, 181, 211 Hz (six of his ten patterns matched). Coaldrake's block model gave 78, 89, 92, 148, 213, 232 Hz (pairing needs the figure).
- "Provisional" anisotropic stiffness matrix for paulownia (Voigt, Pa): C11 .2207e9, C22 .5115e9, C33 8.5605e9, C12 .1260e9, C13 .1563e9, C23 .2376e9, C44 .8192e9, C55 .6491e9, C66 .0680e9.
- Whole-instrument model modes (Hz) with struts and end plates: 20.8, 55.5, 61.0, 78.3, 104.2, 145.6, 163.3, ... (free box; block geometry). Order of adding parts: base -> top shell -> +base -> +end plates -> +struts.
- Longer body lowers frequencies; arch changes some modes strongly and not others.

### Engineering constants from Coaldrake 2012 matrix [INF, computed by inverting the printed matrix]
- E3 (longitudinal) = 8.40 GPa, E2 = 0.437 GPa, E1 = 0.189 GPa; nu31 = 0.52, nu32 = 0.34, nu21 = 0.56, nu12 = 0.24. Anisotropy L:T ~ 19-45:1. C44/C55/C66 = .819/.649/.068 GPa as printed (0.068 is the cross-grain "rolling shear" plane 1-2). Marked "provisional" by its author; source of numbers not stated on poster.

### Chinen, Sakaguchi, Kimura, Matsumoto, Morooka & Morooka 2011, 箏絃の撥絃耐久性の評価法 [A Measuring Method for the Durability of So-Strings], J. Textile Eng. 57(3) 69-74 — https://www.jstage.jst.go.jp/article/jte/57/3/57_3_69/_article/-char/ja [FULL] *** KEY STRING DATA ***
- Commercial koto strings, total linear density: silk 1380 tex (=1.380 g/m; 4-ply, 5216 filaments); multifilament polyester 1080 tex (1.080 g/m; 4-ply, 1311 filaments); monofilament polyester 1050 tex (1.050 g/m; 4 thick monofilaments twisted). (tex confirmed as total: 147 N/1380 tex = 0.1065 N/tex matches Table 2.)
- On-instrument tension computed by authors from measured length, linear density and f0: ~147 N (15 kgf). Ishikura 1996 also used 147 N.
- Speaking length ryukaku->movable bridge: ~0.16 m to 1.3 m. Koto length 1.8 m. 13 strings.
- Nail (tsume) contact: string axis to nail tip angle ~45 deg, nail tip protrudes ~3 mm past string edge (their rig setting, from observation). Ikuta square ivory nail 17 mm wide x 25 mm long.
- Durability (20 cm, 147 N, 180 rpm): silk 3267, multi-PET 7450, mono-PET 11428 plucks. Silk f0 drifts down gradually with plucks. Silk breaks at pluck point and at ryukaku/unkaku (push-bend wear).
- Reports literature on koto strings is tiny; cites (a) Kamizawa, Ishikura, Yamashita, Nakajima 1996 J Text Mach Soc Japan 49 T92-T95 (transverse vibration of viscoelastic string under tension: damping vs Young's modulus & viscosity, applied to koto silk); (b) Ishikura et al 1996, 49 T175-T182 (silk-like polyester strings; FFT: silk = fewer high-frequency components, near purely harmonic; polyester = more high-frequency and non-harmonic components).
- [INF] c = sqrt(147/0.00105) = 374 m/s (mono PET), 369 m/s (multi PET), 326 m/s (silk). Characteristic impedance Z = sqrt(T mu) = 0.393 / 0.398 / 0.450 kg/s. Lengths for f0 = 196 Hz: 0.954 m, 880 Hz: 0.213 m (mono PET): consistent with the quoted 0.16-1.3 m.

### Tokushima 2010, 音響解析による和楽器の特徴について [On the features of Japanese instruments by acoustic analysis] — https://www.nihonkaigaku.org/library/group/tokushimadata.pdf [FULL, koto section]
- Koto: paulownia body, "nylon" strings, ivory bridges and nails, A4 440 Hz. Time to die out ~1.8 s (guitar nylon string 2.8 s, shamisen 1.2 s, biwa 0.5 s; definition = visual envelope end, not T60). 
- Spectrum strongest at 3rd harmonic (1320 Hz), more than fundamental; monotonic fall above; broader non-harmonic content between partials than guitar or shamisen. One note, one instrument, non-calibrated student/public study. Koto plucked near support emphasises harmonics (general statement).
- NB Contrary to Kita & Seo's citation, the paper does not systematically vary plucking position.

### Takahashi & Hashimoto 2007, 共鳴部駆動による箏のエレキ化(第二報) [Electrifying the koto by driving its resonator, 2nd report] — https://ipsj.ixsq.nii.ac.jp/record/173234/files/IPSJ-Z69-5N-02.pdf [FULL]
- Piezo under 5 bridges (ebony plate / piezo / rubber). Koto played ordinarily gives 65-80 dB(A) at 1.5 m in front. Piezo (bridge-foot) signal has far more high-frequency than radiated sound; i.e. body acts as a low-pass-ish filter [their spectral comparison, qualitative].
- Feedback occurs because body vibration returns to pickups under the bridges -> bridges sit on a mobile plate.

### Shirasuna 白砂昭一 (catalogue entry only) — https://koizumi.geidai.ac.jp/?p=100528 [bibliographic]
- 1966 ASJ talk 3-2-3 pp 335-336 筝用弦における絹弦、ナイロン弦、テトロン弦の相違について [Differences among silk, nylon and Tetron strings for koto]; 1968 ICA6 Tokyo "A study of the setting-technique of string on the musical instrument Koto relating to the string properties"; 1969 ASJ 3-4-1 pp 419-420 筝用絹弦の張弦技法の研究. Contents not online.

### Minato, Ito & Sugawara 2005, キリ材の伝統的用途における合目的性 [Rationality of Kiri Wood in Traditional Uses], J. Soc. Mat. Sci. Japan 54(4) 361-364 — https://www.jstage.jst.go.jp/article/jsms/54/4/54_4_361/_article/-char/ja [FULL] *** KEY WOOD DATA ***
- Free-free flexural test, 2(T) x 12(R) x 150(L) mm strips, 20 C 65% RH, n=30 per source. Longitudinal only.
- Japanese (Aizu): oven-dry s.g. 0.255, E/g 17.5 GPa, tan d 7.17e-3. American: 0.277, 17.9, 7.32e-3. Chinese: 0.242, 18.2, 7.27e-3.
- Sitka spruce reference quoted: E/g ~25 GPa, tan d 8.1e-3. Acoustic converting efficiency sqrt(E/g)/(g tan d): kiri 1.37-1.62 x spruce.
- [INF] EL (Japanese) ~ 17.5 x 0.255 = 4.5 GPa on oven-dry s.g. (slightly more with air-dry density). This is about HALF the 8.4 GPa implied by Coaldrake's 2012 provisional matrix -> contradiction; prefer Minato for EL, use matrix only for ratios. Samples are furniture timber, not graded koto tops. Q_material ~ 1/tan d = 137-140.

### Ando 1986 (ICA 12 Toronto, K1-5 "Acoustics of Sohs (Kotos)") — figures as reproduced on Coaldrake 2012 poster, https://www.comsol.com/paper/download/159347/coaldrake_poster.pdf [read from reproduced figure; original not seen]
- Chladni mode list (Hz): 52, 80, 103, 132, 181, 211, 365, 405, 451 visible (poster text says "ten" patterns and 50 Hz; figure says 52 Hz). 
- Shapes: 52 = 2 transverse nodal lines (1st bending of free beam), 80 = 4 nodal lines, 132 = 5, 181 = 6 nodal lines (higher bending). 103 = 2 skewed nodal lines, 211 = 3 skewed nodal lines (bend-torsion type), 365 = 4 curved nodal lines; 405, 451 = modes with longitudinal nodal lines (cross-plate motion), localised.
- Drawing dimensions (cm): braces 3.0 thick spaced 34.8; first chamber 16.7; end wood 4.2 / 1.2; top plate thickness at centre 2.9-3.8 (!).
- Ando drawing, full readings (cm). Length 6 x 30.3 = 181.8 (= 6 shaku). Width 23.0 (one end, rounded end), 25.4 (max, at ~110 cm from that end), 24.9 (other end). Top-to-baseline heights at stations 0, 30.3, ... 181.8: 3.8, 5.5, 6.8, 7.5, 7.4, 6.3, 4.1. Baseline-to-bottom-plate gap (longitudinal bow) at the 5 inner stations: [1].5, 2.4, 2.8, 2.6, [1].4 (leading "1" illegible; inferred from scale). 4 thick braces (3.0 cm) at 34.8 cm pitch + one thin partition at 16.7 cm from the first end; end block 4.2 at that end, 1.2 partition near the other. 2 soundholes, one near each end, underside. Cross-section: vertical sides then arched top, integral corner fillets.
- [INF, from drawing scale] side-wall height ~4.0-4.9 cm; arch rise above side ~3.9 cm; total section height at centre ~8.6 cm; plate thickness at crown 2.9-3.8 cm as labelled.  Bottom-plate thickness not labelled.
- [INF] Bending series 52:80:132:181 = 1:1.54:2.54:3.48, versus Euler-Bernoulli free beam 1:2.76:5.40:8.93. So koto bending modes are NOT thin-beam-like (shear flexibility, low G/E wood, bowed and braced box, air coupling); a thin-beam or thin-plate body model will misplace modes.

### Yoshikawa, Shinoduka & Senda 2008, "A comparison of string instruments based on wood properties: Biwa vs. cello", Acoust. Sci. & Tech. 29(1) 41-50 — https://www.jstage.jst.go.jp/article/ast/29/1/29_1_41/_article [FULL, relevant parts] *** KEY WOOD DATA ***
- Table 2 (best-quality instrument wood, along grain; measured near f): paulownia f=569 Hz, rho=260 kg/m3, E=7.3 GPa, Q=170, c=5300 m/s, rho/c=0.049 kg s/m4, cQ=9.0e5 m/s. Sitka spruce: 470, 12, 131, 5100, 0.092, 6.7. Norway spruce: 560, 16, 116, 5300, 0.11, 6.2. Paulownia data come from their ref [8].
- So kiri ~ 45-55% the density of spruce, same c, higher Q (170 vs 116-131), half the rho/c. 
- Text: "left-hand sections of the koto string are important to produce vibrato and interpolate semitones by pressing". Low density said to suit weakly plucked, very large body.
- [INF] E/rho = 28 GPa here vs 17.5 GPa (Minato, furniture-grade). EL therefore ranges 4.5 - 7.3 - 8.4 GPa across sources; tan d 0.0059 (1/170) - 0.0073.

### Ando 1993, "On several peculiar structural devices of Japanese musical instruments" J. Acoust. Soc. Jpn (E) 14(6) 377 — https://www.jstage.jst.go.jp/article/ast1980/14/6/14_6_377/_article/-char/en [FULL, koto section]
- Koto bridge "Ji" (koto) and biwa frets "Juh" "3 to 4 cm in height" (stated jointly). [Conflict: Coaldrake ~6 cm.] They set vibrating length AND control tension. Oshide 押し手: press non-vibrating side of string down (raises pitch); Hiki-iro 引き色: pull non-vibrating part toward bridge (lowers pitch).
- [INF] So string must be able to slide/transfer tension across the bridge top: model the two segments as sharing tension.

### Ando KAKEN 63301009 (FY1988), 邦楽と洋楽の間における音楽情報特徴量の比較研究 [Comparative study of music information features between Japanese and Western music], PI 安藤由典, Kyushu Inst. of Design — https://kaken.nii.ac.jp/en/grant/KAKENHI-PROJECT-63301009 [ABS]
- Koto string vibration measured with non-contact eddy-current sensor, adequate linearity/accuracy; no numbers on page.

### Dead ends
- JP4010001B2 (bridge rail/aux parts patent): no acoustic or dimensional data.
- "Kimito Ito" koto acoustics: two searches, nothing found; cannot verify this person worked on the koto.
### Saito Shun 齋藤峻 2020 PhD (Tokyo Univ. of the Arts), 箏の合奏に適した立奏台(反射板)の音響特徴が演奏と録音へ与える影響 [Effect of acoustic characteristics of standing-play stands (reflectors) for koto ensemble on performance and recording] — https://geidai.repo.nii.ac.jp/record/1306/files/hakuon340.pdf [ABS only; repository holds summary only]
- Anechoic measurement of 17 reflector patterns under the koto; reflector 170 cm wide x 53 cm high at 60 deg; gap of 15 cm at the top made soundhole radiation go most strongly to the rear; central opening of +-30 cm changed levels notably, lowering >1000 Hz at rear. So underside soundhole radiation is a significant part of what listeners hear; stand geometry is a filter.

### Shirasuna 白砂昭一 & Nakamura 中村俊一 1976, 箏の立奏台に関する研究: 反射板取付の効果 [A Study on the Stand of the So (Koto): effect of fitting a reflector], Tokyo Geidai Music Faculty Annual vol 2 — https://geidai.repo.nii.ac.jp/record/2000657/files/KJ00004419011.pdf [scanned, 34 pp; reading next]
- (Saito, cont.) Method: vibration exciter attached to the koto's movable bridge (柱) as repeatable source; 63 mics moved to cover 927 points near the instrument. Full data only in the thesis itself (not online in the repository file). Credits Shirasuna et al. (1975) with inventing the reflector stand ("Acanthus type").
- Shirasuna & Nakamura 1976, pp 63-80 read [FULL text of part 1; figures read by eye, +-1-2 dB; listening-test part 2 skimmed] *** BEST BRIDGE-DRIVEN RADIATION DATA FOUND ***
  - Method: small electromagnetic exciter (white noise) on a purpose-made experimental BRIDGE (two-footed block) on the 7th string at its normal place, 47.5 cm from ryukaku; driven separately "vertical" and "transversal" because the motion of the two feet is complex in real playing. Anechoic room 135 m3 with plywood floor; 252 points at 0.5 m pitch over 4 x 3.5 x 2.1 m + player's head point; octave bands 125-4000 Hz.
  - Seated (koto on floor): 250 Hz band falls smoothly to ~ -14/-15 dB at 3 m from the 0 dB reference (50 cm, height 60 cm); both drive directions similar shape.
  - On 60 cm stand without reflector: deep minimum (~ -20 dB) at ~1.5 m in the 250 Hz band, at the positions predicted by treating the koto as a LINE SOURCE (cylindrical waves) plus floor image. Mean over 252 points relative to seated: vertical drive 125 Hz +1, 250 Hz -3.5, 500 Hz -1.5, 1k +1.5, 2k +1.3, 4k -0.3 dB; transverse drive -2, -5.5, -4, 0, +0.6, +0.7 dB. With reflector: vertical +2, +0.5, +0.5, +2.4, +2, +2.2; transverse -0.8, -2.2, -1.8, +1, +1.2, +1.3 dB.
  - Level 20 cm under the bottom plate along centre line: raised across the whole span between soundholes, about 10-20 dB above the ends; local peaks at soundholes (esp. 500-1000 Hz, foot-side hole), and differs between two instruments (A, B). 4 kHz band weakest. Transverse drive gives much less 2-4 kHz under instrument A.
  - Player's head hears a different balance from listeners.
  - No admittance or force calibration given: radiation data are relative.
  - Seated/stand/reflector tests used hirajoshi tuning.

### Shimizu, Tokumaru & Kaneko 2012, 国産蚕品種による絹箏弦の開発: 繭品種による絹弦の物理的特性 [Development of silk koto strings from Japanese silkworm races: physical properties], J. Silk Sci. Tech. Jpn. 20, 47-52 — https://www.jstage.jst.go.jp/article/silk/20/0/20_47/_article/-char/ja [FULL]
- Koto strings sold by weight: 17 and 17.5 monme (匁) silk strings; a 17-monme string ~ 12,200 denier (= 1356 tex = 1.356 g/m [INF conversion]; agrees with Chinen's 1380 tex). ~390 raw silk threads of 31 denier, plied, twisted, coated with glue/starch.
- PLUCK FORCE: measured value of force when a player actually plucks ~600 g (gf) -> ~5.9 N. 
- Test rig: base 1.2 m, bridge 40 cm from ryukaku, tension set at 22 kgf (216 N), tuned about C (A=440 ref). [INF: C5 at 0.40 m gives ~237 N for 1.356 g/m: consistent.] Higher than the 147 N of Chinen/Ishikura.
- Raw silk thread Young's modulus ~1260-1383 kg/mm2 (12.4-13.6 GPa) — thread, NOT the twisted string. Silk strings stretch and drop from C to B during playing.
- Companion 2014 paper 22, 71 (tone; "mute" low-resonance koto) https://www.jstage.jst.go.jp/article/silk/22/0/22_71/_article/-char/ja/ - scanned, not yet read.

### Hirajoshi 平調子 intervals — https://www.asahi-net.or.jp/~HB9T-KTD/music/Japan/Instrument/koto_score.html [FULL; hobby site]
- Semitones relative to string 1 (strings 1..10, 斗, 為, 巾): 0,-7,-5,-4,0,+1,+5,+7,+8,+12,+13,+17,+19. Kumoi 雲井: 0,-7,-6,-2,0,1,5,6,10,12,13,17,19. String 1 may alternatively be an octave below string 5.
### Kamizawa, Ishikura, Yamashita & Nakajima 1996, 張力下の粘弾性弦の横振動解析 [Analysis on transverse vibration of visco-elastic strings under tension], J. Text. Mach. Soc. Japan 49(4) T92-95 — https://www.jstage.jst.go.jp/article/transjtmsj1972/49/4/49_4_T92/_article [FULL] *** STRING DAMPING MODEL ***
- Model: stiff string with Kelvin-Voigt loss: I*mu*y_xxxxt + E*I*y_xxxx - S*y_xx + rho*A*y_tt = 0 (pinned ends). Modal decay xi_n = I*mu*(n pi/l)^4 / (2 rho A); freq ~ (n pi/l) sqrt(S/(rho A)).
- Silk koto string example: E = 14.3 GPa, viscosity mu = 671 Pa s at 100 Hz, with f*mu = const (i.e. constant loss factor), from older fibre data (Fujino et al.); string d = 1.2 mm, l = 1 m, S = 300 N assumed. Treats string as glued parallel filaments. No experimental validation (authors say so).
- [INF] loss factor = 2 pi f mu / E = 2pi*100*671/14.3e9 = 2.9e-5: implausibly low for silk; suspect unit/prefix error (or intentionally tiny). Do not use mu without re-measuring.
- [INF] f*mu=const means internal friction loss factor constant with frequency; bending-loss-only models underpredict damping at low partials (air + bridge dominate).

### Ishikura, Yamashita, Torigai, Taniyama, Kamizawa & Nakajima 1996, シルクライクポリエステル繊維を用いた琴弦の試作 [Trial makings of koto strings using silk-like polyester], J. Text. Mach. Soc. Japan 49(7) T175-182 — https://www.jstage.jst.go.jp/article/transjtmsj1972/49/7/49_7_T175/_article/-char/en [FULL, spectra seen only as scans]
- Rigid bench, 40 cm, 147 N, released by cutting thread holding a 1 kg mass at string centre (i.e. 9.8 N step release), mic 5 cm. Compared silk, 2 silk-like PET, multifilament PET, monofilament PET (4 monofilaments twisted).
- Silk: fewest high-frequency components, spectrum nearly only harmonics; mono PET next; multifilament PET and silk-like B most high-frequency content and many non-harmonic components. High partials decay faster in all. 

### Tokumaru, Kaneko, Ando Masateru, Kamekawa & Shimizu 2014, 国産蚕品種による絹箏弦の開発: 繭品種による絹弦の音色特性 [Development of silk strings from Japanese silkworm races: tone properties], J. Silk Sci. Tech. Jpn. 22, 71-79 — https://www.jstage.jst.go.jp/article/silk/22/0/22_71/_article/-char/ja/ [FULL, scanned; numbers below READ BY EYE off Figs 6-7, +-2 dB] *** PARTIAL DECAY DATA, with and without resonant body ***
- "Silent koto" サイレント箏: hard wood, NO cavity, modified end pin area, made to suppress body resonance; same silk strings on normal koto and silent koto. Mics at 20 cm, 50 cm, 1 m. Partials 1-9 in 1/12-octave bands, first 0.5 s. Tone fully gone after ~7 s (authors). Pitch of analysed note not found in the pages as read. Strings were 17.5 monme. String gauge number = total weight in monme of the 13-string set.
- Normal koto: fundamental peaks at ~0.1 s, then drops fast (~5 dB in 50 ms) and settles to ~12-15 dB/s (e.g. A1: -32 dB at 0.2 s, -36 at 0.49 s) => TWO-STAGE decay. [INF T60 of late part ~4-5 s.]
- 2nd partial: deep dip near 0.11-0.18 s followed by 5-12 dB recovery and broad maximum at ~0.3 s in most strings => BEATING / mode coupling, period >~0.3 s.
- 3rd partial: often the strongest (agrees with Tokushima), decay ~20-30 dB/s. 4th ~45-55 dB/s; 5th-7th ~60-80 dB/s with ripples; 8th-9th ~90-120 dB/s.
- Silent koto: fundamental 10-25 dB weaker (peaks ~ -37 to -45 vs ~ -22 to -28 dB, levels normalised by playback only, so compare with the other partials), 2nd & 3rd partials dominate; text states fundamental weak and all partials die faster. [INF faster decay on a body-less koto conflicts with "more body mobility = faster decay" and may come from different end/pin fittings or weaker fundamental hitting the floor; treat with care.]

### Coaldrake 2020 JASA 148(5) 3153-3170, doi 10.1121/10.0002427 [ABS via search snippet only; paywalled/403 on ouci]
- "identifying 100 Hz as the first eigenmode and 85 Hz as a major air mode"; supplement has eigenfrequencies for the first 14 eigenmodes + views of the first 8. GET THIS for mode list: not obtained.
### Johnson 2003, "Traditions Old and New: ... Japanese Koto-Related Zithers", JAMIS 29 — https://amis.mircat.org/jamis/2003_181.pdf [FULL, dimension passages]
- Traditional koto: 13 strings; ~6 shaku (182 cm) long; ~25 cm wide at head (player end), ~24 cm at tail; arched in length and width; half-tube soundboard + backboard; fixed bridge near each end; one movable bridge per string. Historical length range 152-194 cm ("honken" measure). Kansai ken 6.5 shaku (1.97 m) vs Kanto 6 shaku (1.82 m).
- Ikutagoto vs yamadagoto: differ slightly in length, tail shape, parts, decoration; yamadagoto is now standard EVEN FOR IKUTA PLAYERS -> in modern practice one body model is enough; school difference = plectrum + posture.
- Bass 17-string models: 212 cm, 223 cm (Miyama electric). Johnson's "Koto Manufacture", Galpin Soc. J. 49 (1996) probably has plate thicknesses; not accessed.
- Gagaku koto (https://gagaku.stanford.edu/en/strings/koto [FULL]): ~190 x 25 cm; small bamboo plectrum; plucked as close as possible to the fixed bridge.

### Candidates for BORROWED data
- KAIST 1998 modal analysis violin + gayageum https://koreascience.kr/article/CFKO199811920209294.pdf ; SNU 2004 gayageum body resonance hole https://www.koreascience.kr/article/CFKO200420828491811.pdf ; Deng et al guzheng string-bridge dynamics J. Vib. Shock 2015 34(18) 166 https://jvs.sjtu.edu.cn/EN/Y2015/V34/I18/166 ; 2022 41(6) 70 https://jvs.sjtu.edu.cn/EN/Y2022/V41/I6/70
### BORROWABLE: Ko, Noh & Sung 2004 (Seoul Nat. Univ.), 산조 가야금 몸체의 공명 혈의 역할에 관한 연구 [Study on resonant holes of the sanjo gayageum], Acoust. Soc. Korea conf. 23(2s) 279-282 — https://www.koreascience.kr/article/CFKO200420828491811.pdf [FULL] (GAYAGEUM, not koto)
- Impact-hammer + microphone response of a body with 3 underside holes. Peaks (Hz), holes open: 135,150,210,290,370,440,490,670; all blocked: 260,340,440,560,670; only centre hole open: 90,220,270,380,440,480,670; only centre blocked: 300,340,440,670. => 210 & 490 only with centre hole open; 260-300 shifts with small holes; 440, 670 = wood modes, insensitive to holes; 560 only when sealed.
- Experimental body, one centre hole enlarged 0/1.5/6/18/35 cm2: peak near 100 Hz grows with hole area => Helmholtz-like ~100 Hz. Peaks near 330 and 450 Hz shift by 20-40 Hz without a simple pattern.
### BORROWABLE: Im et al 1998 (KAIST), 바이올린과 가야금의 모드해석 [Modal analysis of violin and gayageum] — https://koreascience.kr/article/CFKO199811920209294.pdf [FULL] (GAYAGEUM soundboard/top only, free edges, no strings)
- 374 impact points (4 x 2 cm grid); clear separate modes up to ~500 Hz, merging above by damping/overlap. First six mode shapes are flat-plate-like, incl. ~50 & 57.5 Hz (close pair), 97.5, 157.5 Hz. No damping values.
### Deng et al 2015 / 2022 guzheng string-bridge dynamics (J. Vib. Shock): abstract placeholders, PDFs not reachable from the page. NOT READ. Most promising place for a movable-bridge FE model + test.


## Pass 2 log (detail behind sections 1, 4, 5 and 9)
### Johnson 1997, "The Koto: Musical Instrument, Material Culture, and Meaning", JAMIS 23, 56ff — https://amis.mircat.org/jamis/1997_056.pdf [FULL, construction sections; same author as the Galpin paper]
- Where the shell comes from: itame 板目 (=mokume) shell: board taken progressively from outside of log inward, with the board's UPPER surface facing the OUTSIDE (bark side) of the log. Outermost board = uwakko "top board", next = nibanko "second board", ... per log size (citing Kishibe 1982). Masame 柾目 shell: from around the radius, one long side facing the log centre; only one grade. Pith zone unusable: too soft and wrong shape. Tamamoku 玉杢: rare, top grade.
- Underside carvings: none (basic), sudareme 簾目 straight lines (standard), ayasugi 綾杉 herringbone (better), komochi-ayasugi 子持綾杉 double herringbone (best), asagata 麻型. "often understood to improve the sound"; Johnson treats them also as hidden decoration.
- Back attachment: betazuke (back's edges visible on long sides; used with namiko shell whose tail end is scooped through then plugged; faster) vs tomezuke (edges hidden; used with kuriko shell with intact tail; better grade). Back may be itame or masame.
- Yamadagoto: ~182 cm; 23 cm at tail, 25 cm at head. Height from ground to soundboard edge: ~9.5 to >18 cm; highest 40-70 cm from head.
- NO plate thickness given in this paper. Galpin 1996 still closed (ProQuest/JSTOR).
### Fukuyama koto official process — https://kougeihin.jp/craft/1415/ (Japanese) [FULL; trade/government craft site]
- Legal craft specification: shell sawn (甲挽き) then air-dried outdoors >=12 months; rough hollowing 荒ぐり then finish hollowing by HAND 仕上げぐり; underside carved ayasugi or komochi-ayasugi; assembly "tome-ko" or "kuri-ko"; shell and back seared with a hot iron 鏝; polished with ibota wax & uzukuri brush; shell and back both paulownia.
- Logs: Japanese or North American, top-end diameter 400-600 mm, slightly curved preferred; judged on rings, curvature, knots, then marked (墨付け) for sawing. Drying 1-3 years outdoors through several rainy seasons, then kiln drying.
- Order: saw -> dry -> hollow (copying planer for roughing) -> carve inside -> fit back (板付け) -> sear -> polish -> decorate (ryukaku, kashiwaba, legs, bridges) -> fittings/level.
- No thickness numbers.
### SANZUI interview with Kunii (already logged): workshop HAS a thickness gauge, but "figures are only a guide; the heavier (wood) ..." - judged by plane sound and knocking.
### Tokyo koto: https://www.dento-tokyo.metro.tokyo.lg.jp/items/34.html and https://kougeihin.jp/craft/tokyo-koto [FULL, process passages]
- Outer top planed to a gentle sphere: mukuri (lengthwise bow) + yamagata (crosswise arch). UNDERSIDE cut with adze, finished with outer-round plane; ayasugi chiselled; FOUR crossbars (桟木), end boards (関板) and string partition (糸じきり) let in. [Agrees with Ando's 4 braces + partitions.]
- "Maker adjusts the shell thickness while cutting the inside" because kiri hardness varies with origin. No numbers.
- Fusakichi 房吉 set length to 6 shaku (3 sun shorter), made the koto thicker and increased the bow, to raise loudness.
### Karin (koto shop), "琴のランク" (koto grades) — https://karinkoto.jp/%E7%90%B4%E3%81%AE%E3%83%A9%E3%83%B3%E3%82%AF/ [FULL page; trade source]
- BACK PLATE ~1 cm: on a nami-ko 並甲 the edge of the back board is visible as "about 1 cm" at the bottom of the side. FIRST number found for back thickness (edge thickness, one trade source).
- Kuri-ko 刳甲: shell and back mitred at 45 deg, joint hidden. Masame denser, "even" tone; needs thick straight logs.
### Agency for Cultural Affairs 文化庁, 2021 designation of koto making — https://www.bunka.go.jp/koho_hodo_oshirase/hodohappyo/pdf/93816701_05.pdf [FULL, koto passage; best official source on process]
- Shell ~180 cm, back "nearly flat" 裏板 glued on. Order: mark log by its stance (木取り) -> saw rough shell 荒甲 -> sun-dry 1.5-2 YEARS to draw out tannin/aku -> 甲削り (outer arch) -> 中刳り (hollow underside WHILE CHECKING THICKNESS) -> 綾杉彫り -> let in crossbars (木度 / サン) -> glue back -> sear -> polish -> fittings. No thickness.
### Other trade pages [FULL pages, no citations in them]
- Kawai (https://kawai-samisen-koto.blogspot.com/2019/02/blog-post_17.html): 上甲 (glued-on back) shells are "slightly thinner", speak easily with light touch; kuri-ko shells THICKER, need more force, wider dynamic range.
- Wagakki-ichiba (https://www.wagakki-ichiba.com/kototisiki.htm): 2-3 years shade drying; same order.
- Wawawork (https://wawawork.work/workerstrend/skills/1822/): masame cut uses the log RADIUS (tree >=60 yr), itame >=30 yr; if top is masame the SIDES show itame and vice versa; drying ~3 years; after searing, temporary strings are fitted, tone checked, and inside re-cut if needed. [Useful: grain rotates ~90 deg between crown and side.]
- koto-shami.info (https://koto-shami.info/koto-gakki/): claims shell thinner at head, thicker at tail, and back THICKER than the shell. Unsourced, contradicts Karin ~1 cm back and Ando 2.9-3.8 cm shell. LOW confidence.
- Rekihaku report 166 (https://rekihaku.repo.nii.ac.jp/record/1941/files/kenkyuhokoku_166_03.pdf): turned out to be BIWA, not koto. Biwa body shell 1.9 cm, 1.8-2.1 cm recommended; not a koto value.
### KEY: shell thickness from the Edo-period koto treatise Sokyoku Taiisho 箏曲大意抄, quoted and converted by Nomura Seiho, Seigensha no. 238 (1999) — http://seigensha.net/utamakura/95-utamakura238.html [FULL page; secondary quotation of the treatise]
- For an "Akigiri" koto of 6 shaku 3 sun (191 cm): shell THICKNESS 7 or 8 bu (= 21-24 mm; the page prints "21-24 centimetres", an obvious unit slip); bare shell mass 600-800 momme (2.25-3 kg).
- VARIATION: thick on the far side (low-string side), thin on the near side (the 巾/highest-string side, next to the player); hollowed so it gets gradually thicker from the middle toward the tail 竜尾.
- So two sources (this + unsourced koto-shami.info) say thicker toward the tail. The author says the treatise drawing looks almost like a present-day koto.
- Nomura wonders whether the low mass is because back/ryukaku are not fitted; and comments that thickness seems to allow for the bow.
### Coaldrake model: what is published (ICA 2019 re-read, https://www.pub.dega-akustik.de/ICA2019/data/articles/001444.pdf) [FULL]
- TWO models kept: lofted COMSOL model (outer loft minus inner loft, end plates, struts, holes cut by shaped cylinders; later corrected with CT internal dimensions; runs on normal PC) and CT mesh. Paper says side-wall thickness and interior could not be had without CT, but prints NO thickness value.
- Grain: three orientations. Top plate/body: grain along length. Internal plate and struts: matrix rotated by pi/2 (struts in Y-plane, other parts in Z-plane).
- Top plate cut from the natural curve of the trunk side; bottom plate & struts from internal section of the trunk.
- Comparison: only two modes: (0,1) 100 Hz measured vs 99 Hz model; 85 Hz measured [called (0,0) mode] vs 84 Hz air cavity in model. The grain orientation (x) was CHOSEN because it gave 100 Hz, so the 99/100 match is partly a fit, not a prediction [INF].
- No statement of geometry/mesh availability in this paper. JASA 2020 page (pubs.aip.org) returned 403; not retried. Search extract: supplement covers curvature/length test and mode shapes; nothing seen about a mesh or CAD file.
### Leads, both followed up below: (1) CT cross-sections in Coaldrake ICA 2019 Fig. 2 show shell, side and back thickness, being measured in pixels; first look: crown ~35 mm, side ~16 mm, back ~11 mm if width = 25 cm. (2) Rekihaku report 166-04 (https://rekihaku.repo.nii.ac.jp/record/1942/files/kenkyuhokoku_166_04.pdf), Nogawa 2011, measured 8 historical koto incl. back thickness 裏板厚み 0.8 / 1.2 / 0.7 cm and 13 sets of bridges. (3) guzheng damping paper sv2656.
### KEY: CT cross-sections of Coaldrake's koto measured in pixels [FIG, measured by me from Fig. 2(a) of https://www.pub.dega-akustik.de/ICA2019/data/articles/001444.pdf rendered at 600 dpi; scale NOT printed, I assume 25 cm width for the left section (1131 px)]
- Left section: crown >=35 mm (top edge may be clipped), centre half 33-36 mm, falling to ~28 mm (vertical) near the shoulders; side walls ~15.5 mm; back ~10 mm; cavity height at centre ~40 mm; total height ~86 mm. Small rounded grooves at the inner upper corners.
- Right section (width 1064 px; 23.5 cm if same scale): crown ~27 mm, 23-27 mm over the centre, ~19 mm near shoulder; sides ~16 mm; back ~10.5 mm; total height ~78 mm.
- +-5% from the width assumption, +-1 mm from edges. Where along the length the two slices sit is not stated. Crown differs by ~8 mm between them => strong lengthwise variation.
- CONFIRMS Ando's 2.9-3.8 cm crown as the right order for a modern koto, by a second, independent instrument.
### KEY: Nogawa 野川美穂子 2011, "紀州徳川家伝来楽器の箏について" (Koto of the Kishu-Tokugawa heirloom), Rekihaku Research Report 166, 189ff — https://rekihaku.repo.nii.ac.jp/record/1942/files/kenkyuhokoku_166_04.pdf [FULL for tables 2 & structure passage]
- 8 historical koto (mostly Edo). BACK THICKNESS measured: 0.8, 1.2, 0.7, 0.7, 0.9, 0.9, 0.9 cm (one not measurable). Side height INCL. back: mostly 3.3-4.7 cm along length (range 3.1-5.1). Shell thickness NOT measured.
- Full width/height profile at 30 cm steps in Table 2 (e.g. F172 "Matsukaze", a popular-music koto, 182.5 cm: width 24.1 head, 23.3/22.8/22.5/22.0/21.5/20.5 at 30..180, 20.2 tail; top height above floor 10.6, 13.0, 13.8, 13.6, 11.9, 10.0, 7.4). Usable as ready geometry.
- Soundholes ~7.5-9.8 x 10.6-13.8 cm.
- Crossbars (梁板/木度): old court koto 3; modern Fukuyama koto 5, 3.2 cm wide x ~1.7 cm thick; others 4, some with extra props. Treatise: 5. Function: hold body against string tension; without them "muffled voice" and weak back (Gakkaroku 1690).
### Rejected: guzheng paper sv2656 (https://pdfs.semanticscholar.org/6f98/008c9fbe4fae8c10f3b7a6550d6d24300f75.pdf) says it determined modal damping but prints NO damping values; several numbers look implausible (120 dB levels, 250 ms pluck). Not used.
- Nogawa 2011 Table 4, BRIDGES (13 sets, cm). Popular-music koto F172: height 4.6-4.8; shoulder height 2.8; arch height 1.8; feet outer/inner span 4.9/3.9; shoulder width 1.9-2.0; tip 0.4; max thickness 1.0. Court koto sets: height mostly 4.6-5.2, span 5.0-5.7, thickness 1.0-1.5. Rosewood/ebony with ivory tip. NO MASS given. [FULL]
- CT figure, grain [FIG, my reading]: in the shell the growth-ring arcs are convex upward (log centre lies below), i.e. outer face toward the bark, agreeing with Johnson. In the back board arcs are concave upward: its outer face also toward the bark. Rings run roughly parallel to the surface at the crown but cut obliquely through the side walls. So in the plate frame the weak directions rotate: radial = through-thickness at the crown, tangential = across; toward the sides this mixes. Lower-left corner shows a mitred joint (tome/kuri-ko type).
### Borrowable damping (pass 2)
- PIANO soundboard, Ege et al., arXiv 1212.3068 (https://arxiv.org/pdf/1212.3068) [FULL, damping part]: modal loss factor 1-3% up to ~1.2 kHz (mean 2.3%), i.e. Q ~33-100, mean ~43; more above 1.2 kHz where radiation is efficient. Upright, spruce.
- Guitar Q 20-60 (Richardson et al., Inst. of Acoustics): SEARCH EXTRACT ONLY; the PDF link now returns "Not found".
- Pluck position and koto bridge mass: 2 + 2 targeted searches (Japanese & English), nothing numeric.
- STRING material damping, GUITAR strings, Kodama et al. 2023, Acoust. Sci. & Tech. 44(3), https://www.jstage.jst.go.jp/article/ast/44/3/44_E2244/_article [FULL, table part]: nylon & fluorocarbon E' ~3-4 GPa, E'' 0.06-0.09 GPa, tan d 0.02-0.03 (DMA). Not PET, not koto.
- Air damping formula: https://euphonics.org/5-4-5-energy-loss-in-a-string-air-damping/ [FULL]: eta_air = (rho_a/rho)(2 sqrt2 M + 1)/M^2, M = (d/4) sqrt(w/nu_a), times empirical (d_mm + 0.2); rho_a 1.2, nu_a 1.5e-5.
- Guitar single-mode demo: effective mass 200 g, Q 50 (https://euphonics.org/7-3-multiple-strings-and-double-decays/) [FULL; a chosen value "approximately" like one strong low guitar mode, not a measurement].
- CONCERT HARP, strung, modal test, Le Carrou et al. 2007 JASA 121, 559, Fig. 4 (https://www.lam.jussieu.fr/Membres/LeCarrou/Articles/A2_LeCarrou_IdentificationA0T1modes.pdf) [FULL/FIG]: 54.8 Hz 5.5 %, 80.9 Hz 4.8 %, 123.4 Hz 2.5 %, 152.2 Hz 2.3 %, 161.9 Hz 0.9 %, 168.5 Hz 1.4 %. Read as damping ratio (% of critical) => Q ~9, 10, 20, 22, 56, 36 [INF: the paper calls them "damping coefficients"].
- Extra search for koto modal damping in Japanese: nothing koto-specific.
### Poster pairing and checks (pass 2)
- 2012 poster Fig. 2.3 pairs by layout: Ando 50->Coaldrake 78, 80->92, 103->89, 132->148, 181->213, 211->232 Hz. The model is a COMSOL block model of ANDO's koto, not of Coaldrake's. Poster text: six of ten Chladni patterns reproduced; other matches provisional. [FULL/FIG] (The same first mode is labelled 52 Hz on the reproduced Ando figure.)
- Section integrals from CT pixels: left A 105 cm2, I 740 cm4; right A 85 cm2, I 521 cm4 (25 / 23.5 cm width assumed). Euler free-free f1 151 / 141 Hz bare at 7.3 GPa; 131 / 110 Hz loaded to 6.6 kg; shear correction lowers f1 by ~8%. Shell alone I 211 / 127 cm4, f1 92 / 83 Hz. [INF]

## Addendum 2026-12-19: real bridges and free repertoire
- **Bridge (ji), plastic:** 25 g (small 17 g, hooked one 28 g); ivory about 30 g; 57 mm high, feet 49 mm apart outside, 17 mm deep. Sources: kinkodo.thebase.in, item.rakuten.co.jp/mishimaya3408/21065, Nogawa 2011. Outline traced; weight on its feet computed in `body_fem/ji.py`.
- **Modern pieces and copyright** (read 2026-12-19, not legal advice). Michio Miyagi died 1956-06-25: free in Japan since 2007 and, through the shorter-term rule, probably in the EU; from 2027-01-01 the EU's 70 years are over anyway. *Haru no Umi* and *Sakura Hensokyoku* were in print by 1931-09, so they should be free in the US from 2027-01-01. First print of *Mizu no Hentai*, *Kara Kinuta*, *Haru no Yo*, *Seoto* not found.
  - Already free: Tateyama Noboru (*Hototogisu*, *Kongoseki*, in print 1913), Kikuzuka (*Meiji Shochikubai*, in print 1913), Taki (*Kojo no Tsuki* 1901, *Hana* 1900), Okano (*Furusato*).
  - Not free: Nakanoshima Kin'ichi (d. 1984), Sawai Tadao (d. 1997). Newer editions and arrangements have their own rights.
  - Sources: bunka.go.jp (1411890), EU directive 2006/116/EC art. 1 and 7, Cornell public domain table, NDL records R100000136-I1971149384826582974 and -I1971149384837121333, IMSLP pages of each composer.
