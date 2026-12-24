// The live koto: a port of koto-engine.js (and of what it uses from koto-model.js), kept line by line in the same order so that the two can be compared.
// Real-time koto: 13 strings x 2 directions x 2 segments (digital waveguides) joined to a modal body. The bridge equations are solved exactly on every sample.
// Rules for the WebAssembly build without a linker (build.mjs): no global or static data, no arrays on the stack, no pointers to functions.
#include "koto.h"
#include <stddef.h>

#ifdef __wasm__
#define IMPORT(name) __attribute__((import_module("env"), import_name(#name)))
IMPORT(exp) double k_exp(double); IMPORT(cos) double k_cos(double); IMPORT(sin) double k_sin(double); IMPORT(atan2) double k_atan2(double, double); IMPORT(log) double k_log(double); IMPORT(pow) double k_pow(double, double);
#define k_nan() __builtin_nan("")
#else
#include <math.h>
#define k_exp exp
#define k_cos cos
#define k_sin sin
#define k_atan2 atan2
#define k_log log
#define k_pow pow
#define k_nan() NAN
#endif
#define k_sqrt __builtin_sqrt
#define k_floor __builtin_floor
#define k_abs __builtin_fabs
#define isnan_(x) ((x) != (x))

#define NS KOTO_NS
#define NP KOTO_NP
#define NW KOTO_NW
#define SIZE KOTO_SIZE
#define MASK (SIZE - 1)
#define WAVE KOTO_WAVE
#define BURST KOTO_BURST
#define PI 3.141592653589793
#define SQRT2 1.4142135623730951
#define HIST 512
#define MAXHITS 64
#define MAXCLACKS 32

// ---- koto-model.js ----
#ifdef KOTO_BASS
#include "bass-data.h"                 // written by bass.mjs from ../bass-koto.js: sizes of the body, and pull (N), weight (kg/m) and thickness (m) of each string
#define T_TENSION (k->sT[s])
#define T_MU (k->sM[s])
#define T_DIAM (k->sD[s])
#define TWOZ(p) (k->sZ[p])             // twice the wave resistance of the string at bridge port p
#else
#define TWOZ(p) (2 * Z0)
#define T_TENSION 147.0
#define T_MU 0.00105
#define T_DIAM 0.0011
#define T_E 10e9
#define G_LENGTH 1.84
#define G_WIDTH 0.246
#define G_HEADX 0.09
#define G_TOTAL 1.50
#define G_PITCH 0.0175
#define G_MINL 0.15
#define G_MAXL 1.32
#endif
#define PORTS KOTO_PORTS
#define F_MASS 0.025
#define F_LINE 0.016
#define F_ROOM 0.003
#define F_HIT 0.0015
#define F_BOUNCE 0.3
#define F_LOUD 0.21
#define P_MASS 0.0015
#define P_HARD 2e5
#define P_AT 0.055
#define P_KNOCK 0.0005
#define P_BOUNCE 0.35
#define TIP_SPEED 0.6
#define TIP_OFF 0.008
#define TIP_HARD 8000.0
#define TIP_DRAG 0.5
#define TIP_STOP 0.0005
#define TIP_LEAVE 0.2
#define G_HIGH0 6e-4
#define G_HIGH1 5e-3
#define F_HIGH 5000.0
#define OUT_SKETCH 450.0
#define OUT_MESH 7.5
#define OUT_STRING 0.4
#define OUT_HIGH 150.0

typedef float f4 __attribute__((ext_vector_type(4)));
typedef struct { int32_t on, n, up, tail; double down, amp, rub, grip, rattle, cV, cH, comb, z1, z2; double hist[HIST]; } Ex;
typedef struct { int32_t n, fade; double a, b, rho; } Touch;
typedef struct { int32_t on, n, len, lift; double amp, steady, way, v, x, from, to, rho, ridge, next, click, c0, c1, c2; } Rub;
typedef struct { int32_t on, tips, still, hit, lift, goneSet; double H, height, push, slack, head, tail, lean, turn, y, knock, hx, hy, gx, gy, gone; } Down;
typedef struct { int32_t on, left; double at, v, deep, hard, drag; } Tip;
typedef struct { int32_t s, n; double at, v, deep; } Hit;
typedef struct { int32_t n; double f; } Clack;
typedef struct { double a, b, delay; } Loss;
typedef struct { double RISE, EDGE, LOW, STEP, TUG; } RubK;

struct Koto {
#ifdef KOTO_BASS
  double sT[NS], sM[NS], sD[NS], sZ[NP];
#endif
  double fs; int32_t Kmax, K, kind, w, asleep, quiet, fallen, tipped, rubbing, nhits, nclacks; int64_t seed;
  KotoParams p; KotoPluck pk;
  double lp[NW], la[NW], lb[NW], d[NW], dT[NW], in[NW], sa[NW], x1[NW], y1[NW], y2[NW], per[NW], turn[NW];
  double inc[NP], vb[NP], rhs[NP], hx[NP], hy[NP], am[NP], as[NP], ak[NP], al[NP], ga[NP], Dq[NP], hm[NP], hs[NP], be[NP], vn[NP];
  double inv[NP * NP], mat[NP][2 * NP];
  double L[NS], LT[NS], bend[NS], bendT[NS], bendK[NS], slack[NS], level[NS];
  double hpA, hiL[NP], hiR[NP], fallHiss[2], clackF, clackHp[4];
  float F[PORTS], vh[PORTS], out2[2], pad0[2]; double out[2]; float A[PORTS * PORTS];
  Ex ex[NS]; Touch touch[NS]; Rub rubs[NS]; RubK rk; Down down[NS]; Tip tips[NS]; Hit hits[MAXHITS]; Clack clacks[MAXCLACKS];
  float *burstA; const int32_t *burstAt; int32_t burstN, burstK, burstOn;
  double jfoot[12], jtab[2][3][2][2][12], jstand[3][2]; int32_t kindOf[NS];
  double jk[NS][2], jm[NS][2], sv, sh;      // sv, sh: what portShape found
  // the modes of the body, Kmax each
  double *keep, *mf, *mmass, *mQ, *mwood, *mrad, *mair, *maL, *mbL, *maR, *mbR, *mtop, *mx0, *mdx, *mradL, *mradR; int32_t *mNX, *mm, *mn, *misAir; const int16_t **mtab;
  // the kernel: shapes (K x PORTS) and 12 rows of K numbers: g, c1, c2, s1, s2, u, yp, wr, aL, bL, aR, bR
  float *phi; double *c; double *buf;
};
#define ROW(k, i) ((k)->c + (size_t)(i) * (k)->K)

#include "ji-data.h"

static inline double mn_(double a, double b) { return a < b ? a : b; }
static inline double mx_(double a, double b) { return a > b ? a : b; }
static inline double rnd_(double x) { return k_floor(x + 0.5); }              // Math.round
static inline double waveSpeed(const Koto *k, int32_t s, double semis) { (void)k; (void)s; return k_sqrt(T_TENSION / T_MU) * k_pow(2, semis / 12); }
#define Z0 (k_sqrt(T_TENSION * T_MU))
static inline double even(double v) { return 0.9 * k_pow(mx_(0, v), 0.75); }     // PICK.even

