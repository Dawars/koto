// Body kernel: K modes x 28 ports (26 used), vectorised. Pointers come from JavaScript, so no linker is needed.
#include <wasm_simd128.h>
#define P 7
void back(const float *phi, const double *s1, float *vh, int K) {            // bridge motion left over from past forces
  v128_t a[P]; for (int j = 0; j < P; j++) a[j] = wasm_f32x4_splat(0);
  for (int k = 0; k < K; k++, phi += 4 * P) { v128_t h = wasm_f32x4_splat((float)s1[k]); for (int j = 0; j < P; j++) a[j] = wasm_f32x4_add(a[j], wasm_f32x4_mul(h, wasm_v128_load(phi + 4 * j))); }
  for (int j = 0; j < P; j++) wasm_v128_store(vh + 4 * j, a[j]);
}
// c: rows g, c1, c2, s1, s2, u, y1, w, aL, bL, aR, bR (each K long); out: left, right
void fwd(const float *phi, const float *F, double *restrict c, double *restrict out, int K) {
  v128_t f[P]; for (int j = 0; j < P; j++) f[j] = wasm_v128_load(F + 4 * j);
  double *g = c, *c1 = c + K, *c2 = c + 2*K, *s1 = c + 3*K, *s2 = c + 4*K, *u = c + 5*K, *y1 = c + 6*K, *w = c + 7*K, *aL = c + 8*K, *bL = c + 9*K, *aR = c + 10*K, *bR = c + 11*K, L = 0, R = 0;
  for (int k = 0; k < K; k++, phi += 4 * P) {
    v128_t a = wasm_f32x4_mul(f[0], wasm_v128_load(phi)); for (int j = 1; j < P; j++) a = wasm_f32x4_add(a, wasm_f32x4_mul(f[j], wasm_v128_load(phi + 4 * j)));
    double q = (double)wasm_f32x4_extract_lane(a, 0) + wasm_f32x4_extract_lane(a, 1) + wasm_f32x4_extract_lane(a, 2) + wasm_f32x4_extract_lane(a, 3);
    double gf = g[k] * q, y = gf + s1[k]; s1[k] = s2[k] + c1[k] * y; s2[k] = -gf - c2[k] * y;
    u[k] = 0.9998 * u[k] + w[k] * (y + y1[k]); y1[k] = y;                     // displacement x frequency: the part of the motion a quarter turn behind
    L += aL[k] * y + bL[k] * u[k]; R += aR[k] * y + bR[k] * u[k];
  }
  out[0] = L; out[1] = R;
}
void gram(const float *phi, const double *g, float *A, int K, float D) {      // D * sum g phi phi'
  for (int i = 0; i < 28 * 28; i++) A[i] = 0;
  for (int k = 0; k < K; k++, phi += 4 * P) for (int i = 0; i < 26; i++) { v128_t q = wasm_f32x4_splat((float)g[k] * D * phi[i]); for (int j = 0; j < P; j++) { float *t = A + 28 * i + 4 * j; wasm_v128_store(t, wasm_f32x4_add(wasm_v128_load(t), wasm_f32x4_mul(q, wasm_v128_load(phi + 4 * j)))); } }
}
