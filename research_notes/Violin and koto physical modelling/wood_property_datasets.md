# Real wood data for the simulation (scans and measured properties)

> **STATUS: COMPLETE except TreeTrace** (2026-12-18). Searched: Zenodo API, DataCite (all repositories with DOIs), web search in English, Japanese, Korean, Chinese.
> [META] = read in the repository's own record or README. [FULL] = paper read in full by a fetch agent. [SNIP] = search result only.
> Nothing has been downloaded.

## Headline
- **No public X-ray/CT scan of paulownia wood was found.** The one known paulownia scan is Coaldrake's CT of a finished koto (2300 slices, ICA 2019); no public copy found.
- **Real paulownia data does exist**, but as photos + sound recordings (guqin boards) and as ring-by-ring lab measurements.
- The best open *scan* is spruce; the best open *stiffness + density* set is spruce guitar tops.

## Paulownia
1. **Multimodal Image and Acoustic Dataset of Paulownia Guqin Soundboards** (Science Data Bank, 2026, CC BY 4.0, open access, ~384 MB, 73-74 files) https://doi.org/10.57760/sciencedb.j00001.01868 [META]
   - 16 kiln-dried paulownia guqin soundboards, same batch, hollowed, unlacquered. Photos + cut-out images; robot-arm string excitation; 12-channel recordings, 48 kHz/16 bit, semi-anechoic room; image and acoustic features; channel quality labels.
   - No X-ray or CT mentioned; no density, stiffness or board dimensions mentioned in the record. Page itself is JavaScript-only and was not read.
   - Use: check whether a simulated board's sound and board-to-board spread are realistic; surface grain pattern for visuals.
2. **Tomczak et al. 2023, radial variability of juvenile paulownia** (Materials 16(7) 2615, CC BY; raw data on request) https://pmc.ncbi.nlm.nih.gov/articles/PMC10096481/ [FULL]
   - Shan Tong hybrid, 2 trees about 3 years old, 268 slices ~0.2 mm thick, ~8% moisture. No X-ray/CT.
   - Density 210.9 kg/m3 (SD 26.9, range 147-290). MOE along grain 2.40 GPa (SD 0.68, range 0.90-4.03). Density-MOE correlation r = 0.75.
   - By height: ground 194 and 210 kg/m3, 2.05 and 2.15 GPa; breast height 229 and 229 kg/m3, 3.03 and 3.03 GPa.
   - By ring I/II/III: density 208/214/210; MOE 2.38/2.48/2.25 GPa. No clear pith-to-bark trend. Ring width 4.6-9.3 mm.
   - Warning: very young plantation wood. MOE is about a third of the instrument-grade 7.3 GPa (Yoshikawa 2008, in koto_acoustics.md). Use the *spread and correlation*, not the absolute stiffness. Table 9 min/max columns are garbled in print.
3. See koto_acoustics.md for instrument-grade values (260 kg/m3, 7.3 GPa, Q 170) and Coaldrake's provisional stiffness matrix.
- No complete set of nine measured elastic constants for paulownia was found.

## Scans of other wood
4. **CEITEC/NoRes Norway spruce beams**, part 1 https://zenodo.org/records/17733337 (43.75 GB), part 2 https://zenodo.org/records/17775565 (25 GB). CC BY 4.0 [META]
   - 24 pieces, 100 x 100 x 500 mm, from 5 beams; 145 um voxels, 16-bit reconstructed volumes (.vol in .rar, ~0.5-2.5 GB each, some ~5 GB). One detail scan at 16 um.
   - Consecutive sections of the same beam exist, so pieces could be joined lengthwise [inferred].
   - Chosen because they contain resin pockets. No density calibration or stiffness stated.
5. **CWI wooden block** https://zenodo.org/records/8041816, CC BY 4.0, 285 MB: 6 x 5 x 3 cm, reconstructed at 130 um, TIFF. Best small file for prototyping. Species not stated. [META]
   - Raw projections of a 10 x 12 x 3 cm conifer block: https://zenodo.org/records/4533882 (12.7 GB, needs reconstruction).
6. **TreeTrace_spruce** https://doi.org/10.57745/WKLTJI: 100 Norway spruce logs, ~4.5 m, whole logs scanned in a CT for roundwood; CT of end discs; local density, ring widths, pith. [META from DataCite abstract]
   - Repository returned 503 on 2026-12-18. Unknown: whether whole-log CT volumes are downloadable, resolution, licence.
   - A related 2022 data paper covers spruce boards with fibre orientation, X-ray and stiffness: https://link.springer.com/article/10.1186/s13595-022-01163-7 [SNIP]
7. Micro-CT of 17 tropical species (1-15 um) https://zenodo.org/records/10640661, CC BY 4.0: cell-scale, too small for body models. [META]

## Measured stiffness and density, many pieces
8. **2,200 spruce guitar soundboards** https://zenodo.org/records/24704488 (2026, record says CC BY 4.0, 6.6 GB; numbers alone are in a 1.8 MB zip) [META + README + data dictionary]
   - Per board: mass, dimensions, density, moisture, dynamic stiffness along AND across the grain, latewood share, grain density/straightness/evenness, luthier grade, photo.
   - Use: real joint distribution of density, E_L, E_R and grain. Directly tests how well density or looks predict stiffness.
   - Cautions: README still says a licence "has not yet been assigned", which conflicts with the record; travel-time units mislabelled; whole-board averages, not maps; spruce.
9. 2,525 spruce lamellae: photos, stiffness, strength https://zenodo.org/records/16925468, CC BY 4.0; 0.4 MB table. [META]
10. Spruce ageing under coatings: resonance frequencies and damping (tan delta) https://zenodo.org/records/17199759, CC BY 4.0, 0.2 MB. [META]

## Real violin scans (permission needed)
11. **Digital Amati, Brandeis**: CT of Amati, Stradivari ("Messiah" 22 GB DICOM plus STL; "Betts"; "Harrison"), Guarneri del Gesu and others. e.g. https://doi.org/10.48617/data.1109 [META]
    - By written request only: identity, contact details, professional role, purpose, personal use. No voxel size or density calibration stated on the pages read.

## Suggested use in the demo (inferred)
- Virtual paulownia log = synthetic ring pattern + instrument-grade mean values + spread and density-stiffness correlation taken from (2), shape of the variation checked against (8).
- "Real scan" mode = spruce volume (5) for prototyping, then (4). These must be labelled spruce, not paulownia.
- CT grey values need an assumed density scale: set the mean to a known species mean, and say so on screen.

## Added after the software strand finished
12. **Multimodal Reclaimed Timber** https://zenodo.org/records/17682667, CC BY 4.0, 11.6 GB: 56 spruce beams with 0.5 mm CT density, CT-derived stiffness and grain directions. Details in software_data_implementation.md section 11. Found by the software strand; the Zenodo record was opened again by the coordinator on 2026-12-18.