static double stringLoss(const Koto *k, int32_t s, double f, double tanDelta, double airLoss) {
  (void)k; (void)s; double rho = T_MU / (PI * T_DIAM * T_DIAM / 4), M = T_DIAM / 4 * k_sqrt(2 * PI * f / 1.5e-5);
  double air = 1.2 / rho * (2 * SQRT2 * M + 1) / (M * M) * airLoss, kk = 2 * PI * f / waveSpeed(k, s, 0), EI = T_E * PI * (T_DIAM * T_DIAM * T_DIAM * T_DIAM) / 64;
  return air + tanDelta * EI * kk * kk / (T_TENSION + EI * kk * kk);
}
static double lossTarget(const Koto *k, int32_t s, double f, double f0, double tanDelta, double steady, double airLoss) { return k_exp(-PI * (f / f0) * (stringLoss(k, s, f, tanDelta, airLoss) + steady)); }
static inline double lossMag(double a, double c) { return (1 - a) / k_sqrt(1 + a * a - 2 * a * c); }
static inline double delayAt(double a, double f, double fs) { double w = 2 * PI * f / fs; return k_atan2(a * k_sin(w), 1 - a * k_cos(w)) / w; }
static Loss lossFilter(const Koto *k, int32_t s, double f0, double tanDelta, double fs, double steady, double airLoss) {
  double fh = mn_(12 * f0, 7000), g1 = lossTarget(k, s, f0, f0, tanDelta, steady, airLoss), gh = lossTarget(k, s, fh, f0, tanDelta, steady, airLoss), c1 = k_cos(2 * PI * f0 / fs), ch = k_cos(2 * PI * fh / fs), lo = 0, hi = 0.95;
  for (int i = 0; i < 50; i++) { double a = (lo + hi) / 2; if (lossMag(a, ch) / lossMag(a, c1) > gh / g1) lo = a; else hi = a; }
  double a = (lo + hi) / 2, g = mn_(0.99999, g1 / lossMag(a, c1)); Loss r = { a, g * (1 - a), delayAt(a, f0, fs) }; return r;
}
static inline double inharm(const Koto *k, int32_t s, double L) { (void)k; (void)s; return PI * PI * PI * T_E * (T_DIAM * T_DIAM * T_DIAM * T_DIAM) / (64 * T_TENSION * L * L); }
static inline double pd(double a, double f, double fs) { double w = 2 * PI * f / fs; return 2 * (w - 2 * k_atan2(a * k_sin(w), 1 + a * k_cos(w)) * 1) / w; }
static inline double trip(double k, double f0, double B, double fs) { return fs / (f0 * k_sqrt((1 + B * k * k) / (1 + B))); }
static Loss stiffFilter(const Koto *k, int32_t s, double f0, double L, double fs, Loss loss) {
  double B = inharm(k, s, L), n = mx_(2, k_floor(4500 / f0)), fn = fs * n / trip(n, f0, B, fs), want = trip(1, f0, B, fs) - trip(n, f0, B, fs) - (loss.delay - delayAt(loss.a, fn, fs)), lo = -0.95, hi = 0;
  for (int i = 0; i < 45; i++) { double a = (lo + hi) / 2; if (pd(a, f0, fs) - pd(a, fn, fs) > want) lo = a; else hi = a; }
  double a = (lo + hi) / 2; Loss r = { a, 0, pd(a, f0, fs) }; return r;
}
static double beam(int32_t m, double u) {
  if (m == 0) return 1;
  if (m == 1) return k_sqrt(3) * (2 * u - 1);
  double b = (m - 0.5) * PI; return k_exp(-b * u) + SQRT2 * k_cos(b * u + PI / 4) + (m % 2 ? -1 : 1) * k_exp(-b * (1 - u));
}
static double shapeAt(Koto *k, int32_t j, double x, double y) {
  double u = mn_(1, mx_(0, x / G_LENGTH)), v = mn_(1, mx_(0, y / G_WIDTH + 0.5));
  if (k->misAir[j]) return 2 * k_sin(PI * k->mm[j] * u) * k_sin(PI * v);
  return beam(k->mm[j], u) * beam(k->mn[j], v);
}
static void portShape(Koto *k, int32_t j, int32_t s, double L) {      // how strongly mode j moves the notch of bridge s, up-down and sideways
  const int16_t *tab = k->mtab[j];
  if (tab) { int32_t NX = k->mNX[j]; double u = mn_(NX - 1.001, mx_(0, (L - k->mx0[j]) / k->mdx[j])), r; int32_t i = (int32_t)k_floor(u); r = u - i;
    k->sv = k->mtop[j] * ((1 - r) * tab[s * NX + i] + r * tab[s * NX + i + 1]); k->sh = k->mtop[j] * ((1 - r) * tab[(NS + s) * NX + i] + r * tab[(NS + s) * NX + i + 1]); return; }
  double x = G_HEADX + L, y = (6 - s) * G_PITCH, dd = k->jstand[k->kindOf[s]][0], hh = k->jstand[k->kindOf[s]][1];
  double a = shapeAt(k, j, x, y + dd / 2), b = shapeAt(k, j, x, y - dd / 2); k->sv = (a + b) / 2; k->sh = hh / dd * (a - b);
}
static double modeQ(Koto *k, int32_t j) { return k->p.bodyQ * (k->mtab[j] ? 1 / (k->mwood[j] + k->mrad[j] + k->p.jointLoss) : k->mQ[j]); }
static void jiBody(Koto *k) {                                                   // give and moving weight of every bridge, up-down and sideways
  double F0 = k->jfoot[0], F1 = k->jfoot[11], u = mn_(12 - 1.001, mx_(0, k_log(k->p.footStiff / F0) / k_log(F1 / F0) * 11)), r; int32_t i = (int32_t)k_floor(u); r = u - i;
  int32_t mat = k->p.ji == KOTO_JI_IVORY ? 1 : 0;
  for (int32_t s = 0; s < NS; s++) for (int32_t c = 0; c < 2; c++) { double *K_ = k->jtab[mat][k->kindOf[s]][c][0], *M_ = k->jtab[mat][k->kindOf[s]][c][1];
    k->jk[s][c] = K_[i] * k_pow(K_[i + 1] / K_[i], r); k->jm[s][c] = M_[i] * k_pow(M_[i + 1] / M_[i], r);
#ifdef KOTO_BASS
    k->jk[s][c] *= 1.4; k->jm[s][c] *= 3.76;      // the koto's bridge, half as big again and 23 mm deep: 94 g instead of 25 (published), and stiffer with the depth (assumed)
#endif
  }
}
static double bridgeH(Koto *k, int32_t s) { return k->jstand[k->kindOf[s]][1]; }

// ---- the kernel (kernel.c), with vectors that build both to WebAssembly and to the phone's own ----
static inline f4 ld(const float *p) { f4 v; __builtin_memcpy(&v, p, 16); return v; }
static inline void st(float *p, f4 v) { __builtin_memcpy(p, &v, 16); }
#ifdef KOTO_BASS
#define MORE(...) __VA_ARGS__            // two more groups of four ports
#else
#define MORE(...)
#endif
static void kback(const float *phi, const double *s1, float *vh, int32_t K) {
  f4 a0 = 0, a1 = 0, a2 = 0, a3 = 0, a4 = 0, a5 = 0, a6 = 0 MORE(, a7 = 0, a8 = 0);
  for (int32_t k = 0; k < K; k++, phi += PORTS) { f4 h = (float)s1[k]; MORE(a8 += h * ld(phi + 32); a7 += h * ld(phi + 28);) a6 += h * ld(phi + 24); a5 += h * ld(phi + 20); a4 += h * ld(phi + 16); a3 += h * ld(phi + 12); a2 += h * ld(phi + 8); a1 += h * ld(phi + 4); a0 += h * ld(phi); }
  st(vh, a0); st(vh + 4, a1); st(vh + 8, a2); st(vh + 12, a3); st(vh + 16, a4); st(vh + 20, a5); st(vh + 24, a6); MORE(st(vh + 28, a7); st(vh + 32, a8);)
}
static void kfwd(const float *phi, const float *F, double *c, double *out, int32_t K) {
  f4 f0 = ld(F), f1 = ld(F + 4), f2 = ld(F + 8), f3 = ld(F + 12), f4_ = ld(F + 16), f5 = ld(F + 20), f6 = ld(F + 24) MORE(, f7 = ld(F + 28), f8 = ld(F + 32));
  double *g = c, *c1 = c + K, *c2 = c + 2 * K, *s1 = c + 3 * K, *s2 = c + 4 * K, *u = c + 5 * K, *y1 = c + 6 * K, *w = c + 7 * K, *aL = c + 8 * K, *bL = c + 9 * K, *aR = c + 10 * K, *bR = c + 11 * K, L = 0, R = 0;
  for (int32_t k = 0; k < K; k++, phi += PORTS) {
    f4 a = f0 * ld(phi); a = a + f1 * ld(phi + 4); a = a + f2 * ld(phi + 8); a = a + f3 * ld(phi + 12); a = a + f4_ * ld(phi + 16); a = a + f5 * ld(phi + 20); a = a + f6 * ld(phi + 24); MORE(a = a + f7 * ld(phi + 28); a = a + f8 * ld(phi + 32);)
    double q = (double)a.x + a.y + a.z + a.w;
    double gf = g[k] * q, y = gf + s1[k]; s1[k] = s2[k] + c1[k] * y; s2[k] = -gf - c2[k] * y;
    u[k] = 0.9998 * u[k] + w[k] * (y + y1[k]); y1[k] = y;
    L += aL[k] * y + bL[k] * u[k]; R += aR[k] * y + bR[k] * u[k];
  }
  out[0] = L; out[1] = R;
}
static void kgram(const float *phi, const double *g, float *A, int32_t K, float D) {
  for (int32_t i = 0; i < PORTS * PORTS; i++) A[i] = 0;
  for (int32_t k = 0; k < K; k++, phi += PORTS) for (int32_t i = 0; i < NP; i++) { f4 q = (float)g[k] * D * phi[i]; for (int32_t j = 0; j < PORTS / 4; j++) { float *t = A + PORTS * i + 4 * j; st(t, ld(t) + q * ld(phi + 4 * j)); } }
}

