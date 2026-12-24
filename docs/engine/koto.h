// The live koto in C: one engine for the website (built into WebAssembly by build.mjs) and the iPhone app (built natively).
// A line-by-line port of koto-engine.js and the parts of koto-model.js it needs; test/c-engine.test.mjs checks that both give the same sound.
// No memory of its own and no libc: the host gives one block of koto_size(Kmax) bytes and, in WebAssembly, the maths functions (Math.exp, ...).
#ifndef KOTO_H
#define KOTO_H
#include <stdint.h>

#ifdef KOTO_BASS                       // the bass koto (build.mjs bass): 17 strings, each with its own weight and pull. Everything else is the same engine
#define KOTO_NS 17
#define KOTO_NP 34
#define KOTO_NW 68
#define KOTO_PORTS 36                  // NP and two more for the ends of the strings, in fours
#else
#define KOTO_NS 13
#define KOTO_NP 26
#define KOTO_NW 52
#define KOTO_PORTS 28
#endif
#define KOTO_SIZE 4096
#define KOTO_WAVE 96
#define KOTO_BURST 256

enum { KOTO_PATH_STRING = 0, KOTO_PATH_ONE = 1, KOTO_PATH_TWO = 2 };
enum { KOTO_JI_PLASTIC = 0, KOTO_JI_IVORY = 1 };
enum { KOTO_SKETCH = 0, KOTO_MESH = 1 };

typedef struct {                       // DEFAULTS of koto-model.js, in the same order
  double tanDelta, stringLoss, airLoss, pluckPos, pluckAngle, pluckForce, release, mobility, bodyQ, jointLoss, scrape,
         rubForce, rubRidge, rubUneven, rubEdge, rubLow, rubHiss, rubRise, rubTug, rubHold, hiss, footStiff, bridgeQ;
  int32_t ji, path;
} KotoParams;

typedef struct {                       // one pluck: own settings (NaN = the koto's) and factors on them (times)
  double pluckForce, pluckAngle, pluckPos, release, scrape, touch, touchTime, contact, grip, rattle;
  double tForce, tAngle, tPos, tRelease, tScrape, tTouch, tTouchTime, tContact, tGrip, tRattle;
} KotoPluck;

typedef struct Koto Koto;

#ifdef __cplusplus
extern "C" {
#endif
uint32_t koto_size(int32_t Kmax);
Koto *koto_init(void *mem, int32_t Kmax, double fs);                 // zeroed block of koto_size bytes; then fill the modes and call koto_use_body
void koto_defaults(KotoParams *p);
KotoParams *koto_params(Koto *k);                                    // change, then koto_set
void koto_set(Koto *k, const KotoParams *p);
void koto_lengths(Koto *k, const double *L);                         // 13 speaking lengths, before the first koto_use_body
// The modes of the body, one row each (Kmax rows): filled by the host (koto_fill_sketch, koto_fill_mesh or field by field), then koto_use_body(K).
void koto_fill_sketch(Koto *k, int32_t count);
int32_t koto_fill_mesh(Koto *k, const void *file, const int32_t *order, int32_t K);      // body-mesh.bin; order: which resonance goes where (NULL: all, in file order)
void koto_fill_place(Koto *k, const void *floor, const void *place, const int32_t *order, int32_t K);   // the same koto standing somewhere else (body-stand.bin); place NULL: back on the floor
void koto_use_body(Koto *k, int32_t K, int32_t kind);
void koto_shrink(Koto *k, int32_t K);
void koto_process(Koto *k, float *outL, float *outR, int32_t n);

void koto_pluck(Koto *k, int32_t s, double vel, const KotoPluck *o);   // o NULL: the koto's own settings
void koto_pluck_clear(KotoPluck *o);
void koto_press(Koto *k, int32_t s, double semis, double time);
void koto_move(Koto *k, int32_t s, double L, int32_t now);
void koto_land(Koto *k, int32_t s, double speed, double at, double time, double hard, double drag);     // NaN: the usual value
void koto_lift(Koto *k, int32_t s);
void koto_still(Koto *k, int32_t s, double time);
void koto_rub(Koto *k, int32_t s, double vel, double time, double from, double to, double speed);
void koto_fall(Koto *k, int32_t s, double vel);
void koto_stand(Koto *k, int32_t s, double L);                         // L NaN: where it was
void koto_hit(Koto *k, int32_t s, double speed, double at);           // at NaN: where the pick falls in the picture
void koto_silence(Koto *k);

// For the 3D view and the tests
void koto_burst(Koto *k, float *a, int32_t K, const int32_t *at);       // a NULL: stop
int32_t koto_burst_n(Koto *k);
int32_t koto_look_strings(Koto *k, float *a, int32_t o);
int32_t koto_look_size(Koto *k, int32_t K);
double koto_energy(Koto *k);
double koto_get(Koto *k, int32_t what, int32_t i);
void *koto_addr(Koto *k, int32_t what);
#ifdef __cplusplus
}
#endif

// koto_get: what
enum { KG_ASLEEP, KG_K, KG_KIND, KG_FALLEN, KG_TIPPED, KG_TIP, KG_TIP_LEFT, KG_DOWN, KG_DOWN_STILL, KG_EX_RUB, KG_W, KG_PER, KG_L, KG_BEND, KG_LEVEL, KG_U, KG_YP, KG_MODE_F, KG_RUBBING, KG_D };
// koto_addr: what
enum { KA_LEVEL, KA_BEND, KA_L, KA_PER, KA_MF, KA_MMASS, KA_MQ, KA_MWOOD, KA_MRAD, KA_MAIR, KA_MAL, KA_MBL, KA_MAR, KA_MBR, KA_MTOP, KA_MX0, KA_MDX, KA_MNX, KA_MTAB, KA_MRADL, KA_MRADR, KA_MM, KA_MN, KA_MISAIR, KA_U, KA_YP, KA_PARAMS, KA_PLUCK };
#endif
