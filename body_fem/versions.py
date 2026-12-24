"""Versions of the 3D koto that can be computed: what differs from the numbers P in koto_fem.py. The website uses the one named "inUse" in docs/models.json; the others are tests and go to body_fem/test/<name>/ (not in git).
python export.py body-3 floor, then python pack.py body-3. body-1 (soundholes in the wrong place) is only in the history: commit a52d362."""
VERSIONS = {
    'body-2': dict(),
    # Wood as measured by Waltham on 13 boards from the American Paulownia Association, not on a koto (Coaldrake 2020, J. Acoust. Soc. Am. 148, 3153, table I): softer along the grain and in shear. The value in shear across the grain (GRT) is uncertain: .017 or .033
    'body-3': dict(rho=277., EL=5.6e9, ER=.63e9, ET=.26e9, GLR=.52e9, GLT=.37e9, GRT=.017e9, nLR=.37, nLT=.47, nRT=.44, tL=1/140, tT=1/60),
}
MODES = {'body-3': (660, 420)}                                                  # how many resonances of the wood and of the air reach 5 kHz; body-2: 430, 420. Softer wood has more