// ---- memory ----
static inline uint32_t up16(uint32_t n) { return (n + 15) & ~15u; }
uint32_t koto_size(int32_t Kmax) {
  uint32_t n = up16(sizeof(Koto)); n += 15 * up16(8 * Kmax) + up16(32 * Kmax) + 4 * up16(4 * Kmax) + up16(sizeof(void *) * Kmax); n += up16(4 * PORTS * Kmax) + up16(8 * 12 * Kmax) + 8 * NW * SIZE; return n;
}
void koto_defaults(KotoParams *p) {
  p->tanDelta = 0.00767; p->stringLoss = 0.000251; p->airLoss = 1; p->pluckPos = 0.0115; p->pluckAngle = 71.9; p->pluckForce = 5.9; p->release = 0.464; p->mobility = 0.681; p->bodyQ = 1; p->jointLoss = 0.0297; p->scrape = 0.00553;
  p->rubForce = 0.23; p->rubRidge = 0.0012; p->rubUneven = 0.1; p->rubEdge = 930; p->rubLow = 350; p->rubHiss = 0.2; p->rubRise = 3; p->rubTug = 0.06; p->rubHold = 0.25; p->hiss = 7.04; p->footStiff = 1.05e7; p->bridgeQ = 0.723;
  p->ji = KOTO_JI_PLASTIC; p->path = KOTO_PATH_TWO;
}
static void tune(Koto *k, int32_t s, int32_t now);
Koto *koto_init(void *mem, int32_t Kmax, double fs) {
  Koto *k = (Koto *)mem; char *m = (char *)mem + up16(sizeof(Koto));
#define TAKE(T, n) ((T *)(m += up16(n), m - up16(n)))
  k->fs = fs; k->Kmax = Kmax; koto_defaults(&k->p); koto_pluck_clear(&k->pk);
  k->keep = TAKE(double, 32 * Kmax); k->mf = TAKE(double, 8 * Kmax); k->mmass = TAKE(double, 8 * Kmax); k->mQ = TAKE(double, 8 * Kmax); k->mwood = TAKE(double, 8 * Kmax); k->mrad = TAKE(double, 8 * Kmax); k->mair = TAKE(double, 8 * Kmax); k->maL = TAKE(double, 8 * Kmax);
  k->mbL = TAKE(double, 8 * Kmax); k->maR = TAKE(double, 8 * Kmax); k->mbR = TAKE(double, 8 * Kmax); k->mtop = TAKE(double, 8 * Kmax); k->mx0 = TAKE(double, 8 * Kmax); k->mdx = TAKE(double, 8 * Kmax); k->mradL = TAKE(double, 8 * Kmax); k->mradR = TAKE(double, 8 * Kmax);
  k->mNX = TAKE(int32_t, 4 * Kmax); k->mm = TAKE(int32_t, 4 * Kmax); k->mn = TAKE(int32_t, 4 * Kmax); k->misAir = TAKE(int32_t, 4 * Kmax); k->mtab = TAKE(const int16_t *, sizeof(void *) * Kmax);
  k->phi = TAKE(float, 4 * PORTS * Kmax); k->c = TAKE(double, 8 * 12 * Kmax); k->buf = TAKE(double, 8 * NW * SIZE);
#undef TAKE
  ji_data(k);
#ifdef KOTO_BASS
  BASS_STRINGS(k); for (int32_t s = 0; s < NS; s++) { k->kindOf[s] = 0; k->sZ[s] = k->sZ[NS + s] = 2 * k_sqrt(k->sT[s] * k->sM[s]); }
#endif
  for (int32_t s = 0; s < NS; s++) k->bendK[s] = 0.025;
  k->seed = 1; k->asleep = 1; k->hpA = k_exp(-2 * PI * F_HIGH / fs);
  for (int32_t i = 0; i < NP; i++) { k->hiL[i] = k_cos(i * 2.4); k->hiR[i] = k_cos(i * 2.4 + 1.1); }
  return k;
}
void koto_lengths(Koto *k, const double *L) { for (int32_t s = 0; s < NS; s++) k->L[s] = k->LT[s] = L[s]; }
KotoParams *koto_params(Koto *k) { return &k->p; }
static inline double *B_(Koto *k, int32_t q) { return k->buf + (size_t)q * SIZE; }

// ---- coefficients ----
static void setBridge(Koto *k) {      // each bridge is a mass on a damped spring (the feet on soft wood), one pair up-down and one sideways
  double dt = 1 / k->fs; jiBody(k);
  for (int32_t p = 0; p < NP; p++) {
    double D = TWOZ(p), kk = k->jk[p % NS][p < NS ? 0 : 1], m = k->jm[p % NS][p < NS ? 0 : 1], w = k_sqrt(kk / m), a = dt / (2 * m), s = kk * dt / 2 + m * w / k->p.bridgeQ, q = 1 / (1 + a * D + a * s);
    k->am[p] = a; k->as[p] = s; k->ak[p] = kk * dt / 2; k->al[p] = q; k->ga[p] = q * a * s; k->Dq[p] = s * (1 - q * a * s);
    if (k->down[p % NS].on) k->am[p] = k->as[p] = k->ak[p] = k->al[p] = k->ga[p] = k->Dq[p] = 0;
  }
}
static void tune(Koto *k, int32_t s, int32_t now) {
  double c = waveSpeed(k, s, k->bend[s]);
  for (int32_t side = 0; side < 2; side++) {
    double L = side ? G_TOTAL - k->L[s] : k->L[s]; Loss f = lossFilter(k, s, c / (2 * L), k->p.tanDelta, k->fs, k->p.stringLoss, k->p.airLoss), q = stiffFilter(k, s, c / (2 * L), L, k->fs, f);
    for (int32_t pol = 0; pol < 2; pol++) { int32_t i = side * NP + pol * NS + s; k->la[i] = f.a; k->lb[i] = f.b; k->dT[i] = 2 * L / c * k->fs - f.delay - q.delay; k->sa[i] = q.a; k->per[i] = 2 * L / c * k->fs; if (now) k->d[i] = k->dT[i]; }
  }
}
static void setPort(Koto *k, int32_t s) {
  if (k->down[s].on) { for (int32_t j = 0; j < k->K; j++) { portShape(k, j, s, k->L[s]); k->phi[j * PORTS + s] = (float)k->sv; portShape(k, j, s, k->L[s] + k->down[s].H); k->phi[j * PORTS + NS + s] = (float)k->sv; } return; }
  for (int32_t j = 0; j < k->K; j++) { portShape(k, j, s, k->L[s]); k->phi[j * PORTS + s] = (float)k->sv; k->phi[j * PORTS + NS + s] = (float)k->sh; }
}
static void solve(Koto *k) {                                                 // inverse of I + Y0*D, D = 2*Z0
  double q = (1 + k->hpA) / 2 * k->p.mobility; kgram(k->phi, ROW(k, 0), k->A, k->K, 1);
  for (int32_t a = 0; a < NP; a++) { double *A = k->mat[a]; for (int32_t b = 0; b < 2 * NP; b++) A[b] = 0; for (int32_t b = 0; b < NP; b++) A[b] = k->A[a * PORTS + b] * k->Dq[b]; A[a] += 1 + q * k->Dq[a] * (a < NS ? G_HIGH0 : G_HIGH1); A[NP + a] = 1; }
  for (int32_t i = 0; i < NP; i++) {
    double *R = k->mat[i], qq = 1 / R[i]; for (int32_t c = i; c < 2 * NP; c++) R[c] *= qq;
    for (int32_t j = 0; j < NP; j++) if (j != i) { double *S = k->mat[j], t = S[i]; if (t) for (int32_t c = i; c < 2 * NP; c++) S[c] -= t * R[c]; }
  }
  for (int32_t a = 0; a < NP; a++) for (int32_t b = 0; b < NP; b++) k->inv[a * NP + b] = k->mat[a][NP + b];
}
static void setBody(Koto *k) {
  double fs = k->fs, mobility = k->p.mobility, *g = ROW(k, 0), *c1 = ROW(k, 1), *c2 = ROW(k, 2), *s1 = ROW(k, 3), *s2 = ROW(k, 4);
  for (int32_t j = 0; j < k->K; j++) {
    double w = 2 * PI * k->mf[j], Q = modeQ(k, j), r = k_exp(-w / (2 * Q * fs)), gg = mobility * Q * (1 - r * r) / (2 * w * k->mmass[j]);
    if (g[j] > 0) { s1[j] *= gg / g[j]; s2[j] *= gg / g[j]; }
    g[j] = gg; c1[j] = 2 * r * k_cos(w / fs); c2[j] = r * r;
  }
  for (int32_t s = 0; s < NS; s++) setPort(k, s);
  for (int32_t j = 0; j < k->K; j++) { portShape(k, j, 6, 0); k->phi[j * PORTS + NP] = (float)k->sv; portShape(k, j, 6, G_TOTAL); k->phi[j * PORTS + NP + 1] = (float)k->sv; }
  setBridge(k); solve(k);
}
void koto_use_body(Koto *k, int32_t K, int32_t kind) {       // as a new kernel: everything zero, then the modes' numbers
  int first = k->K == 0; k->kind = kind; k->K = K;
  for (int32_t i = 0; i < 12 * K; i++) k->c[i] = 0; for (int32_t i = 0; i < PORTS * K; i++) k->phi[i] = 0; for (int32_t i = 0; i < PORTS; i++) k->F[i] = k->vh[i] = 0; k->out[0] = k->out[1] = 0;
  int mesh = kind == KOTO_MESH; double scale = mesh ? OUT_MESH : OUT_SKETCH, *wr = ROW(k, 7), *aL = ROW(k, 8), *bL = ROW(k, 9), *aR = ROW(k, 10), *bR = ROW(k, 11);
  for (int32_t j = 0; j < K; j++) { wr[j] = PI * k->mf[j] / k->fs; aL[j] = scale * (mesh ? k->maL[j] : k->mradL[j]); aR[j] = scale * (mesh ? k->maR[j] : k->mradR[j]); bL[j] = mesh ? -scale * k->mbL[j] : 0; bR[j] = mesh ? -scale * k->mbR[j] : 0; }
  setBody(k);
  if (first) for (int32_t s = 0; s < NS; s++) tune(k, s, 1);
}
void koto_shrink(Koto *k, int32_t K) {      // goes on with only the first K resonances, without a click
  double *keep = k->keep;
  if (K > k->K) return; for (int32_t r = 0; r < 4; r++) { double *from = ROW(k, 3 + r); for (int32_t j = 0; j < K; j++) keep[r * K + j] = from[j]; }
  koto_use_body(k, K, k->kind);
  for (int32_t r = 0; r < 4; r++) { double *to = ROW(k, 3 + r); for (int32_t j = 0; j < K; j++) to[j] = keep[r * K + j]; }
}
static int pchanged(const KotoParams *a, const KotoParams *b, int body) {
  if (body) return a->mobility != b->mobility || a->bodyQ != b->bodyQ || a->jointLoss != b->jointLoss || a->ji != b->ji || a->footStiff != b->footStiff || a->bridgeQ != b->bridgeQ;
  return a->tanDelta != b->tanDelta || a->stringLoss != b->stringLoss || a->airLoss != b->airLoss;
}
void koto_set(Koto *k, const KotoParams *p) {
  int body = pchanged(&k->p, p, 1), loss = pchanged(&k->p, p, 0); k->p = *p;
  if (body) setBody(k);
  if (loss) for (int32_t s = 0; s < NS; s++) tune(k, s, 0);
}

