"""Versions of the 3D koto that can be computed: what differs from the numbers P in koto_fem.py. The website uses IN_USE; the others are tests and go to body_fem/test/<name>/ (not in git).
python export.py body-3 floor, then python pack.py body-3. body-1 (soundholes in the wrong place) is only in the history: commit a52d362."""
VERSIONS = {
    'body-2': dict(),
    # Wood as measured by Waltham on 13 boards from the American Paulownia Association, not on a koto (Coaldrake 2020, J. Acoust. Soc. Am. 148, 3153, table I): softer along the grain and in shear. The value in shear across the grain (GRT) is uncertain: .017 or .033
    'body-3': dict(rho=277., EL=5.6e9, ER=.63e9, ET=.26e9, GLR=.52e9, GLT=.37e9, GRT=.017e9, nLR=.37, nLT=.47, nRT=.44, tL=1/140, tT=1/60),
    # The shape of one real koto: Kimi Coaldrake's, made in 1981 in the Masuda workshop, Tokyo (Coaldrake 2020, CC BY; section 2 says 184 x 24.6 cm, 7.5 kg). Everything else is measured by us in the scan pictures of figure 1 (lengthwise
    # cut and view of the back, .8 mm per dot, both ends taken as 1.84 m apart): the shell along the middle, the height without feet, the back, the four bars, the holes, and the wall of the small closed chamber at the player's end.
    # Along x from the player's end, in metres. Wood as in body-2; how fast it fades: her table I. Still assumed: end_share, hole_delta, and the shape across (side walls, shoulders), which fits her cross-sections in figure 2.
    'body-4': dict(length=1.84, width=.246, mass=7.5, back=.0113, bow=.028, braces=(.427, .807, 1.187, 1.556), brace_h=.012, partition=None, walls=((.069, .011),), tL=1/140, tT=1/60,
        taper=((0, .45, .8, 1., 1.3, 1.6, 1.84), (.973, 1., .975, .975, .945, .91, .875)),
        top_at=((0, .14, .27, .40, .50, .60, .75, .85, 1.0, 1.15, 1.3, 1.4, 1.5, 1.6, 1.84), (.029, .029, .0305, .0315, .0375, .038, .0385, .037, .0363, .0343, .0323, .0305, .0275, .0266, .0266)),
        height_at=((0, .044, .14, .27, .40, .55, .77, 1.0, 1.17, 1.33, 1.5, 1.69, 1.84), (.076, .078, .082, .0855, .088, .089, .0885, .084, .080, .0766, .0742, .0733, .072)),
        holes_at=dict(head=(.143, .235, .0635), tail=(1.703, 1.796, .056))),
}
IN_USE = 'body-4'                                                               # on the website; also docs/models.json. Its results lie next to these files, those of the others in test/<name>/
def use(name, P, HOLES):
    v = dict(VERSIONS[name]); at = v.pop('holes_at', {}); P.update(v)
    for h, q in at.items(): HOLES[h] = (*q, HOLES[h][3])
MODES = {'body-4': (480, 440), 'body-3': (660, 420)}                                                  # how many resonances of the wood and of the air reach 5 kHz; body-2: 430, 420. Softer wood has more
