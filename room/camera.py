"""Camera, corner and koto from one picture. Corner = origin, X along the back wall, Y out of the back wall, Z up (metres)."""
import numpy as np, json, re, subprocess; from scipy.optimize import least_squares

M = np.load('room/background.npy'); g = M.astype(float).mean(2)
def dips(y0, y1):
    v = g[y0:y1].mean(0); s = np.convolve(np.pad(v, 12, 'edge'), np.ones(25)/25, 'valid')-v; return [x for x in range(5, 1275) if s[x] > 22 and s[x] == s[x-5:x+6].max()]
corner_u = lambda y: 137+(190-137)*(y/530)
obs = []                                                                       # (groove number, u, v) on the back wall
first = {10: 169, 126: 181, 246: 192, 366: 204, 446: 211, 476: 214}; step0 = {}
for y, u0 in first.items():
    xs = [x for x in dips(y-6, y+6) if x >= u0-2]; k, last = 0, u0; obs.append((0, u0, y))
    for x in xs[1:]:
        n = round((x-last)/60.5); 
        if y > 130 and 430 < x < 790: continue                                  # hidden by the player
        if y == 126 and 500 < x < 660: continue
        k += max(1, round((x-last)/(62-0.0035*(x-169)+0))); last = x; obs.append((k, x, y))
left = {126: [33, 61, 86, 108, 127], 246: [17, 49, 76, 100, 121], 366: [35, 65, 91, 114, 134], 446: [12, 47, 76, 101, 123], 476: [17, 51, 80, 105, 127]}   # left wall, loosely measured
base = [(190, 530), (330, 524), (840, 505), (1060, 496), (1270, 488)]; lbase = [(190, 530), (150, 606), (100, 701)]
L = {13:.2122, 12:.2382, 11:.3001, 10:.3179, 9:.4006, 8:.4244, 7:.4764, 6:.6002, 5:.6359, 4:.7137}   # this video's tuning, string 4 = C
tops = {13:(632,600), 12:(655,597), 11:(719,597), 10:(737,598), 9:(820,603), 8:(848,610), 7:(893,619), 6:(1030,632), 5:(1067,647), 4:(1150,663)}
def rot(a, b, c):                                                              # pan, tilt, roll; looking along -Y when all are zero
    f = np.array([np.sin(a)*np.cos(b), -np.cos(a)*np.cos(b), -np.sin(b)]); r = np.array([np.cos(a), np.sin(a), 0]); u = np.cross(f, r); r, u = r*np.cos(c)+u*np.sin(c), u*np.cos(c)-r*np.sin(c); return r, u, f
def proj(p, q):
    r, u, f = rot(*q[1:4]); d = np.asarray(p)-q[4:7]; z = d@f; return np.array([640+q[0]*(d@r)/z, 360-q[0]*(d@u)/z])
H_STRING, dH = .27, .04
def koto(q, s):
    x, y, h, yaw, tilt = q[9:14]; lat = (s-7)*.0175; arch = lat**2/(2*.27); e = np.array([np.cos(yaw), np.sin(yaw)]); n = np.array([-np.sin(yaw), np.cos(yaw)]); p = np.array([x, y])+e*L[s]-n*lat; return np.array([*p, h-arch-tilt*L[s]])
def res(q, full=False):
    w, x0 = q[7:9]; e = []
    vp = lambda X, Y, v: next((proj((X, Y, z), q)[0] for z in [brent(X, Y, v, q)]), 0)
    for k, u, v in obs: e.append((vp(x0+k*w, 0, v)-u)/2)
    for u, v in base: e.append((brentx(u, q, 0)-v)/2)
    for u, v in lbase: e.append((lefty(v, q)-u)/3)
    for s, (u, v) in tops.items(): e += list((proj(koto(q, s), q)-(u, v))/3)
    e += [(q[11]-H_STRING)/dH, q[13]/.03, (q[0]-1100)/600]; return np.array(e)
def brent(X, Y, v, q):                                                          # height whose picture row is v (exact: the projection is linear-fractional)
    r, u, f = rot(*q[1:4]); d = np.array([X, Y, 0])-q[4:7]; k = (360-v)/q[0]; return -(d@u-k*(d@f))/(u[2]-k*f[2])
def brentx(uu, q, Y):
    r, u, f = rot(*q[1:4]); d = np.array([0, Y, 0])-q[4:7]; k = (uu-640)/q[0]; X = -(d@r-k*(d@f))/(r[0]-k*f[0]); return proj((X, Y, 0), q)[1]
def lefty(vv, q):
    r, u, f = rot(*q[1:4]); d = np.array([0, 0, 0])-q[4:7]; k = (360-vv)/q[0]; Y = -(d@u-k*(d@f))/(u[1]-k*f[1]); return proj((0, Y, 0), q)[0]
def solve():
    best = None
    for f0 in (800, 1200, 1800):
        for a in (-.3, 0, .3):
            q0 = np.array([f0, a, .25, 0, 1.2, f0/1017+.9, 1.1, .1, .1, .55, .9, .27, 0, 0]); r = least_squares(res, q0, x_scale=np.maximum(np.abs(q0), .1), loss='soft_l1', max_nfev=800)
            if best is None or r.cost < best.cost: best = r
    return best
if __name__ == '__main__':
    print(len(obs), 'groove points; numbers per row', {y: max(k for k, _, v in obs if v == y) for y in first})
    for H_STRING in (.22, .27, .32):
        b = solve(); q = b.x; e = res(q); J = b.jac; cov = np.linalg.pinv(J.T@J); sd = np.sqrt(np.diag(cov)); nm = ['f', 'pan', 'tilt', 'roll', 'camX', 'camY', 'camZ', 'groove', 'x0', 'kotoX', 'kotoY', 'kotoH', 'kotoYaw', 'kotoTilt']
        print(f'string height {H_STRING}: cost {b.cost:.1f}, groove error {2*np.sqrt(np.mean(e[:len(obs)]**2)):.1f} px, bridges {3*np.sqrt(np.mean(e[len(obs)+8:len(obs)+28]**2)):.1f} px | '+', '.join(f'{n} {v:.3f}±{s:.3f}' for n, v, s in zip(nm, q, sd)))
        if H_STRING == .27: json.dump(dict(zip(nm, map(float, q))), open('room/camera.json', 'w'), indent=1); r, u, f = rot(*q[1:4]); ll = [(uu, brent(0, 0, 200, q)) for uu in (0,)]