// ---- the body's modes ----
void koto_fill_sketch(Koto *k, int32_t count) {
  int64_t seed = 20261218;
#define RND() ((double)(seed = (seed * 48271) % 2147483647) / 2147483647)
  enum { KNOWN = 15 };                                                          // as NAMED in koto-model.js
  int32_t n = count - KNOWN > 0 ? count - KNOWN : 0; double step = 3600.0 / (n > 1 ? n : 1);
  for (int32_t j = 0; j < count && j < k->Kmax; j++) { k->mtab[j] = 0; k->misAir[j] = 0; }
#define NAMED(j, f_, mass_, air_, m_, n_, rad_) { k->mf[j] = f_; k->mmass[j] = mass_; k->misAir[j] = air_; k->mm[j] = m_; k->mn[j] = n_; k->mrad[j] = rad_; }
  NAMED(0, 85, 3.0, 1, 1, 0, 1.0) NAMED(1, 100, 6.6, 0, 2, 0, 0.8) NAMED(2, 157, 3.0, 1, 2, 0, 0.6) NAMED(3, 184, 6.6, 0, 1, 1, 0.4)
  NAMED(4, 202, 6.6, 0, 3, 0, 0.6) NAMED(5, 259, 6.6, 0, 4, 0, 0.5) NAMED(6, 268, 6.6, 0, 2, 1, 0.4) NAMED(7, 286, 6.6, 0, 2, 1, 0.4)
  NAMED(8, 304, 6.6, 0, 4, 0, 0.6) NAMED(9, 352, 6.6, 0, 3, 1, 0.4) NAMED(10, 362, 4.5, 0, 0, 2, 0.8) NAMED(11, 398, 4.5, 0, 3, 0, 0.8)
  NAMED(12, 411, 4.5, 0, 5, 0, 0.8) NAMED(13, 444, 4.5, 0, 4, 1, 0.6) NAMED(14, 492, 4.5, 0, 4, 0, 0.9)
#undef NAMED
  for (int32_t i = 0; i < n; i++) {
    int32_t j = KNOWN + i; double f = 500 + (i + 0.2 + 0.6 * RND()) * step; k->mf[j] = f; k->mmass[j] = 4; k->misAir[j] = 0;
    k->mm[j] = 2 + (int32_t)k_floor(RND() * 4 + f / 450); k->mn[j] = (int32_t)k_floor(RND() * 4); k->mrad[j] = 0.5 + 0.7 * RND();
  }
  for (int32_t j = 0; j < KNOWN + n; j++) {
    double f = k->mf[j]; k->mQ[j] = k->misAir[j] ? 20 : f < 100 ? 15 : f < 500 ? 30 : 40;
    double s = RND() < 0.5 ? -1 : 1, spread = mn_(1, f / 1500) * (RND() - 0.5) * 1.2, hyp = k_sqrt(1 + (700 / f) * (700 / f));
    k->mrad[j] *= 1 / hyp; k->mradL[j] = k->mrad[j] * (f < 300 ? 1 : s) * (1 + spread); k->mradR[j] = k->mrad[j] * (f < 300 ? 1 : s) * (1 - spread);
  }
#undef RND
}
static inline float rdf(const char *p) { float v; __builtin_memcpy(&v, p, 4); return v; }
static void meshRows(Koto *k, const char *file, const int32_t *order, int32_t K, int32_t tabs, int32_t place) {
  int32_t FK = (int32_t)rdf(file), NX = (int32_t)rdf(file + 4), n = place ? (int32_t)rdf(file + 8) : FK; const char *v = file + 16; const int16_t *q = (const int16_t *)(file + 16 + 36 * FK);
#define C(r) rdf(v + 4 * ((size_t)(r) * FK + i))
  for (int32_t j = 0; j < K; j++) {
    int32_t i = order ? order[j] : j;
    k->mf[j] = C(0); k->mwood[j] = C(1); k->mrad[j] = C(2); k->mair[j] = C(3); k->maL[j] = C(4); k->mbL[j] = C(5); k->maR[j] = C(6); k->mbR[j] = C(7);
    if (tabs && i < n) { k->mtab[j] = q + (size_t)i * NP * NX; k->mtop[j] = C(8) / 32767; }
    if (!place) { k->mmass[j] = 1; k->mNX[j] = NX; k->mx0[j] = rdf(file + 8); k->mdx[j] = rdf(file + 12); k->misAir[j] = 0; }
  }
#undef C
}
int32_t koto_fill_mesh(Koto *k, const void *file, const int32_t *order, int32_t K) {
  int32_t FK = (int32_t)rdf((const char *)file); if (K <= 0 || K > FK) K = FK; if (K > k->Kmax) K = k->Kmax;
  meshRows(k, (const char *)file, order, K, 1, 0); return K;
}
void koto_fill_place(Koto *k, const void *floor, const void *place, const int32_t *order, int32_t K) {
  meshRows(k, (const char *)floor, order, K, 1, 0); if (place) meshRows(k, (const char *)place, order, K, 1, 1);
}

// ---- playing ----
void koto_pluck_clear(KotoPluck *o) {
  double nan = k_nan(); o->pluckForce = o->pluckAngle = o->pluckPos = o->release = o->scrape = o->touch = o->touchTime = o->contact = o->grip = o->rattle = nan;
  o->tForce = o->tAngle = o->tPos = o->tRelease = o->tScrape = o->tTouch = o->tTouchTime = o->tContact = o->tGrip = o->tRattle = 1;
}
static void rest(Koto *k, int32_t s, double touch, double time) {
  Touch *h = &k->touch[s]; double P = 2 * k->L[s] / waveSpeed(k, s, k->bend[s]) * k->fs, gap = P * (1 - touch);
  h->a = mx_(0, mn_(P * touch / 2, mn_(k->d[s], k->d[NS + s]) - gap - 5)); h->b = h->a + gap; h->rho = 0.5; h->fade = (int32_t)rnd_(0.02 * k->fs); h->n = (int32_t)rnd_(time * k->fs);
}
#define OWN(field, tf, dflt) ((isnan_(o->field) ? (dflt) : o->field) * o->tf)
void koto_pluck(Koto *k, int32_t s, double vel, const KotoPluck *o) {
  if (!o) o = &k->pk; Ex *e = &k->ex[s]; double fs = k->fs;
  double pluckForce = OWN(pluckForce, tForce, k->p.pluckForce), pluckAngle = OWN(pluckAngle, tAngle, k->p.pluckAngle), pluckPos = OWN(pluckPos, tPos, k->p.pluckPos), release = OWN(release, tRelease, k->p.release), scrape = OWN(scrape, tScrape, k->p.scrape);
  double touch = OWN(touch, tTouch, 0), touchTime = OWN(touchTime, tTouchTime, 0.09), contact = OWN(contact, tContact, 4), grip = OWN(grip, tGrip, 0), rattle = OWN(rattle, tRattle, 0), a = pluckAngle * PI / 180;
  double pos = mn_(pluckPos, k->L[s] * 0.5);
  e->on = 1; e->n = 0; e->up = (int32_t)mx_(1, rnd_(contact * 1e-3 * fs)); e->down = mx_(2, release * 1e-3 * fs * (1.6 - 0.6 * vel));
  e->amp = vel * pluckForce / TWOZ(s); e->cV = k_sin(a); e->cH = k_cos(a);
  e->comb = mn_(500, 2 * pos / waveSpeed(k, s, k->bend[s]) * fs); e->rub = scrape * e->amp; e->tail = (int32_t)rnd_(0.004 * fs); for (int32_t i = 0; i < HIST; i++) e->hist[i] = 0;
  e->grip = grip; e->rattle = rattle * e->amp; e->z2 = 0; if (e->rattle) e->tail = (int32_t)rnd_(0.008 * fs);
  k->touch[s].n = 0;
  if (touch > 0 && k->tips[s].on) { Tip *h = &k->tips[s]; int32_t n = (int32_t)rnd_((0.004 + touchTime) * fs); if (h->left < 0 || h->left > n) h->left = n; }
  if (touch > 0) rest(k, s, touch, 0.004 + touchTime);
  k->asleep = 0; k->quiet = 0;
}
void koto_land(Koto *k, int32_t s, double speed, double at, double time, double hard, double drag) {
  if (isnan_(speed)) speed = TIP_SPEED; if (isnan_(at)) at = 0.5 + TIP_OFF / k->L[s]; if (isnan_(time)) time = 0; if (isnan_(hard)) hard = TIP_HARD; if (isnan_(drag)) drag = TIP_DRAG;
  if (k->down[s].on) return; if (!k->tips[s].on) k->tipped++;
  rest(k, s, 0.5, 0.15);
  Tip *h = &k->tips[s]; h->on = 1; h->at = mn_(0.8, mx_(0.15, at)); h->v = speed; h->deep = 0; h->hard = hard; h->drag = drag; h->left = time ? (int32_t)rnd_(time * k->fs) : -1; k->asleep = 0; k->quiet = 0;
}
void koto_lift(Koto *k, int32_t s) { if (k->tips[s].on) k->tips[s].left = 0; }
void koto_still(Koto *k, int32_t s, double time) {
  Touch *h = &k->touch[s]; double P = 2 * k->L[s] / waveSpeed(k, s, k->bend[s]) * k->fs, gap = P * 0.62; if (isnan_(time)) time = 0.4; if (k->asleep || k->down[s].on) return;
  h->a = mx_(0, mn_(P * 0.19, mn_(k->d[s], k->d[NS + s]) - gap - 5)); h->b = h->a + gap; h->rho = 0.5; h->fade = (int32_t)rnd_(0.05 * k->fs); h->n = (int32_t)rnd_(time * k->fs);
}
static inline double inside(Koto *k, int32_t s, double x) { return mn_(0.3 * k->L[s], mx_(0.02, x)); }
void koto_rub(Koto *k, int32_t s, double vel, double time, double from, double to, double speed) {
  if (isnan_(vel)) vel = 1; if (isnan_(time)) time = 0.09; if (isnan_(from)) from = 0.03; if (isnan_(to)) to = 0.15; if (isnan_(speed)) speed = 0;
  Rub *r = &k->rubs[s]; if (!r->on) { r->v = r->rho = r->click = r->c0 = r->c1 = r->c2 = r->ridge = 0; r->next = 1; r->x = inside(k, s, from); }
  r->on = 1; r->n = 0; r->len = (int32_t)mx_(1, rnd_(time * k->fs)); r->amp = vel; r->steady = speed; r->way = k_abs(to - from) / time; r->from = r->x; r->to = inside(k, s, to); r->lift = (int32_t)rnd_(0.02 * k->fs);
  k->rubbing = NS; k->asleep = 0; k->quiet = 0;
}
static void hold(Koto *k, int32_t s) { for (int32_t i = 0; i < 2; i++) { int32_t p = i ? NS + s : s; k->hx[p] = k->hy[p] = k->hm[p] = k->hs[p] = 0; } }
void koto_fall(Koto *k, int32_t s, double vel) {
  if (k->down[s].on) return; if (isnan_(vel)) vel = 0.5;
  double H = bridgeH(k, s), height = H - F_LINE, kk = 1 / k->L[s] + 1 / (G_TOTAL - k->L[s]), EA = T_E * PI * T_DIAM * T_DIAM / 4, push = T_TENSION * height * kk, slack = 6 * k_log(1 - EA * height * height * kk / (2 * G_TOTAL * T_TENSION)) / 0.6931471805599453;
  double c = waveSpeed(k, s, k->bend[s]) * F_LOUD;
  for (int32_t i = 0; i < 2; i++) { int32_t q = i ? NP + s : s; double L = i ? G_TOTAL - k->L[s] : k->L[s], v = c * height / (2 * L), *B = B_(k, q); for (int32_t j = 0; j < SIZE; j++) B[j] += v; k->lp[q] += v; k->x1[q] += v; k->y1[q] += v; k->y2[q] += v; }
  Down *d = &k->down[s]; __builtin_memset(d, 0, sizeof *d); d->on = 1; d->H = H; d->height = height; d->push = push; d->slack = slack; d->head = c * height / (2 * k->L[s]); d->tail = c * height / (2 * (G_TOTAL - k->L[s])); d->tips = 1; d->lean = 0.03; d->turn = (0.3 + 2.7 * vel) / H; d->y = height;
  k->fallen++; k->ex[s].on = k->rubs[s].on = 0; k->touch[s].n = 0; if (k->tips[s].on) { k->tips[s].on = 0; k->tipped--; } k->slack[s] = slack; k->bendT[s] += slack; k->bendK[s] = 0.01; setPort(k, s); setBridge(k); solve(k); hold(k, s); k->asleep = 0; k->quiet = 0;
}
static void up(Koto *k, int32_t s) {
  k->down[s].on = 0; k->fallen--; k->slack[s] = 0; k->bend[s] = k->bendT[s] = 0; k->L[s] = k->LT[s]; hold(k, s);
  for (int32_t i = 0; i < 4; i++) { int32_t q = s + (i & 1) * NS + (i >> 1) * NP; double *B = B_(k, q); for (int32_t j = 0; j < SIZE; j++) B[j] = 0; k->lp[q] = k->x1[q] = k->y1[q] = k->y2[q] = 0; }
  setPort(k, s); setBridge(k); solve(k); tune(k, s, 1); if (!k->fallen) k->F[NP] = k->F[NP + 1] = 0;
}
void koto_move(Koto *k, int32_t s, double L, int32_t now) {
  k->LT[s] = mn_(G_MAXL, mx_(G_MINL, L));
  if (now || k->asleep) { k->L[s] = k->LT[s]; setPort(k, s); solve(k); tune(k, s, 1); }
}
void koto_stand(Koto *k, int32_t s, double L) {
  if (isnan_(L)) L = k->LT[s]; Down *d = &k->down[s]; if (!d->on) { koto_move(k, s, L, 0); return; }
  k->LT[s] = mn_(G_MAXL, mx_(G_MINL, L)); if (k->asleep) up(k, s); else if (!d->lift) d->lift = 1;
}
void koto_press(Koto *k, int32_t s, double semis, double time) {
  if (isnan_(time)) time = 0.025; k->bendT[s] = mn_(4, mx_(-2, semis)) + k->slack[s]; k->bendK[s] = mx_(0.005, time); if (k->asleep) { k->bend[s] = k->bendT[s]; tune(k, s, 1); }
}
void koto_hit(Koto *k, int32_t s, double speed, double at) {
  if (isnan_(speed)) speed = 0.5; if (isnan_(at)) at = P_AT;
  if (s >= NS) { if (k->nclacks < MAXCLACKS) { Clack *c = &k->clacks[k->nclacks++]; c->n = 0; c->f = P_MASS * even(speed) * (1 + P_BOUNCE) * PI / (2 * P_KNOCK); } }
  else if (k->nhits < MAXHITS) { Hit *h = &k->hits[k->nhits++]; h->s = s; h->at = mn_(at, 0.45 * k->L[s]); h->v = even(speed); h->deep = 0; h->n = 0; }
  k->asleep = 0; k->quiet = 0;
}
void koto_silence(Koto *k) {
  k->nhits = 0; for (int32_t s = 0; s < NS; s++) k->tips[s].on = 0; k->tipped = 0; k->nclacks = 0; k->clackF = 0; for (int32_t i = 0; i < 4; i++) k->clackHp[i] = 0; k->F[NP] = k->F[NP + 1] = 0;
  for (int32_t s = 0; s < NS; s++) { Down *d = &k->down[s]; if (d->on) { d->tips = 0; d->still = 1; d->head = d->tail = d->knock = d->hx = d->hy = d->gx = d->gy = 0; } }
  for (size_t i = 0; i < (size_t)NW * SIZE; i++) k->buf[i] = 0;
  for (int32_t q = 0; q < NW; q++) k->lp[q] = k->x1[q] = k->y1[q] = k->y2[q] = 0;
  for (int32_t r = 3; r < 7; r++) { double *x = ROW(k, r); for (int32_t j = 0; j < k->K; j++) x[j] = 0; }
  for (int32_t p = 0; p < NP; p++) k->hx[p] = k->hy[p] = k->hm[p] = k->hs[p] = 0; for (int32_t s = 0; s < NS; s++) k->level[s] = 0;
  for (int32_t s = 0; s < NS; s++) { k->ex[s].on = 0; k->touch[s].n = 0; k->rubs[s].on = 0; }
}

// ---- audio ----
static void glide(Koto *k, int32_t n) {      // once per block: move bridges and tension smoothly
  int moved = 0; double kL = 1 - k_exp(-n / (0.02 * k->fs));
  for (int32_t s = 0; s < NS; s++) {
    double dL = k->LT[s] - k->L[s], dB = k->bendT[s] - k->bend[s]; if (!dL && !dB) continue;
    if (dL) { k->L[s] = k_abs(dL) < 1e-5 ? k->LT[s] : k->L[s] + kL * dL; setPort(k, s); moved = 1; }
    if (dB) k->bend[s] = k_abs(dB) < 1e-4 ? k->bendT[s] : k->bend[s] + (1 - k_exp(-n / (k->bendK[s] * k->fs))) * dB;
    tune(k, s, 0);
  }
  if (moved) solve(k);
}
static inline double rnd1(Koto *k) { k->seed = (k->seed * 48271) % 2147483647; return k->seed / 1073741823.5 - 1; }
static void hitStep(Koto *k, int32_t w) {
  double fs = k->fs, dt = 1 / fs;
  for (int32_t i = k->nhits - 1; i >= 0; i--) {
    Hit *h = &k->hits[i]; double D = TWOZ(h->s), c = waveSpeed(k, h->s, k->bend[h->s]), mid = k->L[h->s] / c * fs, off = h->at / c * fs, a = mid - off, b = mid + off; int32_t ia = (int32_t)k_floor(a), ib = (int32_t)k_floor(b); double fa = a - ia, fb = b - ib, *B = B_(k, h->s);
    int32_t a0 = (w - ia) & MASK, a1 = (w - ia - 1) & MASK, b0 = (w - ib) & MASK, b1 = (w - ib - 1) & MASK; double down = (1 - fb) * B[b0] + fb * B[b1] - (1 - fa) * B[a0] - fa * B[a1];
    double f = mx_(0, P_HARD * (h->deep + dt * (h->v - down)) / (1 + P_HARD * dt / D + P_HARD * dt * dt / P_MASS)), g = f / D;
    h->deep += dt * (h->v - f * dt / P_MASS - down - g); h->v += dt * (9.81 - f / P_MASS);
    B[a0] -= g * (1 - fa); B[a1] -= g * fa; B[b0] += g * (1 - fb); B[b1] += g * fb;
    if (++h->n > 0.03 * fs || h->deep < -0.0005) { for (int32_t j = i; j < k->nhits - 1; j++) k->hits[j] = k->hits[j + 1]; k->nhits--; }
  }
}
static void tipStep(Koto *k, int32_t w) {
  double fs = k->fs, dt = 1 / fs, slow = k_exp(-dt / TIP_STOP);
  for (int32_t s = 0; s < NS; s++) {
    Tip *h = &k->tips[s]; if (!h->on) continue; double D = TWOZ(s);
    if (h->left > 0) h->left--; h->v = h->left ? h->v * slow : h->v + (-TIP_LEAVE - h->v) * (1 - slow);
    double P = k->L[s] / waveSpeed(k, s, k->bend[s]) * fs, a = P * (1 - h->at), b = P * (1 + h->at); int32_t ia = (int32_t)k_floor(a), ib = (int32_t)k_floor(b); double fa = a - ia, fb = b - ib;
    int32_t a0 = (w - ia) & MASK, a1 = (w - ia - 1) & MASK, b0 = (w - ib) & MASK, b1 = (w - ib - 1) & MASK; double *B = B_(k, s), *H = B_(k, NS + s);
    double down = (1 - fb) * B[b0] + fb * B[b1] - (1 - fa) * B[a0] - fa * B[a1], f = mx_(0, (h->hard * (h->deep + dt * (h->v - down)) + h->drag * (h->v - down)) / (1 + (h->drag + h->hard * dt) / D)), g = f / D;
    h->deep += dt * (h->v - down - g); B[a0] -= g * (1 - fa); B[a1] -= g * fa; B[b0] += g * (1 - fb); B[b1] += g * fb;
    if (f > 0) { double v = h->drag / (h->drag + D) * ((1 - fa) * H[a0] + fa * H[a1] - (1 - fb) * H[b0] - fb * H[b1]); H[a0] -= v * (1 - fa); H[a1] -= v * fa; H[b0] += v * (1 - fb); H[b1] += v * fb; }
    if (!h->left && h->deep < -0.001) { h->on = 0; k->tipped--; }
  }
}
static double clackStep(Koto *k, double hb, double hpA) {
  double len = P_KNOCK * k->fs, *q = k->clackHp, f = 0;
  for (int32_t i = k->nclacks - 1; i >= 0; i--) { Clack *c = &k->clacks[i]; f -= c->f * k_sin(PI * c->n / len); if (++c->n >= len) { for (int32_t j = i; j < k->nclacks - 1; j++) k->clacks[j] = k->clacks[j + 1]; k->nclacks--; } }
  k->F[NP] = (float)(k->clackF = f);
  double x = f * G_HIGH0 * k->p.mobility, g = hb * (x - q[0]) + hpA * q[1], h = hb * (g - q[2]) + hpA * q[3]; q[0] = x; q[1] = g; q[2] = g; q[3] = k_abs(h) < 1e-12 ? 0 : h; return h;
}
static void fallStep(Koto *k, int32_t w, double hb, double hpA) {
  double fs = k->fs, dt = 1 / fs, *vin = k->in, ends = 0, tails = 0; float *F = k->F; k->fallHiss[0] = k->fallHiss[1] = 0;
  for (int32_t s = 0; s < NS; s++) {
    Down *d = &k->down[s]; if (!d->on) continue; double D = TWOZ(s);
    if (d->lift) { double g = mx_(0, 1 - d->lift++ * dt / 0.004); for (int32_t q = s; q < NW; q += NS) vin[q] *= g; }
    double x = vin[s] + vin[NP + s], z = vin[NS + s] + vin[NP + NS + s], u = x, foot = 0, top = 0;
    if (!d->still) {
      double I = F_MASS * d->H * d->H / 3, sn = k_sin(d->lean), f = 0;
      if (d->tips) { double v = -d->H * sn * d->turn; f = -D * (x / F_LOUD - v); if (f > 0) u = v * F_LOUD; else f = 0; }
      double a = (f * d->H * sn + F_MASS * 9.81 * d->H / 2 * sn) / I, rst = F_MASS * d->H / 2 * (a * sn + d->turn * d->turn * k_cos(d->lean)); d->turn += a * dt; if (!d->tips && d->turn < 0 && d->H * k_cos(d->lean) > F_LINE + d->y) d->turn *= -0.7; d->lean += d->turn * dt;
      foot = d->tips ? d->push - mx_(0, f - rst) : d->push;
      if (d->lean >= PI / 2) { d->lean = PI / 2; d->tips = 0; double v = d->turn; if (v * d->H > 0.05) { d->hit = 1; d->knock = I * v * (1 + F_BOUNCE) / d->H * PI / (2 * F_HIT); d->turn = -F_BOUNCE * v; } else d->still = 1; }
    }
    if (d->hit) { double t = d->hit++ * dt / F_HIT; if (t < 1) top = -d->knock * k_sin(PI * t); else d->hit = 0; }
    d->y += u / F_LOUD * dt; if (d->y < -F_ROOM && u < 0 && !d->tips) { d->y -= u / F_LOUD * dt; u = 0; foot += D * x / F_LOUD; } d->y *= 1 - dt / 0.5;
    d->gone = d->still ? (d->goneSet ? d->gone : 1) * (1 - dt / 0.05) : 1; d->goneSet = 1; if (d->still) foot += d->push * d->gone;
    B_(k, s)[w & MASK] = u - vin[s]; B_(k, NP + s)[w & MASK] = u - vin[NP + s]; B_(k, NS + s)[w & MASK] = z - vin[NS + s]; B_(k, NP + NS + s)[w & MASK] = z - vin[NP + NS + s];
    ends += D * (B_(k, s)[(w - (int32_t)rnd_(k->per[s] / 2)) & MASK] - d->head); tails += D * (B_(k, NP + s)[(w - (int32_t)rnd_(k->per[NP + s] / 2)) & MASK] - d->tail); d->head *= d->still ? 1 - dt / 0.05 : 1; d->tail *= d->still ? 1 - dt / 0.05 : 1;
    F[s] = (float)(F_LOUD * foot); F[NS + s] = (float)(F_LOUD * top); double f = F_LOUD * (foot + top) * G_HIGH0 * k->p.mobility, g = hb * (f - d->hx) + hpA * d->hy, h = hb * (g - d->gx) + hpA * d->gy; d->hx = f; d->hy = g; d->gx = g; d->gy = h; k->fallHiss[0] += k->hiL[s] * h; k->fallHiss[1] += k->hiR[s] * h;
    if (d->lift * dt > 0.025) up(k, s);
  }
  if (k->fallen) { F[NP] = (float)(k->clackF + ends); F[NP + 1] = (float)tails; }
}
static void rubStep(Koto *k, int32_t w) {
  double fs = k->fs, RISE = k->rk.RISE, EDGE = k->rk.EDGE, LOW = k->rk.LOW, STEP = k->rk.STEP, TUG = k->rk.TUG; const KotoParams *p = &k->p; int32_t on = 0;
  for (int32_t s = 0; s < NS; s++) {
    Rub *r = &k->rubs[s]; if (!r->on) continue; on++;
    double u = mn_(1, (double)r->n++ / r->len); int moving = r->n <= r->len; r->x = r->from + (r->to - r->from) * u * u * (3 - 2 * u);
    r->v += ((moving ? (r->steady ? r->steady : r->way * 6 * u * (1 - u)) : 0) - r->v) * RISE; r->rho += ((moving ? p->rubHold : 0) - r->rho) * RISE;
    if (!moving && r->n > r->len + r->lift) { r->on = 0; continue; }
    r->ridge += r->v * STEP; r->click = 0; if (r->ridge >= r->next) { r->ridge -= r->next; r->next = 1 + p->rubUneven * rnd1(k); r->click = r->amp * k_sqrt(r->v) * (1 + 0.6 * rnd1(k)) * fs / 1e4; }
    double kk = r->click + p->rubHiss * r->amp * r->v * rnd1(k); r->c0 += EDGE * (kk - r->c0); r->c1 += EDGE * (r->c0 - r->c1); r->c2 += LOW * (r->c1 - r->c2); double left = r->n - r->len;
    double q = ((r->c1 - r->c2) * p->rubForce + (!r->steady && left > 0 && left < TUG ? p->rubTug * r->amp * k_sin(PI * left / TUG) : 0)) / TWOZ(s);
    double c = waveSpeed(k, s, k->bend[s]), mid = k->L[s] / c * fs, off = r->x / c * fs, a = mid - off, b = mid + off; int32_t ia = (int32_t)k_floor(a), ib = (int32_t)k_floor(b); double fa = a - ia, fb = b - ib;
    int32_t a0 = (w - ia) & MASK, a1 = (w - ia - 1) & MASK, b0 = (w - ib) & MASK, b1 = (w - ib - 1) & MASK;
    for (int32_t pol = 0; pol < 2; pol++) { double *B = B_(k, s + pol * NS), g = pol ? 0.35 * q : q, v = r->rho * ((1 - fa) * B[a0] + fa * B[a1] - (1 - fb) * B[b0] - fb * B[b1]) - g; B[a0] -= v * (1 - fa); B[a1] -= v * fa; B[b0] += v * (1 - fb); B[b1] += v * fb; }
  }
  k->rubbing = on;
}
void koto_process(Koto *k, float *outL, float *outR, int32_t n) {
  if (k->asleep) { for (int32_t i = 0; i < n; i++) outL[i] = outR[i] = 0; return; }
  double fs = k->fs;
  if (k->rubbing) { const KotoParams *p = &k->p; k->rk.RISE = 1 - k_exp(-1 / (p->rubRise * 1e-3 * fs)); k->rk.EDGE = 1 - k_exp(-2 * PI * p->rubEdge / fs); k->rk.LOW = 1 - k_exp(-2 * PI * p->rubLow / fs); k->rk.STEP = 1 / (p->rubRidge * fs); k->rk.TUG = 0.001 * fs; }
  glide(k, n); for (int32_t q = 0; q < NW; q++) { double t = k->turn[q] + n / k->per[q]; k->turn[q] = t - k_floor(t); }
  double *d = k->d, *dT = k->dT, *lp = k->lp, *la = k->la, *lb = k->lb, *sa = k->sa, *x1 = k->x1, *y1 = k->y1, *y2 = k->y2, *vin = k->in, *inc = k->inc, *vb = k->vb, *rhs = k->rhs, *hx = k->hx, *hy = k->hy;
  double *am = k->am, *as = k->as, *ak = k->ak, *al = k->al, *ga = k->ga, *Dq = k->Dq, *hm = k->hm, *hs = k->hs, *be = k->be, *vn = k->vn, *inv = k->inv, *level = k->level, hpA = k->hpA; float *F = k->F, *vh = k->vh; int32_t K = k->K;
  double gm = k->p.mobility, hb = (1 + hpA) / 2, hissV = k->p.hiss * OUT_HIGH; int32_t path = k->p.path, two = path == KOTO_PATH_TWO, body = path != KOTO_PATH_STRING;
  int32_t w = k->w; double peak = 0, lv = 1 - k_exp(-1 / (0.03 * fs)), rattleK = 1 - k_exp(-2 * PI * (1000) / fs);
  for (int32_t i = 0; i < n; i++) {
    // 1. waves arriving at each bridge
    for (int32_t q = 0; q < NW; q++) {
      if (d[q] != dT[q]) { double e = dT[q] - d[q]; d[q] = k_abs(e) < 1e-6 ? dT[q] : d[q] + e * 0.01; }
      const double *B = B_(k, q); int32_t j = (int32_t)k_floor(d[q]) - 1; double f = d[q] - j; int32_t r = w - j;
      double f1 = f - 1, f2 = f - 2, f3 = f - 3;
      double x = -f1 * f2 * f3 / 6 * B[r & MASK] + f * f2 * f3 / 2 * B[(r - 1) & MASK] - f * f1 * f3 / 2 * B[(r - 2) & MASK] + f * f1 * f2 / 6 * B[(r - 3) & MASK];
      double z = lb[q] * x + la[q] * lp[q], a = sa[q]; lp[q] = z;
      double p1 = a * z + x1[q] - a * y1[q]; x1[q] = z; double p2 = a * p1 + y1[q] - a * y2[q]; y1[q] = p1; y2[q] = p2; vin[q] = -p2;
    }
    // 2. plucks
    for (int32_t s = 0; s < NS; s++) {
      Ex *e = &k->ex[s]; if (!e->on) continue;
      int32_t t = e->n++; double a = 0;
      if (t < e->up) {
        a = 0.5 - 0.5 * k_cos(PI * t / e->up);
        if (e->grip) for (int32_t q = s; q < NP; q += NS) { double Dd = k->per[q] - e->comb; int32_t j = (int32_t)k_floor(Dd); double f = Dd - j, *B = B_(k, q); vin[q] -= e->grip * (vin[q] + (1 - f) * B[(w - j) & MASK] + f * B[(w - j - 1) & MASK]); }
        else { vin[s] *= 0.75; vin[NS + s] *= 0.75; }
      }
      else if (t < e->up + e->down) a = 0.5 + 0.5 * k_cos(PI * (t - e->up) / e->down);
      a *= e->amp;
      if (e->rub > 0) {
        double r = rnd1(k); int32_t rel = t - e->up;
        double env = rel < 0 ? (mx_(0, 1 + rel / (0.0015 * fs)) * mx_(0, 1 + rel / (0.0015 * fs))) : k_exp(-rel / (0.0007 * fs));
        a += e->rub * env * (r - e->z1); e->z1 = r;
        if (e->rattle) { e->z2 += rattleK * (r - e->z2); a += e->rattle * e->z2 * (rel < 0 ? 0.6 + k_exp(-t / (0.003 * fs)) : 0.6 * k_exp(-rel / (0.002 * fs))); }
      }
      e->hist[t & (HIST - 1)] = a;
      int32_t ci = (int32_t)k_floor(e->comb); double cf = e->comb - ci, *h = e->hist;
      double late = t > ci ? (1 - cf) * h[(t - ci) & (HIST - 1)] + cf * h[(t - ci - 1) & (HIST - 1)] : 0, v = late - a;
      vin[s] += v * e->cV; vin[NS + s] += v * e->cH;
      if (t > e->up + mx_(e->down, e->tail) + e->comb + 2) e->on = 0;
    }
    // 3. body velocity from past forces, then the exact bridge solution
    for (int32_t p = 0; p < NP; p++) { double D = TWOZ(p), x = vin[p] + vin[NP + p], b = al[p] * (am[p] * (D * x - hs[p]) + hm[p]); be[p] = b; vn[p] = x; inc[p] = Dq[p] ? (as[p] * b + hs[p]) / Dq[p] : 0; }
    if (two) {
      kback(k->phi, ROW(k, 3), vh, K);
      for (int32_t p = 0; p < NP; p++) rhs[p] = vh[p] + hpA * hy[p] - hb * hx[p] - inc[p];
      for (int32_t a = 0; a < NP; a++) { double x = inc[a]; int32_t q = a * NP; for (int32_t b = 0; b < NP; b++) x += inv[q + b] * rhs[b]; vb[a] = x; }
    } else for (int32_t p = 0; p < NP; p++) vb[p] = 0;
    double direct = 0, hL = 0, hR = 0;
    for (int32_t p = 0; p < NP; p++) {
      double D = TWOZ(p), f = Dq[p] * (inc[p] - vb[p]), G = gm * (p < NS ? G_HIGH0 : G_HIGH1), u = be[p] + ga[p] * vb[p], net = D * (vn[p] - u) - f, sp = ak[p] * (u - vb[p]);
      F[p] = (float)f; hm[p] = u + am[p] * net; hs[p] = (f - as[p] * (u - vb[p])) + 2 * sp; vn[p] = two ? u : 0; if (p < NS) direct += path == KOTO_PATH_STRING ? D * (vin[p] + vin[NP + p]) : f;
      double h = hb * (G * f - hx[p]) + hpA * hy[p]; hx[p] = G * f; hy[p] = h; hL += k->hiL[p] * h; hR += k->hiR[p] * h;
      B_(k, p)[w & MASK] = vn[p] - vin[p]; B_(k, NP + p)[w & MASK] = vn[p] - vin[NP + p];
    }
    if (k->nclacks || k->clackHp[3]) { double h = clackStep(k, hb, hpA); hL += 0.8 * h; hR += 0.6 * h; }
    if (k->nhits) hitStep(k, w);
    if (k->tipped) tipStep(k, w);
    if (k->fallen) { fallStep(k, w, hb, hpA); hL += k->fallHiss[0]; hR += k->fallHiss[1]; }
    for (int32_t s = 0; s < NS; s++) {
      Touch *h = &k->touch[s]; if (h->n <= 0) continue;
      double rho = h->rho * mn_(1, (double)h->n-- / h->fade); int32_t ia = (int32_t)k_floor(h->a), ib = (int32_t)k_floor(h->b); double fa = h->a - ia, fb = h->b - ib;
      for (int32_t q = s; q < NP; q += NS) {
        double *B = B_(k, q); int32_t a0 = (w - ia) & MASK, a1 = (w - ia - 1) & MASK, b0 = (w - ib) & MASK, b1 = (w - ib - 1) & MASK;
        double v = rho * ((1 - fa) * B[a0] + fa * B[a1] - (1 - fb) * B[b0] - fb * B[b1]);
        B[a0] -= v * (1 - fa); B[a1] -= v * fa; B[b0] += v * (1 - fb); B[b1] += v * fb;
      }
    }
    if (k->rubbing) rubStep(k, w);
    for (int32_t s = 0; s < NS; s++) { double a = k_abs(F[s]) + k_abs(F[NS + s]); level[s] += lv * (a - level[s]); if (a > peak) peak = a; }
    // 4. body modes and the sound they radiate
    if (body) {
      kfwd(k->phi, F, k->c, k->out, K);
      if (k->burstOn && (i & 3) == 3) { const double *yp = ROW(k, 6); if (k->burstAt) { for (int32_t j = 0; j < K; j++) if (k->burstAt[j] >= 0) k->burstA[k->burstN + k->burstAt[j]] = (float)yp[j]; k->burstN += k->burstK; } else { for (int32_t j = 0; j < K; j++) k->burstA[k->burstN + j] = (float)yp[j]; k->burstN += K; } }
      outL[i] = (float)(k->out[0] + hL * hissV); outR[i] = (float)(k->out[1] + hR * hissV);
    } else outL[i] = outR[i] = (float)(direct * OUT_STRING);
    w = (w + 1) & MASK;
  }
  k->w = w;
  k->quiet = peak < 1e-7 ? k->quiet + n : 0;
  if (k->quiet > fs / 4) {      // fingers stay where they are
    for (int32_t s = 0; s < NS; s++) { k->tips[s].deep = 0; k->tips[s].v = 0; }
    int32_t was = 0; for (int32_t s = 0; s < NS; s++) was |= k->tips[s].on << s;
    koto_silence(k); k->tipped = 0; for (int32_t s = 0; s < NS; s++) if (was >> s & 1) { k->tips[s].on = 1; k->tipped++; }
    k->asleep = 1;
  }
}

// ---- for the 3D view and the tests ----
void koto_burst(Koto *k, float *a, int32_t K, const int32_t *at) { k->burstOn = a != 0; k->burstA = a; k->burstK = K; k->burstAt = at; k->burstN = 0; }
int32_t koto_burst_n(Koto *k) { return k->burstN; }
int32_t koto_look_strings(Koto *k, float *a, int32_t o) {
  for (int32_t q = 0; q < NW; q++) { const double *B = B_(k, q); double P = k->per[q], t = k->turn[q]; for (int32_t j = 0; j < WAVE; j++) { double r = t - (double)j / WAVE; r -= k_floor(r); double x = r * P; int32_t i = (int32_t)k_floor(x); double f = x - i; a[o++] = (float)((1 - f) * B[(k->w - 1 - i) & MASK] + f * B[(k->w - 2 - i) & MASK]); } }
  for (int32_t q = 0; q < NW; q++) a[o++] = (float)k->per[q]; for (int32_t s = 0; s < NS; s++) a[o++] = (float)k->L[s]; for (int32_t s = 0; s < NS; s++) a[o++] = (float)k->bend[s]; return o;
}
int32_t koto_look_size(Koto *k, int32_t K) { (void)k; return BURST * K + NW * WAVE + NW + 2 * NS; }
double koto_energy(Koto *k) {                           // joules stored in the waveguides
  double e = 0; for (int32_t q = 0; q < NW; q++) { const double *B = B_(k, q); for (int32_t j = 1; j <= (int32_t)k_floor(k->d[q]); j++) { double v = B[(k->w - j) & MASK]; e += v * v * TWOZ(q % NP) / 2; } } return e / k->fs;
}
double koto_get(Koto *k, int32_t what, int32_t i) {
  switch (what) {
    case KG_ASLEEP: return k->asleep; case KG_K: return k->K; case KG_KIND: return k->kind; case KG_FALLEN: return k->fallen; case KG_TIPPED: return k->tipped;
    case KG_TIP: return k->tips[i].on; case KG_TIP_LEFT: return k->tips[i].left; case KG_DOWN: return k->down[i].on; case KG_DOWN_STILL: return k->down[i].still; case KG_EX_RUB: return k->ex[i].rub;
    case KG_W: return k->w; case KG_PER: return k->per[i]; case KG_L: return k->L[i]; case KG_BEND: return k->bend[i]; case KG_LEVEL: return k->level[i];
    case KG_U: return ROW(k, 5)[i]; case KG_YP: return ROW(k, 6)[i]; case KG_MODE_F: return k->mf[i]; case KG_RUBBING: return k->rubbing; case KG_D: return k->d[i];
  }
  return 0;
}
void *koto_addr(Koto *k, int32_t what) {
  switch (what) {
    case KA_LEVEL: return k->level; case KA_BEND: return k->bend; case KA_L: return k->L; case KA_PER: return k->per;
    case KA_MF: return k->mf; case KA_MMASS: return k->mmass; case KA_MQ: return k->mQ; case KA_MWOOD: return k->mwood; case KA_MRAD: return k->mrad; case KA_MAIR: return k->mair;
    case KA_MAL: return k->maL; case KA_MBL: return k->mbL; case KA_MAR: return k->maR; case KA_MBR: return k->mbR; case KA_MTOP: return k->mtop; case KA_MX0: return k->mx0; case KA_MDX: return k->mdx;
    case KA_MNX: return k->mNX; case KA_MTAB: return k->mtab; case KA_MRADL: return k->mradL; case KA_MRADR: return k->mradR; case KA_MM: return k->mm; case KA_MN: return k->mn; case KA_MISAIR: return k->misAir;
    case KA_U: return ROW(k, 5); case KA_YP: return ROW(k, 6); case KA_PARAMS: return &k->p; case KA_PLUCK: return &k->pk;
  }
  return 0;
}
